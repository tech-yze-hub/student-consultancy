import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { ContactForm } from "@/components/forms/ContactForm";
import { CostCalculator } from "@/components/cost-calculator/CostCalculator";
import { courses } from "@/data/courses";
import { consultationSchema } from "@/lib/validation/inquiry";

afterEach(cleanup);

const valid = {
  fullName: "Test Person",
  email: "test@example.com",
  phone: "+880 1700 000000",
  qualification: "HSC",
  university: "",
  course: "",
  studyLevel: "Undergraduate",
  intake: "September",
  budget: "",
  message: "",
  consent: true,
};

describe("consultation validation", () => {
  it("accepts a complete inquiry", () => {
    expect(consultationSchema.safeParse(valid).success).toBe(true);
  });
  it.each([
    ["email", "not-an-email"],
    ["phone", "abc"],
    ["consent", false],
    ["fullName", " "],
  ])("rejects an invalid %s", (field, value) => {
    expect(consultationSchema.safeParse({ ...valid, [field]: value }).success).toBe(false);
  });
});

describe("ContactForm", () => {
  it("shows errors, then reports a demo submission", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.click(screen.getByRole("button", { name: /send message/i }));
    expect(await screen.findByText("Enter your full name.")).toBeTruthy();

    await user.type(screen.getByLabelText("Full name"), "Test Person");
    await user.type(screen.getByLabelText("Email address"), "test@example.com");
    await user.type(screen.getByLabelText("Message"), "I would like some advice.");
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: /send message/i }));
    await waitFor(() => expect(screen.getByText(/nothing was sent or saved/i)).toBeTruthy(), {
      timeout: 3000,
    });
  });
});

describe("CostCalculator", () => {
  it("switches currency and resets", async () => {
    const user = userEvent.setup();
    render(
      <CostCalculator
        universities={[{ id: courses[0]!.universityId, name: "University" }]}
        courses={courses}
      />,
    );
    const living = screen.getByLabelText(/accommodation per month/i) as HTMLInputElement;
    await user.clear(living);
    await user.type(living, "500");
    await user.click(screen.getByLabelText("BDT"));
    expect(screen.getAllByText(/BDT [\d,]+/).length).toBeGreaterThan(0);
    await user.click(screen.getByRole("button", { name: "Reset calculator" }));
    expect((screen.getByLabelText(/accommodation per month/i) as HTMLInputElement).value).toBe(
      "300",
    );
  });
});
