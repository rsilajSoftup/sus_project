"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { formatEuro, type Vehicle, type VehicleType } from "@/lib/vehicles";

const types: Array<VehicleType | "All"> = ["All", "Car", "Van", "Bicycle", "Trailer", "Boat"];

export function VehicleBrowser({ vehicles }: { vehicles: Vehicle[] }) {
  const [type, setType] = useState<VehicleType | "All">("All");
  const visible = useMemo(
    () =>
      vehicles
        .filter((vehicle) => type === "All" || vehicle.type === type)
        .slice()
        .sort((a, b) => a.distanceM - b.distanceM),
    [type, vehicles],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {types.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setType(item)}
            className={`rounded-full px-3 py-1.5 text-sm ${
              type === item ? "bg-navy text-cream" : "bg-white text-ink ring-1 ring-line hover:bg-cream-deep"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {visible.map((vehicle) => (
          <li key={vehicle.id}>
            <Link
              href={`/vehicles/${vehicle.id}`}
              className="flex h-full flex-col rounded-3xl bg-white p-5 ring-1 ring-line transition hover:-translate-y-0.5 hover:ring-teal"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-teal-mid">{vehicle.type}</p>
                  <h2 className="mt-1 font-display text-2xl text-navy">{vehicle.name}</h2>
                </div>
                <p className="text-right text-sm text-ink">
                  <span className="block font-medium">{formatEuro(vehicle.pricePerHour)}</span>
                  <span className="text-muted">per hour</span>
                </p>
              </div>
              <p className="mt-3 flex-1 text-sm leading-6 text-muted">{vehicle.blurb}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-cream-deep px-2.5 py-1 text-ink">{vehicle.distanceM} m away</span>
                <span className="rounded-full bg-cream-deep px-2.5 py-1 text-ink">{vehicle.spot}</span>
                {vehicle.electric ? (
                  <span className="rounded-full bg-gold px-2.5 py-1 text-navy">Electric</span>
                ) : null}
                {vehicle.efficient && !vehicle.electric ? (
                  <span className="rounded-full bg-gold px-2.5 py-1 text-navy">Efficient</span>
                ) : null}
                {vehicle.type === "Boat" || vehicle.type === "Van" ? (
                  <span className="rounded-full bg-cream px-2.5 py-1 text-teal-deep ring-1 ring-line">
                    Idle asset, not a green claim
                  </span>
                ) : null}
              </div>
            </Link>
          </li>
        ))}
      </ul>
      {visible.length === 0 ? <p className="mt-6 text-sm text-muted">Nothing in this type yet.</p> : null}
    </div>
  );
}
