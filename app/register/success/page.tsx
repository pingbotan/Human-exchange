import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Application received — The Human Exchange",
  robots: { index: false, follow: false },
};

export default function SuccessPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center justify-center px-6 py-16 text-center">
      <h1 className="font-serif text-3xl tracking-tight text-zinc-100 sm:text-4xl">
        You&apos;re in the queue.
      </h1>

      <div className="mt-10 space-y-4 text-zinc-400 leading-relaxed">
        <p>We read every application.</p>
        <p>If there&apos;s a fit, you&apos;ll hear from us directly.</p>
      </div>

      <p className="mt-12 text-sm tracking-[0.18em] text-zinc-500">— Weeps</p>
    </main>
  );
}
