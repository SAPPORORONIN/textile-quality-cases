---
case: "APP-009"
version: "1.0.1"
updatedAt: "2026-12-12"
---
# STAR Script: APP-009 Basic T-shirt: size-related returns and size recommendation improvement

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:APP-009).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "With no quality incident and every measurement in tolerance, how did you spot and drive a continuous improvement project?" | Data-driven continuous improvement, problem definition | Linked return, order and review data, and split the vague "wrong size" into five categories |
| "Several measures went live at once. How do you know which one worked?" | Verifying effect, attribution | A/B testing could only isolate the recommendation module's contribution, fit was read by size-segment stratification, and the 6.1% can't be attributed as a whole |
| "Returns went down. Could that just be returns turning into exchanges?" | Metric definitions, being honest about the cost | Exchanges were counted separately and reported upfront, along with the figure including exchanges |

## 2. 30-second version

"A basic cotton-stretch T-shirt sold about 360,000 pcs a quarter. There was no concentrated quality incident, but its e-commerce total return rate sat at 16.8% for 8 weeks straight, while similar basic T-shirts ran 12–13%. Linking orders, returns and reviews showed size-related returns were 8.6% of units sold, even though measured product dimensions were within tolerance overall. I standardized the return reason codes and confirmed the problem was too little chest ease in the plus-size segment and incomplete size information on the product page. So we adjusted the plus-size fit, redesigned the page, and ran two rounds of A/B testing on the size recommendation module. After 8 comparable weeks, size-related returns fell to 6.1% and the total return rate to 14.5%. The cost was the exchange rate rising from 2.1% to 3.0%, and because three measures went live together, the 6.1% can't be attributed as a whole to any one of them."

## 3. 2-minute version

### Situation
"This was a basic cotton-stretch T-shirt selling about 360,000 pcs a quarter. There was no concentrated quality incident, but its e-commerce total return rate was 16.8% for 8 weeks in a row, above the 12–13% of similar basic T-shirts. Once we linked orders, returns and reviews, size and fit returns were 8.6% of units sold, more than half of all returns for the style. Consumers mostly said 'tight in the chest', 'too short' or 'didn't fit after buying the recommended size'. But measured product dimensions were within tolerance overall, so this wasn't an out-of-spec problem. It was closer to fit and incomplete recommendation information."

### Task
"I had to work out whether the size returns came from the fit, the page information or the recommendation algorithm, make targeted improvements, and prove they worked with definitions that would hold up to questioning."

### Action
1. **Connect the data first**: we built a common key across orders, size, color, warehouse, return reason, review text and customer service compensation records. The underlying problem was that the returns portal's reason options were too coarse, and the warehouse rewrote them freely at receiving, so the data had been mixed for a long time and couldn't feed back to the pattern room.
2. **Break down "wrong size"**: we split that vague code into five categories: tight in the chest, too short, tight at the cuff, prefers a looser fit, and chose the wrong size. Review scraping also had to separate "product size problem" from "consumer prefers a looser fit", or one code would hide different causes.
3. **Stratify to rule out noise**: we stratified by size segment, body-type questionnaire, channel and ad landing page to rule out bias from a single warehouse or a promotion. The case lists four root causes. Two are on the data side, coarse return reason options and review scraping that didn't separate preference, and the first two steps dealt with those. The two on the product side were that chest increments in the plus-size segment were too small, so static measurements passed but wearing ease was tight, and that the page only gave height and weight recommendations, without chest, body length or fit ease.
4. **Make targeted improvements**: we made local chest and body-length adjustments to the plus-size segment only and kept the regular-size fit unchanged. The page added a garment measurement table, the model's body type, flat-measurement points and a 'closer fit / looser fit' note.
5. **Verify the recommendation module with A/B testing**: we ran two rounds of A/B testing on the size recommendation module, comparing recommendation clicks, add-to-cart, returns and exchange rate, not just conversion. The fit and the page went live at the same time without an A/B test, so their effect was read by size-segment stratification."

### Result
"Counting from the week the new plus-size goods were floor-set, after 8 comparable weeks size-related returns fell from 8.6% to 6.1%, about 8,900 fewer units a quarter, and the style's total return rate fell from 16.8% to 14.5%. What can be separated: the second A/B round ran after both the new goods and the new page were live, with about 40,000 orders in each group, and size-related returns were 5.8% vs 6.5%, so the recommendation module contributed about 0.7 percentage points. The plus-size segment fell from 13.2% to 8.4%, and the regular-size segment, whose fit didn't change, fell from 7.1% to 5.3%. The plus-size drop was clearly bigger, which supports fit as a root cause. I'd bring up the cost and the limits myself. Return rates in this case exclude exchanges, and the exchange rate rose from 2.1% to 3.0%, so some demand just moved from returns to exchanges. Counting exchanges, size-related returns plus exchanges fell from 10.7% to 9.1%. The three measures overlap, so the 6.1% can't be attributed as a whole to any one of them, and the case doesn't record what the fit adjustment and page redesign cost. On the system side, we set up a weekly loop: an SKU-size-reason Pareto, shared return reason codes, and a fresh observation period after any change."

## 4. Follow-up questions and answer points

### 1. "Every measurement was in tolerance. What makes you say it's a fit problem?"
- Passing static measurements doesn't mean it fits when worn. Chest increments in the plus-size segment were too small: the measurements were in tolerance, but wearing ease was tight.
- The evidence is the stratified result: the plus-size segment (XL–XXL, about 25% of sales) fell from 13.2% to 8.4%, while the regular-size segment, whose fit didn't change, fell from 7.1% to 5.3%. We only changed the plus-size fit, and the plus-size drop was clearly bigger, which supports root cause 1.

### 2. "Of the drop from 8.6% to 6.1%, how much was the recommendation module?"
- Only the recommendation module had a clean A/B test. The second round ran after the new goods and new page were both live, with about 40,000 orders each in test and control, 5.8% vs 6.5%, so a contribution of about 0.7 percentage points.
- The fit and the page went live together without an A/B test, so the rest can't be split down to one measure. All you can say is that the regular-size drop came from the page and recommendations.

### 3. "With fewer returns, did they just turn into exchanges?"
- Some did. Return rates in this case exclude exchanges, which are counted separately and rose from 2.1% to 3.0%.
- So you also give the figure that includes exchanges: size-related returns plus exchanges fell from 10.7% to 9.1%. The exchange rate went up but net returns went down, which shows some demand moved from returns to exchanges rather than all of it disappearing.

### 4. "Why redo the return reason codes? Couldn't you use the old data?"
- The returns portal's reason options were too coarse, and the warehouse rewrote them freely at receiving, so the data had been mixed for a long time and couldn't feed back to the pattern room.
- Now customer service, the warehouse and QA share the codes and keep audit samples. "Wrong size" is split into five categories, and reviews also separate product size problems from consumers preferring a looser fit.

### 5. "How did you rule out a random swing from a promotion or one warehouse?"
- We stratified by size segment, body-type questionnaire, channel and ad landing page to rule out bias from a single warehouse or promotion.
- The control mechanism also says that after any change to the size chart, recommendation logic or fit, you observe for at least one full promotion cycle.

### 6. "What did you measure in the A/B test? Isn't higher conversion enough?"
- You can't look at conversion alone. The recommendation module's A/B test compared recommendation clicks, add-to-cart, returns and exchange rate together.
- A recommendation that pushes people toward a size they'll order doesn't necessarily push them toward a size that fits. In the end you have to look at returns and exchanges.

### 7. "How do you keep this improvement from sliding back?"
- A weekly SKU-size-reason Pareto, with a fit review triggered only above the alert line, so we don't keep changing the fit for normal variation.
- Return reason codes are shared by all three teams, and after any change to the size chart, recommendation logic or fit, we observe for at least one full promotion cycle.

## 5. Common mistakes

- **Calling it an out-of-spec size problem**: measured product dimensions were within tolerance overall. The problem was too little wearing ease in the plus-size segment and incomplete recommendation information, not production being out of spec.
- **Attributing the 6.1% as a whole to one measure**: three measures went live together. Only the recommendation module was verified by A/B testing, at about 0.7 percentage points, and the fit's effect is supported indirectly by size-segment stratification.
- **Saying the return problem was "solved" without mentioning exchanges**: the exchange rate rose from 2.1% to 3.0%, and on a returns-plus-exchanges basis it went from 10.7% to 9.1%. That's a smaller drop than returns alone, so bring it up yourself.
- **Mixing up the two denominators**: 8.6% is size-related returns as a share of units sold, not of returns. It was more than half of all returns for the style.
- **Using the total return rate as the fit result**: the total return rate fell from 16.8% to 14.5%, but it includes non-size reasons. To talk about the fit's effect, use size-related returns and the size-segment data.
- **Saying the fit and page effects were proven by A/B testing**: the A/B test was only on the recommendation module. The fit and page had no A/B test.

## 6. Debrief: if I did it again

- The fit, page and recommendation changes all went live together, so the 6.1% can't be split as a whole. If the timeline allowed, I'd stagger the launches or set up controls for the fit and page too, so attribution would be clearer.
- Return reason codes should have been shared by customer service, the warehouse and QA with audit samples long before. Coarse reason options and free rewriting by the warehouse let the problem hide in the data for a long time.
- Exchanges should have had a target alongside returns from the start, instead of watching only the return rate. And the cost of the fit adjustment and page redesign should have been recorded, so the project's cost could be judged in full.
