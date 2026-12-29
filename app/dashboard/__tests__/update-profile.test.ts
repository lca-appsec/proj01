import { updateProfile } from "../_actions/update-profile";

describe("updateProfile Server Action", () => {
  it("successfully updates profile with valid data", async () => {
    const result = await updateProfile({
      userName: "Jane Doe",
      email: "jane@example.com",
    });

    expect(result.success).toBe(true);
    expect(result.message).toBe("Profile updated successfully!");
    expect(result.errors).toBeUndefined();
  });

  it("returns validation errors for short name", async () => {
    const result = await updateProfile({
      userName: "J",
      email: "jane@example.com",
    });

    expect(result.success).toBe(false);
    expect(result.errors).toBeDefined();
    expect(result.errors?.userName).toBeDefined();
    expect(result.errors?.userName?.[0]).toContain("at least 2 characters");
  });

  it("returns validation errors for invalid email", async () => {
    const result = await updateProfile({
      userName: "Jane Doe",
      email: "invalid-email",
    });

    expect(result.success).toBe(false);
    expect(result.errors).toBeDefined();
    expect(result.errors?.email).toBeDefined();
    expect(result.errors?.email?.[0]).toContain("Invalid email");
  });

  it("returns validation errors for name exceeding max length", async () => {
    const longName = "A".repeat(51);
    const result = await updateProfile({
      userName: longName,
      email: "jane@example.com",
    });

    expect(result.success).toBe(false);
    expect(result.errors).toBeDefined();
    expect(result.errors?.userName).toBeDefined();
  });
});
