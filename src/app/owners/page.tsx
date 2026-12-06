import type { Metadata } from "next";
import Link from "next/link";
import { feeRate, formatEuro, grocery, roundEuro } from "@/lib/vehicles";

export const metadata: Metadata = {
  title: "Owners",
  description: "What a vehicle owner earns, and a sample payout dashboard.",
};

const trips = [
  { when: "2 Dec", vehicle: "Corolla Hybrid", hours: 4, gross: 25 },
  { when: "18 Nov", vehicle: "Corolla Hybrid", hours: 4, gross: 25 },
  { when: "9 Nov", vehicle: "Trailer", hours: 4, gross: 16 },
  { when: "26 Oct", vehicle: "Corolla Hybrid", hours: 3, gross: 18.75 },
];

export default function OwnersPage() {
  const rows = trips.map((trip) => {
    const owner = roundEuro(trip.gross * (1 - feeRate));
    return { ...trip, owner, fee: roundEuro(trip.gross - owner) };
  });
  const gross = roundEuro(rows.reduce((sum, trip) => sum + trip.gross, 0));
  const fee = roundEuro(rows.reduce((sum, trip) => sum + trip.fee, 0));
  const net = roundEuro(rows.reduce((sum, trip) => sum + trip.owner, 0));
  const exampleNet = grocery.neighbourPrice * (1 - feeRate);
  const year = exampleNet * grocery.tripsPerYear;

  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <p className="text-xs uppercase tracking-[0.16em] text-teal-mid">For owners</p>
      <h1 className="mt-3 max-w-3xl font-display text-5xl text-navy">Earn from a car that is already paid for.</h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-ink">
        Listing is free. The owner sets the price and the hours, and keeps control of both. A certified IoT kit
        unlocks the vehicle, so there is no key handover. The platform keeps {Math.round(feeRate * 100)}% and the
        owner reports the rental income.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[
          [formatEuro(gross), "Gross this sample month"],
          [formatEuro(fee), "Platform fee"],
          [formatEuro(net), "Payout to the owner"],
        ].map(([value, label]) => (
          <div key={label} className="rounded-3xl bg-white p-5 ring-1 ring-line">
            <p className="font-display text-4xl text-navy">{value}</p>
            <p className="mt-2 text-sm text-muted">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 overflow-x-auto rounded-3xl ring-1 ring-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-cream-deep text-navy">
            <tr>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Vehicle</th>
              <th className="px-4 py-3 font-medium">Hours</th>
              <th className="px-4 py-3 font-medium">Gross</th>
              <th className="px-4 py-3 font-medium">To owner</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {rows.map((trip) => (
              <tr key={trip.when} className="border-t border-line">
                <td className="px-4 py-3">{trip.when}</td>
                <td className="px-4 py-3">{trip.vehicle}</td>
                <td className="px-4 py-3">{trip.hours}</td>
                <td className="px-4 py-3">{formatEuro(trip.gross)}</td>
                <td className="px-4 py-3">{formatEuro(trip.owner)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-muted">
        Sample figures for the prototype dashboard, using the same prices as the catalogue. One regular renter on the
        grocery trip would be about {formatEuro(year)} a year ({grocery.tripsPerYear} × {formatEuro(exampleNet)}).
      </p>

      <section className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl bg-teal-deep p-6 text-cream">
          <h2 className="font-display text-3xl">What the owner still decides</h2>
          <ul className="mt-4 space-y-2 text-sm leading-6 text-cream/85">
            <li>Price and which hours are open.</li>
            <li>The acceptance radius, inside the platform’s limits. Planning default: 200 m.</li>
            <li>Consent, in writing, before a qualified installer fits the device.</li>
            <li>The device must not touch safety-critical systems, and it must not drain the battery.</li>
          </ul>
        </div>
        <div className="rounded-3xl bg-white p-6 ring-1 ring-line">
          <h2 className="font-display text-3xl text-navy">What the platform does not do</h2>
          <ul className="mt-4 space-y-2 text-sm leading-6 text-ink">
            <li>It does not buy the cars. Individuals keep them.</li>
            <li>It does not hold the rental money. The payment provider splits the payout.</li>
            <li>It does not track the car outside a booking, apart from a heartbeat and tamper alerts.</li>
            <li>It is not a way to buy a car in order to rent it out. Existing vehicles only.</li>
          </ul>
          <Link href="/vehicles/corolla" className="mt-6 inline-block text-sm text-teal-mid underline underline-offset-4">
            Try the renter side of the same car
          </Link>
        </div>
      </section>
    </main>
  );
}
