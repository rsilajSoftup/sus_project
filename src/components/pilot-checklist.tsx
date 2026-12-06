"use client";

import { useSyncExternalStore } from "react";
import { STORAGE_EVENT, writeStored } from "@/lib/returns";

const items = [
  "Written approval from the housing company for garage use, signage and the acceptance radius",
  "Insurance partner agreed, with rental cover for each vehicle type",
  "Motor liability insurance valid, and comprehensive cover checked against rental use",
  "Privacy notice, retention rules and a data protection assessment",
  "Owners told that rental income is taxable and must be reported",
  "Qualified installer booked, with the owner’s written consent for the device",
  "Damage, late return, cleaning and cancellation rules on one page",
  "Emergency contact and incident process printed and shared",
];

const KEY = "neighbour-wheels-checklist";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(STORAGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(STORAGE_EVENT, onStoreChange);
  };
}

function parseChecked(raw: string) {
  const empty = items.map(() => false);
  if (!raw) return empty;
  try {
    const parsed = JSON.parse(raw) as boolean[];
    if (Array.isArray(parsed) && parsed.length === items.length) return parsed;
  } catch {
    /* keep the empty list */
  }
  return empty;
}

export function PilotChecklist() {
  const raw = useSyncExternalStore(subscribe, () => window.localStorage.getItem(KEY) ?? "", () => "");
  const checked = parseChecked(raw);
  const done = checked.filter(Boolean).length;

  function toggle(index: number) {
    const next = checked.map((value, itemIndex) => (itemIndex === index ? !value : value));
    writeStored(KEY, JSON.stringify(next));
  }

  return (
    <div>
      <p className="text-sm text-muted">
        {done} of {items.length} done in this browser.
      </p>
      <ul className="mt-4 space-y-2">
        {items.map((item, index) => (
          <li key={item}>
            <label className="flex items-start gap-3 rounded-2xl bg-white px-4 py-3 text-sm leading-6 ring-1 ring-line">
              <input type="checkbox" className="mt-1" checked={checked[index]} onChange={() => toggle(index)} />
              <span className={checked[index] ? "text-muted line-through" : "text-ink"}>{item}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
