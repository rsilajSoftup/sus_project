# Neighbour Wheels: sharing idle vehicles inside a neighbourhood

*Working title. ICT-based sustainability project, December 2026. Author: Rea.*

---

## 1. Summary

Most private cars stand still almost all of the time, while many households without a car pay a lot for a rental car whenever they need one. Neighbour Wheels connects the two. Vehicle owners (families with one or two lightly used cars, and later bicycles, vans, trailers and boats) register their vehicle on a web platform, fit a small IoT device, and rent it out to neighbours. A renter finds the nearest vehicle, books it, pays by card, and the IoT device unlocks the vehicle once the payment succeeds. The vehicle is picked up and returned anywhere inside an agreed **acceptance radius** around its home location (for example the building's garage and yard), not at one fixed spot. The platform only acts as a medium and keeps a small service fee from the owner.

The project is planned as a **blueprint for a pilot in one Finnish housing community**, with a prototype of 2-3 vehicles first, then a website pilot with about 15-20 households. A pilot facilitator (a teacher, lecturer or project coordinator) can run it by following the guidelines in section 10.

The automation behind the idea is not theoretical: the author has built an automated vehicle-rental flow before (QR code, card payment, IoT unlock, data collection from the vehicle). This project takes that flow and changes the model: instead of a company buying and renting out cars, **anyone can make their own vehicle available**.

---

## 2. Is it a sustainable idea? Evaluation

**Verdict: worth building the project around, if it is designed to use idle vehicles better and not to make driving easier.**

| Dimension | Assessment | Reason |
| --- | --- | --- |
| Problem is real | Strong | Private cars are parked about 95% of the time ([Fortune](https://fortune.com/2016/03/13/cars-parked-95-percent-of-time/)). A Finnish case from Sitra puts it at up to 92% and notes that occasional car users have limited affordable options ([Sitra](https://sitra.fi/en/cases/service-promote-peer-peer-car-rental)). Only 0.13% of passenger cars in Europe are shared ([ING](https://think.ing.com/uploads/reports/ING_-_Car_sharing_unlocked.pdf?ref=vc.ru)). |
| Economic | Strong | Owners earn from an idle asset. Renters pay less than for a company rental car (section 4). |
| Social | Strong | A car-free household gets occasional access to a car. Neighbours meet and trust each other more. |
| Ecological | **Conditional** | Car sharing reduces car ownership and driving overall, but the size of the effect is hard to quantify ([California review](https://escholarship.org/content/qt2z48k56p/qt2z48k56p.pdf)). A life-cycle study found that members cut mobility emissions by only 3-18% on average, because of rebound effects such as using the car instead of walking, cycling or public transport ([Amatuni et al. 2020](https://acris.aalto.fi/ws/portalfiles/portal/43185495/1_s2.0_S0959652620319168_main.pdf)). Another found that quitting car ownership can cut a transport footprint by about 40%, but re-spending the money saved can cancel 70-85% of that ([Lund University](https://lup.lub.lu.se/record/f14710e0-0fdb-4b14-8d6f-2934853d6676)). |
| Feasibility | Good, with risks | The technical flow already exists in the author's experience. Insurance, theft and data protection are the hard parts (section 12). |
| Competition | Exists | Peer-to-peer car rental already exists in Finland, for example [GoMore](https://gomore.fi/blog/safe-car-rental). The idea is therefore not "first of its kind"; the difference is described in section 3. |

**Why the ecological result depends on design.** Studies of car sharing mostly look at people who give up a car. In this project the owners keep their cars. The ecological benefit appears only if renters **stay car-free or avoid buying a car**, and if the platform does **not** pull people who use public transport into driving more. The design rules below follow from that:

1. The main renter group is households without a car, not owners who want a second car.
2. The booking screen shows the public transport alternative and the estimated CO2 of the trip.
3. Every return ends with one question: "What would you have done without this vehicle?" (rental car, taxi, public transport, bike, would not have travelled, would have bought a car). This is the data for the impact estimate.
4. Bicycles, e-bikes, trailers and boats are added early, because they are idle even more than cars and carry less rebound risk. Boats and trucks have their own emissions and are described as idle-asset cases, not as green ones.
5. Efficient and electric vehicles are marked in the catalogue.

---

## 3. Background and existing services

The idea builds on automated rental platforms: self-service booking, digital agreements, card payment and keyless unlock with an IoT device. What changes is who owns the vehicles and where they are picked up.

| Company-owned rental car | Neighbour Wheels |
| --- | --- |
| A rental company buys, owns, insures and services the cars | Individuals own the vehicles |
| Pick-up and return at a rental office or station | Pick-up and return anywhere inside an acceptance radius around the vehicle's home location |
| Company installs and configures the IoT devices | Owner has a certified IoT kit installed, platform configures it |
| User finds the nearest car on a website | Same, within the neighbourhood |
| QR code on the vehicle, card payment, then the IoT device unlocks | Same, and the platform splits the payout to the owner |
| Data is gathered from the vehicle | Minimal data, only during a booking (section 7) |
| The company earns the rental income | The owner earns; the platform keeps a small service fee |

**Existing peer-to-peer services in Finland.** [GoMore](https://gomore.fi/blog/safe-car-rental) already offers peer-to-peer car rental with insurance of up to €100,000 per listed car. An earlier Nordic initiative, Blox Car with If Insurance, is described in an archived [Sitra case](https://arkisto.sitra.fi/en/cases/service-promote-peer-peer-car-rental/) as the first peer-to-peer rental insurance in the Nordic countries.

**Difference from existing services.** Neighbour Wheels would differ in four ways: it starts inside one building or neighbourhood (trust, pick-up and return close to home), it is keyless with an owner-installed IoT kit, it covers several vehicle types, and it targets a small fee. These claims must be tested in the pilot, not assumed.

---

## 4. Example: the fortnightly grocery trip

*A student couple in Finland does not own a car and does not need one. They use public transport for almost everything. Every two weeks they do a big grocery shop that needs a car, going from one shopping centre to another.*

**Today:** they rent a car from a rental company for the day.

**With Neighbour Wheels:** they book a neighbour's car that is not used that day for the 3-4 hours they need. They pick it up in their own building's garage, unlock it with the app, and return it anywhere inside the agreed radius around the building (the garage or the yard).

| | Company rental car | Neighbour's car (illustrative) |
| --- | --- | --- |
| Price | Average of €56 per day at a Helsinki Hertz location ([Hertz](https://www.hertz.com/ar/en/location/finland/helsinki/helc62)) to €115 per day on average from a comparison site ([DiscoverCars](https://www.discovercars.com/finland/helsinki/helsinki-railway-station)) | Owner sets the price; assumption: €25 for 4 hours |
| Pick-up | Rental office, often across town | Own building's garage |
| Return | Rental office | Anywhere inside the acceptance radius around the building |
| Who benefits | Rental company | Neighbour earns about €22.50 after a 10% fee (assumption) |

If this couple rents every second week, that is 26 trips a year, so one regular renter could bring a neighbour about €585 a year (26 x €22.50) under these assumptions. The owner must report this as rental income and can deduct direct expenses (section 12).

**What the example shows, honestly:**

- The trip itself is still a car trip, so the emissions of a single trip are not much lower than with a rental car.
- The real benefit is **structural**: the couple stays car-free instead of buying a car, a household with an idle car earns money, and no extra rental car is needed for the trip.
- The rebound risk is the opposite: if the service becomes so easy that they start using a car for trips they used to make by public transport. The platform therefore shows the public transport alternative and measures what the renters would otherwise have done.

---

## 5. Target groups

| Group | Role | Why |
| --- | --- | --- |
| **Owners:** families with one or two cars that they use little | Supply | Idle cars, a monthly fixed cost, and a wish to cover some of it |
| **Renters:** car-free or car-light neighbours (students, international residents, city dwellers) | Demand | Need a car a few times a month, not a whole car |
| **Housing community** (housing company board, residents) | Host | Provides the shared garage, trust and the first users |
| **Pilot facilitator** | Runs the pilot | Teacher, lecturer or project coordinator |

Later groups: owners of bicycles, vans, trailers, boats; owners of home garages (section 14).

---

## 6. Objectives

**Sustainability**
- At least 30% of pilot trips replace a rental car, taxi or a purchase decision (measured by the return question).
- No measurable shift from public transport to car among renters (measured by survey before and after).
- Net CO2e result reported, including the footprint of the IoT devices.

**Economic**
- Owners earn back a visible share of their yearly fixed car costs; the pilot reports the average.
- Renters pay less than for a company rental car for the same trip.
- The platform fee covers hosting, payment and support costs at the end of the pilot, or the gap is documented.

**Social and learning**
- At least 15 households take part; at least 80% of renters and owners would recommend it to a neighbour.
- The pilot produces a documented process that another housing community can copy.

**Operational**
- 95% of trips returned on time and without damage claims.
- Zero thefts; zero unresolved safety incidents.

---

## 7. The ICT solution

```mermaid
flowchart LR
  R[Renter app and website] --> B[Booking and payment]
  B -->|payment success| U[Unlock command]
  U --> D[IoT device in vehicle]
  D -->|trip data during booking| DB[(Platform database)]
  B --> DB
  DB --> O[Owner dashboard and payout]
  DB --> I[Impact dashboard]
  V[Identity and licence check] --> B
```

**Rental flow**
1. The renter signs up, and the platform verifies identity and driving licence (for cars and vans).
2. The renter finds the nearest vehicle, sees price, time slots, public transport alternative and CO2 estimate.
3. The renter books and pays by card through a payment provider. The platform does not hold the money itself; the provider splits the payout to the owner and the fee to the platform.
4. After a successful payment, the platform sends an unlock command to the IoT device. A QR code on the vehicle can be used as a second way to start the rental.
5. The renter takes the vehicle, and the device records trip data only during the booking.
6. At return, the renter parks inside the acceptance radius and ends the rental. The platform checks the position, the renter takes photos, and answers the one-question survey.
7. The owner sees the trip and the earnings, and the platform pays out.

**IoT device and theft protection**
- Location (GPS), door and ignition-state sensing, tamper alert, and an unlock actuator or keyless interface.
- Location is tracked only during a booking; outside bookings the device only sends a heartbeat and tamper alerts.
- Home zone and acceptance radius: each vehicle has a home location and an acceptance radius that the owner chooses within limits set by the platform (planning assumption: default 200 m, to be tested in the prototype). Pick-up and return can happen anywhere inside this circle, not at one fixed spot. A rental can be ended only inside the zone. Ending it outside is blocked or triggers a warning and an extra fee that the owner and renter agree on in advance.
- Geofence alerts: an alert if the vehicle is moved without a booking, or if it leaves the area the renter agreed to during a rental.
- Indoor and underground garages have weak or no GPS signal. The prototype tests three fixes: the last good position before entering, a Bluetooth beacon in the garage, and the phone's position at check-out.
- Remote immobilisation is allowed only when the vehicle is parked and never while driving.
- The device must be installed by a qualified installer and approved by the owner and, where required, the insurer. The device must not interfere with safety-critical systems.
- Device power draw is kept low so that it does not drain the vehicle battery. Assumption: if a device draws 1 W continuously, that is about 8.8 kWh per year (1 W x 8,760 h). The real figure is measured in the prototype.

**Data**
- Collected for booking, billing, safety and damage claims only. Retention limit, privacy notice, and no sale of data.
- Location data of a person is personal data under GDPR, so a data protection impact assessment is done before the website pilot.

**Vehicle types.** Cars first. Then bicycles and e-bikes (simple lock and GPS tag), trailers and vans, and boats. Each type needs its own checklist (licence, insurance, safety equipment).

---

## 8. Business model

The platform only acts as a medium: owners list vehicles for free, set their own price and availability, and the platform keeps a **small service fee from the owner** (planning assumption: 10% of the rental price, to be tested). Insurance cover for rentals comes from an insurance partner and is included in the price or listed as a separate fee. A platform operator in Finland reports the rental income of its users to the Tax Administration ([Vero](https://www.vero.fi/en/individuals/tax-cards-and-tax-returns/income/earned-income/selling-goods-and-services-on-a-digital-platform/)).

### Business Model Canvas

All nine blocks of the canvas are covered below.

| Block | Neighbour Wheels |
| --- | --- |
| **1. Customer segments** | Owners: families with one or two lightly used cars, later owners of bicycles, vans, trailers and boats. Renters: car-free or car-light neighbours (students, international residents, city dwellers). Host communities: housing companies and their residents. |
| **2. Value propositions** | *Owners:* earn from an idle vehicle, keep control of price and availability, no meetings thanks to keyless unlock, protection through insurance, identity checks and tracking, low fee. *Renters:* cheaper than a company rental car, pick-up close to home inside a radius, no office queue or paperwork, stay car-free. *Community and society:* fewer vehicles needed, more trust between neighbours, less parking pressure. |
| **3. Channels** | Website and mobile-friendly web app; QR code on every listed vehicle; housing company notice boards, resident meetings and newsletters; student and international community groups; word of mouth between neighbours; the pilot facilitator's events. |
| **4. Customer relationships** | Self-service by default; in-app support and a clear incident process; the pilot facilitator as the personal contact in the pilot; ratings and reports; onboarding checklists for owners and renters; community trust inside one building. |
| **5. Revenue streams** | Service fee from the owner on each rental (assumption: 10%). Possible later streams, not part of the pilot: financing or selling the IoT kit, and fees from partner services. Pilot funding: project grant or contribution from the housing company (open). |
| **6. Key resources** | Platform software (booking, payment integration, IoT backend, dashboards); IoT kits and qualified installers; insurance agreement; identity verification service; trip and rating data; the team and the facilitator; trust of the housing community; the author's earlier experience with automated rental flows. |
| **7. Key activities** | Build and run the platform; onboard and verify owners, renters and vehicles; install and maintain devices; handle payments and payouts; support, incidents and claims; compliance (tax information reporting, GDPR); measure and report impact; build the community. |
| **8. Key partnerships** | Insurance partner; payment provider that splits payouts; identity verification provider; IoT hardware supplier and qualified installer; housing companies; later municipalities and mobility organisations; schools or universities as facilitators. The Tax Administration is a reporting obligation, not a partner. |
| **9. Cost structure** | *Fixed:* development, hosting and security, legal and data protection work, support, insurance partner agreement. *Variable per rental:* payment provider fees, identity checks, device connectivity, claims handling. *Per vehicle:* IoT kit and installation, paid by the owner or financed by the platform and repaid from earnings. |

### Break-even sketch

```
trips needed per month = monthly fixed costs / (average price x fee - variable cost per trip)
```

With the example price of €25 and a 10% fee, the platform earns €2.50 per trip before variable costs. If the monthly fixed costs were €500 (illustrative), it would need over 200 trips a month. This shows that a 10% fee needs scale or a minimum fee per trip. The pilot measures the real costs and tests the fee level.

---

## 9. Implementation plan

| Phase | Length (assumption) | Content | Exit condition |
| --- | --- | --- | --- |
| 0. Preparation | 4 weeks | Agreement with the housing company, insurance partner, data protection assessment, tax and legal check, device choice | Insurance and housing company approval in writing |
| 1. Prototype | 6-8 weeks | 2-3 vehicles (team-owned or friendly owners), IoT kits, basic website, test rentals with the facilitator and a few volunteers | 20 successful test rentals, no safety incident |
| 2. Website pilot | 12 weeks | 15-20 households, 5-8 vehicles, full booking and payment, identity check, owner and impact dashboards | KPIs in section 11 measured weekly |
| 3. Evaluation and decision | 4 weeks | Impact calculation, owner and renter interviews, cost review | Decision: stop, repeat, or scale |

**Roles**

| Role | Task |
| --- | --- |
| Pilot facilitator | Runs the pilot, approves vehicles and renters, handles incidents, reports |
| Developer(s) | Website, booking, payment integration, IoT backend, dashboards |
| Qualified installer | Installs and tests IoT kits |
| Insurance partner | Rental cover and claims process |
| Housing company board | Garage access and rules, resident communication |
| Data protection contact | Privacy notice, data protection impact assessment |
| Owners and renters | Take part, give feedback, answer the return question |

**Pilot budget (assumptions to replace with real quotes).** IoT kit and installation per vehicle: a few hundred euros at most, to be quoted. Website hosting and domain: low monthly cost. Payment provider: per-transaction fees. Identity check: per-check fee. Insurance: partner price. The author can replace these with actual figures from earlier car-sharing automation work.

---

## 10. Guidelines for the pilot facilitator

The facilitator coaches and decides on safety; the owners and renters use the platform. The same guidelines work for a teacher running it as a course project, a lecturer, or a project coordinator.

**Before the start (checklist)**
- [ ] Written approval from the housing company for garage use and signage, including the acceptance radius around the building
- [ ] Insurance partner agreed, rental cover confirmed for each vehicle type
- [ ] Motor liability insurance valid for every car (required by law for vehicles based in Finland, [LVK](https://www.lvk.fi/en/obligation-to-insure/obligation-to-insure/)); owner's comprehensive cover checked against rental use
- [ ] Privacy notice, retention rules and data protection assessment done
- [ ] Owners informed that rental income is taxable and must be reported
- [ ] Qualified installer booked; owner consent for the device in writing
- [ ] Damage, late return, cleaning and cancellation rules written in one page
- [ ] Emergency contact and incident process printed and shared

**Phase 1: prototype**
1. Install devices on 2-3 vehicles and test unlock, lock, location, tamper alert and battery draw.
2. Run test rentals. Test failure cases: payment fails, unlock fails, phone dead, vehicle not returned, accident.
3. Keep a log of every failure and fix before moving on.
4. Do not start phase 2 until the exit condition is met.

**Phase 2: website pilot**
1. Onboard owners first: check documents, insurance, device installation, photos of the vehicle.
2. Onboard renters: identity and licence check, short rules briefing.
3. Weekly 30-minute review: bookings, incidents, support requests, survey answers.
4. Monthly: check the impact dashboard and one improvement decision.

**Incident handling**
- Damage: photos from the app, owner and renter report within 24 hours, insurance partner starts the claim, facilitator mediates only if the two sides disagree.
- Theft or unauthorised movement: tamper alert, contact owner and renter, then police and insurer.
- Locked-out or stranded renter: facilitator or owner provides a manual fallback (physical key in a lockbox or the owner on call).
- Safety problem with a device: stop rentals of that vehicle immediately.

**Decision gate at the end**
- Continue only if there was no safety incident, the damage rate was within target, the survey shows no shift from public transport to car, and costs are covered or understood.

---

## 11. Sustainability impacts

| | Ecological | Economic | Social |
| --- | --- | --- | --- |
| **Direct** | Idle vehicles used more hours; trips replace rental or taxi trips | Owners earn; renters pay less than for a rental car | Car access for households that cannot or do not want to own one |
| **Indirect** | A car-free household stays car-free; fewer purchases of second cars | Owners cover part of their fixed costs; local service jobs (installation, support) | Neighbours know and trust each other better |
| **Structural** | Norm shifts from owning to using; housing companies plan fewer parking spaces | A model that other housing companies and municipalities can copy at low cost | Housing communities become mobility hubs |

**Rebound effects and how they are handled**
- Cheap and easy access moves public transport users to cars: the booking screen shows the alternative, and the pilot measures the shift.
- Money saved is spent on something more harmful: reported as a limit of the impact claim, not claimed as avoided emissions.
- More use shortens the life of a vehicle: the pilot records mileage per vehicle and mentions the effect in the evaluation.
- Owners buy a car to rent it out: the platform is for existing vehicles and says so in its rules.

**Footprint of the ICT solution.** IoT devices, a server, and the payment and identity services all use resources. The pilot measures the devices' power draw and reports the footprint next to the savings.

**How the net effect is estimated**

```
E_net = sum over trips ( E_alternative - E_trip ) - E_devices
```

`E_alternative` is the emissions of what the renter would have done without the vehicle (rental car, taxi, public transport, bicycle, no trip), taken from the return question. `E_trip` is the emissions of the shared trip. `E_devices` is the footprint of the IoT kits. The students or team choose the emission factors and document the sources. If the renter would have bought a car, the avoided share of the car's production emissions is added separately and reported with its assumptions.

---

## 12. Risks and how they are handled

| Risk | Handling |
| --- | --- |
| **Insurance gap** | Insurance partner with peer-to-peer rental cover before any rental. Motor liability insurance covers injury and damage to others in traffic, but not damage to the owner's own car; that needs comprehensive cover ([If guide](https://www.if.fi/globalassets/fi/pdf/guides/motorvehicleinsuranceguide.pdf)). Existing services show it is possible (GoMore cover up to €100,000 per car). |
| **Theft or misuse** | Identity and licence check, deposit or hold on the card, geofence, tamper alert, location only during bookings |
| **Damage** | Photos at pick-up and return, claims process through the insurance partner |
| **Accident or safety** | Qualified installer, no interference with safety-critical systems, remote immobilisation only when parked |
| **Data protection** | Minimal data, location only during bookings, privacy notice, impact assessment, retention limit |
| **Tax and platform duties** | Owners must report rental income (form 7L, even if nothing taxable remains after deductions, [Vero](https://www.vero.fi/en/About-us/contact-us/forms/tayttoohjeet/7l-rental-income-other-property--instructions/)); a platform operator has information-reporting duties ([Vero DAC7](https://www.vero.fi/en/businesses-and-corporations/taxes-and-charges/annual-information-returns/dac7/)) |
| **Cold start** | Start inside one housing community; the facilitator recruits the first 5-8 owners and 10-15 renters |
| **Competition** | Differentiate on neighbourhood trust, keyless pick-up, multiple vehicle types, and fee; test in pilot |
| **Trust conflicts** | One-page rules, mediation by the facilitator, ratings and reports |
| **Rebound effects** | Section 11 |
| **Garage and access rules** | Housing company approval; renter access to the garage and parking spot checked early |

---

## 13. Measuring success

| Indicator | Source | Target (proposal) |
| --- | --- | --- |
| Households registered | Platform | 15 or more |
| Vehicles listed | Platform | 5-8 |
| Trips per month | Platform | 30 or more by the last month |
| Utilisation of listed vehicles (hours rented / hours available) | Platform | reported, no target |
| Share of trips that replaced a rental car, taxi, or purchase | Return question | 30% or more |
| Shift from public transport to car among renters | Survey before and after | none |
| Owner earnings per vehicle per month | Platform | reported |
| Renter saving per trip versus a company rental | Price comparison | reported |
| Damage rate | Return photos and claims | under 5% of trips |
| Safety incidents or thefts | Incident log | 0 |
| On-time returns | Platform | 95% or more |
| Returns ended inside the acceptance radius | Platform | 95% or more |
| Net CO2e | Formula in section 11 | reported with sources |
| Recommendation score | Survey | 80% or more |

---

## 14. Scaling pathway

1. **One building (pilot).** Prove the flow, the insurance and the trust model.
2. **Several housing communities in one city.** Shared platform, shared insurance and verification, facilitator replaced by a local coordinator.
3. **More vehicle types.** Bicycles and e-bikes, trailers, vans, boats. Each type gets its own checklist and insurance.
4. **Garage sharing.** Owners rent out their home garage or workshop, so neighbours can fix small things on a car, bike or boat. This is a different marketplace with different risks (safety, tools, liability), so it comes only after the vehicle market works and is tested separately.
5. **Other countries.** Adapt insurance, tax and legal rules per country, and work with local housing communities or platforms instead of building everything from scratch.

**Structural effect.** If housing companies plan fewer parking spaces because vehicles are shared, and municipalities treat shared vehicles as part of mobility policy, the platform becomes infrastructure that reduces the number of vehicles needed.

---

## 15. Open decisions and assumptions

- The project name is a working title.
- The default acceptance radius (200 m) is an assumption to be tested, especially for garages with weak GPS signal.
- The pilot country is Finland, based on the example in section 4; the facts on insurance and tax are Finnish. If the pilot moves to another country, sections 8, 10 and 12 change.
- The facilitator reading of "teacher" should be confirmed with the course staff.
- All prices, fees, device costs and targets are planning assumptions to be replaced with quotes and measured values.
- The insurance partner and installation rules must be confirmed before any rental. This document is not legal or insurance advice.

---

## Sources

- [Sitra: a service to promote peer-to-peer car rental](https://sitra.fi/en/cases/service-promote-peer-peer-car-rental) and its [archived version](https://arkisto.sitra.fi/en/cases/service-promote-peer-peer-car-rental/)
- [GoMore: safe car rental](https://gomore.fi/blog/safe-car-rental)
- [Fortune: cars are parked 95% of the time](https://fortune.com/2016/03/13/cars-parked-95-percent-of-time/)
- [ING: Car sharing unlocked](https://think.ing.com/uploads/reports/ING_-_Car_sharing_unlocked.pdf?ref=vc.ru)
- [Amatuni et al. 2020, Journal of Cleaner Production](https://acris.aalto.fi/ws/portalfiles/portal/43185495/1_s2.0_S0959652620319168_main.pdf)
- [Lund University: economic impacts, carbon footprint and rebound effects of car sharing](https://lup.lub.lu.se/record/f14710e0-0fdb-4b14-8d6f-2934853d6676)
- [California carsharing evidence review](https://escholarship.org/content/qt2z48k56p/qt2z48k56p.pdf)
- [Finnish Motor Insurers' Centre: obligation to insure](https://www.lvk.fi/en/obligation-to-insure/obligation-to-insure/)
- [If: motor vehicle insurance guide](https://www.if.fi/globalassets/fi/pdf/guides/motorvehicleinsuranceguide.pdf)
- [Vero: selling goods and services on a digital platform](https://www.vero.fi/en/individuals/tax-cards-and-tax-returns/income/earned-income/selling-goods-and-services-on-a-digital-platform/)
- [Vero: form 7L instructions](https://www.vero.fi/en/About-us/contact-us/forms/tayttoohjeet/7l-rental-income-other-property--instructions/)
- [Vero: platform operator annual information return (DAC7)](https://www.vero.fi/en/businesses-and-corporations/taxes-and-charges/annual-information-returns/dac7/)
- [Hertz Helsinki rental prices](https://www.hertz.com/ar/en/location/finland/helsinki/helc62) and [DiscoverCars Helsinki](https://www.discovercars.com/finland/helsinki/helsinki-railway-station) (price levels, accessed December 2026)
