## 1. Background and problem

The e-commerce total return rate for loungewear sets was about 16% (by unit). Return orders caused by "wrong color/size shipped" and "set missing a piece" were **1.9%** of orders (by order, all 4 warehouses), clearly above the 0.3–0.5% mis-ship return rate of other categories on the same basis; the two rates have different denominators (units vs orders) and are not converted into each other. The problem was concentrated in two warehouses (warehouse A 2.8%, warehouse B 2.6%) and in sets with very similar packaging. Product sampling passed, so the problem was fulfillment quality at the shipping stage.

## 2. End-to-end tracing

- Linked order lines, SKU, color and size, set components, storage location, picker, packing check station and carrier carton number.
- Returned goods were photographed and their hangtags and carton marks checked against the system's pick records, separating warehouse mis-picks, supplier short-packing and consumer ordering mistakes.
- A weekly Pareto by warehouse, shift, location and packaging similarity, rather than ranking warehouses only by total return rate.

## 3. Root Cause and improvement

1. Similar colors were stored in adjacent locations, so pickers easily took the wrong one;
2. Pieces inside a set were counted visually by hand, with no component-level barcodes;
3. The packing check station checked only the outer carton SKU, not color, size or piece count;
4. Return reasons were not fed back to warehouse teams, so corrective actions never closed the loop.

## 4. Continuous improvement Verification

- Locations were rearranged, separating highly similar SKUs into different zones with visual color/size cues;
- A scan list was added for set components, and the packing check station runs a three-point check of "order line – component – carton number";
- A four-week pilot ran at warehouses A and B, where the problem was most concentrated; warehouses C and D were left unchanged as controls.
- **Leading indicator**: returns start only after consumers receive the goods, and most do not come back within four weeks, so during the pilot, post-shipment open-carton audits came first: 300 random orders per warehouse per week were opened and checked, counting the share of mis-picked or short-shipped orders. The pilot warehouses fell from 2.5% in the four weeks before the pilot to 0.5%; the control warehouses went from 1.1% to 1.0%.
- **Return rate (lagging indicator)**: the return window for this category is 30 days after receipt. For orders shipped during the four-week pilot, returns were counted up to week 8 after the pilot ended, when all windows had closed; the baseline used orders shipped in the four weeks before the pilot, with the same cut-off rule. Mis-ship returns at the pilot warehouses fell **from 2.7% to 0.6%**, and the control warehouses went from 1.2% to 1.1%, showing the improvement did not come from seasonal or order-mix changes.
- **Lead time and cost**: average picking plus checking time per order rose from 3.9 to 4.3 minutes (about 0.4 minutes more), about $0.06 more per order at the pilot warehouses' labor rate; the median time from order to shipment stayed at 18 hours, so the problem was not shifted onto lead time.

## 5. Control mechanism

1. Any new similar SKU or set must pass a storage-location risk review;
2. Each shift spot-checks order-level scan completeness, and orders missing component records go automatically to a check;
3. Fulfillment return reasons are included in the weekly e-commerce quality report and managed separately from product quality returns.

## 6. STAR Talking Points

- **Situation**: product quality passed, but e-commerce mis-picks and short-ships kept driving returns.
- **Task**: connect orders, storage locations and returned goods to pin down the fulfillment step.
- **Action**: re-slotted similar SKUs, added component scanning and ran a two-warehouse pilot.
- **Result**: mis-ship returns at the pilot warehouses fell from 2.7% to 0.6% (counted after the return window closed), while the control warehouses were essentially unchanged; the cost was about 0.4 extra minutes of picking and checking per order, about $0.06 more labor per order, with the median shipping time held at 18 hours.
