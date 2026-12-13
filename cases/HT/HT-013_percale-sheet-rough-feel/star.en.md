---
case: "HT-013"
version: "1.1.2"
updatedAt: "2026-12-12"
---
# STAR Script: HT-013 Organic cotton percale sheet set: complaints of rough hand feel

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:HT-013).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "How do you handle consumer complaints about a product's hand feel?" | Quantifying subjective complaints and finding root cause | Review clustering and a Pareto break "feels bad" down into measurable process problems |
| "How do you tell a product characteristic from a quality defect?" | Understanding product positioning, drawing the line | Percale's crispness is a selling point; what goes is the extreme roughness from an inadequate process |
| "You added a process step to improve the experience. How did you confirm there were no side effects?" | Change verification, weighing cost and risk | Retested tear and burst strength after bio-polishing, and explain the added processing cost |

## 2. 30-second version

"An organic cotton percale sheet set rated 4.51 overall on 7,046 reviews, but 'rough / scratchy / stiff' kept coming up in low-score reviews, with a touch complaint rate of 0.48%. I traced it to pretreatment in dyeing and finishing: desizing of the organic cotton was incomplete, residual size was high, and there was no bio-polishing to remove hairiness. The product page also didn't tell consumers percale takes a few washes to soften. After optimizing desizing, adding a cellulase bio-polish and adding a break-in explanation to the page, the touch complaint rate fell to 0.12% over a 16-week comparable period, and the softness score went from 2.5 to 4.0. The cost was about $0.30–0.50 more per meter in fabric processing, and tear strength dropped from 18.5 N to 16.8 N, still above the requirement."

## 3. 2-minute version

### Situation
"The product was a 200TC plain weave organic cotton percale sheet set, a high-rated best seller on a US e-commerce platform, rated 4.51 on 7,046 reviews. Text clustering of low-score reviews found about 34 complaining about rough, scratchy, stiff hand feel. Some said 'feels like sandpaper', others said 'still rough after several washes'. The touch complaint rate was 0.48%, high for the category. Percale is known for a crisp, cool hand, but these complaints went beyond the normal 'feels a bit crisp'."

### Task
"I first had to separate how much was percale's own crispness and how much was roughness from an inadequate process, then improve the hand feel without sacrificing the product positioning or strength, while also managing consumer expectations."

### Action
1. **Quantify the complaints**: a keyword Pareto of touch complaints gave rough 14 (41%), stiff 9 (26%), scratchy 7 (21%) and sandpaper 4 (12%). Descriptions like 'didn't improve after washing' suggested it wasn't just a fabric characteristic.
2. **5-Why for root cause**: auditing the supplier's pretreatment, I found they used a standard desizing process, not optimized for organic cotton, where size adheres more strongly, so residual size stiffened the yarn. There was also no bio-polishing step, so the surface had a lot of hairiness. Residual size dissolves slowly in cold home washing and takes 5–8 hot washes to soften noticeably, which is why consumers felt 'washing doesn't change it'. The other root cause was in e-commerce operations: the page said 'crisp and cool' but didn't explain percale's break-in behavior.
3. **Adjust desizing**: I tuned parameters with the fabric supplier: amylase concentration +30%, temperature raised from 60 °C to 70 °C, dwell time extended from 30 to 45 minutes, targeting residual size < 0.5%, verified first on a 500-meter small lot.
4. **Add bio-polishing**: after dyeing and before heat setting, an acid cellulase treatment at 2–3% owf, 50 °C, 40 min to remove surface hairiness. Softness was assessed on a Handle-O-Meter (an internal modified method referencing AATCC TM 202, converted to a 5-point scale), followed by an n=30 consumer blind test.
5. **Recheck strength side effects**: enzyme treatment costs strength, so after polishing we retested tear strength and burst strength and confirmed there was still margin before going to bulk.
6. **Manage expectations and lock it in**: the page added an explanation of percale's characteristics, saying a crisp feel on a new product is normal, it softens gradually over 3–5 washes, and to wash once before first use. The new process was written into the fabric purchase specification, which gained acceptance criteria for residual size and softness. Every bulk lot is tested on the Handle-O-Meter before leaving the mill, and lots below 3.5 aren't released. Touch keywords in reviews are monitored monthly with alert thresholds.

### Result
"Over a 16-week-versus-16-week comparable observation, excluding holiday-season effects, the touch complaint rate fell from 0.48% to 0.12%, better than the 0.15% target. The softness score went from 2.5 to 4.0 against a 3.5 target, and the share of touch keywords in 1–2 star reviews fell from 28% to 8%. In the blind test, 'soft' ratings rose from 23% to 73%, and after the page update, 'feels stiff' inquiries to customer service fell about 40%. The cost needs saying too: fabric processing cost rose about $0.30–0.50 per meter, about 3–5%. Tear strength fell from 18.5 N to 16.8 N, still above the customer specification minimum of 8.0 N. Burst strength fell from 285 kPa to 262 kPa; the customer has no limit, and the drop of about 8% is within the 10% allowed for internal process changes. The two measures went live at the same time with no control, so their separate contributions can't be split, and I don't give a ratio. The case doesn't record how inventory sold before the improvement was handled, or the loss."

## 4. Follow-up questions and answer points

### 1. "Percale is crisp by nature. How did you judge this was a defect and not a characteristic?"
- Look at how far the complaints go and how they're described: 'feels like sandpaper', 'scratchy', 'still rough after several washes' go beyond the normal 'feels a bit crisp'.
- 'Doesn't improve after washing' fits the mechanism of incomplete desizing: residual size dissolves slowly in cold home washing and takes 5–8 hot washes to soften noticeably.
- The goal wasn't to make percale feel like sateen, but to eliminate the extreme 'rough / scratchy' feedback. Crispness is still part of the product positioning.

### 2. "Cellulase lowers strength. How did you confirm it didn't hurt the product?"
- Retested after polishing: tear strength fell from 18.5 N to 16.8 N, about 9% lower, still above the customer sheet specification's tear strength minimum of 8.0 N. Burst strength fell from 285 kPa to 262 kPa, about 8% lower; the customer has no limit, and it's within the 10% allowed for internal process changes.
- The treatment conditions were 2–3% owf, 50 °C, 40 min, which is a mild treatment, so strength loss is controlled.

### 3. "The complaint rate went down. Was that the process or the page copy?"
- The two measures were implemented at the same time with no control, the case doesn't split their contributions, and I don't give a ratio either.
- What supports the process effect on its own is the lab and blind test data: softness score 2.5 to 4.0, blind test 'soft' ratings 23% to 73%. What supports the page effect on its own is 'feels stiff' customer service inquiries falling about 40%.

### 4. "Hand feel is subjective. How do you quantify it?"
- Instrument assessment on a Handle-O-Meter, but I'd say this is an internal modified method referencing AATCC TM 202: the original standard outputs an RHV value, which this case converts to a 1–5 scale, so it can't be reported as a raw standard result.
- Then cross-check with an n=30 small-lot consumer blind test. After launch, track the share of touch keywords in reviews and the touch complaint rate.

### 5. "It costs $0.30–0.50 more per meter. How do you convince procurement and merchandising?"
- The increase is about 3–5% of fabric processing cost, and it was only written into the specification after small-lot verification.
- The case has no return data and no post-improvement rating, so I can't say what gain covers this investment; in an interview, don't add a return on investment yourself.

### 6. "How do you make sure the supplier doesn't slide back to the old process in bulk?"
- The new desizing plus bio-polishing process is written into the fabric purchase specification, with acceptance criteria added for residual size and softness.
- Every bulk lot gets a Handle-O-Meter test before leaving the mill, and lots below 3.5 aren't released; one lot per quarter is also retested for process stability.
- On the market side, touch keywords in reviews are monitored monthly with alert thresholds.

### 7. "Is a 16-week comparison reliable?"
- 16 weeks before against 16 weeks after, excluding holiday-season effects, is a comparable period: before, 10 of 2,080 reviews complained about touch; after, 3 of 2,450.
- The limitation is that the two measures went live at the same time with no control, so the conclusion is only 'the combined measures worked', without splitting contributions.

## 5. Common mistakes

- **Calling the Handle-O-Meter score a standard result**: it's an internal modified method referencing AATCC TM 202, converted to a 5-point subjective rating, not the RHV value the standard outputs.
- **Calling 8.0 N a regulatory limit**: 8.0 N is the customer sheet specification's tear strength minimum; ASTM D1424 is only the test method and sets no limit. Don't confuse it with this product's measured margin either.
- **Crediting the whole drop in complaints to the process**: the two measures were implemented at the same time with no control, so their separate contributions can't be split.
- **Saying "make percale soft"**: crispness is a selling point; the goal is eliminating the extreme roughness from an inadequate process, not turning it into sateen.
- **Talking only about results, not the cost**: processing cost rose about $0.30–0.50 per meter, and both tear and burst strength dropped. Bring these up yourself.
- **Adding gains yourself**: the case doesn't record any return or rating benefit matching the cost, so don't say the cost was covered by gains; it doesn't record how sold inventory was handled either, so don't make it up.

## 6. Debrief: if I did it again

- The fabric purchase specification originally had no acceptance criteria for residual size or softness, and the problem was found in reviews after launch. These indicators should be set at project start and sampling.
- Size adheres more strongly to organic cotton, yet the supplier kept using a standard desizing process. The pretreatment process was never reviewed against the raw material's characteristics, and that should have been caught earlier in the supplier process audit.
- The page copy 'crisp and cool' wasn't aligned with QA on the fabric's break-in behavior before launch. Product communication should be part of the launch review.
- The process and page measures went live at the same time, so their effects can't be separated. If I did it again, I'd design the observation up front to tell the two contributions apart, and track return data alongside, so data supports the cost investment.
