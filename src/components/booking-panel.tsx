"use client";

import { useState } from "react";
import { feeRate, formatEuro, type Vehicle } from "@/lib/vehicles";
import { RETURNS_KEY, replacesDriving, returnAnswers, writeStored, type ReturnAnswerId, type ReturnRecord } from "@/lib/returns";

type Stage = "choose" | "unlocked" | "return" | "done";

export function BookingPanel({ vehicle }: { vehicle: Vehicle }) {
  const [slotId, setSlotId] = useState(vehicle.slots[0]?.id ?? "");
  const [stage, setStage] = useState<Stage>("choose");
  const [outside, setOutside] = useState(false);
  const [answer, setAnswer] = useState<ReturnAnswerId | "">("");
  const [photoNoted, setPhotoNoted] = useState(false);
  const slot = vehicle.slots.find((item) => item.id === slotId) ?? vehicle.slots[0];
  const price = slot ? slot.hours * vehicle.pricePerHour : 0;
  const ownerShare = price * (1 - feeRate);
  const fee = price * feeRate;

  function pay() {
    setStage("unlocked");
  }

  function finishReturn() {
    if (!answer || !slot) return;
    const record: ReturnRecord = {
      vehicleId: vehicle.id,
      vehicleName: vehicle.name,
      answer,
      outside,
      at: new Date().toISOString(),
    };
    const existing = window.localStorage.getItem(RETURNS_KEY);
    const parsed: ReturnRecord[] = existing ? JSON.parse(existing) : [];
    parsed.push(record);
    writeStored(RETURNS_KEY, JSON.stringify(parsed));
    setStage("done");
  }

  return (
    <section className="rounded-3xl bg-white p-5 ring-1 ring-line sm:p-6">
      <p className="text-xs uppercase tracking-[0.16em] text-teal-mid">Booking prototype</p>
      <h2 className="mt-2 font-display text-3xl text-navy">
        {stage === "choose" && "Choose a slot"}
        {stage === "unlocked" && "Unlocked"}
        {stage === "return" && "Return the vehicle"}
        {stage === "done" && "Trip closed"}
      </h2>

      {stage === "choose" ? (
        <div className="mt-5 space-y-5">
          <fieldset>
            <legend className="text-sm text-ink">Available inside the acceptance radius</legend>
            <div className="mt-3 grid gap-2">
              {vehicle.slots.map((item) => {
                const itemPrice = item.hours * vehicle.pricePerHour;
                return (
                  <label
                    key={item.id}
                    className={`flex cursor-pointer items-center justify-between rounded-2xl px-4 py-3 ring-1 ${
                      slotId === item.id ? "bg-cream ring-teal" : "ring-line"
                    }`}
                  >
                    <span className="flex items-center gap-3 text-sm">
                      <input
                        type="radio"
                        name="slot"
                        checked={slotId === item.id}
                        onChange={() => setSlotId(item.id)}
                      />
                      {item.label}
                    </span>
                    <span className="text-sm font-medium">{formatEuro(itemPrice)}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-cream p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-teal-mid">Public transport</p>
              <p className="mt-2 text-sm leading-6 text-ink">{vehicle.transitAlternative}</p>
            </div>
            <div className="rounded-2xl bg-cream p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-teal-mid">CO2 note</p>
              <p className="mt-2 text-sm leading-6 text-ink">{vehicle.co2Note}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-line pt-4">
            <div>
              <p className="font-display text-3xl text-navy">{formatEuro(price)}</p>
              <p className="text-sm text-muted">
                Owner receives {formatEuro(ownerShare)} after a {Math.round(feeRate * 100)}% fee ({formatEuro(fee)}).
                Card payment is simulated.
              </p>
              {vehicle.needsLicence ? (
                <p className="mt-1 text-sm text-muted">Identity and driving licence would be checked before this step.</p>
              ) : (
                <p className="mt-1 text-sm text-muted">No driving licence for this vehicle type. Identity is still checked.</p>
              )}
            </div>
            <button
              type="button"
              onClick={pay}
              disabled={!slot}
              className="rounded-full bg-teal px-5 py-2.5 text-sm text-white hover:bg-teal-mid disabled:opacity-50"
            >
              Pay and unlock
            </button>
          </div>
        </div>
      ) : null}

      {stage === "unlocked" ? (
        <div className="mt-5 space-y-4">
          <p className="text-sm leading-6 text-ink">
            Payment succeeded, so the platform sent an unlock command to the IoT device. A QR code on the vehicle is
            the second way to start the same rental. Location is recorded only during this booking.
          </p>
          <div className="grid grid-cols-5 gap-1.5 rounded-2xl bg-navy p-4 sm:w-56">
            {Array.from({ length: 25 }).map((_, index) => (
              <span
                key={index}
                className={`aspect-square rounded-[2px] ${[0, 1, 3, 4, 6, 8, 12, 16, 18, 20, 21, 23, 24].includes(index) ? "bg-cream" : "bg-teal"}`}
              />
            ))}
          </div>
          <p className="text-xs uppercase tracking-[0.14em] text-sand">QR stand-in · {vehicle.spot}</p>
          <button
            type="button"
            onClick={() => setStage("return")}
            className="rounded-full bg-navy px-5 py-2.5 text-sm text-cream"
          >
            Park and end rental
          </button>
        </div>
      ) : null}

      {stage === "return" ? (
        <div className="mt-5 space-y-5">
          <label className="flex items-start gap-3 text-sm leading-6">
            <input
              type="checkbox"
              className="mt-1"
              checked={!outside}
              onChange={(event) => setOutside(!event.target.checked)}
            />
            <span>
              Parked inside the {vehicle.radiusM} m acceptance radius around {vehicle.spot}. Ending a rental outside
              the zone is blocked, or it triggers a warning and an extra fee agreed in advance (here, €15).
            </span>
          </label>
          {outside ? (
            <p className="rounded-2xl bg-gold/40 px-4 py-3 text-sm text-navy">
              Outside the zone. The prototype adds a €15 return fee and flags the trip for the owner.
            </p>
          ) : null}
          <label className="flex items-start gap-3 text-sm leading-6">
            <input
              type="checkbox"
              className="mt-1"
              checked={photoNoted}
              onChange={(event) => setPhotoNoted(event.target.checked)}
            />
            <span>Return photos taken. In the pilot these go to the damage record. Nothing is uploaded here.</span>
          </label>
          <fieldset>
            <legend className="text-sm font-medium text-navy">What would you have done without this vehicle?</legend>
            <div className="mt-3 grid gap-2">
              {returnAnswers.map((item) => (
                <label key={item.id} className="flex items-center gap-3 rounded-2xl px-3 py-2 text-sm ring-1 ring-line">
                  <input
                    type="radio"
                    name="alternative"
                    checked={answer === item.id}
                    onChange={() => setAnswer(item.id)}
                  />
                  {item.label}
                </label>
              ))}
            </div>
          </fieldset>
          <button
            type="button"
            disabled={!answer || !photoNoted}
            onClick={finishReturn}
            className="rounded-full bg-teal px-5 py-2.5 text-sm text-white hover:bg-teal-mid disabled:opacity-50"
          >
            Close the trip
          </button>
        </div>
      ) : null}

      {stage === "done" && answer ? (
        <div className="mt-5 space-y-3 text-sm leading-6">
          <p>
            The owner can see the trip and the payout of {formatEuro(ownerShare)}
            {outside ? " plus the €15 out-of-zone fee" : ""}. Your answer is stored in this browser and shows on the
            impact page.
          </p>
          {replacesDriving(answer) ? (
            <p className="rounded-2xl bg-cream p-4">
              This answer counts toward the structural benefit: a rental car, a taxi, or a purchase avoided. The trip
              itself is still a vehicle trip.
            </p>
          ) : (
            <p className="rounded-2xl bg-gold/30 p-4 text-navy">
              This answer is a rebound signal. The pilot watches for people who would have used public transport, a
              bike, or no trip at all.
            </p>
          )}
          <button
            type="button"
            className="text-teal-mid underline underline-offset-4"
            onClick={() => {
              setStage("choose");
              setAnswer("");
              setPhotoNoted(false);
              setOutside(false);
            }}
          >
            Book another slot
          </button>
        </div>
      ) : null}
    </section>
  );
}
