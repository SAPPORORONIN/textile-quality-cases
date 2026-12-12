---
case: "APP-010"
version: "1.0.2"
updatedAt: "2026-12-12"
---
# STAR Script: APP-010 Knit loungewear: screen color mismatch, metamerism and returns for unmatched sets

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:APP-010).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a problem with no quality incident but a return metric getting worse. Where did you start?" | Continuous improvement, data stratification | Linked main images, lighting, dye lots, sets and return text, and stratified to separate visual expectation from actual shade variation |
| "Lab color difference passed, but consumers still said the color was wrong. How did you decide whose problem it was?" | Color measurement and metamerism, judgment logic | Visual plus instrument assessment under several light sources; one visual complaint isn't enough to fail the dyeing |
| "Several measures went live at once. How do you explain each one's contribution?" | Attribution, metric definitions | Split the drop by secondary reason code, rather than crediting the total drop to any one measure |

## 2. 30-second version

"A knit loungewear collection sold about 128,000 pcs a month, and color-related returns were 3.2% of units sold, concentrated in three muted colors: gray-violet, sage green and dark brown. Yet lab color differences were all within the brand's tolerance. I linked main-image versions, photography lighting, dye lots, set combinations and return text and stratified them, and found three stacked factors: the monitor used in photography wasn't calibrated, set tops and bottoms were allocated across dye lots, and the muted colors showed obvious metamerism under warm home lighting. After calibrating the content production chain, pairing sets by the same dye lot or a shade band, changing the dye combination and adding lighting comparison images to the page, color-related returns fell to 1.4% over 12 comparable weeks, about 2,300 fewer returns a month. On cost, the case doesn't record what the dye change, photography changes and allocation changes cost or how they affected delivery. Dark SKUs still need their own monitoring, and screen differences haven't gone away."

## 3. 2-minute version

### Situation
"This knit loungewear collection had no concentrated complaints and no regulatory issues, but the share of e-commerce returns for 'color doesn't match the picture' and 'top and bottom colors don't match' kept rising. Color-related returns were 3.2% of units sold, with about 128,000 pcs sold a month, concentrated in three muted colors: gray-violet, sage green and dark brown. Lab color differences were within the brand's tolerance, so the problem wasn't just dyeing. It also involved how screens rendered color, photography and set lot management."

### Task
"I had to separate three factors, screen and photography rendering, cross-dye-lot set allocation, and metamerism under warm home lighting, find a fix for each, and bring color-related returns down."

### Action
1. **Link the whole chain**: we linked main-image version, photography lighting, screen color profile, dye lot, set combination and return text, then stratified by device (phone or desktop), region, color and warehouse to separate 'visual expectation differences' from 'actual lot shade variation'.
2. **Recheck returned samples**: we assessed them visually per AATCC EP9, measured them per EP6, and checked metamerism under D65, store LED and warm home lighting (illuminant A). Combined with the linking analysis in step 1, there were four root causes. Photography used an uncalibrated monitor, which crushed the dark areas. Set tops and bottoms came from different dye lots, each passing on its own but showing an obvious shade difference together. Gray-violet and sage green matched the standard under D65 but had a metamerism index above the internal target under warm home lighting. And return reasons didn't separate 'picture expectation' from 'physical set matching'.
3. **Calibrate the content production chain**: we set up a configuration checklist for the photo light box, monitors and image export color profiles, and kept records of main-image versions. The page added natural-light and indoor-light comparison images and close-up product shots, without heavy retouching to hide shade differences.
4. **Match the sets**: sets now ship paired from the same dye lot or an approved shade band, with matching spot checks on cross-lot combinations.
5. **Change the dye combination**: for colors with obvious metamerism, we reselected the dye combination with the dye house and added warm home lighting to the light sources for lot sample approval. On the customer's MI definition (D65 → A), gray-violet went from 1.6 to 0.4 and sage green from 1.4 to 0.5, against an internal target of 0.6 or less. Illuminant A is about 2856 K and has a different spectral distribution from a common 2700 K LED, so we recalculated with the customer's 2700 K LED spectrum, and the two colors came out at 0.5 and 0.6, still within target."

### Result
"After 12 comparable weeks, color-related returns fell from 3.2% to 1.4%, about 2,300 fewer a month on average. The four measures were implemented at the same time, so I split it roughly by secondary reason code. 'Picture doesn't match the product' went from 1.5% to 0.6%, which maps to photography and the page. 'Top and bottom colors differ' went from 0.9% to 0.4%, which maps to same-lot pairing. 'Color looks different under indoor light' went from 0.8% to 0.4%, which maps to the dye change and the page's lighting comparison images. I'd bring up the cost and limits myself. The case doesn't record what the dye change, photography changes and allocation changes cost or how they affected delivery, so I don't give an amount. Cross-lot combinations need extra matching spot checks, which is ongoing work. And dark SKUs are still monitored separately, so I don't claim the screen differences are gone. As for the mechanism, any main-image redesign triggers a color QA review, the allocation system records the relationship between tops, bottoms and dye lots, and every month return text and shade band results go back to the merchandising, photography and dye-house teams."

## 4. Follow-up questions and answer points

### 1. "Lab color difference was within tolerance. Why touch the dyeing at all?"
- We didn't fail the dyeing over one visual complaint. Returned samples assessed visually per EP9 and measured per EP6 really did match the standard under D65.
- The problem was the light source. Gray-violet and sage green showed clear metamerism under warm home lighting, with MI above the internal target. The color consumers saw indoors differed from the picture, and passing under D65 doesn't mean it looks the same indoors. So we added warm home lighting to the light sources for lot sample approval.

### 2. "Who set the MI target of 0.6 or less?"
- The MI calculation (D65 → A) follows the customer's definition. The 0.6 or less is an internal target, not a regulatory limit or a general industry standard.
- After the fix, gray-violet was 0.4 and sage green 0.5, within the internal target.

### 3. "Is illuminant A the same as the lights in consumers' homes?"
- Not quite. Illuminant A is about 2856 K, an incandescent lamp, and common 2700 K LEDs have a different spectral distribution.
- So we also recalculated with the customer's 2700 K LED spectrum, and the two colors came out at 0.5 and 0.6, still within target. Sage green at 0.6 is right on the target line, so the margin is very thin.

### 4. "From 3.2% to 1.4%, how much did each measure contribute?"
- The four measures were implemented together, so the total drop can't be credited as a whole to any one of them.
- Secondary reason codes give a rough split: picture doesn't match the product 1.5% → 0.6%, top and bottom colors differ 0.9% → 0.4%, color looks different under indoor light 0.8% → 0.4%. That's an approximate split by reason code, not a controlled experiment.

### 5. "How do you show the drop didn't come from seasonality or a change in sales mix?"
- We used 12 comparable weeks, not periods measured on different bases.
- The changes in the secondary reason codes line up with their matching measures, which is more convincing than looking at the total. But it's still observational data, and I wouldn't call it strict proof of cause.

### 6. "If the top and bottom each passed, why would the set still come back?"
- Each one was within tolerance, but they came from different dye lots, and together the shade difference was obvious. Judging each piece alone can't catch that.
- So sets ship paired from the same dye lot or an approved shade band, cross-lot combinations get matching spot checks, and the allocation system records the relationship between tops, bottoms and dye lots.

## 5. Common mistakes

- **Calling it a dyeing failure**: lab color differences were within the brand's tolerance and matched the standard under D65. The problem was screen rendering, cross-lot matching and indoor-light metamerism stacking up. You can't brush it off with "the dye house was out of tolerance."
- **Calling the MI target a regulatory or customer limit**: the MI definition follows the customer's D65 → A, and 0.6 or less is an internal target. There's no regulatory issue in this case.
- **Crediting the total drop to one measure**: four measures were implemented together, so you can only split it roughly by secondary reason code.
- **Saying screen color differences were eliminated**: dark SKUs are still monitored separately, and the case explicitly doesn't claim screen differences are fully gone.
- **Talking only about results and skipping the cost**: the case doesn't record the cost or delivery impact, so say plainly that it wasn't recorded and don't make up an amount. Also mention that cross-lot matching spot checks are ongoing extra work.

## 6. Debrief: if I did it again

- Return reason codes should have separated "picture expectation" from "physical set matching" from the start. The problem would have shown up sooner, and it would have been easier to tell main causes from secondary ones.
- Muted colors should get a warm-home-light assessment at lot sample approval in development, so metamerism is found before launch instead of worked out backwards from returns.
- The dye-lot relationship between set tops and bottoms should have been in the allocation system from the first lot, not added after a problem.
- The cost of the dye change, photography changes and allocation changes should be recorded at the same time, so the return on this improvement can be judged in full.
