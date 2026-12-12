---
case: "SYS-008"
version: "1.0.1"
updatedAt: "2026-12-12"
---
# STAR Script: SYS-008 Warehouse mis-picks, missing set pieces and closing the returns loop

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:SYS-008).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "The product itself passes inspection, but returns stay high. How do you handle it?" | Problem definition, an end-to-end view | Connect orders, locations, picking, the check station and returned goods, and pin it down to fulfillment |
| "For an improvement you made, how do you prove it didn't come from seasonality or order mix?" | Pilot design, control comparison | Pilot at warehouses A and B with C and D unchanged as controls, and look at leading and lagging indicators separately |
| "Return data takes a long time to come back. What do you watch during the pilot?" | Indicator design, statistical basis | Open-carton audits as the leading indicator, and count the return rate only after the return window closes |

## 2. 30-second version

"In e-commerce returns of loungewear sets, return orders caused by wrong color or size and sets missing a piece were 1.9%, against only 0.3–0.5% for other categories on the same basis, and product sampling passed. I linked orders, storage locations, pickers, check stations and returned goods, and found the problem concentrated at warehouses A and B and in sets with similar packaging. We zoned similar SKUs apart, added a scan list for set components, and had the check station run an 'order line – component – carton number' three-point check, piloting for four weeks at warehouses A and B with C and D as controls. Counted after the return window closed, mis-ship returns at the pilot warehouses fell from 2.7% to 0.6%, while the control warehouses went from 1.2% to 1.1%. The cost was about 0.4 extra minutes of picking and checking per order, about $0.06 more labor per order, and the median time to shipment stayed at 18 hours."

## 3. 2-minute version

### Situation
"The e-commerce total return rate for loungewear sets was about 16%, by unit. Of that, return orders caused by 'wrong color or size shipped' and 'set missing a piece' were 1.9% of orders, by order across all 4 warehouses, clearly above the 0.3–0.5% of other categories on the same basis. The problem was concentrated at warehouse A (2.8%) and warehouse B (2.6%), and in sets with very similar packaging. Product sampling passed, so this was a fulfillment quality problem at the shipping stage, not a product quality problem."

### Task
"I had to find where mis-picks and short-ships happened, separate them from product quality returns, and make improvements that could be verified and locked in, without shifting the problem onto lead time."

### Action
1. **End-to-end tracing**: we linked order lines, SKU, color and size, set components, storage location, picker, check station and carrier carton number; photographed returned goods and checked their hangtags and carton marks against the system's pick records, separating warehouse mis-picks, supplier short-packing and consumer ordering mistakes.
2. **Layered Pareto**: every week a Pareto by warehouse, shift, location and packaging similarity, not just ranking warehouses by total return rate. It found four causes: similar colors were stored in adjacent locations, so pick paths easily went wrong; pieces in a set were counted visually by hand, with no component-level barcodes; the check station checked only the outer carton SKU, not color, size or piece count; and return reasons weren't fed back to warehouse teams, so corrections couldn't close the loop.
3. **Change locations and checking**: highly similar SKUs are stored in separate zones with visual color and size cues; set components got a scan list, and the check station runs an 'order line – component – carton number' three-point check.
4. **Two-warehouse pilot with controls**: a four-week pilot at warehouses A and B, where the problem was most concentrated, with C and D left unchanged as controls. During the pilot we watched the leading indicator first: 300 random orders per warehouse per week were opened and checked, counting the share of mis-picked or short-shipped orders. The return rate is the lagging indicator; the return window is 30 days after receipt, so orders shipped during the four-week pilot were counted up to week 8 after the pilot ended, when all windows had closed, and the baseline used the same cut-off rule.
5. **Lock it in**: any new similar SKU or set must pass a storage-location risk review; each shift spot-checks order-level scan completeness, and orders missing component records go automatically to a check; fulfillment return reasons go into the weekly e-commerce quality report and are managed separately from product quality returns."

### Result
"On the leading indicator, the share of mis-picked or short-shipped orders in open-carton audits at the pilot warehouses fell from 2.5% in the four weeks before the pilot to 0.5%, while the control warehouses went from 1.1% to 1.0%. On the lagging indicator, counted after the return window closed, mis-ship returns at the pilot warehouses fell from 2.7% to 0.6% and the control warehouses went from 1.2% to 1.1%, showing the improvement didn't come from seasonal or order-mix changes. The cost was that average picking plus checking time per order rose from 3.9 to 4.3 minutes, about $0.06 more per order at the pilot warehouses' labor rate; the median time from order to shipment stayed at 18 hours, so we didn't shift the problem onto lead time. Also, the lagging indicator can only be confirmed once all return windows close, so verification stretched to week 8 after the pilot ended. The case doesn't record the one-off investment in re-slotting and scan lists."

## 4. Follow-up questions and answer points

### 1. "The total return rate is 16%, so how can you say mis-ships are only 1.9%? Can you compare those numbers?"
- Not directly. 16% is the total return rate by unit, and 1.9% is the share of mis-ship return orders by order; the denominators differ, so you don't divide or convert one into the other.
- I only compare numbers on the same basis: this category's 1.9% against 0.3–0.5% for other categories on the same basis.

### 2. "How did you know it was the warehouse, not supplier packing or consumers choosing wrong?"
- Product sampling passed, which ruled out product quality first.
- Returned goods were photographed and their hangtags, carton marks and the system's pick records checked, sorting warehouse mis-picks, supplier short-packing and consumer ordering mistakes separately, rather than drawing conclusions from return reason codes.

### 3. "The pilot was only four weeks and returns hadn't come back yet. How could you tell whether it worked?"
- During the pilot we watched the leading indicator: 300 random orders per warehouse per week opened and checked, with the pilot warehouses falling from 2.5% to 0.5% and the control warehouses going from 1.1% to 1.0%.
- The return rate is a lagging indicator; the return window is 30 days after receipt, so counting stops only at week 8 after the pilot ended, when all windows have closed, and the baseline uses the same cut-off rule. Data with open windows isn't reported as a result.

### 4. "Could the improvement just be a change in season or order mix?"
- That's why there were controls: warehouses C and D weren't changed in the same period. Mis-ship returns at the control warehouses went from 1.2% to 1.1%, basically unchanged, while the pilot warehouses went from 2.7% to 0.6%.
- With both groups compared over the same period, seasonal and order-mix effects act on both groups at once.

### 5. "With added scanning and the three-point check, what happened to efficiency and cost?"
- Average picking plus checking time per order rose from 3.9 to 4.3 minutes, about $0.06 more per order at the pilot warehouses' labor rate.
- The median time from order to shipment stayed at 18 hours, so lead time wasn't affected. Raise this cost proactively rather than only talking about the drop in returns.

### 6. "Why not just rank warehouses by total return rate to find the problem one?"
- The total return rate mixes in size, preference and other reasons, so a ranking hides where the problem really is.
- A weekly Pareto by warehouse, shift, location and packaging similarity is what showed the problem concentrated in adjacent locations with similar colors and in sets with similar packaging.

### 7. "How do you make sure the improvement doesn't slip back after a while?"
- Any new similar SKU or set must pass a storage-location risk review; each shift spot-checks order-level scan completeness, and orders missing component records go automatically to a check.
- Fulfillment return reasons go into the weekly e-commerce quality report, separate from product quality returns, so reasons get fed back to warehouse teams, which was the missing loop.

## 5. Common mistakes

- **Mixing the unit and order bases**: 16% is by unit and 1.9% is by order, so they can't be divided or converted, and you can't say "mis-ships make up X% of total returns".
- **Treating the leading indicator as the final result**: the open-carton audit's 2.5% to 0.5% is the pilot's leading indicator; the result is the 2.7% to 0.6% counted after the return window closed, so don't mix the two sets of numbers.
- **Calling it a product quality problem**: product sampling passed, so this is a fulfillment quality problem, and its return reasons are managed separately from product quality returns.
- **Leaving out the control warehouses**: talking only about the pilot warehouses' drop isn't persuasive enough; also give the control warehouses' 1.2% to 1.1%.
- **Talking only about results, not costs**: about 0.4 extra minutes per order, about $0.06 of labor per order, and the lagging indicator waiting until week 8 after the pilot should all be raised proactively; the case doesn't record the one-off investment, so don't make up numbers.

## 6. Debrief: if I did it again

- The loop feeding return reasons back to warehouse teams should have been built from the start; it was missing before, so corrective actions couldn't reach the teams.
- The storage-location risk review for new similar SKUs or sets should be done at product launch, not after the return rate climbs.
- The pilot covered only warehouses A and B; the case doesn't record whether it was rolled out to C and D, the effect after rollout, or the one-off investment, so the next step is to fill in data on the same basis.
