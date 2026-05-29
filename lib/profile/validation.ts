import { z } from "zod";

export const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  dob: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)"),
  gender: z.enum(["male", "female", "other"]),
  address: z.string().nullable().or(z.literal("")),
  emergencyContactName: z.string().nullable().or(z.literal("")),
  emergencyContactPhone: z
    .string()
    .nullable()
    .or(z.literal(""))
    .refine((val) => !val || /^\+?[\d\s-]{8,}$/.test(val), {
      message: "Invalid phone number",
    }),
  bloodType: z
    .enum(["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"])
    .nullable()
    .or(z.literal("")),
  allergies: z.string().nullable().or(z.literal("")),
});

export type ProfileFormData = z.infer<typeof profileSchema>;