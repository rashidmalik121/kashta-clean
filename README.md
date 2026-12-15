# Kashta Clean 🏕️

**Leave it clean, clean up more, get rewarded.**
An AI-verified clean check-out for campsites and beaches in Al Dhafra, Abu Dhabi.

Tatweer Hackathon Edition 2, Track 1: Environment.

## The problem

Hundreds of thousands of people visit Al Dhafra every winter, many of them camping in the dunes or on the coast. Litter left behind harms desert wildlife and marine life: plastic is reported to cause about 1% of camel deaths in the UAE, and a 2024 Abu Dhabi study found plastic in juvenile sea turtles. Nobody can inspect every campsite by hand.

## What it does (working core)

1. **Check in:** the visitor photographs their spot on arrival. GPS and time are recorded, and AI notes any litter that was already there.
2. **Check out:** before leaving, they photograph the same spot. AI (Google Gemini vision) finds every visible litter item and draws a box around each one.
3. **Confirm:** the visitor confirms or corrects the AI's count, which also measures AI accuracy.
4. **Clean Exit Score:** 100 = clean exit verified and +10 points. Litter left = "clean up and scan again". If the check-out location is more than 150 m from the check-in, it is flagged for inspection.
5. **Snap pollution:** report litter, dumping, oil sheens, abandoned fishing gear or injured wildlife anywhere with photo + GPS, and share it in one tap (+2 points).
6. **My impact:** points, a partner voucher at 30 points (simulated), history, and **CSV export** of all data for proof.

## How to run it

It is a single `index.html` file with no build step.

1. Open the live link (GitHub Pages) on a phone. It must be HTTPS for the camera and GPS to work.
2. Go to **Settings** and paste a free Gemini API key from https://aistudio.google.com (stored only on that phone).
3. Use **Check-in/out**.

## Simulation notes

- Site or permit IDs and the voucher code are **simulated**.
- Testing can happen anywhere (a garden, a beach, a table with sand and litter). Al Dhafra locations are the intended deployment.

## Anti-cheating (built in)

- Camera capture only, GPS and time stamped automatically.
- Check-out must be near the check-in location.
- Points only for a verified clean exit.
- Planned: 4-direction photos, random spot-check audits, daily point caps.

## Next steps

Inspector and operator dashboard (priority list, hotspot map, Zone Health Score), Arabic interface, partner vouchers with a real Al Dhafra business, and a pilot with a camp operator or Al Dhafra Municipality.

## Tech

HTML + JavaScript, Google Gemini API (vision, object detection with bounding boxes), browser geolocation, localStorage.
