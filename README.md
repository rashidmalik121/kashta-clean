# Kashta Clean

**Leave it clean. Clean up more. Get rewarded.**

An AI-verified clean check-out for campsites and beaches in Al Dhafra, Abu Dhabi. Visitors photograph their spot when they arrive and when they leave; AI finds every piece of litter, and a clean exit earns XP, league rank and partner rewards.

*Kashta* (كشتة) is the Emirati word for a camping or outdoor trip.

> Tatweer Hackathon Edition 2 · Track 1: Environment, "Protecting Al Dhafra's water and nature"

**Live demo:** [https://rashidmalik121.github.io/kashta-clean/](https://rashidmalik121.github.io/kashta-clean/) · **Video:** [Watch the demo](https://youtube.com/shorts/1FPrnoXB8r0) · **Operator dashboard:** [dashboard.html](https://rashidmalik121.github.io/kashta-clean/dashboard.html) · **Testing record:** [TESTING.md](TESTING.md)

**First user tests (15 Dec 2026):** 2 testers, 13 litter items, AI detected 11 (85%), and both testers said they would use it and recommend it.

---

## The problem

Al Dhafra's dunes and coastline welcome huge numbers of winter visitors. Liwa International Festival at Tal Moreeb (11 December 2026 to early January 2027) combines motorsport, heritage and desert camping, and its previous edition was reported to draw more than 700,000 visitors. Every campsite and beach visit can leave litter behind, and nobody can inspect every site by hand.

### What litter does to the animals we are protecting

| Evidence | Source |
|---|---|
| Plastic kills about **1% of the UAE's ~390,000 dromedary camels**. Of 30,000 dead camels examined since 2008, **300 had guts packed with plastic**; the plastic masses ("polybezoars") weighed **3 to 64 kg**. Camels with stomachs full of plastic stop feeling hungry and starve. | Eriksen et al. (2021), *Journal of Arid Environments* 185, 104374 |
| After the UAE banned single-use plastic bags, research reported a **sharp drop in camel deaths** from plastic ingestion. Less litter means less harm. | Reported by The National |
| In Abu Dhabi, **all 55 live juvenile sea turtles studied passed plastic**, and **85% of necropsied turtles** had plastic in their gut. | Almusallami et al. (2024), *Marine Pollution Bulletin* 209, 117029 |
| UAE authorities already treat litter seriously: camping requires permits, and Al Dhafra Municipality fines permit-condition breaches from **AED 3,000**. Dubai's winter camping permit carries an **AED 2,000 refundable deposit** linked to leaving the site clean. | Gulf News (2026; 2024) |

### Why our approach works

| Evidence | Source |
|---|---|
| Reminder signs at campsites cut litter by **59%** in a Norwegian national park; they worked as a reminder at the moment of leaving. Kashta Clean puts that reminder in the visitor's hand at check-out. | Selvaag & Evju (2025), *Journal of Outdoor Recreation and Tourism* 51, 100930 |
| A meta-analysis of tourist pro-environmental interventions found **choice architecture** (changing the situation) far more effective than social-norm messages. | Greene, Demeter & Dolnicar (2023), *Journal of Travel Research* |

---

## Who it helps

| User | Why they use Kashta Clean |
|---|---|
| **Campers and beachgoers** | A quick, rewarding way to leave their spot clean, with XP, league rank and partner vouchers |
| **Camp operators** (e.g. festival camps) | A photo record that each pitch was left clean, checked between guests without walking every site |
| **Municipality and inspectors** | Proof of permit compliance: camping in Abu Dhabi needs approval and breaches are fined. Each check-out can carry the site or permit ID, so in a pilot a verified clean exit could replace a manual inspection, and where a deposit applies (as in Dubai) speed up the refund. Inspectors would then only visit flagged sites |

The site or permit ID in the app is simulated for now; linking it to real permits is part of our pilot plan.

---

## What it does

| Feature | Status |
|---|---|
| **Check in:** photo, GPS and time; AI notes litter already at the spot | ✅ Working |
| **Check out:** AI detects each litter item and draws a box around it | ✅ Working |
| **Anti-cheating:** live camera, same-spot check, screen detection, server time, minimum stay, daily cap, trust score | ✅ Working |
| **Human confirmation:** visitor corrects the AI count with +/−, which also measures AI accuracy | ✅ Working |
| **Clean Exit Score** (0 to 100) with animated ring; location must match check-in (150 m) | ✅ Working |
| **XP:** clean exit +10, each pre-existing litter item cleaned +2, each report +2; daily streak | ✅ Working |
| **League:** Duolingo-style weekly league with tiers (Sand, Palm, Falcon, Pearl), promotion and demotion zones | ✅ Working (other players simulated) |
| **Rewards:** voucher wallet that unlocks at XP levels and reveals a partner code | ✅ Working (sample partners) |
| **Snap pollution:** report litter, dumping, oil sheens, fishing gear, injured wildlife or habitat damage with photo and GPS, shared in one tap | ✅ Working |
| **English and Arabic**, full right-to-left layout | ✅ Working |
| **Accessibility:** dark mode, larger text, high contrast, simple mode, reduce motion | ✅ Working |
| **Data export (CSV)** for proof: AI count vs confirmed count, scores, locations | ✅ Working |
| **Operator dashboard:** Al Dhafra hotspot map, Zone Health Score per area with weekly trend, inspector priority list ranked by risk, inspections saved, reports by type, CSV import of visitor exports | ✅ Working (simulated records + real device data) |

**Simulation notice:** site or permit IDs, league opponents and partner vouchers are simulated for the prototype. Testing took place outside Al Dhafra, as the hackathon rules allow.

---

## How it works

```mermaid
flowchart LR
  A[Visitor phone<br/>Kashta Clean web app] -- photo resized to 1024px --> B[Cloudflare Worker<br/>key kept secret, rate limits]
  B -- vision request --> C[Google Gemini<br/>litter detection + boxes]
  C -- count + boxes --> B --> A
  A -- GPS, time, score, XP --> D[(Phone storage)]
  A -- report + location --> E[Authority's official channel<br/>via WhatsApp / share]
```

1. The app resizes the photo and sends it to our Cloudflare Worker.
2. The Worker adds the secret API key and asks Google Gemini to find litter and return a bounding box for each item.
3. The app draws the boxes, the visitor confirms the count, and the score, XP and location check are calculated on the phone.

### Operator dashboard

The [operator dashboard](dashboard.html) turns visitor scans into decisions for Al Dhafra Municipality inspectors and camp operators:

- **Hotspot map** of check-outs, reports and zones (Tal Moreeb, Liwa, Mirfa, Ruwais, Madinat Zayed, Ghayathi, Sila).
- **Zone Health Score (0-100)** per area, from litter left per visit, flagged scans and report density, with a weekly trend.
- **Inspector priority list:** only flagged or dirty check-outs, ranked by risk, each with a "Go" link to the location. Clean exits need no visit.
- **Inspections saved:** clean exits verified by photo instead of a site visit.

Simulation notice: zone locations are approximate real coordinates and most dashboard records are simulated; real records come from the device and from imported CSV exports.

### Built-in anti-cheating

| Layer | What it does |
|---|---|
| **Live in-app camera** | Photos are taken inside the app; gallery upload is blocked (only available in a labelled Test / judge mode) |
| **Before/after at the same spot** | AI compares the check-out photo with the check-in photo and flags a different place |
| **Screen and printout detection** | AI flags photos of a monitor, phone screen or printed picture |
| **Scene checks** | AI flags indoor photos and lighting that doesn't match the time of day (e.g. daylight at 2 am) |
| **Trusted server time** | Our Cloudflare Worker stamps every scan with server time, so changing the phone's clock doesn't help |
| **Minimum stay** | Check-out within 20 minutes of check-in is flagged |
| **Location match** | Check-out more than 150 m from check-in is flagged |
| **Daily XP cap and repeat-spot halving** | Max 60 XP a day; a second clean-up at the same spot on the same day earns half |
| **Trust score** | Each flagged photo costs 15 trust points; below 50, XP is paused for review |
| **Human confirmation** | The visitor's count is stored next to the AI count for audits |

Flagged scans earn no XP. **Phase 2 (native app):** device attestation (Play Integrity / App Attest), hardware-signed captures, mock-GPS blocking, duplicate-photo detection and a server-side points ledger.

**For judges:** on a laptop, open **Me → Advanced settings → Test / judge mode** to upload photos from your computer. Time and place rules are relaxed in this mode; screen detection still applies.

### Security and cost controls

- The API key is never in this repository or on users' phones; it lives in Cloudflare's secret store.
- The Worker only accepts requests from our site, limits each phone to 30 scans per hour and the whole app to 200 per hour, and rejects oversized uploads.
- The Gemini free tier and Cloudflare free plan stop at their limits rather than charging.

---

## Run it yourself

1. Fork this repository and enable **GitHub Pages** (Settings → Pages → Deploy from branch → `main` / root).
2. Create a free **Cloudflare Worker**, paste in [`worker.js`](worker.js), and add the variables `GEMINI_KEY` (secret, from [Google AI Studio](https://aistudio.google.com)) and `ALLOWED_ORIGIN` (your Pages address, e.g. `https://yourname.github.io`).
3. In `index.html`, set `PROXY_URL` to your Worker address.
4. Open the Pages link on a phone (HTTPS is required for the camera and GPS).

No build step: the whole app is one `index.html` file.

**Tech:** HTML, CSS, JavaScript · Google Gemini vision API (object detection with bounding boxes) · Cloudflare Workers · browser geolocation and local storage.

---

## Scaling plan and business model

Kashta Clean grows the way coalition loyalty programmes do: **more partners make rewards more valuable, which brings more users, which attracts more partners.**

| Stage | Scope | Who pays for rewards and running costs |
|---|---|---|
| **1. Pilot (now)** | Al Dhafra camps, beaches and Liwa Festival areas | 2-3 local partners (cafés, camping shops, camp operators) giving vouchers |
| **2. Al Dhafra-wide** | Any public space in Al Dhafra: parks, wadis, roadsides, festival grounds | Municipality sponsorship for the operator dashboard, plus more partners |
| **3. UAE network** | Every emirate's camping zones, beaches and events | Brands, event organisers and, potentially, links with existing UAE loyalty programmes |

**Why each side joins**

- **Visitors:** rewards, league status, and (in camping zones) proof of a clean exit.
- **Partners:** new customers and foot traffic, plus ESG/CSR reporting ("our customers removed X items of litter").
- **Municipalities and authorities:** a live litter hotspot map, fewer site inspections, and verified pollution reports.
- **Event organisers:** cleaner venues and lower clean-up costs.

**Keeping it fair at scale:** as rewards gain real value, people may bring their own litter to "clean up". Kashta Clean rewards **clean exits** more than items collected, caps daily XP, halves repeat clean-ups at the same spot, tracks a trust score, and adds random spot-checks. The camping permit link becomes an optional module for camping zones, not a requirement.

---

## Roadmap

| Next | Why |
|---|---|
| **Live shared data** for the operator dashboard (Worker + database) instead of simulated records and CSV import | Real-time view for inspectors |
| **Shareable "I left the desert cleaner" card** | Lets visitors post their before/after and spreads the habit |
| **Real shared league** (Worker + database) and **real partner vouchers** with Al Dhafra businesses | Turns the simulated parts into a live system |
| **Native app (Phase 2):** device attestation, hardware-signed captures, mock-GPS blocking, duplicate-photo detection, server-side points ledger | Bank-grade anti-cheating once rewards have real value |
| **Guided 4-direction photos** and face blurring | Harder to cheat; protects privacy |
| **Offline capture** with later upload | Weak signal in the desert |
| **Pilot** with a Liwa camp operator or Al Dhafra Municipality, including a clean-exit link to permits and deposits | Real-world deployment |

---

## Sources

1. Eriksen, M., Lusher, A., Nixon, M. & Wernery, U. (2021). The plight of camels eating plastic waste. *Journal of Arid Environments*, 185, 104374. https://doi.org/10.1016/j.jaridenv.2020.104374
2. Science News (2020). Plastic waste forms huge, deadly masses in camel guts.
3. The National. UAE single-use plastic bag ban and the drop in camel deaths from plastic ingestion.
4. Almusallami, M. A. A. et al. (2024). Ingestion of marine debris in juvenile sea turtles in Abu Dhabi, United Arab Emirates. *Marine Pollution Bulletin*, 209, 117029. https://doi.org/10.1016/j.marpolbul.2024.117029
5. Selvaag, S. K. & Evju, M. (2025). Assessing the effectiveness of signs to change littering behavior in a Norwegian national park. *Journal of Outdoor Recreation and Tourism*, 51, 100930. https://doi.org/10.1016/j.jort.2025.100930
6. Greene, D., Demeter, C. & Dolnicar, S. (2023). The comparative effectiveness of interventions aimed at making tourists behave in more environmentally sustainable ways: a meta-analysis. *Journal of Travel Research*. https://doi.org/10.1177/00472875231183701
7. Gulf News (3 January 2026). Al Dhafra Municipality warns against unauthorised camping and public space violations.
8. Gulf News (2024). Camping season starts in Dubai: how to apply for a winter camping permit.
9. Liwa International Festival, official site and event coverage (visitor figure as reported on social media).

---

## Team

**GreenBytes**

| Member | Role |
|---|---|
| Syed Mustufa Hassan | Project lead and pitch |
| Muhammad Rashid Mehmood | Frontend and UX (app, bilingual interface, accessibility) |
| Mohamed Faheem | Backend and AI integration (Cloudflare Worker, Gemini) |
| Inshal Ahmed Syed | Research and problem validation |
| Mohamed Badr Deenar | User testing, data and partnerships |

Built for Tatweer Hackathon Edition 2, Al Dhafra, December 2026.
