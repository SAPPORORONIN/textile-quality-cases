---
case: "HT-010"
version: "1.0.3"
updatedAt: "2026-12-12"
---
# STAR Script: HT-010 Throw pillows: cover-to-insert fit and loft recovery from compression packaging

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:HT-010).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "The product has no manufacturing defect, but returns and bad reviews won't come down. What do you do?" | Problem definition, end-to-end thinking | Treat cover size, insert recovery, packaging and storage, and page expectations as one chain |
| "Consumers say it's 'not fluffy enough'. Why not just add more fill?" | Root cause analysis, technical trade-offs | First code "product doesn't fit", "not recovered at unboxing" and "expected more" separately, then change the pair together |
| "You changed the return reason codes. How do you prove the drop isn't reclassification?" | Metric definitions, honest presentation | The 8 weeks before were recoded order by order, cross-checked with the old-code total of 5.3% to 2.7% |

## 2. 30-second version

"Neither the pillow covers nor the inserts had obvious manufacturing defects, but e-commerce reviews kept saying 'corners are empty', 'not fluffy enough the day it's unpacked' and 'looks small'. Loft-related returns were 4.4% of units sold, concentrated in compression-packed SKUs and cross-warehouse shipments. I linked cover size, insert fill weight, packaging compression ratio, warehouse, transit time and unboxing reviews, and confirmed four factors stacking up: covers at the lower tolerance limit, inserts slow to recover after compression, inconsistent compression ratios across warehouses, and a page that didn't mention recovery time. Instead of just adding fill or enlarging the cover, I reconfirmed the cover and insert as a matched pair, standardized compression and storage conditions, and added unboxing recovery instructions. After 8 comparable weeks, loft-related returns fell to 1.9%, and the old-code total fell from 5.3% to 2.7%. The limits: preference returns only went from 0.9% to 0.8%, outlier warehouses still need monitoring, and the case doesn't record the cost of the improvement."

## 3. 2-minute version

### Situation
"This was a throw pillow where neither the cover nor the insert had obvious manufacturing defects, but e-commerce reviews kept saying 'corners are empty once it's in the cover', 'not fluffy enough the day it's unpacked' and 'looks smaller than expected'. Loft-related returns were 4.4% of units sold, concentrated in compression-packed SKUs and cross-warehouse shipments. Before, all these returns were recorded under the old code 'not as described', which didn't show whether it was a product, logistics or expectation problem."

### Task
"I had to separate three kinds of factor: the product not fitting, not recovering after unboxing, and consumers expecting more, improve on the real cause rather than blindly adding fill, and prove the improvement worked on a basis that would hold up to follow-up questions."

### Action
1. **Link data across the whole chain**: I linked cover size, insert fill weight, packaging compression ratio, warehouse, transit time, unboxing reviews and return reason, and found the problem concentrated in compression-packed SKUs and cross-warehouse shipments.
2. **Measure and code separately**: cover flat dimensions, insert recovery height, recovery time and corner fill after assembly were each measured. 'Product doesn't fit', 'not recovered at unboxing' and 'consumer expected more' were coded separately. Returns in the 8 weeks before were recoded order by order under the new codes, based on return notes and unboxing reviews, with a physical check of 20% of returns.
3. **Confirm the root causes**: finished cover dimensions were at the lower tolerance limit, leaving too little corner allowance with an insert of the same nominal size. Insert recovery time after compression depended on the fill material and warehouse temperature. Compression ratios differed between warehouses, so the experience varied. And the page used fully expanded studio photos, without mentioning fluffing or recovery time after unpacking.
4. **Change the pair, not one dimension**: the cover and insert were reconfirmed as a matched pair for size and corner fill, without simply enlarging the cover to the point of losing its crisp look.
5. **Standardize packaging and storage**: compression ratio, sealing time and warehouse stacking conditions were standardized, with recovery verified on samples with different transit times.
6. **Manage expectations**: packaging added illustrated instructions, a recommended recovery time and self-service troubleshooting steps for customer service, and the page shows the state after unpacking and after recovery."

### Result
"After 8 comparable weeks, loft-related returns fell from 4.4% to 1.9%, and negative unboxing reviews fell too. To rule out reclassification, I also report the old-code basis: the 'not as described' total fell from 5.3% to 2.7%. On comparability, each 8-week period excluded the holiday season and had one promotion at the same discount depth, warehouse shipment shares differed by no more than 3 percentage points, and the SKU mix was unchanged. I'd bring up the limits myself: preference returns (wanting firmer or softer) only went from 0.9% to 0.8%, which isn't something this improvement can solve; outlier warehouses still need monitoring; the case doesn't record the order in which measures went live or their individual contributions; and it doesn't record the investment in packaging, page and storage changes either. On the system side, changes to cover, insert or packaging must be reviewed together as a set, warehouse compression ratio and recovery height are spot-checked monthly, and once page and packaging instructions are updated, customer-service scripts and return reason codes are updated with them."

## 4. Follow-up questions and answer points

### 1. "Consumers say it's not fluffy enough. Isn't adding fill the quickest fix?"
- You have to separate the causes first. Adding fill doesn't solve 'not recovered at unboxing' or 'expected more', which is why they were coded separately first, to avoid adding fill blindly.
- One root cause was the cover sitting at the lower tolerance limit and leaving too little corner allowance, so what changed was how the cover and insert fit as a pair, without enlarging the cover to the point of losing its crisp look.

### 2. "You recoded. Could 4.4% to 1.9% just be a change in classification?"
- Returns in the 8 weeks before were recoded order by order under the new codes, and 4.4% is the recoded figure, so before and after are compared on the same codes.
- Then cross-check with the old-code total: on the old basis, 'not as described' fell from 5.3% to 2.7%, so the improvement wasn't caused by reclassification.
- Recoding was based on return notes and unboxing reviews, with a physical check of 20% of returns.

### 3. "How did you rule out swings from season or promotions?"
- Each 8-week period excluded the holiday season and had one promotion at the same discount depth.
- Warehouse shipment shares differed by no more than 3 percentage points, and the SKU mix was unchanged.

### 4. "Why manage warehouses? Isn't that outside product quality?"
- Compression ratios differed between warehouses, so the same product had a different unboxing experience, and insert recovery time also depends on warehouse temperature.
- So compression ratio, sealing time and stacking conditions were standardized, with recovery verified across different transit times. The lock-in says warehouse compression ratio and recovery height are spot-checked monthly, rather than judging by outgoing appearance alone.

### 5. "Does changing page and packaging instructions count as quality improvement?"
- Yes, it was one of the root causes: the page used fully expanded studio photos and didn't mention fluffing or recovery time after unpacking, so the gap consumers felt at unboxing turned into returns.
- Packaging added illustrations, a recommended recovery time and self-service troubleshooting steps, the page shows the state after unpacking and after recovery, and once the instructions changed, customer-service scripts and return reason codes were updated with them.

### 6. "Why did preference returns barely drop?"
- Wanting firmer or softer is consumer preference and isn't counted as a loft reason, at 0.9% before and 0.8% after.
- That category was never the target of this improvement. It's listed separately so it doesn't hide or inflate the loft improvement.

### 7. "How do you stop the problem coming back?"
- Changes to cover, insert or packaging must be reviewed together as a set, so changing one on its own doesn't break the fit again.
- Warehouse compression ratio and recovery height are spot-checked monthly, with outlier warehouses still monitored.

## 5. Common mistakes

- **Calling it a manufacturing defect**: neither cover nor insert had obvious manufacturing defects. The problem was fit allowance, compression recovery, warehouse differences and page expectations stacking up.
- **Reporting only the new-code basis**: 4.4% is the recoded figure, and you need to give the old-code total of 5.3% to 2.7% too, or the interviewer will suspect reclassification.
- **Mixing up denominators**: 4.4% and 1.9% are shares of units sold, not of returns.
- **Describing the fix as "add fill" or "enlarge the cover"**: this case specifically stresses not adding fill blindly and not enlarging the cover to the point of losing its crisp look.
- **Talking only about results and skipping limits and cost**: preference returns barely changed, outlier warehouses still need monitoring, the measures' contributions weren't split out, and the case doesn't record the investment. Bring all of these up yourself.

## 6. Debrief: if I did it again

- Returns sat under 'not as described' for a long time, which is why they had to be recoded order by order afterward. The reason codes should have separated product, unboxing recovery and preference from the start.
- A cover at the lower tolerance limit passes on its own, but causes problems with an insert of the same nominal size. The cover, insert and packaging should have been confirmed as a set at project start, rather than each released against its own single-item tolerance.
- The case doesn't record the order the measures went live, and their individual contributions weren't separated. The investment in packaging, page and storage changes should also have been recorded, to evaluate the project's cost fully.
