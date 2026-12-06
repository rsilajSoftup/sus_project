import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-24">
      <h1 className="font-display text-5xl text-navy">That vehicle is not listed.</h1>
      <Link href="/vehicles" className="mt-6 inline-block text-teal-mid underline underline-offset-4">
        Back to the catalogue
      </Link>
    </main>
  );
}
