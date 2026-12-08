import type {
  AdminStaffQuery,
  AdminStaffRecord,
  ConsentRecord,
  LearnerListResponse,
  LearnerProfile,
  LearnerQuery,
  LearnerRecord,
  RecordConsentRequest,
  SignInMethod,
  StaffRole,
  UpdateLearnerProfileRequest,
} from "@elearning/contracts";
import { needsParentalConsent } from "@elearning/contracts";
import { and, asc, desc, eq, inArray, isNull, sql } from "drizzle-orm";
import type { Orm, Tx } from "../../db/client.js";
import { accounts, consents, profiles, sessions, staffRoles, users } from "../../db/schema/index.js";

type Reader = Pick<Orm, "select">;

function toConsentRecord(row: typeof consents.$inferSelect): ConsentRecord {
  return {
    id: row.id,
    kind: row.kind,
    version: row.version,
    grantedBy: row.grantedBy,
    grantedAt: row.grantedAt.toISOString(),
    revokedAt: row.revokedAt ? row.revokedAt.toISOString() : null,
  };
}

function toIso(val: Date | string): string {
  return val instanceof Date ? val.toISOString() : new Date(val).toISOString();
}

function isoOrNull(val: Date | string | null | undefined): string | null {
  if (!val) return null;
  return toIso(val);
}

function toRolesArray(val: StaffRole[] | string | null | undefined): StaffRole[] {
  if (!val) return [];
  if (Array.isArray(val)) return [...val];
  return val
    .replace(/^\{|\}$/g, "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean) as StaffRole[];
}

// Data access for the identity module. Only this module reads or writes these tables.
export const identityRepo = {
  async rolesOf(db: Reader, userId: string): Promise<StaffRole[]> {
    const rows = await db
      .select({ role: staffRoles.role })
      .from(staffRoles)
      .where(eq(staffRoles.userId, userId));
    return rows.map((r) => r.role);
  },

  async activeAuthState(db: Reader, userId: string): Promise<{ id: string; roles: StaffRole[] } | null> {
    const [u] = await db
      .select({ id: users.id, suspendedAt: users.suspendedAt })
      .from(users)
      .where(eq(users.id, userId));
    if (!u || u.suspendedAt !== null) return null;
    const roles = await identityRepo.rolesOf(db, userId);
    return { id: u.id, roles };
  },

  async findUser(db: Reader, userId: string) {
    const [row] = await db
      .select({ id: users.id, name: users.name, email: users.email })
      .from(users)
      .where(eq(users.id, userId));
    return row;
  },

  usersByIds: (db: Reader, ids: readonly string[]) =>
    ids.length === 0
      ? Promise.resolve([])
      : db
          .select({ id: users.id, name: users.name, email: users.email })
          .from(users)
          .where(inArray(users.id, [...ids])),

  /** Everyone with at least one staff role, with their roles, ordered by name. */
  async staffDirectory(db: Reader): Promise<{ id: string; name: string; roles: StaffRole[] }[]> {
    const rows = await db
      .select({ id: users.id, name: users.name, role: staffRoles.role })
      .from(staffRoles)
      .innerJoin(users, eq(users.id, staffRoles.userId))
      .orderBy(asc(users.name), asc(staffRoles.role));
    const byId = new Map<string, { id: string; name: string; roles: StaffRole[] }>();
    for (const r of rows) {
      const entry = byId.get(r.id) ?? { id: r.id, name: r.name, roles: [] };
      entry.roles.push(r.role);
      byId.set(r.id, entry);
    }
    return [...byId.values()];
  },

  async listAdminStaff(orm: Orm, query: AdminStaffQuery): Promise<AdminStaffRecord[]> {
    const search = query.q?.trim().toLowerCase();
    const roleFilter = query.role;
    const statusFilter = query.status;

    const rows = await orm.$client<
      {
        id: string;
        name: string;
        email: string;
        suspended_at: Date | null;
        suspended_reason: string | null;
        created_at: Date;
        roles: StaffRole[];
        active_sessions: number;
        last_sign_in_at: Date | null;
      }[]
    >`
      SELECT
        u.id,
        u.name,
        u.email,
        u.suspended_at,
        u.suspended_reason,
        u.created_at,
        COALESCE(array_agg(DISTINCT sr.role ORDER BY sr.role) FILTER (WHERE sr.role IS NOT NULL), '{}') AS roles,
        (SELECT COUNT(*)::int FROM sessions s WHERE s.user_id = u.id AND s.expires_at > now()) AS active_sessions,
        (SELECT MAX(al.at) FROM audit_log al WHERE al.actor_user_id = u.id AND al.action = 'auth.sign_in') AS last_sign_in_at
      FROM users u
      INNER JOIN staff_roles sr ON sr.user_id = u.id
      GROUP BY u.id
      ORDER BY u.created_at DESC, u.name ASC
    `;

    return rows
      .map(
        (r): AdminStaffRecord => ({
          id: r.id,
          name: r.name,
          email: r.email,
          roles: toRolesArray(r.roles),
          suspendedAt: isoOrNull(r.suspended_at),
          suspendedReason: r.suspended_reason,
          activeSessions: Number(r.active_sessions),
          createdAt: toIso(r.created_at),
          lastSignInAt: isoOrNull(r.last_sign_in_at),
        }),
      )
      .filter((r) => {
        if (search && !`${r.name} ${r.email}`.toLowerCase().includes(search)) return false;
        if (roleFilter && !r.roles.includes(roleFilter)) return false;
        if (statusFilter === "active" && r.suspendedAt !== null) return false;
        if (statusFilter === "suspended" && r.suspendedAt === null) return false;
        return true;
      });
  },

  async findAdminStaffById(orm: Orm, userId: string): Promise<AdminStaffRecord | null> {
    const all = await identityRepo.listAdminStaff(orm, {});
    return all.find((r) => r.id === userId) ?? null;
  },

  async countOtherActiveOwners(tx: Tx, excludeUserId: string): Promise<number> {
    const rows = await tx
      .select({ count: sql<number>`count(distinct ${staffRoles.userId})::int` })
      .from(staffRoles)
      .innerJoin(users, eq(users.id, staffRoles.userId))
      .where(
        and(
          eq(staffRoles.role, "owner"),
          isNull(users.suspendedAt),
          sql`${staffRoles.userId} <> ${excludeUserId}`,
        ),
      );
    return Number(rows[0]?.count ?? 0);
  },

  async deleteUserSessions(tx: Tx, userId: string): Promise<number> {
    const deleted = await tx
      .delete(sessions)
      .where(eq(sessions.userId, userId))
      .returning({ id: sessions.id });
    return deleted.length;
  },

  async listLearners(orm: Orm, query: LearnerQuery): Promise<LearnerListResponse> {
    const search = query.q?.trim().toLowerCase() ?? "";
    const hasSearch = search.length > 0;
    const likePattern = `%${search}%`;
    const hasGrade = query.grade !== undefined;
    const gradeVal = query.grade ?? 0;

    const rows = await orm.$client<
      {
        id: string;
        name: string;
        email: string;
        created_at: Date;
        grade: number | null;
        school_name: string | null;
        preferred_locale: "ne" | "en" | null;
        birth_year: number | null;
        has_parental_consent: boolean;
        session_count: number;
        responses_count: number;
        accuracy_pct: number | null;
        last_active_at: Date | null;
      }[]
    >`
      SELECT
        u.id,
        u.name,
        u.email,
        u.created_at,
        p.grade,
        p.school_name,
        p.preferred_locale,
        p.birth_year,
        EXISTS (
          SELECT 1 FROM consents c
          WHERE c.user_id = u.id AND c.kind = 'parental' AND c.revoked_at IS NULL
        ) AS has_parental_consent,
        COALESCE((SELECT COUNT(*)::int FROM learner_sessions ls WHERE ls.user_id = u.id), 0) AS session_count,
        COALESCE((
          SELECT COUNT(*)::int FROM learner_responses lr
          INNER JOIN learner_sessions ls ON ls.id = lr.session_id
          WHERE ls.user_id = u.id
        ), 0) AS responses_count,
        (
          SELECT CASE WHEN SUM(lr.max_score_x2) > 0
            THEN ROUND(SUM(lr.score_x2)::numeric * 100 / SUM(lr.max_score_x2))::int
            ELSE NULL END
          FROM learner_responses lr
          INNER JOIN learner_sessions ls ON ls.id = lr.session_id
          WHERE ls.user_id = u.id
        ) AS accuracy_pct,
        (
          SELECT MAX(COALESCE(ls.finished_at, ls.started_at))
          FROM learner_sessions ls
          WHERE ls.user_id = u.id
        ) AS last_active_at
      FROM users u
      LEFT JOIN profiles p ON p.user_id = u.id
      WHERE NOT EXISTS (SELECT 1 FROM staff_roles sr WHERE sr.user_id = u.id)
        AND (${!hasSearch} OR lower(u.name) LIKE ${likePattern} OR lower(u.email) LIKE ${likePattern} OR lower(COALESCE(p.school_name, '')) LIKE ${likePattern})
        AND (${!hasGrade} OR p.grade = ${gradeVal})
      ORDER BY last_active_at DESC NULLS LAST, u.created_at DESC
    `;

    const total = rows.length;
    const sliced = rows.slice(query.offset, query.offset + query.limit).map(
      (r): LearnerRecord => ({
        id: r.id,
        name: r.name,
        email: r.email,
        grade: r.grade,
        schoolName: r.school_name,
        preferredLocale: r.preferred_locale ?? "ne",
        birthYear: r.birth_year,
        requiresParentalConsent: needsParentalConsent(r.birth_year),
        hasParentalConsent: Boolean(r.has_parental_consent),
        sessionCount: Number(r.session_count),
        responsesCount: Number(r.responses_count),
        accuracyPct: r.accuracy_pct === null ? null : Number(r.accuracy_pct),
        lastActiveAt: isoOrNull(r.last_active_at),
        createdAt: toIso(r.created_at),
      }),
    );

    return { items: sliced, total };
  },

  /** The learner's own profile page (D-136): who they are, how they sign in, and where they study. */
  async learnerProfile(db: Reader, userId: string): Promise<LearnerProfile | undefined> {
    const [row] = await db
      .select({
        name: users.name,
        email: users.email,
        emailVerified: users.emailVerified,
        phoneNumber: users.phoneNumber,
        createdAt: users.createdAt,
        schoolName: profiles.schoolName,
        districtCode: profiles.districtCode,
      })
      .from(users)
      .leftJoin(profiles, eq(profiles.userId, users.id))
      .where(eq(users.id, userId));
    if (!row) return undefined;
    const providers = await db
      .select({ providerId: accounts.providerId })
      .from(accounts)
      .where(eq(accounts.userId, userId));
    const methods = new Set<SignInMethod>();
    for (const { providerId } of providers) {
      if (providerId === "credential") methods.add("password");
      else if (providerId === "google") methods.add("google");
    }
    return {
      name: row.name,
      email: row.email,
      emailVerified: row.emailVerified,
      phoneNumber: row.phoneNumber,
      memberSince: row.createdAt.toISOString(),
      schoolName: row.schoolName ?? null,
      districtCode: row.districtCode ?? null,
      signInMethods: (["password", "google"] as const).filter((m) => methods.has(m)),
    };
  },

  /** Writes only the fields given; the phone number arrives already normalised. */
  async updateLearnerProfile(tx: Tx, userId: string, changes: UpdateLearnerProfileRequest): Promise<void> {
    const now = new Date();
    const userSet: Partial<typeof users.$inferInsert> = {};
    if (changes.name !== undefined) userSet.name = changes.name;
    if (changes.phoneNumber !== undefined) {
      userSet.phoneNumber = changes.phoneNumber;
      // A changed number is not a confirmed one.
      userSet.phoneNumberVerified = false;
    }
    if (Object.keys(userSet).length > 0) {
      await tx
        .update(users)
        .set({ ...userSet, updatedAt: now })
        .where(eq(users.id, userId));
    }
    const profileSet: Partial<typeof profiles.$inferInsert> = {};
    if (changes.schoolName !== undefined) profileSet.schoolName = changes.schoolName;
    if (changes.districtCode !== undefined) profileSet.districtCode = changes.districtCode;
    if (Object.keys(profileSet).length > 0) {
      await tx
        .insert(profiles)
        .values({ userId, ...profileSet })
        .onConflictDoUpdate({ target: profiles.userId, set: { ...profileSet, updatedAt: now } });
    }
  },

  /** The account, profile and full consent history (revoked ones included) for a data export. */
  async accountRecord(db: Reader, userId: string) {
    const [user] = await db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
        phoneNumber: users.phoneNumber,
        createdAt: users.createdAt,
      })
      .from(users)
      .where(eq(users.id, userId));
    if (!user) return undefined;
    const [profile] = await db
      .select({
        preferredLocale: profiles.preferredLocale,
        grade: profiles.grade,
        schoolName: profiles.schoolName,
        districtCode: profiles.districtCode,
        birthYear: profiles.birthYear,
      })
      .from(profiles)
      .where(eq(profiles.userId, userId));
    const consentRows = await db
      .select()
      .from(consents)
      .where(eq(consents.userId, userId))
      .orderBy(asc(consents.grantedAt));
    return { user, profile: profile ?? null, consents: consentRows.map(toConsentRecord) };
  },

  async getConsentState(
    db: Reader,
    userId: string,
  ): Promise<{ birthYear: number | null; activeConsents: ConsentRecord[] }> {
    const [profile] = await db
      .select({ birthYear: profiles.birthYear })
      .from(profiles)
      .where(eq(profiles.userId, userId));

    const rows = await db
      .select()
      .from(consents)
      .where(and(eq(consents.userId, userId), isNull(consents.revokedAt)))
      .orderBy(desc(consents.grantedAt));

    return {
      birthYear: profile?.birthYear ?? null,
      activeConsents: rows.map(toConsentRecord),
    };
  },

  async insertConsent(tx: Tx, userId: string, input: RecordConsentRequest): Promise<ConsentRecord> {
    if (input.birthYear !== undefined) {
      await tx
        .insert(profiles)
        .values({ userId, birthYear: input.birthYear })
        .onConflictDoUpdate({
          target: profiles.userId,
          // A birth year, once given, is never changed from the learner's own session: otherwise a child
          // could re-declare an adult age to get around guardian consent (D-057). Support can correct it.
          set: {
            birthYear: sql`coalesce(${profiles.birthYear}, excluded.birth_year)`,
            updatedAt: new Date(),
          },
        });
    }
    const [row] = await tx
      .insert(consents)
      .values({
        userId,
        kind: input.kind,
        version: input.version,
        grantedBy: input.grantedBy,
      })
      .returning();
    if (!row) throw new Error("consent insert returned no row");
    return toConsentRecord(row);
  },

  async revokeConsent(tx: Tx, userId: string, consentId: string): Promise<ConsentRecord | undefined> {
    const [row] = await tx
      .update(consents)
      .set({ revokedAt: new Date() })
      .where(and(eq(consents.id, consentId), eq(consents.userId, userId), isNull(consents.revokedAt)))
      .returning();
    return row ? toConsentRecord(row) : undefined;
  },
};
