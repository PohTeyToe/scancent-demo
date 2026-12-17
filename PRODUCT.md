# Aftershow sales pilot

## The decision

Which neighbour could use a cinema’s audience after the credits, and would either side want another run? ScanCent describes the advertiser opportunity as reaching customers “where they already are.” A pre-show placement is sold before the film. The customer needs a place still serving after it.

Fox’s Saturday example makes the distinction concrete. Ice cream at 2224 Queen East is possible at 3 pm, before the restaurant at 2222 opens. By 9 pm the ice cream shop has closed, while the restaurant lists another hour. A 9 pm finish near Revue leaves neither proposed shop the full 45 minutes. Skipping that slot is a valid outcome.

## Pilot design

1. Verify Saturday finishes, walk each route, check kitchen cutoffs and get written approval for the creative and time window. Both cinemas already offer advertising. Pitch a local buyer and a way to measure the visit. Do not assume the monthly placement can be split.
2. Ask the venue and shop to agree on the fee, a service limit, a single discount per order and a stop condition for queues. Put one code on the pre-show slide. Saying it at checkout avoids any need to use a phone in the theatre.
3. Compare like Saturday windows with and without the slide. Alternate comparable slots, record attendance and note other promotions. Count codes separately from the estimated increase in orders. Adjust the test if windows differ materially. A customer’s simulated answer demonstrates the distinction, it cannot measure real causality.
4. Review incremental margin, capacity and feedback with each side. Export one scenario per CSV and log the next conversation. Repeat a positive case only after validating costs and service.

## Calculation

The advertiser pays a flat sample venue fee and funds every discount. The venue receives that fee before its own costs. Advertiser net equals estimated extra orders times pre-discount contribution per order, less all discounts and the venue fee. It excludes other costs, including any platform fee. Calculations use integer cents. Positive net gives Repeat, zero gives Break-even, and a loss gives Hold.

For a fixed number of codes and positive margin, the minimum profitable extra orders are total cost divided by margin, rounded down, plus one. A zero margin cannot cover a positive cost. Extra orders are capped at uses, a deliberately narrow model of coded sales. Changing the projected number of uses changes the threshold.

## Design

Three approaches considered were a prospect directory, a counter receipt and a cinema showing the exact ad. The cinema makes the venue’s inventory and advertiser’s offer visible together. Curtains reveal each new creative. The thin gold line times a ten-second Fox appearance. Revue has no timer because its duration is unconfirmed. The artwork is a static PNG even though its surrounding theatre moves. The ledger is kept in memory so different scenarios can be compared without retaining customer information.

Source URLs and operating assumptions are in README.md and in Sources on the page.
