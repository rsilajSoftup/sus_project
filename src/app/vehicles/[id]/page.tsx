import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { BookingPanel } from "@/components/booking-panel";
import { formatEuro, getVehicle, vehicles } from "@/lib/vehicles";

export function generateStaticParams() {
  return vehicles.map((vehicle) => ({ id: vehicle.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const vehicle = getVehicle(id);
  return { title: vehicle?.name ?? "Vehicle" };
}

export default function VehiclePage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense
      fallback={<main className="mx-auto max-w-6xl px-5 py-16 text-sm text-muted">Loading the vehicle…</main>}
    >
      <VehicleDetails params={params} />
    </Suspense>
  );
}

async function VehicleDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const vehicle = getVehicle(id);
  if (!vehicle) notFound();

  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-5 py-12 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-teal-mid">
          {vehicle.type} · {vehicle.distanceM} m from you
        </p>
        <h1 className="mt-3 font-display text-5xl text-navy">{vehicle.name}</h1>
        <p className="mt-4 text-sm leading-7 text-ink">{vehicle.blurb}</p>
        <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
          {[
            ["Owner", vehicle.owner],
            ["Home spot", vehicle.spot],
            ["Price", `${formatEuro(vehicle.pricePerHour)} / hour`],
            ["Radius", `${vehicle.radiusM} m`],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-white p-4 ring-1 ring-line">
              <dt className="text-xs uppercase tracking-[0.14em] text-muted">{label}</dt>
              <dd className="mt-1 text-navy">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-[2rem] bg-teal-deep">
          <div className="absolute inset-8 rounded-full border border-dashed border-cream/40" />
          <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
          <p className="absolute bottom-5 left-5 right-5 text-sm leading-6 text-cream/85">
            Pick-up and return anywhere inside this circle. A rental can be ended only inside the zone. Indoor
            garages have weak GPS, so the prototype also tests the last good position, a Bluetooth beacon, and the
            phone’s position at check-out.
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {vehicle.electric ? <span className="rounded-full bg-gold px-3 py-1 text-xs text-navy">Electric</span> : null}
          {vehicle.efficient ? (
            <span className="rounded-full bg-gold px-3 py-1 text-xs text-navy">Marked efficient</span>
          ) : null}
          <span className="rounded-full bg-white px-3 py-1 text-xs text-ink ring-1 ring-line">
            {vehicle.needsLicence ? "Licence check required" : "No driving licence"}
          </span>
        </div>
      </div>
      <BookingPanel vehicle={vehicle} />
    </main>
  );
}
