# Aftershow

An independent sales demonstration for ScanCent (KSHIPRA AI LTD). No association with any business is implied. This is a static site. No build, external runtime dependencies, account, API, tracking, submissions or customer data.

## Run

From this directory, run `python3 -m http.server 46123 --bind 127.0.0.1` and open http://127.0.0.1:46123/. Browser modules need HTTP. The public files are index.html, style.css, app.js, market.js, poster.js, ticket.svg, seats.svg and fonts/. Typeface licences are in fonts/. All illustrations are drawn for this demo.

## Try it

- Switch Fox from 3 pm to 9 pm, then try 10 pm. Compare Revue at 9 pm. Select either eligible advertiser at 6 pm.
- Return to Fox at 3 pm. Try the offer and simulate checkout. A sale caused by the ad flips the sample from a $1 loss to $3 above cost. Giving a regular the same offer simply costs $1. Reset restores one scenario.
- Change the pilot figures, save a CSV row, save the ad PNG or print the pitch as a single page. Figures stay separate by venue, finish and advertiser while the page is open. A reload clears them. No browser storage or backend.
- The control beside Sources turns motion off or restarts the preview. System reduced motion starts still.

## Evidence and assumptions

[ScanCent’s public role description](https://drive.google.com/file/d/1LUx5IgDnx9_lL7VOSTPeXOu-sQNIt7RT/view) describes a Canadian venue and advertiser network. Its wording about venues earning from their space and foot traffic appears on the page. The cinema placement, after-film offers, fixed fee, customer flow, rotation by finish time and measurement design are proposals. No ScanCent software features, pricing, partnerships, showtimes, returns or arrangements are claimed.

Public business pages checked in December 2026. All times below are local on ordinary Saturdays.

| Prospect | Public evidence |
| --- | --- |
| [Fox Theatre](https://www.foxtheatre.ca/advertising-sponsorships/) | 2236 Queen St E. Monthly pre-show placement with at least three 10-second appearances per screening. Static PNG or JPG at 1998 × 1080. The demo previews one appearance. |
| [Ed’s Real Scoop, The Beach](https://www.edsrealscoop.com/thebeach) | 2224 Queen St E. 11:30 am to 9 pm. |
| [Xola](https://www.xolarestaurant.com/) | 2222 Queen St E. 5 pm to 10 pm. [Menu](https://www.xolarestaurant.com/menu) links to taco offerings. |
| [Revue Cinema](https://revuecinema.ca/advertise/) | 400 Roncesvalles Ave. Limited pre-show advertiser slots and a monthly mix. Confirm all specs, including size, before using the preview. |
| [Ed’s Real Scoop, Roncesvalles](https://www.edsrealscoop.com/roncesvalles) | 189 Roncesvalles Ave. 11 am to 9 pm. |
| [Pizzeria Defina](https://pizzeriadefina.com/) | 321 Roncesvalles Ave. Noon to 9:30 pm, walk-ins. |

The fixed 45-minute minimum to close is a screening rule. It does not establish transit time, last orders, availability or capacity. Check these in person, confirm slot splitting and permissions, and obtain actual rates first. All offers, codes, margins, fees, order counts and results are fictional. No staff details are collected or displayed.

## Test

Requires Node 22+, Playwright with Chromium, and Poppler utilities (pdfinfo and pdftotext). Start the server above. Use an existing Playwright installation or install one outside the public directory.

```sh
QA=$(mktemp -d)
npm install --prefix "$QA" --no-save playwright
"$QA/node_modules/.bin/playwright" install chromium
NODE_PATH="$QA/node_modules" OUT=../scancent-qa node test.cjs
```

Use CHROMIUM for an existing Chromium executable or DEMO_URL to override the server URL. Source-link checks require network access. The script opens isolated desktop and emulated touch contexts, checks all controls, errors, recovery, positive and negative decisions, scenario isolation, links, downloads, print contents and page count, motion and responsive widths. It closes its browser even on failure. Inspect the PNGs and PDFs written to OUT. No deployment scripts are included.
