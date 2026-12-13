---
case: "APP-015"
version: "1.1.2"
updatedAt: "2026-12-12"
---
# STAR Script: APP-015 Washable silk wide-leg pants: fixing seam tearing

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:APP-015).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a time you found and solved a quality problem from consumer reviews or return data." | Continuous improvement driven by after-sale data | Classified complaints by failure location and number of wears first, then confirmed with ASTM D1683 testing |
| "When the fabric itself works against sewing, how do you fix the seam problem?" | Matching process to fabric, root cause analysis | Low-friction silk crepe satin anchors stitches poorly, and the seam type, seam allowance and stitch density weren't designed for it |
| "Quality improvements add cost. How do you weigh that and convince the team?" | Cost vs. quality trade-offs | About +15% labor and about +3% material, an FOB impact of about 5–7%; the case didn't calculate how much money fewer returns would save |

## 2. 30-second version

"We had washable silk wide-leg pants with about 1,550 reviews and a 4.58 overall rating, but 13 reviews reported seam tearing, with the inseam cracking after as few as 1–2 wears. The quality return rate was about 3.2%, and seam tearing was about 40% of that. I tested the original inseam per ASTM D1683, and seam slippage was 9.2 mm, over the common 6 mm threshold. The root cause was that silk crepe satin fibers are smooth and anchor the thread poorly, on top of a single-needle lockstitch, a 1.0 cm seam allowance and a loose 3.5 stitches/cm. After changing the inseam and back rise to a double-needle chainstitch overlock with a 1.5 cm seam allowance and 5.0 stitches/cm, slippage fell to 4.8 mm and seam strength went from 45 N to 88 N. Over 10 weeks after launch, the quality return rate fell from 3.2% to 1.1%. The seam-tearing part fell from about 1.3 to about 0.1 percentage points, and the rest of the drop happened at the same time as care advice we added, so it wasn't attributed separately. The cost was about 15% more sewing labor and about 3% more fabric in the cut pieces, raising the garment's FOB by about 5–7%."

## 3. 2-minute version

### Situation
"These were 100% washable silk drawstring wide-leg pants in silk crepe satin/crepe de chine. They had about 1,550 reviews and an overall rating of 4.58/5.0, so satisfaction was good overall. But 13 reviews reported seam tearing, about 0.8% of reviews. For some, the inseam came apart within one day of wear and was fully torn by the end of the workday. For others, the fabric shredded along the seam after 1–2 wears, and some had the side seam come apart after about 10–15 wears and 5–7 hand washes. The share wasn't high, but pants splitting while you wear them is a serious functional failure. The quality return rate was about 3.2%, and seam tearing was about 40% of that."

### Task
"I had to find the root cause of seam failure on the silk fabric, raise seam strength and slippage resistance at the high-stress points, and lock the findings into the specs for this SKU and for the whole silk category."

### Action
1. **Classify the complaints first**: we split the 13 complaints by failure location. The inseam had 7 (54%), failing after an average of 2.3 wears. The side seam had 4 (31%), at an average of 8.5 wears. The back rise had 2 (15%), at an average of 1.5 wears. The inseam and back rise are high-stress areas, failed earliest, and became the focus.
2. **List the factors in a fishbone and test them**: the fabric's yarns have a smooth surface with low friction. The inseam was a single-needle lockstitch (301) with only a 1.0 cm seam allowance. Stitch density was about 3.5 stitches/cm, on the loose side. The polyester thread didn't grip well against silk. And the 'washable' positioning meant consumers wore them as everyday pants, so sitting, walking and squatting put far more stress on the inseam than light wear would. Testing the original inseam per ASTM D1683 gave 9.2 mm slippage and 45 N seam breaking strength.
3. **Use a PFMEA to set the fix**: we scored RPN for the inseam, back rise and side seam separately. For the high-RPN items, the inseam and back rise moved to a double-needle chainstitch overlock (a 401+504 stitch combination). Seam allowance went from 1.0 cm to 1.5 cm. Stitch density went from 3.5 to 5.0 stitches/cm. And the thread changed to 20 tex high-tenacity polyester corespun with a silicone finish to reduce needle-heat breaks.
4. **Verify**: we made 10 pairs of revised sample pants and tested seam strength and seam slippage per ASTM D1683. We ran 2,000 Martindale abrasion cycles on the fabric areas to confirm no surface damage, and 500 stretch cycles on the seam areas to confirm the thread didn't pull out.
5. **Lock it in**: the revised sewing spec went into this SKU's QCP, with first-article confirmation before bulk. Every silk category gets sampled for seam slippage before receiving, with anything over 6 mm failing. Silk sewing parameters went into the category SOP. And the product page added a 'wear silk gently' note to manage consumer expectations about durability."

### Result
"The revised version brought seam slippage from 9.2 mm down to 4.8 mm (target 6.0 mm or less) and seam breaking strength from 45 N up to 88 N (target at least 67 N), both on target. Over 10 weeks after the improved version launched, the quality return rate fell from 3.2% to 1.1%. The seam-tearing part fell from about 1.3 to about 0.1 percentage points. The rest of the drop happened alongside the gentle-wear and care advice added at the same time, so it can't be credited to the sewing change. During the observation period there were 0 new reviews mentioning seam tearing. The cost: the double-needle chainstitch overlock added about 15% to sewing labor, and the wider seam allowance added about 3% to cut-piece fabric, together raising the garment's FOB by about 5–7%. The case didn't calculate how much money fewer returns saved, so whether that covers the cost wasn't worked out. Before the change, the quality return rate was about 3.2%, with seam tearing at about 1.3 percentage points. The case doesn't record how old-version product already sold or in stock was handled, or the dollar loss from returns, so I don't give numbers for that."

## 4. Follow-up questions and answer points

### 1. "13 complaints are only about 0.8% of reviews. Why was it worth a dedicated project?"
- Seam tearing is a serious functional failure. Pants splitting while a consumer is wearing them hits the brand's reputation directly, so you can't just look at the share.
- The return data backs it up: a quality return rate of about 3.2%, with seam tearing about 40% of that.
- The 'washable' positioning makes consumers expect to use them harder than traditional silk, so the seams take more real stress. The problem won't go away on its own.

### 2. "How did you decide to focus on the inseam and back rise?"
- From the complaint classification: the inseam was 54%, failing after an average of 2.3 wears, and the back rise at an average of 1.5 wears. Both are high-stress areas when sitting, walking and squatting.
- The side seam failed a bit later, at an average of 8.5 wears, but still far short of a reasonable life, so the PFMEA scored all three seams separately, and the double-needle chainstitch overlock went on the inseam and back rise.
- The case doesn't record the actual RPN values, so don't make them up in an interview.

### 3. "Was the root cause the fabric or the sewing?"
- Talk about them together. Silk crepe satin fibers are smooth and the yarns don't cling to each other much. That's a property of the fabric, not a fabric defect.
- The problem was that the sewing parameters weren't designed for a low-friction fabric like this: a 1.0 cm seam allowance is narrow (at least 1.5 cm is suggested for silk), a 301 single-needle lockstitch has no redundancy, and 3.5 stitches/cm puts more pull on each stitch.
- The test data quantified it: the original inseam had 9.2 mm slippage, over the common 6 mm pass threshold.

### 4. "A 5–7% cost increase. Will merchandising and sourcing agree?"
- Lay out the numbers: about +15% labor and about +3% material, together about a 5–7% impact on the garment's FOB.
- The comparison is against quality returns and damage to the brand's reputation. But the case didn't calculate how much money fewer returns saved, so I won't say the cost was covered.
- I won't say "there was no cost." Bring up the cost yourself.

### 5. "Returns fell from 3.2% to 1.1%. Was that all the sewing change?"
- You can't say that. Seam tearing was only about 40% of quality returns, so about 1.3 percentage points, and it fell to about 0.1. The other roughly 1.9 percentage points fell to about 1.0 alongside the gentle-wear and care advice added at the same time, with no separate control, so it can't be credited to the sewing change.
- The observation period was only 10 weeks, so "0 new seam-tearing reviews" only covers reviews in that period. It doesn't mean the problem can't happen again.
- What can be attributed directly to the sewing change is the lab data: 4.8 mm slippage and 88 N seam strength, both on target.

### 6. "You only made 10 pairs of samples. Is that enough verification?"
- 10 sample pants are process verification, not bulk release. ASTM D1683 for slippage and strength, plus 2,000 Martindale abrasion cycles and 500 seam stretch cycles.
- The wear simulation is a lab simulation, not real wear, so there are two more gates after it: first-article confirmation before bulk, and slippage sampling before receiving for the silk category.

## 5. Common mistakes

- **Calling 6 mm a regulatory limit**: 6 mm is a common industry pass threshold, and 67 N (about 15 lbf) is the brand's internal spec for woven bottoms. ASTM D1683 is a test method, and no regulatory requirements are involved in this case.
- **Crediting the whole drop in returns to the sewing change**: seam tearing was only about 40% of quality returns, usage advice was added at the same time, and the observation period was only 10 weeks.
- **Calling the root cause "poor fabric quality" or "bad sewing by workers"**: the fabric's low friction is a property. The root cause was a seam type, seam allowance and stitch density not designed for this fabric, and the 'washable' positioning increased how hard it was actually used.
- **Talking only about results and skipping the cost**: about +15% labor, about +3% material and about +5–7% FOB all need to be said. The case doesn't record how old-version product was handled or the return amounts, so don't make up numbers.
- **Telling the case as your own experience**: this case is compiled from public consumer review data. It's a composite example and can only be told as a way of thinking through the analysis.

## 6. Debrief: if I did it again

- For low-friction fabrics like silk, seam slippage testing should be done in development and before production, rather than measuring 9.2 mm only after consumer reviews exposed the problem.
- When a product's positioning changes to "washable" for everyday wear, the design assumptions in the sewing spec should be updated at the same time, setting seam type and seam allowance for the stresses of everyday pants.
- Seam tearing should be split out as its own return reason and tracked over the long term, beyond the 10 weeks, to separate the effect of the sewing change from the usage advice.
- How to handle old-version product already sold or in stock should have been decided as part of the improvement plan. This case has no record of that, and it's the point in the script where a follow-up question is most likely to catch you out.
