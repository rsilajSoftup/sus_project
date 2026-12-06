import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-navy text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-2">
        <div>
          <p className="font-display text-2xl">neighbour wheels</p>
          <p className="mt-3 text-sm leading-6 text-cream/75">
            Working title. ICT-based sustainability project, December 2026. Author: Rea. This website is a
            prototype of the flow in the project document, not a live rental service.
          </p>
        </div>
        <div className="text-sm leading-6 text-cream/75">
          <p className="text-xs uppercase tracking-[0.16em] text-gold">Prototype limits</p>
          <p className="mt-3">
            Prices, the 10% fee, the 200 m acceptance radius and the CO2 notes are planning assumptions. Insurance
            and tax rules here are the Finnish ones from the document. This is not legal or insurance advice.
          </p>
          <Link href="/pilot" className="mt-4 inline-block text-cream underline decoration-teal underline-offset-4">
            Facilitator guidelines
          </Link>
        </div>
      </div>
    </footer>
  );
}
