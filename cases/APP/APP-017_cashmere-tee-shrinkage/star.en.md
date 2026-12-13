---
case: "APP-017"
version: "1.2.3"
updatedAt: "2026-12-12"
---
# STAR Script: APP-017 Mongolian cashmere tee: fixing shrinkage after washing

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:APP-017).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a time you found and solved a quality problem from consumer feedback." | Post-launch monitoring, quantifying the problem | A few reviews were a signal, reproduced and quantified with AATCC 150 |
| "When performance conflicts with hand feel (or cost), how do you make the technical trade-off?" | DOE, technical trade-offs | Didn't choose the low-chlorination option that met the dimension targets; chose the protease option with better hand feel |
| "When what the product label promises doesn't match how the product performs, what do you do?" | Compliance awareness, label management | A Hand Wash instruction needs a reasonable basis, so the process and the label changed together |

## 2. 30-second version

"A best-selling cashmere short-sleeve T-shirt had consumers reporting that a size L shrank to an S after hand washing per the hangtag, and the shrinkage return rate was about 1.8%. I reproduced it with AATCC 150: one hand wash gave -8.5% lengthwise shrinkage, far beyond the internal target of -3.0%. A 5-Why split the problem into two mechanisms, relaxation shrinkage and felting shrinkage, and a DOE picked protease anti-felting plus overfeed relaxation preshrinking. 10 weeks after launch, one hand wash gave -3.2% lengthwise, cumulative felting after 5 washes went from -5.1% to -1.8%, the shrinkage return rate fell to 0.5%, and the hand-feel score was 4.5/5.0. The cost was about 2 more days of production time and about 6–8% more on FOB, and -3.2% is still slightly beyond the -3.0% target."

## 3. 2-minute version

### Situation
"This was the brand's best-selling cashmere item, a Mongolian cashmere short-sleeve T-shirt with about 16,720 reviews and an overall rating of 4.78/5.0. But 11 reviews reported severe shrinkage: an L shrank to an S after hand washing, and even washing strictly per the hangtag left it too small to wear. Complaints were only about 0.07% of reviews, but with high volume and a high price, the shrinkage return rate was about 1.8%. More importantly, the hangtag said Hand Wash, and consumers who followed it still got shrinkage. That showed a gap between the care instruction and the product's real dimensional stability."

### Task
"I had to bring shrinkage into an acceptable range while keeping the cashmere hand, so the Hand Wash care label had a basis that would stand up."

### Action
1. **Reproduce first, then quantify**: we ran AATCC 150 home laundering dimensional change tests on returned and complaint samples. One hand wash at 30 °C with flat drying gave -8.5% lengthwise and -5.2% widthwise. After 3 washes it was -11.2% lengthwise. One delicate machine wash with low-temperature tumble drying gave -14.3% lengthwise. A size L with a 70 cm body length would lose about 6 cm after hand washing, which matched what consumers described.
2. **Split it into two mechanisms**: a 5-Why compared unwashed and washed samples. The main source was relaxation shrinkage, about 60% of the cumulative shrinkage over 5 hand washes (soaking without agitation gave -7.7% relaxation shrinkage, against -12.8% cumulative over 5 hand washes). The fabric had been stretched lengthwise during dyeing and heat-setting, finishing didn't relax and preshrink it enough, and it went into cutting carrying residual stress. On top of that came felting: there was no effective anti-felting treatment, so cumulative felting over 5 hand washes was about -5.1%, the difference between the two, and it's irreversible.
3. **Choose the approach with a DOE**: anti-felting treatment (none / low chlorination / protease) × relaxation preshrinking (standard heat-setting / overfeed relaxation plus steam preshrinking), 6 groups of fabric samples, tested after 1 and 5 washes per AATCC 150. The targets were -3.0% or better lengthwise after one hand wash and -2.0% or better cumulative felting after 5 washes.
4. **Make the trade-off**: low chlorination plus overfeed relaxation met every dimension target (-2.8% after one wash, -1.5% felting after 5), but its hand-feel score was only 3.9/5.0, with the fiber slightly harsh. Protease plus overfeed relaxation gave -3.2% after one wash and -1.8% felting, with hand feel at 4.5/5.0. Overfeed relaxation with no anti-felting still gave -4.1% after one wash, which showed preshrinking alone wasn't enough. We chose protease anti-felting plus overfeed relaxation preshrinking.
5. **Supporting measures and locking it in**: letting the fabric relax freely for 24 hours before cutting went into the QCP. The care label added 'may shrink about 3%–4% on first hand wash' (covering the measured -3.2%) and 'dry flat, do not hang'. The product page added a care guide video and cashmere washing tips."

### Result
"10 weeks after the new-process lots launched, the shrinkage return rate fell from 1.8% to 0.5%. Lengthwise shrinkage after one hand wash went from -8.5% to -3.2%, cumulative felting after 5 washes from -5.1% to -1.8%, and the hand-feel score was 4.5/5.0. The cost had three parts. The added protease treatment and 24-hour relaxation step lengthened production by about 2 days and raised FOB by about 6–8% (about 4% for the protease treatment and about 2–4% for the floor space and scheduling of the relaxation step). We gave up the low-chlorination option that met every dimension target, for the sake of hand feel. And -3.2% after one wash is still 0.2 percentage points beyond the -3.0% internal target. After additional testing on ASTM D4156's method for knits it was acceptable, so the label didn't change, and further fine-tuning is being evaluated separately on cost. The case doesn't record the dollar loss from returns before the change."

## 4. Follow-up questions and answer points

### 1. "Complaints were only about 0.07% of reviews. Why was it worth the investment?"
- The product sells in high volume at a high price, and a shrinkage return rate of about 1.8% means consumer losses and brand damage you can't ignore.
- The key isn't the number of complaints. It's that consumers washing by the Hand Wash hangtag still got shrinkage, which means the label's promise itself was the problem.

### 2. "How did you know it was two mechanisms and not just harsh washing?"
- The reproduction used the gentlest method, hand washing at 30 °C with flat drying, and one wash still gave -8.5% lengthwise. The washing wasn't too aggressive.
- The two were separated by step-by-step testing: a relaxation treatment of soaking without agitation gave -7.7% lengthwise, against -12.8% cumulative over 5 hand washes, so relaxation shrinkage was about 60%, and the remaining -5.1% was felting. In the DOE, overfeed relaxation with no anti-felting still gave -4.1% after one wash, which shows you can't ignore felting. Both had to be dealt with.

### 3. "The low-chlorination option met every dimension target. Why not choose it?"
- The low-chlorination group gave -2.8% after one wash and -1.5% felting, but its hand-feel score was 3.9/5.0. Chlorination makes the fiber slightly harsh, and hand feel is exactly what a cashmere product sells on.
- The protease group scored 4.5/5.0 on hand feel, with -3.2% after one wash only close to target and -1.8% felting on target. That was a deliberate trade-off, and you should say clearly what was given up.

### 4. "-3.2% missed the -3.0% target. Does that count as solved?"
- You can't call it on target: it's 0.2 percentage points beyond the -3.0% internal target, and the case rates it close to target, not met (the verification section's 'largely achieved' doesn't mean on target).
- The -3.0% value refers to ASTM D4156's 3% max. That spec assesses after 5 washes, and when shrinkage exceeds 3%, you subtract the after-wash stretch measured per ASTM D2594 before judging (7.2.2.2). Additional testing after 5 washes gave -4.0% cumulative lengthwise and 11.5% after-wash stretch, which is acceptable on that method, so the label didn't change, and fine-tuning is being evaluated separately on cost.
- For a size L with a 70 cm body length, one hand wash at -3.2% shrinks about 2.2 cm, and 5 washes at -4.0% cumulative shrink about 2.8 cm, with some recovery from stretch in wear. Whether that's acceptable was judged on D4156's method for knits, not as a conclusion about what consumers will accept. But you can't use the label wording to prove it passes: the shrinkage stated on the label is only honest disclosure and has to cover the measured value.

### 5. "Is there a compliance issue with the care label here?"
- 16 CFR 423.6(c) requires care instructions to have a reasonable basis. The original product said Hand Wash, and hand washing gave -8.5% lengthwise, so that instruction didn't have enough basis.
- After the improvement, AATCC 150 testing gave -3.2% after one hand wash and -1.8% cumulative felting after 5 washes, which gives the Hand Wash instruction a test basis. Note that -3.0% is the brand's internal target, with its value referenced to ASTM D4156. It isn't a limit written in the regulation; what the regulation requires is a reasonable basis.
- The shrinkage note on the label also needs a basis. The original draft, '2–3% on first wash is normal', was smaller than the measured -3.2% and had no basis, so it was changed to 'about 3%–4%', which covers the measured value.

### 6. "Returns went down. How do you prove the process change did it?"
- What can be proven directly is the AATCC 150 testing: lengthwise shrinkage after one wash and felting after 5 washes both dropped sharply.
- The label and product page guidance changed at the same time, and the case didn't split out each one's contribution to the return rate, so when you tell it, don't credit all of the 1.8% to 0.5% drop to the process.

## 5. Common mistakes

- **Calling -3.0% a regulatory limit**: it's an internal target in this case. On the regulatory side, 16 CFR 423.6(c) requires care instructions to have a reasonable basis.
- **Getting the main and contributing causes backwards**: relaxation shrinkage is the main source (about 60%), and felting adds to it. But preshrinking alone still gave -4.1% after one wash, so you can't skip anti-felting.
- **Stating less shrinkage on the label than was measured**: writing "2–3% is normal" when testing gave -3.2% means that note itself has no reasonable basis.
- **Saying everything met target or "complies with ASTM D4156"**: -3.2% lengthwise after one hand wash is 0.2 percentage points beyond the -3.0% internal target, so say so yourself. It's acceptable on D4156's method for knits, but D4156 was withdrawn in 2023, so you can only say we borrowed its method.
- **Treating reviews as test data**: the 11 reviews were a signal. The shrinkage numbers come from AATCC 150 testing on returned and complaint samples.
- **Talking only about results and skipping the cost**: about 2 more days of production, about 6–8% more on FOB, and giving up the low-chlorination option that met every dimension target. Bring these up yourself.

## 6. Debrief: if I did it again

- A care promise like Hand Wash should be verified with AATCC 150 before launch, as a label release condition, rather than waiting for consumer feedback.
- Summer short-sleeve styles get washed more often than traditional cashmere sweaters, so dimensional stability should be designed for frequent washing from the development stage.
- Anti-felting treatment shouldn't be skipped or under-specified to save cost. The DOE shows that relaxation preshrinking alone can't hit the target.
- When the process, label and page guidance all change together, the evaluation method should be planned in advance, so each one's effect on the return rate can be told apart.
