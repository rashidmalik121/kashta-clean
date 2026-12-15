# Milestone 3: What works and who tested it

**Team:** GreenBytes · **Track:** 1, Environment · **Date:** 15 December 2026

## What our working core does today

- **Check in:** the visitor photographs their spot; GPS and time are recorded and AI notes any litter already there.
- **Check out:** the visitor photographs the same spot; AI (Google Gemini vision, through our Cloudflare Worker) detects each litter item and draws a box around it.
- **Human confirmation:** the visitor corrects the AI count with +/− buttons.
- **Clean Exit Score** (0 to 100) with a location check (check-out must be within 150 m of check-in).
- **XP, daily streak, league and rewards:** clean exit +10 XP, each pre-existing litter item cleaned +2 XP, each report +2 XP; weekly league and a voucher wallet.
- **Snap pollution:** report litter, dumping, oil sheens, fishing gear, injured wildlife or habitat damage with photo and GPS, shared in one tap.
- **English and Arabic**, dark mode and accessibility options (larger text, high contrast, simple mode, reduce motion).
- **CSV export** of all results.

**Simulation notice:** site or permit IDs, league opponents and partner vouchers are simulated. Testing took place outside Al Dhafra, which the rules allow; the intended deployment is Al Dhafra's campsites, festival areas and beaches.

## Tester 1

- **Role:** Beachgoer
- **How they tested:** Live, on their own phone, using the app link
- **What they did:** Checked in, left 4 pieces of litter at their spot, then picked all 4 up and checked out.
- **What happened:** The AI correctly confirmed that all 4 items had been removed. The tester received a Clean Exit Score of 100 and XP. Everything worked as intended.
- **What they said:** "It's nice to have an app that promotes cleanliness and rewards you for it." "If I was walking by and saw some litter, I would definitely clean it up and get points using the app."
- **Would they use it?** Yes, including for picking up other people's litter.

## Tester 2

- **Role:** University student who regularly visits festivals
- **How they tested:** Live, on their own phone, using the app link
- **What they did:** Checked in and placed 9 pieces of litter, then ran the check-out scan and cleaned up.
- **What happened:** The AI detected 7 of the 9 items (2 missed). The human confirmation step allows the count to be corrected.
- **What they said:** "It's a nice idea and needs refinement. The message is great though, as littering is becoming abundant in areas like these festivals in Al Dhafra." "I will use it and tell others to use it also because I like environmental conservation."
- **Would they use it?** Yes, and they would recommend it to others.

## Results so far

| Test | Real litter items | AI detected | Detection rate | Outcome |
|---|---|---|---|---|
| Tester 1 | 4 | 4 (all confirmed removed) | 100% | Clean exit verified, score 100 |
| Tester 2 | 9 | 7 | 78% | 2 small items missed; human confirmation available |
| **Total** | **13** | **11** | **85%** | |

Small sample: these are first results from 2 testers, presented as a pilot.

## What we learned and what we will change

1. **The AI misses some items when there is a lot of litter** (7 of 9 for Tester 2). The human confirmation step is essential, and we will add guided multi-angle photos and daylight tips, and track AI accuracy over more tests.
2. **Rewards motivate people to clean up litter that isn't theirs** (Tester 1). This supports our "clean up more" bonus (+2 XP per pre-existing item cleaned), and we plan a quick "I picked up litter" scan that works without a full check-in.
3. **Festival-goers see litter at Al Dhafra festivals as a real, growing problem** (Tester 2). This confirms Liwa Festival camps and festival areas as our first target.
4. **"Needs refinement":** we will keep improving accuracy and the interface, collect more test data, and approach a real voucher partner.
5. **Both testers would use it and recommend it**, which supports word-of-mouth adoption.

## Link showing it working

- **Live demo:** [https://rashidmalik121.github.io/kashta-clean/](https://rashidmalik121.github.io/kashta-clean/)
- **Video:** [https://youtube.com/shorts/1FPrnoXB8r0](https://youtube.com/shorts/1FPrnoXB8r0)
