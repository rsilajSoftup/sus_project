export const returnAnswers = [
  { id: "rental", label: "Rented a company car" },
  { id: "taxi", label: "Taken a taxi" },
  { id: "public-transport", label: "Used public transport" },
  { id: "bike", label: "Cycled or walked" },
  { id: "no-trip", label: "Would not have travelled" },
  { id: "buy-car", label: "Would have bought a car" },
] as const;

export type ReturnAnswerId = (typeof returnAnswers)[number]["id"];

export type ReturnRecord = {
  vehicleId: string;
  vehicleName: string;
  answer: ReturnAnswerId;
  outside: boolean;
  at: string;
};

export const RETURNS_KEY = "neighbour-wheels-returns";
export const STORAGE_EVENT = "nw-storage";

export function writeStored(key: string, value: string) {
  window.localStorage.setItem(key, value);
  window.dispatchEvent(new Event(STORAGE_EVENT));
}

export function answerLabel(id: ReturnAnswerId) {
  return returnAnswers.find((answer) => answer.id === id)?.label ?? id;
}

export function replacesDriving(id: ReturnAnswerId) {
  return id === "rental" || id === "taxi" || id === "buy-car";
}
