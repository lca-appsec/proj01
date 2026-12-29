import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ProfileForm } from "../_components/profile-form";

// Mock the server action
jest.mock("../_actions/update-profile", () => ({
  updateProfile: jest.fn(),
}));

import { updateProfile } from "../_actions/update-profile";

describe("ProfileForm", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders form with initial values", () => {
    render(
      <ProfileForm
        initialUserName="John Doe"
        initialEmail="john@example.com"
      />
    );

    const nameInput = screen.getByDisplayValue("John Doe") as HTMLInputElement;
    const emailInput = screen.getByDisplayValue(
      "john@example.com"
    ) as HTMLInputElement;

    expect(nameInput.value).toBe("John Doe");
    expect(emailInput.value).toBe("john@example.com");
  });

  it("renders with both input fields", () => {
    render(
      <ProfileForm
        initialUserName="John Doe"
        initialEmail="john@example.com"
      />
    );

    const nameInput = screen.getByPlaceholderText(
      "Enter your name"
    ) as HTMLInputElement;
    const emailInput = screen.getByPlaceholderText(
      "Enter your email"
    ) as HTMLInputElement;

    expect(nameInput).toBeDefined();
    expect(emailInput).toBeDefined();
  });

  it("submits form with valid data", async () => {
    (updateProfile as jest.Mock).mockResolvedValueOnce({
      success: true,
      message: "Profile updated successfully!",
    });

    render(
      <ProfileForm
        initialUserName="John Doe"
        initialEmail="john@example.com"
      />
    );

    const nameInput = screen.getByPlaceholderText(
      "Enter your name"
    ) as HTMLInputElement;
    const emailInput = screen.getByPlaceholderText(
      "Enter your email"
    ) as HTMLInputElement;
    const submitButton = screen.getByRole("button", { name: /save changes/i });

    fireEvent.change(nameInput, { target: { value: "Jane Doe" } });
    fireEvent.change(emailInput, { target: { value: "jane@example.com" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(updateProfile).toHaveBeenCalledWith({
        userName: "Jane Doe",
        email: "jane@example.com",
      });
    });

    await waitFor(() => {
      const successElement = screen.getByText("Profile updated successfully!");
      expect(successElement).toBeDefined();
    });
  });

  it("displays error message on submission failure", async () => {
    (updateProfile as jest.Mock).mockResolvedValueOnce({
      success: false,
      message: "Failed to update profile",
    });

    render(
      <ProfileForm
        initialUserName="John Doe"
        initialEmail="john@example.com"
      />
    );

    const submitButton = screen.getByRole("button", { name: /save changes/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      const errorElement = screen.getByText("Failed to update profile");
      expect(errorElement).toBeDefined();
    });
  });
});
