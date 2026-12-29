"use server";

import { z } from "zod";

const UpdateProfileSchema = z.object({
  userName: z.string().min(2, "Name must be at least 2 characters").max(50),
  email: z.string().email("Invalid email address"),
});

export type UpdateProfileInput = z.infer<typeof UpdateProfileSchema>;

export interface UpdateProfileResult {
  success: boolean;
  message?: string;
  errors?: Record<string, string[]>;
}

export async function updateProfile(
  input: UpdateProfileInput
): Promise<UpdateProfileResult> {
  try {
    const validation = UpdateProfileSchema.safeParse(input);

    if (!validation.success) {
      return {
        success: false,
        errors: validation.error.flatten().fieldErrors,
      };
    }

    // Simulate database update
    console.log("Updating profile:", validation.data);

    return {
      success: true,
      message: "Profile updated successfully!",
    };
  } catch (error) {
    return {
      success: false,
      message: "Failed to update profile",
    };
  }
}
