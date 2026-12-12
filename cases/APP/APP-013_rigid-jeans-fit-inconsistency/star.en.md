---
case: "APP-013"
version: "1.1.3"
updatedAt: "2026-12-12"
---
# STAR Script: APP-013 Rigid jeans: improving fit and size consistency

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:APP-013).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a time you used consumer data to drive a product improvement." | Post-launch data analysis, Pareto | Pinned the hip-to-waist ratio and thigh grading down from returns and reviews |
| "Two measures went live together. How did you know how much each contributed?" | Experiment design, attribution | In the A/B test both groups shipped from the same inventory with the same old/new fit mix, so the only difference was the size guide page |
| "There was no quality incident, just high returns. How did you decide it was a fit problem?" | Root cause analysis, framing the problem | Compared with the brand's stretch styles; non-stretch fabric amplifies fit tolerances |

## 2. 30-second version

"We had a rigid straight-leg jean in 100% cotton non-stretch denim, rated 4.49/5.0, with no major quality incident. But the size-related return rate was 11.2% and the exchange rate 4.5%, above the roughly 7% and 2.5% for stretch styles in the same category. A Pareto showed hips/thighs too big and waist too tight together made up 63%. I traced the root cause to too large a hip-to-waist difference, thigh grading extrapolated in equal steps, and the same inseam across all sizes. We adjusted the grading and used an A/B test to verify a new size guide. After an 8-week observation period, the size return rate fell to 7.8% and the exchange rate to 3.1%. The cost was that wear testing delayed the new fit's production by about 2 weeks, and the 6-week A/B test delayed the full rollout of the new size guide by 6 weeks."

## 3. 2-minute version

### Situation
"This rigid straight-leg jean had about 2,200 reviews on the e-commerce platform and an overall rating of 4.49/5.0, so its reputation was good overall. But about 33 reviews on fit and size centered on the same problems: the waist fits but the hips and thighs are loose, the leg is short while the thigh is wide, and other jeans from the same brand in the same size fit but this one doesn't. The fabric was 100% cotton non-stretch denim. The size-related return rate was 11.2% and the exchange rate 4.5%, while stretch styles in the same category ran about 7% and 2.5%, and the brand's own stretch styles didn't get complaints at the same level."

### Task
"I had to find the root cause of the fit problem on these non-stretch jeans, propose fit and size guide improvements, bring size-related returns down, and be able to say clearly how much each measure did."

### Action
1. **Use data to find the direction**: a Pareto of returns and reviews showed hips/thighs too big at 39% and waist too tight at 24%, 63% together, pointing to the hip-to-waist ratio and thigh grading. Then we stratified by size. In the middle sizes (4-8), 'tight waist, loose hips' dominated, 55% of complaints in that range. In the larger sizes (10-14), 'thigh too wide and leg too short' dominated, at 48%.
2. **Break the root cause down**: the base size had a 32 cm hip-to-waist difference, while the median for the target customers (North American women aged 25-45) was about 27-28 cm, so the hips and thighs had 4-5 cm too much. Thigh girth was graded in equal steps, without accounting for how much the thigh really grows in larger body types. Every size shared a 30-inch inseam. And the product page only had a waist-to-size chart. Non-stretch fabric doesn't have the roughly ±2 cm of self-adjustment a stretch style has, so it exposed these tolerances directly to consumers. It was an amplifying factor.
3. **First PDCA round, change the fit**: referencing ASTM D5585 and SizeUSA body data, we cut the hip-to-waist difference from 32 cm to 28 cm. Thigh girth moved to a decreasing grade, 3 cm per size in smaller sizes and 2.5 cm per size in larger sizes. And the inseam grew by 0.5 inch per size. We made revised samples in sizes 6, 10 and 14, and the same group of 15 people tried both old and new. The average satisfaction rating (out of 5) went from 3.1 to 4.2, so 62% to 84% of the maximum, and 'hips too big' went from 5/15 to 1/15. After that we rolled it out to all sizes.
4. **Second PDCA round, test the size guide**: we designed a detailed size chart with waist, hip, thigh, inseam and front rise, plus a 'choosing a size in rigid denim' tip. 50% of traffic saw the new page and 50% kept the original page, for 6 weeks. Orders in both groups shipped at random from the same inventory with the same old/new fit mix (new fit about 30%), so the only difference was the page. That let us isolate what the size guide did."

### Result
"In the A/B test, the size return rate was 8.1% in the test group and 11.0% in the control group, a statistically significant difference (p<0.05). Those 2.9 pp are the size guide's contribution with the same inventory mix, and the exchange rate only dropped slightly, by 0.4 percentage points. After the new guide rolled out fully and the old-fit inventory sold through, over an 8-week observation period the size-related return rate fell from 11.2% to 7.8%, a total drop of 3.4 pp, and the exchange rate from 4.5% to 3.1%. During the test, the control group was only about 0.2 pp below the pre-change level, when the new fit was only about 30% of shipments. After the full switch, the fit's separate effect wasn't split out again. The cost was that samples and wear testing delayed the new fit's production by about 2 weeks, and the 6-week A/B test delayed the full rollout of the new size guide by 6 weeks. The case doesn't record an amount for this."

## 4. Follow-up questions and answer points

### 1. "It's rated 4.49 and only about 33 reviews complain about fit. Why was it worth changing?"
- The rating tells you about overall reputation, and the return rate tells you about real losses: an 11.2% size-related return rate and a 4.5% exchange rate, both above the roughly 7% and 2.5% for stretch styles in the same category.
- Reviews were just a lead. The Pareto used returns and reviews together, and the top two reasons made up 63%. The direction was concentrated, not scattered complaints.

### 2. "You said non-stretch fabric was an amplifier. Why wasn't it the main cause?"
- The fabric is the product's positioning and has nothing wrong with it. What was really off were the fit parameters: a 32 cm hip-to-waist difference at the base size against a target-customer median of about 27-28 cm.
- The brand's stretch styles didn't get the same complaints, which shows stretch fabric can absorb tolerances of about ±2 cm. Rigid denim has close to zero effective tolerance, so it exposed the grading problem. That's why the root cause is the grading and the fabric is an amplifier.

### 3. "The A/B test only isolated 2.9 pp for the size guide. How do you prove the fit change worked?"
- Both groups had the same old/new fit mix, so the A/B test could only isolate the size guide. The evidence for the fit comes from the first round of wear testing: the same 15 people's average satisfaction went from 62% to 84% of the maximum, and 'hips too big' went from 5/15 to 1/15.
- During the test, the control group was only about 0.2 pp below the pre-change level (11.2% to 11.0%), when the new fit was only about 30% of shipments. After the full switch, the fit's separate contribution had no control, so you can't treat 0.2 pp as the fit's whole effect, and don't work out a number yourself.

### 4. "15 wear testers and 3 samples is a small sample. Is that reliable?"
- The wear test was a check on direction. The three samples covered sizes 6, 10 and 14, matching the main complaints in the middle and larger size ranges, to confirm the changes were going the right way.
- The real quantitative verification came from the 6-week A/B test and the return data over the 8-week observation period, not from wear-test satisfaction.

### 5. "Why not grade the thigh in equal steps?"
- Complaints in the larger sizes centered on 'thigh too wide and leg too short', 48% of complaints in that range.
- As the waist grows, thigh girth usually grows less than equal steps assume, so we moved to a decreasing grade: 3 cm per size in smaller sizes and 2.5 cm per size in larger sizes. At the same time the inseam grew 0.5 inch per size, fixing the shared 30-inch inseam across all sizes.

### 6. "The new size guide went live 6 weeks late for the sake of an experiment. Was it worth it?"
- That's the cost in this case, and you should own it: samples and wear testing delayed the new fit's production by about 2 weeks, only half of traffic saw the new page during the 6-week A/B test, and the full rollout of the new size guide came 6 weeks later.
- What it bought was being able to say what each measure contributed: the size guide's 2.9 pp is statistically significant, so when we roll it out to other non-stretch styles we can reuse it on evidence instead of changing pages on instinct.

## 5. Common mistakes

- **Calling ASTM D5585 a mandatory requirement**: this case only referenced ASTM D5585 and SizeUSA body data to define the target customers, and it lists no applicable regulations.
- **Getting the main and amplifying causes backwards**: the root causes were the hip-to-waist ratio and thigh grading, an inseam that didn't grow, and an incomplete size guide. Non-stretch fabric was an amplifying factor, so don't say "the wrong fabric was chosen."
- **Crediting the whole 3.4 pp to one measure**: the A/B test only measured the size guide's 2.9 pp with the same inventory mix. During the test the new fit was only about 30% of shipments, and the fit's separate effect wasn't split out, so don't calculate a fit contribution yourself.
- **Treating it as a quality incident**: there was no major quality incident. This was post-launch continuous improvement, and the problem was in fit design and how information was shown, not in sewing or fabric defects.
- **Talking only about results and skipping the cost**: bring up the roughly 2-week delay to the new fit's production and the 6-week delay to the size guide rollout yourself. The case doesn't record an amount, so don't make one up.

## 6. Debrief: if I did it again

- In fit development, the hip-to-waist difference and thigh grading should be checked against target-customer body data up front, rather than worked out backwards from returns after launch.
- Non-stretch styles can't reuse the size chart and size-choosing experience of stretch styles. Key measurements like hip, thigh and inseam, plus a fabric size tip, should be in place before launch.
- When designing the A/B test, I'd also plan how to measure the fit's effect on its own, for example by testing after the old-fit inventory sells through, so mixing old and new shipments doesn't blur the fit's contribution during the test.
