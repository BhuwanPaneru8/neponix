import { StaffMe, StaffMember } from "@elearning/contracts";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod";
import type { Database } from "../../db/client.js";
import { ANY_STAFF, type AuthResolver, requireStaff } from "../../lib/auth.js";
import { notFound } from "../../lib/errors.js";
import { identityRepo } from "./repo.js";
import type { IdentityService } from "./service.js";

const tags = ["studio: identity"];

/** Studio identity routes, mounted under /v1/studio. */
export function identityRoutes(
  db: Database,
  identity: IdentityService,
  auth: AuthResolver,
): FastifyPluginAsyncZod {
  return async (app) => {
    const staff = { preHandler: requireStaff(auth, ANY_STAFF) };

    app.get("/me", { ...staff, schema: { tags, response: { 200: StaffMe } } }, async (request) => {
      const user = request.user;
      const row = user ? await identityRepo.findUser(db.orm, user.id) : undefined;
      if (!user || !row) throw notFound("User");
      return { ...row, roles: [...user.roles] };
    });

    /** Names and roles of staff, so the Studio can show who wrote or reviewed what. */
    app.get("/staff", { ...staff, schema: { tags, response: { 200: z.array(StaffMember) } } }, () =>
      identity.staffDirectory(),
    );
  };
}
