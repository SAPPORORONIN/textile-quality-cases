## 1. Background and problem

The fitted sheet line had no lot-wide quality incident, but e-commerce returns for "won't fit over the mattress", "corners pop off" and "too tight with a topper" were high. Fit-related returns were **6.9%** of units sold (the line's total return rate was about 11%). The finished pocket depth met specification; the problem was that the product page gave only the mattress length and width and did not clearly state the range of mattress depths the sheet fits.

## 2. End-to-end tracing

- Linked order SKU, mattress size, the depth the customer entered, whether a topper was used, warehouse and return reason.
- Measured different mattress depths against fitted-sheet pocket depths on site, producing a fit matrix for 8–12, 13–16 and 17–20 inches.
- Coded "wrong size" and "elastic too weak" separately, so missing page information would not be covered up by a stronger elastic.

## 3. Root Cause and improvement

1. The page gave only the mattress's flat dimensions, without highlighting pocket depth or the height a topper takes up;
2. The outer packaging of SKUs in different depth tiers was almost identical and they were stored together in the warehouse, and some package labels did not show the depth tier, so adjacent tiers were easily mis-shipped;
3. Customer-service advice depended on personal experience, giving inconsistent exchange recommendations;
4. Return data did not feed back into the product page or packaging design.

## 4. Continuous improvement Verification

- Added a "measure your mattress depth" illustration, a pocket-depth selector and topper examples.
- Wrote the depth tier into SKUs, carton marks and warehouse picking rules to reduce mis-shipment of adjacent specifications.
- Set up standard customer-service scripts and an exchange decision tree, recording the customer's actual mattress depth rather than only "wrong size".
- After 10 comparable weeks, fit-related returns fell from **6.9% to 2.8%**; exchanges and negative reviews were monitored at the same time to make sure the improvement was not just a shift of after-sales cost.
- **Note on definitions**: reason codes were split during the improvement period, so before/after comparisons must use the same coding. Returns in the 10 weeks before were retrospectively recoded order by order under the new codes (based on return notes and customer-service records, with a physical check of 20% of returns); 6.9% is the recoded figure. Old and new codes (denominator: units sold; mis-shipments counted by order, and this line is essentially one item per order):

  | Old code "wrong size" | New code | 10 weeks before | 10 weeks after |
  | :--- | :--- | :---: | :---: |
  | Mattress/topper depth doesn't fit | Fit reason (fit-return-rate) | 6.9% | 2.8% |
  | Elastic too weak | Quality reason, counted separately | 0.6% | 0.5% |
  | Warehouse shipped the adjacent depth tier | Mis-ship (misship-return-rate), not counted as fit | 0.5% | 0.1% |
  | Total (old-code basis) | — | 8.0% | 3.4% |

  On the old-code basis the total also fell from 8.0% to 3.4%, so the improvement was not caused by reclassification. The drop in mis-shipments came from putting the depth tier into SKUs, carton marks and picking rules, and is reported separately.
- **Comparability**: each 10-week period had one site-wide promotion at the same discount depth; the sales split between the brand's own site and marketplace channels differed by no more than 2 percentage points, and the Queen/King split by no more than 3 percentage points; no depth tiers were added or delisted during the period.

## 5. Control mechanism

1. A mattress-depth fit matrix must be completed before any new fitted-sheet SKU goes live;
2. The depth tier must be consistent across the product page, packaging and warehouse master data;
3. Depth ranges with high returns are reviewed monthly, adjusting the pattern or SKU mix if needed.

## 6. STAR Talking Points

- **Situation**: fitted sheets passed quality checks, but customers returned them because mattress-depth fit was unclear.
- **Task**: determine whether the problem came from product dimensions, page information or fulfillment mis-shipments.
- **Action**: built a fit matrix, redid the page's measuring guidance, and aligned SKUs and warehouse rules.
- **Result**: fit-related returns fell from 6.9% to 2.8%.
