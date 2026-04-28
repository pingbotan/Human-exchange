"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import {
  initialSubmitState,
  submitRegistration,
} from "../actions/submit";
import { FormInput } from "../../components/FormInput";
import { SelectInput } from "../../components/SelectInput";

const PERSONA_OPTIONS = [
  "Founder / Entrepreneur",
  "Family Business Successor",
  "Creative Leader",
  "Investor",
  "Operator / Senior Executive",
] as const;

const PROVOCATION =
  "What is one belief you hold about business or leadership that most people in your circle would disagree with?";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-white text-black font-medium py-3 rounded-full hover:bg-zinc-200 transition-all active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
    >
      {pending ? "Submitting..." : "Apply to Join"}
    </button>
  );
}

export default function RegisterPage() {
  const [state, formAction] = useActionState(
    submitRegistration,
    initialSubmitState
  );

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col px-6 py-16 sm:py-24">
      <header className="mb-12">
        <h1 className="font-serif text-3xl tracking-tight text-zinc-100 sm:text-4xl">
          The Human Exchange
        </h1>
        <div className="mt-3 text-zinc-500">—</div>
        <p className="mt-3 text-sm uppercase tracking-[0.18em] text-zinc-400">
          Southern Ridges · 06:30 · Saturday Morning
        </p>
        <div className="mt-8 space-y-4 text-zinc-300 leading-relaxed">
          <p>
            This is a small, curated group. We move, we think, we talk.
            <br />
            No agenda. No decks. No small talk.
          </p>
          <p className="text-zinc-500">Applications are reviewed personally.</p>
        </div>
      </header>

      <form action={formAction} className="space-y-6" noValidate>
        <FormInput
          label="Full name"
          name="fullName"
          type="text"
          autoComplete="name"
          required
          placeholder="Your full name"
        />

        <FormInput
          label="LinkedIn"
          name="linkedin"
          type="url"
          inputMode="url"
          autoComplete="url"
          required
          placeholder="https://linkedin.com/in/..."
        />

        <SelectInput
          label="Primary focus"
          name="persona"
          options={PERSONA_OPTIONS}
          required
          placeholder="Select one"
        />

        <FormInput
          label="How did you hear about this?"
          name="referral"
          type="text"
          required
          placeholder="A name, a publication, a conversation"
        />

        <FormInput
          label="The Provocation"
          name="answer"
          multiline
          rows={6}
          required
          hint={PROVOCATION + " 3–5 sentences."}
          placeholder="Write candidly."
        />

        {state.error && (
          <p
            role="alert"
            className="rounded-md border border-red-900/60 bg-red-950/40 px-4 py-3 text-sm text-red-200"
          >
            {state.error}
          </p>
        )}

        <div className="pt-2">
          <SubmitButton />
        </div>

        <p className="pt-4 text-center text-xs text-zinc-600">
          We read every application. If there&apos;s a fit, you&apos;ll hear from us directly.
        </p>
      </form>
    </main>
  );
}
