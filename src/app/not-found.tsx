import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="font-heading text-3xl font-extrabold text-navy">Page not found</h1>
      <p className="mt-3 text-muted">That demonstration page is not part of this seven-page concept.</p>
      <Link
        href="/"
        className="tap-target mt-6 inline-flex items-center justify-center rounded-xl bg-cta px-5 py-3 font-bold text-white"
      >
        Back to home
      </Link>
    </section>
  );
}
