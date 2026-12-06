import Link from "next/link";
import { community, feeRate, formatEuro, grocery, vehicles } from "@/lib/vehicles";

const steps = [
  {
    n: "01",
    title: "Verify",
    text: "The renter signs up. For a car or van, the platform checks identity and the driving licence.",
  },
  {
    n: "02",
    title: "Compare",
    text: "The nearest vehicle shows its price, a public-transport alternative and a CO2 note before anyone pays.",
  },
  {
    n: "03",
    title: "Pay and unlock",
    text: "A card payment goes through a provider that splits the owner’s payout and the platform fee. Then the IoT device unlocks.",
  },
  {
    n: "04",
    title: "Return nearby",
    text: "Park anywhere inside the acceptance radius, take photos, and answer one question about what you would have done instead.",
  },
];

const rules = [
  "The main renters are households without a car, not owners shopping for a second car.",
  "The booking screen shows the public-transport alternative and a CO2 estimate.",
  "Every return asks what the renter would have done without the vehicle.",
  "Bikes, e-bikes, trailers and boats are in the catalogue early. Boats and vans are idle-asset cases, not green ones.",
  "Efficient and electric vehicles are marked.",
];

export default function Home() {
  const ownerNet = grocery.neighbourPrice * (1 - feeRate);
  const year = ownerNet * grocery.tripsPerYear;

  return (
    <main>
      <section className="mx-auto grid max-w-6xl items-end gap-10 px-5 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-24">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-teal-mid">
            {community.name} · {community.city}
          </p>
          <h1 className="mt-4 max-w-xl font-display text-5xl leading-[1.05] text-navy sm:text-6xl">
            The car that sits still, shared with the building.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-ink">
            Most private cars are parked almost all of the time. Neighbour Wheels lets an owner rent a lightly used
            vehicle to a neighbour. Pick-up and return happen anywhere inside an agreed radius around home, and the
            lock opens after the card payment succeeds.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/vehicles" className="rounded-full bg-teal px-5 py-2.5 text-sm text-white hover:bg-teal-mid">
              See vehicles nearby
            </Link>
            <Link href="/owners" className="rounded-full bg-white px-5 py-2.5 text-sm text-navy ring-1 ring-line">
              What the owner earns
            </Link>
          </div>
        </div>
        <div className="rounded-[2rem] bg-teal-deep p-6 text-cream">
          <p className="text-xs uppercase tracking-[0.16em] text-gold">Acceptance radius</p>
          <div className="relative mx-auto mt-6 aspect-square max-w-xs">
            <div className="absolute inset-0 rounded-full border border-dashed border-cream/40 bg-teal/20" />
            <div className="absolute inset-[18%] rounded-full border border-cream/20" />
            <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
            <p className="absolute left-1/2 top-[58%] -translate-x-1/2 text-center text-xs text-cream/80">
              Garage B12
              <br />
              default 200 m
            </p>
          </div>
          <p className="mt-4 text-sm leading-6 text-cream/80">
            Not a rental desk across town. The renter picks the car up in the building’s garage and can leave it in
            the garage or the yard.
          </p>
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-px bg-line sm:grid-cols-3">
          {[
            ["About 95%", "of the time, a private car is parked. A Finnish Sitra case puts it at up to 92%."],
            [`${formatEuro(grocery.neighbourPrice)} for 4 hours`, `against a Helsinki company day rate of €${grocery.companyLow}–€${grocery.companyHigh}.`],
            ["10% fee", "The platform is only the medium. The owner keeps the rest and reports the income."],
          ].map(([title, text]) => (
            <div key={title} className="bg-white px-5 py-8">
              <p className="font-display text-3xl text-navy">{title}</p>
              <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-4xl text-navy">How a rental works</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-4">
          {steps.map((step) => (
            <li key={step.n} className="rounded-3xl bg-cream-deep p-5">
              <p className="text-xs tracking-[0.16em] text-teal-mid">{step.n}</p>
              <h3 className="mt-3 font-display text-2xl text-navy">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 pb-16 md:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl text-navy">Company car, or the neighbour’s</h2>
          <p className="mt-4 text-sm leading-7 text-ink">
            A student couple uses public transport for almost everything. Every two weeks they need a car for a big
            shop. Today that is a company rental for the day. With Neighbour Wheels it is a few hours in a car that
            was going to sit in the same garage.
          </p>
        </div>
        <div className="overflow-x-auto rounded-3xl ring-1 ring-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-cream">
              <tr>
                <th className="px-4 py-3 font-medium" />
                <th className="px-4 py-3 font-medium">Company rental</th>
                <th className="px-4 py-3 font-medium">Neighbour</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              <tr className="border-t border-line">
                <th className="px-4 py-3 font-medium text-navy">Price</th>
                <td className="px-4 py-3">€{grocery.companyLow}–€{grocery.companyHigh} per day</td>
                <td className="px-4 py-3">{formatEuro(grocery.neighbourPrice)} for 4 hours</td>
              </tr>
              <tr className="border-t border-line">
                <th className="px-4 py-3 font-medium text-navy">Pick-up</th>
                <td className="px-4 py-3">Office, often across town</td>
                <td className="px-4 py-3">Own building’s garage</td>
              </tr>
              <tr className="border-t border-line">
                <th className="px-4 py-3 font-medium text-navy">Who earns</th>
                <td className="px-4 py-3">The rental company</td>
                <td className="px-4 py-3">{formatEuro(ownerNet)} to the neighbour</td>
              </tr>
            </tbody>
          </table>
          <p className="bg-cream-deep px-4 py-3 text-sm leading-6 text-ink">
            Twenty-six trips a year would be about {formatEuro(year)} for that owner, before tax and the costs they
            can deduct. The emissions of one grocery trip barely change. The benefit is that the couple can stay
            car-free.
          </p>
        </div>
      </section>

      <section className="bg-navy text-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-gold">Conditional on design</p>
            <h2 className="mt-3 font-display text-4xl">Worth building if it uses idle vehicles better, and does not make driving easier.</h2>
          </div>
          <ol className="space-y-4">
            {rules.map((rule, index) => (
              <li key={rule} className="flex gap-4 border-t border-white/10 pt-4 text-sm leading-6 text-cream/85">
                <span className="text-gold">{index + 1}</span>
                <span>{rule}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-4xl text-navy">In the catalogue now</h2>
          <Link href="/vehicles" className="text-sm text-teal-mid underline underline-offset-4">
            Open the full list
          </Link>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          {vehicles.slice(0, 3).map((vehicle) => (
            <li key={vehicle.id}>
              <Link href={`/vehicles/${vehicle.id}`} className="block rounded-3xl bg-white p-5 ring-1 ring-line">
                <p className="text-xs uppercase tracking-[0.16em] text-teal-mid">{vehicle.distanceM} m · {vehicle.type}</p>
                <p className="mt-2 font-display text-2xl text-navy">{vehicle.name}</p>
                <p className="mt-2 text-sm text-muted">{formatEuro(vehicle.pricePerHour)} / hour</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-sm leading-6 text-muted">{community.note}</p>
      </section>
    </main>
  );
}
