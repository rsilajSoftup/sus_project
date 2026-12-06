export type VehicleType = "Car" | "Van" | "Bicycle" | "Trailer" | "Boat";

export type Vehicle = {
  id: string;
  name: string;
  type: VehicleType;
  owner: string;
  pricePerHour: number;
  efficient: boolean;
  electric: boolean;
  distanceM: number;
  radiusM: number;
  spot: string;
  blurb: string;
  co2Note: string;
  transitAlternative: string;
  needsLicence: boolean;
  slots: { id: string; label: string; hours: number }[];
};

export const community = {
  name: "Asunto Oy Koivukuja",
  city: "Helsinki",
  note: "Fictional housing company used for this prototype. The pilot in the project document is planned for one real Finnish housing community.",
};

export const feeRate = 0.1;

export const grocery = {
  companyLow: 56,
  companyHigh: 115,
  hours: 4,
  neighbourPrice: 25,
  tripsPerYear: 26,
};

export const vehicles: Vehicle[] = [
  {
    id: "corolla",
    name: "Toyota Corolla Hybrid",
    type: "Car",
    owner: "Meri & Otto, stair B",
    pricePerHour: 6.25,
    efficient: true,
    electric: false,
    distanceM: 40,
    radiusM: 200,
    spot: "Garage B12",
    blurb:
      "The lightly used family car behind the grocery-trip example. Four hours is €25, against a company rental day rate.",
    co2Note: "Planning estimate: about 95 g CO2/km. A single shared trip is not much cleaner than a rental car.",
    transitAlternative:
      "HSL alternative for the same two shopping centres: about 45–55 minutes by bus and metro. Shown before payment so a car is a choice, not the default.",
    needsLicence: true,
    slots: [
      { id: "today-am", label: "Today 10:00–14:00", hours: 4 },
      { id: "today-pm", label: "Today 16:00–20:00", hours: 4 },
      { id: "fri", label: "Friday 09:00–12:00", hours: 3 },
    ],
  },
  {
    id: "id3",
    name: "Volkswagen ID.3",
    type: "Car",
    owner: "Leena, stair A",
    pricePerHour: 7,
    efficient: true,
    electric: true,
    distanceM: 90,
    radiusM: 200,
    spot: "Yard, marked bay",
    blurb: "Electric car, marked in the catalogue. Tailpipe emissions are zero; grid electricity still counts.",
    co2Note: "Planning estimate: 0 g tailpipe. Lifecycle electricity is reported separately in the pilot.",
    transitAlternative:
      "Tram 2 plus a short walk covers most of this neighbourhood. The booking screen keeps that option visible.",
    needsLicence: true,
    slots: [
      { id: "today-pm", label: "Today 13:00–17:00", hours: 4 },
      { id: "sat", label: "Saturday 11:00–15:00", hours: 4 },
    ],
  },
  {
    id: "berlingo",
    name: "Citroën Berlingo",
    type: "Van",
    owner: "Sami, stair C",
    pricePerHour: 8,
    efficient: false,
    electric: false,
    distanceM: 120,
    radiusM: 200,
    spot: "Garage C2",
    blurb: "For a move or a bulky shop. A van has its own licence, insurance and safety checklist.",
    co2Note: "Planning estimate: about 160 g CO2/km. Listed as an idle-asset case, not a green one.",
    transitAlternative: "A van trip rarely has a one-seat public-transport substitute. The screen still shows the bus time for the route.",
    needsLicence: true,
    slots: [
      { id: "sat", label: "Saturday 08:00–12:00", hours: 4 },
      { id: "sun", label: "Sunday 12:00–16:00", hours: 4 },
    ],
  },
  {
    id: "cargo",
    name: "Urban Arrow cargo bike",
    type: "Bicycle",
    owner: "Aino, bike room",
    pricePerHour: 3,
    efficient: true,
    electric: true,
    distanceM: 15,
    radiusM: 150,
    spot: "Shared bike room",
    blurb: "Added early on purpose. Bikes sit idle even more than cars and carry less rebound risk.",
    co2Note: "Near-zero in use. A simple lock and GPS tag, not a car IoT kit.",
    transitAlternative: "Walking is often enough inside the acceptance radius. The bike is for a load, not for replacing a short walk.",
    needsLicence: false,
    slots: [
      { id: "today", label: "Today 15:00–18:00", hours: 3 },
      { id: "tomorrow", label: "Tomorrow 09:00–11:00", hours: 2 },
    ],
  },
  {
    id: "trailer",
    name: "Brenderup trailer",
    type: "Trailer",
    owner: "Meri & Otto, stair B",
    pricePerHour: 4,
    efficient: false,
    electric: false,
    distanceM: 60,
    radiusM: 200,
    spot: "Garage yard",
    blurb: "Towed with a neighbour’s car or your own booking. Emissions depend on the tow vehicle.",
    co2Note: "Not counted as a low-emission vehicle. The tow car’s trip is what the impact formula uses.",
    transitAlternative: "No public-transport equivalent for a trailer load. The return question still asks what you would have done.",
    needsLicence: true,
    slots: [{ id: "sat", label: "Saturday 10:00–14:00", hours: 4 }],
  },
  {
    id: "boat",
    name: "Aluminium rowboat",
    type: "Boat",
    owner: "Pekka, storage",
    pricePerHour: 5,
    efficient: false,
    electric: false,
    distanceM: 180,
    radiusM: 200,
    spot: "Community storage",
    blurb: "An idle asset, not a green option. Boats have their own safety equipment and insurance checklist.",
    co2Note: "Described as an idle-asset case. If a motor is fitted later, fuel use is recorded per booking.",
    transitAlternative: "Not a substitute for a commute. The catalogue says so before anyone books it.",
    needsLicence: false,
    slots: [{ id: "sun", label: "Sunday 12:00–16:00", hours: 4 }],
  },
];

export function getVehicle(id: string) {
  return vehicles.find((vehicle) => vehicle.id === id);
}

export function roundEuro(amount: number) {
  return Math.round(amount * 100) / 100;
}

export function formatEuro(amount: number) {
  return new Intl.NumberFormat("fi-FI", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(roundEuro(amount));
}
