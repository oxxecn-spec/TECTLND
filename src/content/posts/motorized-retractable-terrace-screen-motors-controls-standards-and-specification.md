---
title: "Motorized Retractable Terrace Screen: Motors, Controls, Standards and Specification"
description: |-
  A motorized retractable terrace screen is not a manual screen with a motor bolted on. The drive changes the load path, the safety obligations, the control architecture and the failure modes — and it changes what the product can legally be sold as in each market.

  This guide works through the engineering decisions in the order they actually get made: torque and tube, power and wiring, control protocol, wind automation, compliance, commissioning. Every figure is attributed. Where a number is field practice rather than published fact, it says so.
pubDate: 2026-12-19
updatedDate: ""
heroImage: /images/uploads/Gemini_Generated_Image_2ionur2ionur2ion.png
category: guide
products:
  - fd04
keywords: []
featured: false
---
# Motorized Retractable Terrace Screen: Motors, Controls, Standards and Specification

**Suggested URL slug:** `/motorized-retractable-terrace-screen/`
**Meta title:** Motorized Retractable Terrace Screen — Motor Sizing, Wind Automation & Compliance | MBORMC
**Meta description:** A sourced engineering guide to motorized retractable terrace screens: torque selection, tube sizing, wind and sun automation thresholds, EN 60335-2-97 / UL 325 compliance, EU standby limits and Matter integration.
**Last updated:** 19 December 2026
**Reading time:** ~15 minutes

---

A motorized retractable terrace screen is not a manual screen with a motor bolted on. The drive changes the load path, the safety obligations, the control architecture and the failure modes — and it changes what the product can legally be sold as in each market.

This guide works through the engineering decisions in the order they actually get made: torque and tube, power and wiring, control protocol, wind automation, compliance, commissioning. Every figure is attributed. Where a number is field practice rather than published fact, it says so.

> **Companion article:** for the spring-roller version of this product, including operating-force testing and mesh aperture versus mosquito species, see *Manual Retractable Terrace Screen* → `/manual-retractable-terrace-screen/`.

---

## 1. What the Drive Actually Consists Of

A motorized terrace screen is six subsystems, and failures cluster in the two that buyers rarely examine.

| Subsystem | Function | Typical failure mode |
|---|---|---|
| **Tubular motor** | Torque into the roller; integrated limit switches | Limit drift, thermal cut-out, gear wear |
| **Roller tube** | Carries mesh; must be sized to motor torque | Tube deflection on long spans |
| **Limit system** | Mechanical or electronic end-stops | Electronic limits lost after power interruption |
| **Receiver / control** | Radio, wired switch or bus interface | Pairing loss, protocol mismatch |
| **Sensors** | Wind, sun, rain | False triggering, contamination |
| **Guides** | Top and bottom tracks, sometimes zip | Wear, misalignment, mesh escaping |

Two design points follow immediately:

**The motor is a building product, not an appliance.** It is fixed to the structure, it moves a large fabric panel, and in most markets it is regulated as such — see Section 7.

**The tube is part of the drive train.** Motor torque and tube diameter are not independent choices; manufacturers specify a minimum tube internal diameter for a given torque class. One European drive manual is explicit: for 45 mm motors up to 35 N·m, the roller's minimum internal diameter must be 52 mm; above 35 N·m it must be 60 mm [5]. Fit a 40 N·m motor into a 50 mm tube and the tube becomes the weak link, not the motor.

---

## 2. Why Motorize — and When Not To

**The force argument.** A manual panel above roughly 9 m² becomes a two-handed, braced operation; the design target for comfortable manual use is an operating force inside EN 13115 Class 2, i.e. ≤30 N at the pull bar [20]. Motorization removes the variable entirely. On a 4 m wide terrace opening this is not a luxury upgrade; it is what keeps the product in use.

**The automation argument.** Only a motorized screen can respond to wind. On an exposed terrace that is left unattended — a hotel, a restaurant before service, a holiday home — a screen that cannot retract itself is a screen that will eventually be destroyed by a gust.

**The group argument.** Six panels on a restaurant terrace, one command. Manual means six walks along the façade.

**The accessibility argument.** A terrace used by elderly guests or by anyone with limited upper-body strength is a poor place for a 60 N pull.

**Where manual still wins.** A sheltered inner courtyard, a listed façade with no permissible chasing, a low-maintenance rental where no one will ever replace a motor, or a budget-sensitive secondary opening. The decision table in Section 11 keeps this honest.

---

## 3. Torque and Tube: Getting the Number Right

### 3.1 The calculation

A published selection method gives:

\[ T \;(\text{N·m}) = \text{mass of covering (kg)} \times \text{tube radius (m)} \times 9.81 \times S \]

where \(S\) is a safety factor of 1.5–2.0 [7]. For terrace screens, the "mass of covering" must include mesh, hem bar and the tension the guide system imposes — not just the fabric.

**Worked example.** A 4.0 m × 2.5 m panel with solar mesh at 559 g/m² [17]:

- mesh: 10 m² × 0.559 = 5.6 kg
- hem bar: ~2 kg/m × 4.0 m = 8.0 kg
- total ≈ 13.6 kg
- tube Ø50 mm → radius 0.025 m

\[ T = 13.6 \times 0.025 \times 9.81 \times 1.8 \approx 6.0\ \text{N·m} \]

That is the *static* requirement. For an exterior screen you then add wind load on the deployed panel and the pre-tension of the guide system, which is why the same physically small panel is often supplied with a 10–20 N·m drive. Manufacturer capacity tables make the scaling visible: one catalogue rates 20 N·m at 35 kg on a Ø50 tube, 40 N·m at 75 kg and 50 N·m at 95 kg [6].

### 3.2 The counter-intuitive rule

More torque is not better. A drive manual states plainly that the product must not be installed if its torque is greater than what is needed to move the shutter or screen [5]. Oversizing costs money, adds noise, and — on systems with electronic limits — makes fine positioning worse, because a large motor moves a light panel in coarse steps.

### 3.3 Limit switches

- **Mechanical limits** are set with screws and survive power loss. They are the right choice for fixed-size panels.
- **Electronic limits** are set by running the panel to its end positions and storing them. They are easier to commission and allow intermediate positions, but can be lost after a supply interruption or a motor swap — always verify they are stored in non-volatile memory, and always record the set positions in the handover documents.

### 3.4 Obstacle detection

Better drives detect a load spike and stop or reverse — the same logic used in shutter motors with obstacle and frost protection [8]. On a terrace screen this matters less for injury prevention (the panel moves horizontally at low speed and low mass) and more for **damage prevention**: a chair left against the panel, a plant pot on the sill track, a child's toy. Specify it, and specify that the drive stops rather than reverses into the latch.

---

## 4. Power, Wiring and IP Rating

**Supply.** Single-phase 230 V for most residential and hospitality units; battery and low-voltage DC drives are also within the scope of the relevant safety standard [1].

**First-fix discipline.** Route the supply to the cassette head during first fix with an accessible isolation point. A screen wired through a lighting circuit is a service nightmare and, in many jurisdictions, a non-compliance.

**IP rating.** Match the motor's ingress protection to the cassette location. A cassette under a soffit is a different environment from one exposed to driven rain; specify the rating explicitly rather than assuming the motor is "outdoor" because the product is.

**Battery and solar drives.** These remove the cabling problem entirely and are the pragmatic answer for retrofits on finished façades. The trade-offs are duty cycle, replacement cycles and lower torque ceilings — disclose all three at quotation, not at handover.

**Standby consumption is now regulated.** Commission Regulation (EU) 2023/826, applicable from 9 May 2025, caps off-mode and standby consumption at 0.5 W (0.8 W where a status display is present) and networked standby at 2 W for non-HiNA equipment [3]. Critically, the European Commission states that the revision **expanded scope to motor-operated furniture and building elements, explicitly including motor-operated blinds and curtains** [4]. A radio receiver that idles at 3 W is therefore not merely inefficient in the EU — it is out of conformity. Ask for the measured standby figure in writing.

---

## 5. Control Architecture

### 5.1 The four tiers

| Tier | Control | Best for | Weakness |
|---|---|---|---|
| 1 | Hardwired wall switch | Hospitality, spec projects | Fixed points, no scene control |
| 2 | Radio remote (RTS, io, 433/868 MHz) | Residential retrofit | Battery in remote, pairing loss |
| 3 | Group / central control | Restaurants, hotels, multi-panel façades | Wiring and programming complexity |
| 4 | IP / smart-home integration | Premium residential, integrated buildings | Protocol fragmentation |

### 5.2 What "smart" actually requires

Matter defines a **Window Covering** cluster (0x0102) with lift and tilt positioning, using 0–100% and percent100ths (0–10000) values [18]. Implementations expose covering types that map cleanly onto this product family — including `ROLLERSHADE_EXTERIOR` and `AWNING` — with 0% meaning open and 100% meaning closed [19].

The practical consequence for a manufacturer or distributor: **do not claim "works with Matter" because the motor has a Wi-Fi module.** The bridge or the motor firmware must implement the cluster, the device type, and the position semantics above. Ask for the certificate or the PICS document.

### 5.3 What to standardise across a range

For a distributor building a catalogue, the control layer is where SKU proliferation happens. Standardise on one radio ecosystem per market, keep a hardwired input on every motor (so a failed receiver does not strand the panel), and publish a wiring diagram per cassette size.

---

## 6. Wind and Sun Automation

### 6.1 What the standard already requires you to know

Retractable screens with fabric running in lateral guide rails fall within the family covered by **EN 13561**, which defines seven wind classes by nominal pressure pN and safety pressure pS = 1.2 pN [12][13]:

| Class | pN (N/m²) | pS (N/m²) |
|---|---|---|
| 0 | < 40 | < 48 |
| 1 | 40 to < 70 | 48 to < 84 |
| 2 | 70 to < 110 | 84 to < 132 |
| 3 | 110 to < 170 | 132 to < 204 |
| 4 | 170 to < 270 | 204 to < 324 |
| 5 | 270 to < 400 | 324 to < 480 |
| 6 | ≥ 400 | ≥ 480 |

Classes 4–6 are only permitted for products whose fabric runs in lateral guide rails and for pergola awnings [12] — which is precisely the construction used by a guided terrace screen, and precisely why zip-guided systems can be sold into exposed sites while unguided ones cannot.

The 2004 edition relates class 1 to Beaufort 4 (≤28 km/h), class 2 to Beaufort 5 (≤38 km/h) and class 3 to Beaufort 6 (≤49 km/h) [13]. The Beaufort definitions behind those numbers: force 4 is 11–16 mph, force 5 is 17–21 mph, force 6 is 22–27 mph [21].

### 6.2 How wind sensors actually behave

Published sensor data gives a realistic picture of the automation layer:

- One radio wind sensor for awnings has a threshold adjustable from **10 to 50 km/h**; when wind exceeds the threshold it issues an up command **after 2 seconds**, and normal commands are re-enabled **30 seconds** after the wind drops below the threshold [9].
- A later mains-powered sensor offers **six threshold steps from 28 km/h (Beaufort 5) to 88 km/h (Beaufort 10)** [10].

Two engineering consequences:

1. **A 2-second reaction is not instantaneous.** A 10 m² panel already drumming in a 60 km/h gust has absorbed load before the command arrives. The sensor reduces damage; it does not eliminate it.
2. **The sensor's own documentation admits the limit.** One manufacturer's user guide states that the sensor does not protect awnings in the event of strong gusts and that the awning should be kept closed if such weather is expected [11]. Quote that to clients rather than implying the automation makes the screen storm-proof.

### 6.3 Set the threshold from the wind class, not from taste

| Screen wind class | Suggested sensor threshold | Rationale |
|---|---|---|
| Class 1 | 25–30 km/h | Retract before class limit is approached |
| Class 2 | 30–38 km/h | Leaves margin inside pN |
| Class 3 | 38–49 km/h | Matches Beaufort 6 ceiling |

Setting the threshold *above* the product's class is the single most common commissioning error, and it transfers the loss to the warranty discussion after the first storm.

### 6.4 Sun automation — and why it matters more than it sounds

Sun sensors exist mainly to make the shading work without human attention. For a terrace, the useful configuration is: sun threshold triggers deployment in the afternoon, wind threshold overrides and retracts, and the wind override always has priority. Programme the priority order explicitly; it is not always the factory default.

---

## 7. Compliance: The Part That Decides Which Markets You Can Enter

### 7.1 Electrical safety

**IEC 60335-2-97** is the particular standard for *drives for shutters, awnings, blinds and similar equipment*. Its scope covers drives rated ≤250 V single-phase (≤480 V other), and explicitly includes battery-operated and DC-supplied drives; drives intended for use by laymen in shops, hotels and similar environments are also in scope [1]. The European adoption (EN 60335-2-97) is the basis for CE marking of the drive, alongside the Low Voltage Directive and EMC Directive.

### 7.2 North America

**ANSI/CAN/UL 325** covers electric operators for doors, draperies, gates, louvers, windows **and exterior awnings**, rated 600 V or less, and also covers entrapment-protection accessories [2]. A motorized terrace screen sold into the US or Canada is therefore a UL 325 product in practice, not a generic appliance.

### 7.3 Energy

**EU 2023/826** as described in Section 4: 0.5 W standby, 0.8 W with status display, 2 W networked standby, applicable since 9 May 2025, with motor-operated building elements now in scope [3][4]. Note that the limits tighten again in 2027 for off mode.

### 7.4 Wind performance

**EN 13561** class declaration, with the test report naming the panel size and mesh — see Section 6.1 and the note below.

### 7.5 The declaration you should be able to produce

- CE Declaration of Conformity naming EN 60335-2-97 and the EMC standard applied
- EN 13561 test report with panel size and pN/pS values
- Measured standby and networked-standby consumption
- UL 325 / cUL listing number for North America
- Egress and manual-release provision statement

If any of these cannot be produced for a market, the product is a prototype for that market, not a catalogue item.

---

## 8. Size Envelope for Motorized Systems

Motorization raises the structural ceiling substantially. Published maxima in the category:

| System | Maximum single unit | Notes |
|---|---|---|
| Spring-operated patio screen | 24 ft × 16 ft (7.3 × 4.9 m) | 30 mph (48 km/h) wind safety rating [16] |
| Motorized patio screen | up to 40 ft × 16 ft (12.2 × 4.9 m) | Custom, professionally installed [14] |
| Commercial motorized screen | 28 in to 19 ft wide (0.7–5.8 m) | Wind limit up to 90 mph (145 km/h) depending on size and installation [15] |

Three constraints still bind:

- **Aspect ratio.** Roughly 3:1 width-to-height for a single panel; beyond that, use bi-parting or multi-track stacking.
- **Tube deflection.** Beyond about 4 m of tube length, deflection under mesh tension becomes visible as a sagging mesh line; specify a larger tube or a centre support.
- **Stacking depth.** Multi-track systems need 25–35 mm per additional track at the jamb.

And one honesty point that repeats from the manual article because it is the most abused claim in the category: a laboratory figure of 350 km/h obtained on a 1 m × 1 m sample [22] cannot be transferred to a 4 m × 2.5 m terrace panel. Load scales with area; guide engagement and roller stiffness do not.

---

## 9. Installation and Commissioning

1. **Verify the opening** against the survey; check diagonals before drilling.
2. **Fix the cassette** plumb to within 2 mm over its height, into structural substrate.
3. **Set the receiving profile and head track** from the cassette, not from the ceiling.
4. **Set the sill track** level and parallel within 3 mm over the span.
5. **Hang and hand-cycle** the panel before energising.
6. **Tension the mesh** to the maker's spec; verify 20–30 mm deflection at panel centre.
7. **Set limits** in this order: closed, then open, then re-check both after ten cycles.
8. **Pair the controls**, then pair the wind sensor *last* so a commissioning retract does not confuse the limit check.
9. **Set the sensor threshold** from the class table in 6.3, and record the value.
10. **Commission with the client**: manual release, sensor override, wind rule, cleaning, and where the isolation point is.

Two-person duration: 4–6 hours for a single motorized panel; 8–10 hours for a bi-parting system with sensors and group control.

---

## 10. Maintenance and Diagnostics

| Interval | Task |
|---|---|
| 6 months | Clean tracks and brush seals; check fixings; vacuum mesh |
| 12 months | Verify limits; test wind sensor with a controlled air source; check manual release |
| 24 months | Inspect tube and mesh at the roller end; check motor mounting brackets |
| 5 years | Replace battery in wireless controls and battery drives; assess motor brush/gear wear |

**Fault tree**

| Symptom | Likely cause | Action |
|---|---|---|
| Motor hums, panel does not move | Limits set inside travel; obstacle detection tripped; mesh jammed | Reset limits; clear obstruction; inspect guide pins |
| Panel stops halfway | Thermal cut-out after repeated cycling | Allow cooling; check duty cycle against specification |
| Limits drift after power cut | Electronic limits not stored in non-volatile memory | Re-set and confirm storage; consider mechanical limits |
| Remote stops working | Pairing loss, flat battery, receiver fault | Re-pair; replace battery; test hardwired input |
| Screen retracts in calm weather | Sensor contaminated or threshold set too low | Clean anemometer cups; raise threshold per class table |
| Screen fails to retract in wind | Sensor out of range, battery flat, priority order wrong | Test sensor output; check scene priority; verify receiver power |
| Noise at the cassette | Loose bracket, dry guide pins, mesh off-wind | Re-torque; silicone spray on pins; rewind mesh |

---

## 11. Manual vs. Motorized: The Decision Table

| Criterion | Manual | Motorized |
|---|---|---|
| Panel area | ≤ ~9 m² | > 9 m² |
| Wind automation required | Impossible | Standard |
| Group control | No | Yes |
| Power at façade | Not available / not permitted | Available |
| Service burden | Spring or band replacement | Motor, limits, receiver, sensors |
| Unit cost | Baseline | Higher, plus controls |
| Failure consequence | Inconvenience | Loss of automation; manual release needed |
| Regulatory scope | Minimal | EN 60335-2-97 / UL 325 / standby limits |

For a mixed façade — a sheltered secondary opening plus an exposed main span — a manual spring roller and a motorized zip-guided unit in the same project is a perfectly rational specification, and often the best value one.

---

## 12. Procurement Checklist

**Ask for, in writing:**

1. Motor datasheet: torque (N·m), speed (rpm), duty cycle, IP rating, noise (dB(A)).
2. Tube specification: diameter, wall thickness, minimum internal diameter for the motor fitted [5].
3. Limit type and storage behaviour after power loss.
4. Obstacle detection behaviour (stop vs. reverse).
5. Receiver protocol and, for Matter, the cluster/device-type implementation and certificate [18][19].
6. Measured standby and networked-standby consumption [3].
7. EN 13561 test report with panel size and mesh identified.
8. UL 325 / cUL listing for North American supply [2].
9. Sensor model, threshold range and override logic [9][10].
10. Manual release provision and its location on the drawing.

MBORMC manufactures manual and motorized retractable terrace screens in Foshan, China, supplying distributors, contractors and project buyers with custom-sized units in aluminium and stainless-steel constructions. Project flow is drawing review, sample confirmation, pre-shipment inspection and export packing, with drive, control protocol, mesh and finish specified per destination market. Documentation for the ten items above is available on request for qualified project enquiries.

---

## 13. Frequently Asked Questions

**How much torque does a terrace screen need?**
Compute mass × tube radius × 9.81 × a 1.5–2.0 safety factor, then add wind load and guide tension [7]. A 10 m² panel on a Ø50 tube typically lands in the 6–10 N·m static range before wind; suppliers commonly fit 10–20 N·m drives. Do not oversize — manufacturers warn against exceeding the required torque [5].

**Can I motorize an existing manual screen?**
Rarely. The cassette, tube and end caps are designed around a spring; retrofitting a tubular motor requires a compatible tube internal diameter, a receiver location and a wiring path. Treat it as a replacement, and price it that way.

**Does a wind sensor make the screen storm-proof?**
No. Sensors react in the order of seconds — one published unit issues its retract command after 2 seconds [9] — and at least one manufacturer states its sensor does not protect against strong gusts [11]. The sensor reduces damage; the wind class defines the limit.

**What wind threshold should I set?**
From the class: roughly 25–30 km/h for class 1, 30–38 km/h for class 2, 38–49 km/h for class 3. Setting above the class transfers the loss to you.

**Is a battery motor acceptable for a commercial terrace?**
Usually not. Duty cycle, replacement access and torque ceiling all argue for mains power on anything operated more than a few times a day.

**What does the EU standby rule mean in practice?**
From 9 May 2025, off/standby ≤0.5 W and networked standby ≤2 W for non-HiNA equipment, with motor-operated building elements explicitly in scope [3][4]. Specify the measured figure.

**Will it work with Apple Home, Google Home or Alexa?**
Only if the motor or bridge implements the Matter Window Covering cluster (0x0102) and an appropriate device type such as `ROLLERSHADE_EXTERIOR` or `AWNING` [18][19]. Radio remotes do not become smart by adding an app.

**What happens in a power failure?**
A mains motor stays where it is; a manual release or a battery back-up allows one retract. On any panel that blocks an escape route, the manual release is not optional.

---

## 14. References

1. IEC. *IEC 60335-2-97:2023 — Household and similar electrical appliances — Safety — Part 2-97: Particular requirements for drives for shutters, awnings, blinds and similar equipment* (preview, scope). https://www.vde-verlag.de/iec-normen/preview-pdf/info_iec60335-2-97%7Bed4.0.EXV%7Den.pdf
2. UL Standards & Engagement. *ANSI/CAN/UL 325 — Standard for Door, Drapery, Gate, Louver, and Window Operators and Systems* (scope, Ed. 7). https://shopulstandards.com/ProductDetail.aspx?UniqueKey=42394
3. EUR-Lex. *Commission Regulation (EU) 2023/826 — ecodesign requirements for off mode, standby mode and networked standby* (Annex III limits). https://eur-lex.europa.eu/eli/reg/2023/826/oj/eng/pdf
4. European Commission. *Standby, networked standby and off mode* (scope expansion to motor-operated building elements; limits from 2025 and 2027). https://energy-efficient-products.ec.europa.eu/ecodesign-and-energy-label/legislative-framework/standby-networked-standby-and-mode_en
5. Nice. *Era Quick M tubular motor — installation manual* (tube internal diameter requirements by torque; warning against oversizing). https://www.niceforyou.com/sites/default/files/upload/manuals/IS0160C00MMD.pdf
6. Tekno's. *Tubular motor catalogue* (torque vs. load and roller diameter table). https://irp-cdn.multiscreensite.com/b01fe5b2/files/uploaded/Catalogo%20Motori%20Tekno%27s.pdf
7. Zonglan. *What is a tubular motor: complete guide* (torque formula and safety factor). https://www.tubularmotor.net/news/industry-news/what-is-a-tubular-motor-a-complete-guide-to-how.html
8. 3T-Components. *Shutter motors with electronic limit switches, obstacle and frost protection* (load calculation and detection function). https://www.3t-components.de/pdf_doku/Englisch/3T45-BE-Radio-shutter-motors-with-obstacle-detection.pdf
9. Somfy. *Eolis sensor RTS — installation guide* (10–50 km/h threshold; 2 s reaction; 30 s re-enable). https://service.somfy.com/downloads/master_v4_b2c/9000839eolis_sensor_rts.pdf
10. Somfy. *Eolis io 230 V — wind sensor* (six thresholds, 28 km/h to 88 km/h). https://www.somfy.ch/de-ch/produkte/1816091/eolis-io-230-v
11. Somfy. *Eolis WireFree io — user guide* (limitation: does not protect in strong gusts). https://service.somfy.com/downloads/pt_v5/eoliswf_io_guia_do_utilizador.pdf
12. SIST. *EN 13561:2015 — External blinds and awnings* (wind resistance Table 1; classes 4–6 restricted to laterally guided products). https://preview.sist.si/sist-preview/41502/0fef3e5c67c148c68c8f8fab1c7b40b1/SIST-EN-13561-2015.pdf
13. AFNOR / Conseils-Store. *NF EN 13561:2004* (wind class to Beaufort correspondence). http://www.conseils-store.com/img/EN-13561/Norme-NF-EN-13561.pdf
14. Phantom Screens. *Retractable screen solutions — product catalogue* (motorized maxima up to 40 ft × 16 ft). https://pro.phantomscreens.com/wp-content/uploads/2025/01/81002-PS-Product-Catalogue-Feb-2024-digital.pdf
15. American Door. *TranquilGuard motorized retractable screens* (28 in–19 ft widths; wind limit to 90 mph by size). https://americandoor.com/wp-content/uploads/2026/12/American-Door-TranquilGuard-Retractable-Screens.pdf
16. Stoett. *PanoramaUltra retractable screens* (24 ft × 16 ft; 30 mph wind safety rating). https://stoett.com/panoramaultra-retractable-screens/
17. Phifer. *SunTex 80/90 — exterior insect solar screens* (openness factor, UV blockage, mesh weight). https://www.phifer.com/product/exterior/suntex-80-90/
18. Matter Survey. *Window Covering cluster 0x0102* (commands and percent100ths attributes). https://www.matter-survey.org/cluster/0x0102
19. Espressif. *Matter window covering endpoint documentation* (supported device types; 0 = open, 100 = closed). https://documentation.espressif.com/projects/arduino-esp32/en/latest/matter/ep_window_covering.html
20. SIST. *EN 13115:2020 — Windows: classification of mechanical properties, operating forces* (Class 2 ≤30 N). https://cdn.standards.iteh.ai/samples/65023/9bd1d8519ddb415c9e96f44345acb566/SIST-EN-13115-2020.pdf
21. Met Office. *Beaufort wind force scale*. https://weather.metoffice.gov.uk/guides/coast-and-sea/beaufort-scale
22. Freedom Retractable Screens. *Infinity Zipline technical brochure* (350 km/h result on a 1 m × 1 m sample). https://eea-portal.sosconsulting.com.au/storage/Stand_Booking/Freedom%20Retractable%20Screens%20Victoria-2025-HSM2-infinity-brochure-web.pdf

*All sources accessed 19 December 2026. Standards are cited by number and clause where the clause is publicly visible; full texts are available from CEN, IEC, UL and national standards bodies.*

---

### Publishing notes

The three sections that carry the article's authority are **3** (torque with a worked example), **6.2–6.3** (how sensors actually behave, including their published limitations) and **7** (the compliance matrix). Keep the numbers and the caveats intact; they are the difference between a page that ranks and a page that gets quoted.

For the content cluster, cross-link in both directions: this article → `/manual-retractable-terrace-screen/` and → `/retractable-sliding-patio-screens/`, with anchor text "manual retractable terrace screen" and "retractable sliding patio screens". Add FAQPage structured data from Section 13.

*This guide is provided for technical reference. Electrical installation, structural fixing and wind-class determination must be confirmed by a qualified professional in the destination market.*

> （注：部分内容由豆包 AI 生成）
