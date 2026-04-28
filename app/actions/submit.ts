"use server";

import { redirect } from "next/navigation";

export type SubmitState = {
  error: string | null;
};

export const initialSubmitState: SubmitState = { error: null };

function field(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function submitRegistration(
  _prev: SubmitState,
  formData: FormData
): Promise<SubmitState> {
  const data = {
    fullName: field(formData, "fullName"),
    linkedin: field(formData, "linkedin"),
    persona: field(formData, "persona"),
    referral: field(formData, "referral"),
    answer: field(formData, "answer"),
    submittedAt: new Date().toISOString(),
  };

  if (
    !data.fullName ||
    !data.linkedin ||
    !data.persona ||
    !data.referral ||
    !data.answer
  ) {
    return { error: "Please complete every field before submitting." };
  }

  const url = process.env.GOOGLE_SCRIPT_URL;
  if (!url) {
    console.error("GOOGLE_SCRIPT_URL is not configured.");
    return { error: "The application is temporarily unavailable. Please try again later." };
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Submission failed with status ${response.status}`);
    }
  } catch (error) {
    console.error("Registration submission failed:", error);
    return { error: "Something went wrong. Please try again." };
  }

  redirect("/register/success");
}
