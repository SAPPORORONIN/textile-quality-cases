---
case: "APP-008"
version: "1.0.1"
updatedAt: "2026-12-12"
---
# STAR Script: APP-008 Plus-size women’s blazer: distorted grading and restricted movement in wear testing, caught before production

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:APP-008).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a time you caught a problem before production." | Prevention, gates | The plus-size range hadn't been cut yet, and the problem was stopped at the PP sample stage |
| "Every measurement was within tolerance. Why did you still reject the fit?" | Fit judgment, verification method | Passing static measurements doesn't mean a garment works when worn; you have to look at the movement results |
| "With such a small sample, how did you prove the fix worked?" | Metric definitions, honest reporting | The two rounds had different people and few of them, so it only shows the direction, not statistical significance |

## 2. 30-second version

"A women's stretch woven blazer was extending from regular sizes to 1X–4X, with 48,000 pcs planned in the plus-size range. In the first round of PP samples, static chest and body length were within tolerance, but in live wear testing arm raising was restricted, the hem flared out and the back neck gaped. Of 12 wear testers in the target body types, 5 (42%) rated comfort in motion as unacceptable. The root cause was that the pattern room graded in equal fixed centimeter steps, without accounting for the nonlinear body changes in the plus-size range. I paused plus-size pattern release and pushed for grading rules by size segment, verified by matching pattern dimensions to live movement results. In the second round, 1 of 16 testers (6%) rated it unacceptable, and the PP sample passed the gate. The cost was holding plus-size release to redo the patterns and run another round of wear testing. The remaining individual differences were recorded as the fit's applicability limits, and we don't claim it fits every body type."

## 3. 2-minute version

### Situation
"This was a women's stretch woven blazer that was planned to extend from regular sizes to 1X–4X, with a planned plus-size order of 48,000 pcs. On static measurements the first round of PP samples looked fine: chest and body length were within tolerance. But live wear testing showed four things: restricted arm raising, the front hem flaring out, a gaping back neck and sleeves twisting backward. 5 of 12 wear testers in the target body types, so 42%, rated comfort in motion as unacceptable. At the time, the PP sample approval form only looked at static measurements, with nothing on dynamic movement."

### Task
"I had to fix the grading logic before cutting, so the 48,000 pcs wouldn't need systematic fit rework, without disrupting the regular sizes that had already been verified."

### Action
1. **Set the scope first**: I paused pattern release for the plus-size range only. The regular sizes were already verified, so they kept moving.
2. **Build the mapping**: we mapped static body measurements, pattern net dimensions, garment measurements and dynamic movement results one to one. The movement matrix covered reaching forward, crossing the arms, sitting, raising the arms to pick something up, and putting the garment on and off. Standing photos were never used in place of wear verification.
3. **Find the root cause**: a fishbone diagram put the problem in four places. First, the pattern room graded by equal fixed centimeter increments, without accounting for the nonlinear changes in chest, upper arm, back width and armhole depth in the plus-size range. Second, to keep a fitted look, front chest width wasn't increased enough, and movement ease was wrongly shifted into the armhole and back. Third, the combination of shoulder pads, chest canvas and fabric stretch had only been verified in size M, and structural stiffness in the plus-size range was never confirmed. Fourth, the PP sample approval form only had static measurements.
4. **Change the pattern**: we set grading rules for three segments, regular, plus and extended plus, and reallocated the increments for chest width, back width, sleeve width and armhole depth. We adjusted bust dart manipulation, sleeve-cap ease and front-to-back balance, and reduced coverage of overly stiff canvas in the plus-size range.
5. **Widen the verification**: the second round of wear testing expanded to 16 people, covering differences in bust shape, upper-arm girth and torso length, with blind ratings.
6. **Lock in the gate**: a new plus-size range must have its own pattern review and can't be extrapolated mechanically from the base size. PP sample approval must include both static measurements and dynamic movement results. And whenever fabric stretch, canvas or shoulder pads change, front-to-back balance and arm-raising ease get re-verified."

### Result
"The final PP sample met the static measurement spec, and 1 of 16 testers rated it unacceptable, so 6%, against 5/12, 42%, in the first round. The PP sample passed the pre-production gate. I'd be upfront about the definitions. The two rounds weren't the same people. The second round grew to 16 to cover more body types, and 10 of them had been in the first round. None of those 10 rated it unacceptable in the second round. Both rounds were small, so the before and after difference only shows the direction and doesn't mean statistical significance, which is why we keep tracking fit-related returns by size after launch. On cost: plus-size pattern release was paused, and we had to redo the grading and patterns and run another round of wear testing. The case doesn't record exactly how long that delayed things or a loss amount. After the fix, 1 person still rated it unacceptable, and those individual differences were recorded as the fit's applicability limits. We don't claim it fits every body type."

## 4. Follow-up questions and answer points

### 1. "Every static measurement was within tolerance. What grounds did you have to stop it?"
- Passing static measurements only tells you the numbers you measured are right. It doesn't tell you the person can move in it. In this case, chest and body length were within tolerance in the first round, but 5 of 12 rated comfort in motion as unacceptable.
- So you have to look at static body measurements, pattern net dimensions, garment measurements and dynamic movement results together. The movements were reaching forward, crossing the arms, sitting, raising the arms to pick something up, and putting the garment on and off.

### 2. "42% down to 6% on such small samples. What does that actually show?"
- It only shows the direction, not statistical significance, and you should say that yourself.
- The two rounds had different people. The second round grew to 16 to cover more body types, and 10 of them had been in the first round. None of those 10 rated it unacceptable in the second round.
- So we don't treat the number as a final conclusion, and we keep tracking fit-related returns by size after launch.

### 3. "How did you know it was a grading problem and not the fabric or the workmanship?"
- The symptoms were concentrated in the plus-size range, and the regular sizes had already been verified. That points to the step of extrapolating from the base size into the plus-size range.
- The root cause did include a material factor: the combination of shoulder pads, chest canvas and fabric stretch had only been verified in M, and structural stiffness in the plus-size range wasn't confirmed. So the fix also reduced coverage of overly stiff canvas in the plus-size range, rather than only changing the grading numbers.

### 4. "Why pause only the plus-size range and not stop everything?"
- The regular sizes were already verified, and the problem was in the plus-size grading rules. Limiting the pause to plus-size pattern release controlled the risk without holding up the parts that were already verified.

### 5. "One person still finds it unacceptable. What do you do about that?"
- We don't claim it fits every body type. The remaining individual differences are recorded as the fit's applicability limits.
- After launch, we track fit-related returns by size and use real data to confirm whether those limits need further adjustment.

### 6. "Why expand the second round and use blind ratings?"
- Expanding to 16 was to cover differences in bust shape, upper-arm girth and torso length, so verification covered more body types.
- Blind ratings reduce bias in scoring. Even so, the numbers are still small, so the conclusion only shows the direction.

### 7. "How do you stop this from happening again?"
- A new plus-size range must have its own pattern review and can't be extrapolated mechanically from the base size.
- PP sample approval must include both static measurements and dynamic movement results.
- Whenever fabric stretch, canvas or shoulder pads change, front-to-back balance and arm-raising ease get re-verified.

## 5. Common mistakes

- **Saying 42% → 6% statistically proves it worked**: the two rounds had different people and small samples, so it only shows the direction. Mention the 10 repeat testers at the same time.
- **Saying it "fits every body type"**: the case explicitly records the remaining individual differences as the fit's applicability limits.
- **Calling the dynamic movement gate an industry standard or regulation**: the case cites no standard or regulation. The movement matrix and the PP sample approval requirement are internal gates set up in this case.
- **Only talking about grading and missing the other root causes**: front chest width that was too small for the fitted look, shoulder pads, canvas and fabric stretch verified only in M, and an approval form with only static measurements are also root causes.
- **Making up the cost**: the case doesn't record how many days it was delayed or a loss amount, so don't invent numbers on the spot. The cost you can talk about is the paused release, the redone patterns and the extra round of wear testing.

## 6. Debrief: if I did it again

- The PP sample approval form should have included dynamic movement and body-type coverage requirements from the start. Then the first round wouldn't have relied on static measurements alone.
- The combination of shoulder pads, chest canvas and fabric stretch should be verified in the plus-size range at the same time, not verified in M and extrapolated.
- The first round of wear testing should already cover differences in bust shape, upper-arm girth and torso length, and keep the same people for a re-rating, so the two rounds are easier to compare.
