import type { Metadata } from "next";
import { PilotChecklist } from "@/components/pilot-checklist";

export const metadata: Metadata = {
  title: "Pilot",
  description: "Phases, roles and the facilitator checklist for a housing-community pilot.",
};

const phases = [
  {
    name: "0 · Preparation",
    length: "4 weeks",
    text: "Housing-company agreement, insurance, data protection, tax and legal check, device choice.",
    exit: "Insurance and housing-company approval in writing.",
  },
  {
    name: "1 · Prototype",
    length: "6–8 weeks",
    text: "Two or three vehicles, IoT kits, this kind of website, and test rentals with a few volunteers.",
    exit: "20 successful test rentals, no safety incident.",
  },
  {
    name: "2 · Website pilot",
    length: "12 weeks",
    text: "15–20 households, 5–8 vehicles, full booking and payment, identity check, owner and impact dashboards.",
    exit: "The success indicators measured every week.",
  },
  {
    name: "3 · Decision",
    length: "4 weeks",
    text: "Impact calculation, interviews, cost review.",
    exit: "Stop, repeat, or scale.",
  },
];

const indicators = [
  ["Households", "15 or more"],
  ["Vehicles", "5–8"],
  ["Trips in the last month", "30 or more"],
  ["Trips replacing rental, taxi or a purchase", "30% or more"],
  ["Shift from public transport to car", "None"],
  ["On-time returns, inside the radius", "95% or more"],
  ["Damage rate", "Under 5% of trips"],
  ["Thefts and unresolved safety incidents", "Zero"],
  ["Would recommend it", "80% or more"],
];

export default function PilotPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <p className="text-xs uppercase tracking-[0.16em] text-teal-mid">For the facilitator</p>
      <h1 className="mt-3 max-w-3xl font-display text-5xl text-navy">A blueprint one housing community can run.</h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-ink">
        A teacher, lecturer or project coordinator coaches and decides on safety. Owners and renters use the
        platform. Phase 2 does not start until the prototype exit condition is met.
      </p>

      <ol className="mt-10 grid gap-4 md:grid-cols-2">
        {phases.map((phase) => (
          <li key={phase.name} className="rounded-3xl bg-white p-5 ring-1 ring-line">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="font-display text-2xl text-navy">{phase.name}</h2>
              <span className="text-xs uppercase tracking-[0.14em] text-teal-mid">{phase.length}</span>
            </div>
            <p className="mt-3 text-sm leading-6">{phase.text}</p>
            <p className="mt-3 text-sm leading-6 text-muted">Exit: {phase.exit}</p>
          </li>
        ))}
      </ol>

      <section className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="font-display text-3xl text-navy">Before the start</h2>
          <p className="mt-2 text-sm text-muted">Tick these as the facilitator. The list stays in this browser.</p>
          <div className="mt-4">
            <PilotChecklist />
          </div>
        </div>
        <div>
          <h2 className="font-display text-3xl text-navy">Proposed targets</h2>
          <ul className="mt-4 divide-y divide-line rounded-3xl bg-white ring-1 ring-line">
            {indicators.map(([name, target]) => (
              <li key={name} className="flex items-start justify-between gap-4 px-4 py-3 text-sm">
                <span>{name}</span>
                <span className="text-right text-navy">{target}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-6 text-muted">
            Continue only if there was no safety incident, damage stayed inside the target, the survey shows no
            shift from public transport to the car, and the costs are covered or at least understood.
          </p>
        </div>
      </section>
    </main>
  );
}
