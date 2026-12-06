import type { Metadata } from "next";
import { VehicleBrowser } from "@/components/vehicle-browser";
import { community, vehicles } from "@/lib/vehicles";

export const metadata: Metadata = {
  title: "Vehicles",
  description: "Nearest idle vehicles inside one housing community.",
};

export default function VehiclesPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <p className="text-xs uppercase tracking-[0.16em] text-teal-mid">{community.name}</p>
      <h1 className="mt-3 font-display text-5xl text-navy">Nearest vehicles</h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-ink">
        Cars first, then a cargo bike, a trailer, a van and a boat. Electric and efficient vehicles are marked. Vans
        and boats are listed as idle assets, with their own checklists, not as low-emission choices.
      </p>
      <div className="mt-8">
        <VehicleBrowser vehicles={vehicles} />
      </div>
    </main>
  );
}
