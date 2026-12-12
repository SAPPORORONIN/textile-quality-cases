---
case: "HT-009"
version: "1.0.0"
updatedAt: "2026-12-12"
---
# STAR Script: HT-009 Fitted sheets: mattress depth fit and product-page information

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:HT-009).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Product inspection all passed, but returns stayed high. How did you handle it?" | Problem definition, cross-functional continuous improvement | Pocket depth met spec; the problem was that the page didn't say which mattress depths it fits |
| "You changed the return reason codes. Are the before and after data still comparable?" | Metric definitions, verifying effect | The 10 weeks before were recoded order by order under the new codes, with a total on the old-code basis as well |
| "Returns went down. Could the problem just have moved to customer service or the warehouse?" | Presenting cost and limits honestly | Mis-shipments reported separately; exchanges and reviews monitored at the same time; the case doesn't record the investment |

## 2. 30-second version

"The fitted sheet line had no lot-wide quality incident, and finished pocket depth met spec, but fit-related returns were 6.9% of units sold, with the line's total return rate about 11%. I linked orders, mattress size, the depth customers entered, topper use, warehouse and return reason, built a three-tier fit matrix for 8-12, 13-16 and 17-20 inches, and confirmed the problem was the page giving only mattress length and width, packaging that made depth tiers hard to tell apart, and inconsistent customer-service scripts. After the improvement, the page added a depth-measuring illustration and a depth selector, the depth tier went into SKUs, carton marks and picking rules, and customer service uses a standard exchange decision tree. Over 10 comparable weeks, fit-related returns fell from 6.9% to 2.8%, and on the old-code basis the total fell from 8.0% to 3.4%. On cost, the case doesn't record the investment, and I'd say so plainly. Recoding and the 20% physical check were extra work, and quality returns for weak elastic are still 0.5%."

## 3. 2-minute version

### Situation
"The fitted sheet line had no lot-wide quality incident, but in e-commerce returns, 'won't fit over the mattress', 'corners pop off' and 'too tight with a topper' were a high share. Fit-related returns were 6.9% of units sold, and the line's total return rate was about 11%. Finished pocket depth itself met spec. The problem was that the product page gave only the mattress length and width and didn't clearly state the range of mattress depths it fits."

### Task
"I had to work out whether these returns really came from product dimensions, page information or warehouse mis-shipments, improve on the real cause, and prove the improvement worked on a comparable before-and-after basis, not by changing codes to make the numbers look better."

### Action
1. **Join up the data**: I linked order SKU, mattress size, the depth the customer entered, whether a topper was used, warehouse and return reason, instead of looking only at a vague 'wrong size'.
2. **Build a fit matrix**: measured different mattress depths against fitted-sheet pocket depths on site, giving a three-tier fit matrix for 8-12, 13-16 and 17-20 inches to judge which depth goes with which tier.
3. **Split the reason codes**: coded 'wrong size' and 'elastic too weak' separately, so missing page information wouldn't be covered up with a stronger elastic. The warehouse shipping the adjacent depth tier was listed separately as a mis-ship, not counted as a fit reason.
4. **Find the four root causes**: the page gave only flat dimensions, without highlighting pocket depth or the height a topper takes up. Outer packaging for different depth tiers was almost identical, they were stored together in the warehouse, and some labels didn't show the depth tier, so adjacent tiers were easily mis-shipped. Customer-service exchange advice depended on personal experience and was inconsistent. And return data never fed back into the product page and packaging design.
5. **Targeted improvements**: the page added a 'measure your mattress depth' illustration, a pocket-depth selector and topper examples. The depth tier went into SKUs, carton marks and warehouse picking rules. Customer service uses standard scripts and an exchange decision tree, recording the customer's actual depth rather than just 'wrong size'.
6. **Keep the basis comparable**: returns in the 10 weeks before were recoded order by order under the new codes, based on return notes and customer-service records, with a physical check of 20% of returns. Each 10-week period had one site-wide promotion at the same discount depth, the sales split between the brand's own site and marketplace channels differed by no more than 2 percentage points, the Queen/King split by no more than 3 percentage points, and no depth tiers were added or delisted during the period."

### Result
"After 10 comparable weeks, fit-related returns fell from 6.9% to 2.8%. On the old-code basis the total also fell from 8.0% to 3.4%, which shows the improvement wasn't caused by reclassification. The warehouse shipping the adjacent depth tier fell from 0.5% to 0.1%, which came from putting the depth tier into SKUs, carton marks and picking rules, and is reported separately, not counted as a fit result. I'd bring up the cost and limits myself: the case doesn't record the investment in the page redesign, packaging and warehouse master data changes, or any effect on delivery. Recoding, the 20% physical check and customer service recording actual depth order by order were all extra work. Quality returns for weak elastic went from 0.6% to 0.5%, which isn't something this project solved, and they're still counted separately. We monitored exchanges and negative reviews at the same time to confirm the improvement wasn't just a shift of after-sales cost, but the case doesn't give specific figures. On the system side, a depth fit matrix must be done before any new fitted-sheet SKU goes live, depth tiers must match across the page, packaging and warehouse master data, and depth ranges with high returns are reviewed monthly."

## 4. Follow-up questions and answer points

### 1. "Pocket depth passed. What makes you say it's a page problem and not a product problem?"
- Finished pocket depth itself met spec, so it wasn't a production deviation.
- Returns concentrated on descriptions like 'won't fit over the mattress' and 'too tight with a topper', and the page only gave mattress length and width, didn't state the depth range it fits, and didn't mention that a topper takes up height.
- The fit matrix came from on-site measurement: when mattress depth and pocket depth match a tier, it fits. The problem was consumers choosing the wrong tier.

### 2. "You changed the reason codes. Is 6.9% to 2.8% just reclassification?"
- No. Returns in the 10 weeks before were recoded order by order under the new codes, based on return notes and customer-service records, with a physical check of 20% of returns, and 6.9% is the recoded figure.
- There's also a basis the split doesn't affect: the old-code 'wrong size' total fell from 8.0% to 3.4%.

### 3. "Why not just make the elastic stronger so the sheet goes on more easily?"
- That would cover up the missing page information. The real cause is that consumers didn't know which depth tier to choose, and elastic can't fix choosing the wrong tier.
- That's why 'wrong size' and 'elastic too weak' are coded separately. Weak elastic is a quality reason, counted separately, at 0.6% before and 0.5% after.

### 4. "How did you make sure the two 10-week periods were comparable?"
- Each 10-week period had one site-wide promotion at the same discount depth.
- The sales split between the brand's own site and marketplace channels differed by no more than 2 percentage points, and the Queen/King split by no more than 3 percentage points.
- No depth tiers were added or delisted during the period.

### 5. "Mis-shipments went down too. Did you count that in the result?"
- Not as a fit reason. The warehouse shipping the adjacent depth tier is classed as a mis-ship and went from 0.5% to 0.1%, reported separately.
- Its drop came from writing the depth tier into SKUs, carton marks and picking rules. Mis-shipments are counted by order, and this line is essentially one item per order, so it can sit in the same table as return rates counted by units.

### 6. "With fewer returns, could it just have turned into exchanges or bad reviews?"
- That's exactly what we were worried about, so during the improvement we monitored exchanges and negative reviews at the same time, to confirm it wasn't just a shift of after-sales cost.
- The case doesn't give specific figures for exchanges and reviews, so don't add a number yourself in the interview. Just say they were monitored.

### 7. "How do you stop the problem coming back?"
- A mattress-depth fit matrix must be completed before any new fitted-sheet SKU goes live.
- The depth tier must match across the product page, packaging and warehouse master data.
- Depth ranges with high returns are reviewed monthly, adjusting the pattern or SKU mix if needed.

## 5. Common mistakes

- **Calling it a product dimension failure**: pocket depth met spec. The root cause was page information, packaging differentiation and customer-service scripts, not a production deviation.
- **Counting mis-shipments in the fit result**: shipping the adjacent depth tier is counted separately (0.5% to 0.1%), and the fit-related drop from 6.9% to 2.8% doesn't include it.
- **Not explaining the code change**: the reason codes were split, so you have to say the before period was recoded under the new codes, and be able to give the old-code total of 8.0% to 3.4%.
- **Mixing up denominators**: 6.9% is fit-related returns as a share of units sold, not of returns. The line's total return rate is about 11%.
- **Saying the elastic problem was solved too**: weak elastic is a quality reason, counted separately, 0.6% to 0.5%, and not a result of this project.
- **Talking only about results and skipping the cost**: the case doesn't record the investment or the effect on delivery, so say plainly it isn't recorded and don't make up an amount. Recoding, the physical check and customer service recording depth order by order were all extra work.

## 6. Debrief: if I did it again

- A depth fit matrix should have been done when the fitted sheets went live, with the depth tier written into the page, packaging and warehouse master data. In this case it was only added after the returns came in.
- The return reason codes were too coarse at first, with 'wrong size' mixing fit, elastic and mis-shipment. Afterward, the only way back to a comparable basis was recoding order by order, which wasn't cheap.
- Return data should have fed back into the product page and packaging design long ago, instead of stopping at customer service and the warehouse.
- Exchanges and reviews were monitored, but they should have had targets set and figures recorded alongside returns, and the project's investment should have been recorded too, to evaluate the project fully.
