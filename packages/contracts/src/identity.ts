import { z } from "zod";

export const StaffRole = z.enum(["author", "reviewer", "academic_admin", "support", "owner"]);
export type StaffRole = z.infer<typeof StaffRole>;

/** The signed-in staff member, as shown in the Studio. */
export const StaffMe = z.object({
  id: z.uuid(),
  name: z.string(),
  email: z.string(),
  roles: z.array(StaffRole),
});
export type StaffMe = z.infer<typeof StaffMe>;

/** Staff directory entry: enough to show who wrote or reviewed something. */
export const StaffMember = z.object({ id: z.uuid(), name: z.string(), roles: z.array(StaffRole) });
export type StaffMember = z.infer<typeof StaffMember>;
