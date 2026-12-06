import type { Metadata } from "next";
import { ImpactLog } from "@/components/impact-log";

export const metadata: Metadata = {
  title: "Impact",
  description: "How the pilot estimates net emissions, and the answers collected at return.",
};

const layers = [
  {
    name: "Direct",
    ecological: "Idle vehicles used for more hours. Some trips replace a rental or a taxi.",
    economic: "Owners earn. Renters pay less than a company day rate.",
    social: "A household that does not want a car can still reach one.",
  },
  {
    name: "Indirect",
    ecological: "A car-free household stays car-free, and fewer second cars are bought.",
    economic: "Owners cover part of a fixed cost. Installation and support are local work.",
    social: "Neighbours have a reason to trust each other.",
  },
  {
    name: "Structural",
    ecological: "The norm shifts from owning a vehicle to using one.",
    economic: "Another housing company can copy the model without a new fleet.",
    social: "The community starts to work as a small mobility hub.",
  },
];

export default function ImpactPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <p className="text-xs uppercase tracking-[0.16em] text-teal-mid">Sustainability</p>
      <h1 className="mt-3 max-w-3xl font-display text-5xl text-navy">The ecological result depends on the design.</h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-ink">
        Studies of car sharing mostly look at people who give up a car. Here the owners keep theirs. The benefit
        shows up only if renters stay car-free, and if the service does not pull public-transport users into more
        driving. A life-cycle study found member emission cuts of only 3–18% once rebound is included.
      </p>

      <section className="mt-10 rounded-3xl bg-navy p-6 text-cream">
        <p className="text-xs uppercase tracking-[0.16em] text-gold">Net effect</p>
        <p className="mt-3 font-display text-3xl sm:text-4xl">
          E<sub>net</sub> = Σ (E<sub>alternative</sub> − E<sub>trip</sub>) − E<sub>devices</sub>
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-cream/80">
          E<sub>alternative</sub> comes from the return question: rental car, taxi, public transport, bicycle, no
          trip, or a car the renter would have bought. E<sub>trip</sub> is the shared trip. E<sub>devices</sub> is
          the footprint of the IoT kits, including a power draw the prototype measures. A device at 1 W continuously
          is about 8.8 kWh a year, and that figure is an assumption until it is measured.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-3xl text-navy">Answers from this browser</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          The pilot target is that at least 30% of trips replace a rental car, a taxi, or a purchase, and that a
          before-and-after survey shows no shift from public transport to the car.
        </p>
        <div className="mt-5">
          <ImpactLog />
        </div>
      </section>

      <section className="mt-12 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="text-xs uppercase tracking-[0.14em] text-muted">
              <th className="px-3 py-2 font-medium" />
              <th className="px-3 py-2 font-medium">Ecological</th>
              <th className="px-3 py-2 font-medium">Economic</th>
              <th className="px-3 py-2 font-medium">Social</th>
            </tr>
          </thead>
          <tbody>
            {layers.map((layer) => (
              <tr key={layer.name} className="border-t border-line align-top">
                <th className="px-3 py-4 font-display text-xl font-medium text-navy">{layer.name}</th>
                <td className="px-3 py-4 leading-6">{layer.ecological}</td>
                <td className="px-3 py-4 leading-6">{layer.economic}</td>
                <td className="px-3 py-4 leading-6">{layer.social}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl bg-cream-deep p-6">
          <h2 className="font-display text-2xl text-navy">Rebound, named rather than hidden</h2>
          <ul className="mt-3 space-y-2 text-sm leading-6">
            <li>Easy access can move a public-transport trip into a car. The booking screen shows the alternative.</li>
            <li>Money saved can be spent on something more harmful. That is a limit of the claim, not avoided emissions.</li>
            <li>More use shortens a vehicle’s life. The pilot records mileage.</li>
            <li>An owner must not buy a car in order to list it.</li>
          </ul>
        </div>
        <div className="rounded-3xl bg-white p-6 ring-1 ring-line">
          <h2 className="font-display text-2xl text-navy">Different from a rental company</h2>
          <p className="mt-3 text-sm leading-6 text-ink">
            GoMore already offers peer-to-peer rental in Finland, with cover up to €100,000 per listed car. Neighbour
            Wheels is not a claim to be first. The differences to test are a start inside one building, a keyless
            owner-installed kit, several vehicle types, and a small fee.
          </p>
        </div>
      </section>
    </main>
  );
}
