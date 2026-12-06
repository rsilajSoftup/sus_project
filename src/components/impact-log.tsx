"use client";

import { useSyncExternalStore } from "react";
import { RETURNS_KEY, STORAGE_EVENT, answerLabel, replacesDriving, returnAnswers, writeStored, type ReturnRecord } from "@/lib/returns";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(STORAGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(STORAGE_EVENT, onStoreChange);
  };
}

function parseRecords(raw: string): ReturnRecord[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as ReturnRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ImpactLog() {
  const raw = useSyncExternalStore(subscribe, () => window.localStorage.getItem(RETURNS_KEY) ?? "", () => "");
  const records = parseRecords(raw);

  function clearLog() {
    writeStored(RETURNS_KEY, "[]");
  }

  if (records.length === 0) {
    return (
      <p className="rounded-3xl bg-white p-5 text-sm leading-6 text-muted ring-1 ring-line">
        No return answers in this browser yet. Book a vehicle and close the trip. The one question at return is the
        source for the impact estimate.
      </p>
    );
  }

  const replaced = records.filter((record) => replacesDriving(record.answer)).length;

  return (
    <div className="rounded-3xl bg-white p-5 ring-1 ring-line">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-display text-4xl text-navy">{Math.round((replaced / records.length) * 100)}%</p>
          <p className="text-sm text-muted">
            of {records.length} session {records.length === 1 ? "trip" : "trips"} replaced a rental, a taxi, or a
            purchase. The pilot target is 30% or more.
          </p>
        </div>
        <button type="button" onClick={clearLog} className="text-sm text-teal-mid underline underline-offset-4">
          Clear this browser
        </button>
      </div>
      <ul className="mt-5 space-y-2">
        {returnAnswers.map((answer) => {
          const count = records.filter((record) => record.answer === answer.id).length;
          const width = `${(count / records.length) * 100}%`;
          return (
            <li key={answer.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 text-sm">
              <div>
                <div className="mb-1 text-ink">{answerLabel(answer.id)}</div>
                <div className="h-2 overflow-hidden rounded-full bg-cream-deep">
                  <div className="h-full rounded-full bg-teal" style={{ width }} />
                </div>
              </div>
              <span className="w-6 text-right text-muted">{count}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
