---
case: "APP-022"
version: "1.0.1"
updatedAt: "2026-12-12"
---
# STAR Script: APP-022 Excess lint loss in laundering of cotton/polyester fleece hoodie fabric

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:APP-022).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a time you found a root cause by stratifying data." | Stratified analysis, root cause verification | Split the 18 lots into two periods by the mill's finishing records, then confirmed with a de-linting comparison and a card clothing comparison |
| "A supplier quietly changed a process or skipped a step. How did you find out and bring it under control?" | Supplier process management | De-linting was skipped while the de-linter was under repair and passes were added as the card clothing wore; in the end the key operations and parameters went into a spec appendix |
| "How do you deal with nonconforming incoming material? Who bears the loss?" | Disposition decisions, cost awareness | 9 lots got additional de-linting and were released after retesting, 2 lots were rejected at the mill's cost, and cutting was delayed about 5 days on average |

## 2. 30-second version

"For a men's fleece hoodie fabric, the customer spec required lint loss in laundering of 0.5% or less, with release lot by lot before cutting. From the second quarter, 11 of 18 consecutive fabric lots failed, with a mean of 0.9%. I stratified by the mill's finishing records and found that lots 8–18 were all made in the 5 weeks when the de-linter was under repair and tumble de-linting was skipped. Lots 1–7 passed, but because the card clothing was worn, raising had gone from 3 passes to 4, and their mean of 0.45% was already close to the limit. After replacing the card clothing, going back to 3 raising passes and making de-linting a mandatory operation, the next 20 lots averaged 0.35%, and 19 passed. The cost was additional de-linting on 9 lots, 2 lots rejected, cutting delayed about 5 days on average, and about $0.03 more per yard at the mill."

## 3. 2-minute version

### Situation
"This was a men's hoodie in 60% cotton / 40% polyester loopback fleece, 280 GSM, with the back loops raised and sheared into fleece. It ran about 240,000 pieces a year in 4 colors, and the customer was the basics private label of a large US retail chain. Lint loss in laundering of 0.5% or less was a customer spec, not a legal requirement: 3 overlocked specimens of 50 × 50 cm per fabric lot, conditioned and weighed per ASTM D1776, washed and dried 3 times under AATCC 135 conditions, conditioned and weighed again, and the mass loss calculated. Lots could be cut only after passing. From the second quarter, 11 of 18 consecutive fabric lots failed, and the 18-lot mean was 0.9%, against a usual 0.25–0.35% over the previous year. Because this was a release test before cutting, no garments were affected."

### Task
"I had to find why lint loss went up, get fabric lot release back to normal, and deal with the lots that had already failed."

### Action
1. **Stratify by finishing records**: I split the 18 lots into two periods using the mill's finishing records. Lots 1–7 used worn card clothing at 4 raising passes with tumble de-linting, and lint loss was 0.38–0.49%, a mean of 0.45%, 0/7 failing. Lots 8–18 also used worn card clothing at 4 passes, but the de-linter was under repair for 5 weeks and there was no de-linting, so lint loss was 0.9–1.5%, a mean of 1.18%, 11/11 failing. Lots 1–7 passed, but they were above the previous year's 0.25–0.35% and already close to the limit.
2. **Understand the mechanism**: when card clothing wears, the wire points become blunt and hooked, so more fibers are broken instead of pulled out, and the pile carries more short and broken fibers. To keep the same hand, the mill went from 3 raising passes to 4, which broke still more fibers. Tumble de-linting uses hot-air tumbling and suction to remove loosened short fibers beforehand. Skip it, and those fibers stay in the fabric and shed in the consumer's first few washes.
3. **Verify with two comparisons**: for de-linting, one roll from lot 12 was split into a length with no de-linting and a length tumble de-linted for 20 min, giving 1.2% against 0.44%. For card clothing, from the same greige lot, with pile height and hand confirmed equal against the buyer's hand standard, worn card clothing at 4 passes against new card clothing at 3 passes, both de-linted, gave 0.45% against 0.31%, and under the microscope the worn card clothing sample's shed fibers had a clearly higher share shorter than 5 mm. Each group had only 3 specimens, so the conclusions were only used to judge direction and rough size.
4. **Deal with the failing lots**: 9 lots went back to the mill for additional tumble de-linting, retested at 0.38–0.48%, and were cut after passing. 2 lots (1.4% and 1.5%) were still about 0.6% after de-linting and were rejected at the mill's cost, moving to other uses without a lint requirement.
5. **Correct it and check for side effects**: the raising machine got new card clothing and went back to 3 passes, and card clothing is inspected and replaced by running meters. Tumble de-linting became a mandatory operation, the style can't ship while the equipment is out of service, and suction and filters are checked every shift. The mill self-tests lint loss on every lot and submits it with the release documents. Pilling retested per ASTM D3512 (after 3 launderings) was grade 3.5 both before and after. De-linting preshrinks the fabric, so dimensional change after laundering was retested per AATCC 135 and stayed within the customer spec."

### Result
"Over the 20 consecutive fabric lots after the change, about 3 months, the lot mean lint loss was 0.35%, and 19 of 20 lots were 0.5% or less. The one failing lot, at 0.56%, traced to a clogged de-linter filter and too little suction, and after cleaning it was de-linted again, retested at 0.40% and released. The cost: 9 lots of fabric needed additional de-linting and 2 lots were rejected, cutting of those lots was delayed about 5 days on average, and new card clothing and restored de-linting added about $0.03 per yard to the mill's cost, borne by the mill. The case doesn't record the dollar loss from the rejections and rework. On the system side, the key parameters of raising, shearing and de-linting went into an appendix to the fabric spec, and changes must be notified to the brand. When equipment repair affects a key operation, the mill has to give notice in advance and stop shipping the style. And lint loss of fleece fabrics is trended quarterly."

## 4. Follow-up questions and answer points

### 1. "If all the failures came from lots that skipped de-linting, why not just restore de-linting? Why change the card clothing too?"
- With de-linting restored alone, worn card clothing at 4 passes gives lint loss of about 0.44–0.45%, very close to 0.5%, with no margin. Lots 1–7, at 0.38–0.49%, were in exactly that state.
- New card clothing at 3 passes plus de-linting gives 0.31%, back to the previous year's 0.25–0.35%. So skipping de-linting was the direct trigger for these failures, and worn card clothing plus the extra raising pass pushed the baseline to the edge of the limit. Both had to change.

### 2. "Only 3 specimens per group. Does your comparison hold up?"
- It doesn't hold up as exact numbers, and the case only uses it to judge direction and rough size.
- The direction is clear: the de-linting comparison was 1.2% against 0.44%, one over the 0.5% limit and one within it. The case has no within-lot variation data, so I don't use it for comparison. The real confirmation is the 20 consecutive lots after the change, with a mean of 0.35%.

### 3. "How were the failing lots handled? Who bore the loss?"
- They were all stopped before cutting, so no garments were affected. 9 lots got additional tumble de-linting, retested at 0.38–0.48%, and were then cut. The 2 lots at 1.4% and 1.5% were still about 0.6% afterward, were rejected at the mill's cost, and moved to other uses without a lint requirement.
- On our side, the cost was cutting of those lots delayed about 5 days on average. The case doesn't record the dollar loss, so don't make up a figure on the spot.

### 4. "Could de-linting and new card clothing cause other problems, like pilling or shrinkage?"
- Pilling was retested per ASTM D3512 after 3 launderings, and it was grade 3.5 both before and after, no worse.
- The hot-air tumbling in de-linting preshrinks the fabric, so dimensional change after laundering was retested per AATCC 135 and stayed within the customer spec. On cost, it added about $0.03 per yard, borne by the mill.

### 5. "There was still 1 failing lot after the change. Does that mean the measures weren't enough?"
- That lot was 0.56%, traced to a clogged de-linter filter and too little suction, not to the card clothing or the number of passes. After cleaning it was de-linted again and retested at 0.40% before release.
- It also shows de-linting isn't just about whether it was done. Suction and the filter's condition matter too, which is why the measures include a check every shift.

### 6. "Are the before and after data comparable? Could it just be different colors or lots?"
- Before and after used the same mill, the same greige spec and the same lab, and the color mix was similar in both periods, with dark shades about half.
- This fabric has no softener finish, so the mass loss is mainly shed fiber, and the weighing method is comparable before and after.

### 7. "Why did it take the customer's release test to find this?"
- There were three gaps in the system: card clothing wasn't inspected and replaced by running meters; de-linting wasn't on the mill's list of mandatory operations, so it could be skipped during repairs; and the mill didn't test lint loss itself.
- The matching lock-in measures: card clothing managed by running meters, de-linting made mandatory, the mill self-testing every lot and submitting the result with the release documents, and changes to key operation parameters notified to the brand.

## 5. Common mistakes

- **Calling 0.5% a regulatory limit**: lint loss in laundering of 0.5% or less is a customer spec, not a legal requirement. ASTM D1776 and AATCC 135 supply the conditioning and laundering conditions here, and the pass limit comes from the customer.
- **Talking only about skipped de-linting and not the card clothing**: lots 1–7 were de-linted and already close to the limit, so worn card clothing plus 4 raising passes had to be corrected too. Restoring de-linting alone leaves no margin.
- **Treating the comparison numbers as exact conclusions**: with 3 specimens per group, they only show direction and size, and the effect has to be proven with the 20 lots after the change.
- **Saying "everything passed after the change"**: 19 of 20 lots passed, and 1 lot was 0.56%. Explain its cause and disposition yourself.
- **Talking only about results and skipping the cost**: additional de-linting on 9 lots, 2 lots rejected, cutting delayed about 5 days on average and about $0.03 more per yard all need saying. The case doesn't record the dollar loss, so don't fill one in yourself.

## 6. Debrief: if I did it again

- When lots 1–7 were already clearly above previous years and close to the limit, that should have been investigated, instead of looking only at pass or fail. Quarterly trending should have been in place long before.
- Tumble de-linting should have been a mandatory operation from the start, and during the 5 weeks the de-linter was under repair the mill should have had to give notice in advance and stop shipping the style, rather than relying on the release test as a backstop.
- The key parameters of raising, shearing and de-linting should go into the fabric spec appendix at development stage, so changes in card clothing condition and number of passes can't happen quietly.
