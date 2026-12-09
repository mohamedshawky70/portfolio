import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[80svh] flex-col items-center justify-center pt-24 text-center">
      <p className="font-mono text-sm text-muted-foreground">HTTP 404 · Not Found</p>
      <h1 className="mt-4 text-gradient-name font-display text-7xl sm:text-8xl">Lost route</h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        This endpoint doesn&apos;t exist. Let&apos;s get you back to the homepage.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary-strong px-6 py-3 font-semibold text-white shadow-lg shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to home
      </Link>
    </section>
  );
}
