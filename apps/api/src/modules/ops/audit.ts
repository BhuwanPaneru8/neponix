import type { Orm } from "../../db/client.js";
import { auditLog } from "../../db/schema/index.js";

export interface AuditEntry {
  /** Null for system actions (e.g. the staff bootstrap script). */
  actorUserId: string | null;
  action: string;
  targetType: string;
  targetId: string;
  metadata?: Record<string, unknown>;
}

/** Records a staff action in the append-only audit log, inside the caller's transaction (O-04). */
export async function recordAudit(tx: Pick<Orm, "insert">, entry: AuditEntry): Promise<void> {
  await tx.insert(auditLog).values({ ...entry, metadata: entry.metadata ?? {} });
}

/** Records multiple audit entries in a single multi-row insert (e.g. bulk imports). */
export async function recordAuditBatch(
  tx: Pick<Orm, "insert">,
  entries: readonly AuditEntry[],
): Promise<void> {
  if (entries.length === 0) return;
  await tx.insert(auditLog).values(entries.map((entry) => ({ ...entry, metadata: entry.metadata ?? {} })));
}
