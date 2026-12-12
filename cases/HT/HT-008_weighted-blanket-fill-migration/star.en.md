---
case: "HT-008"
version: "1.0.1"
updatedAt: "2026-12-12"
---
# STAR Script: HT-008 Weighted blanket: fill bead migration and pocket rupture caught in pre-production verification

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:HT-008).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a time you stopped a problem before production." | Prevention, gates | The sample looked flat, and cyclic load verification exposed migration and leakage before bulk |
| "You changed several things at once. How do you know which one worked?" | Verification design, the limits of a conclusion | Verified by adding the measures one at a time in sequence, and only claimed direction and rough size |
| "A category has no dedicated mandatory standard. How do you handle compliance and safety in use?" | Compliance awareness | Kept customer requirements apart from legal ones; handled warnings, fiber labeling and stuffed-article labeling separately |

## 2. 30-second version

"A 15 lb weighted blanket, a project of 35,000 blankets, looked flat at the golden sample stage, but after transit simulation and repeated folding the glass beads gathered in the four corners. Corner weight per unit area was 31% higher than the center, and beads leaked at two quilting intersections. I first froze the fill construction and filling parameters, then verified three kinds of measures, bead size, pockets and filling, by adding them one at a time, 5 blankets per step. In the last round, mean corner weight deviation was 7%, against a customer limit of 10% or less, with no leakage, and only after passing the gate was the bulk order released. The cost was resampling and three rounds of cyclic verification."

## 3. 2-minute version

### Situation
"The product was a 15 lb weighted blanket, a project of 35,000 blankets. It looked flat at the golden sample stage, but after transit simulation and repeated folding, the glass beads gathered in the four corners and some pocket seams split: weight per unit area in the corners was 31% higher than in the center, and beads leaked at two quilting intersections. No bulk order had been released yet, so we classified it as a pre-production design verification failure, not a bulk incident."

### Task
"Before bulk, I had to solve two things at once: uneven fill distribution, and a pocket construction that couldn't take the load. And I had to produce verification data that would pass the customer's gate, rather than submitting samples shaken even by hand."

### Action
1. **Freeze first**: the fill construction and automatic filling parameters were frozen, and samples shaken even by hand were no longer submitted.
2. **Measure in layers**: total blanket weight, net weight per pocket, corner and center distribution, and quilting intersection strength were measured separately. Cyclic loading from folding, drops in the carton, handling and users turning over was simulated, recording the paths of bead migration.
3. **Pin down the root causes**: first, the glass bead size distribution was too wide, so small beads could pass through quilting needle holes and gaps between pockets. Second, the square pockets were too large, giving beads a long migration distance under gravity and folding impact. Third, automatic filling was time-controlled with no weight feedback, so net weight varied widely between pockets. Fourth, repeated backtacking at intersections concentrated needle holes, so the fabric tore first under bead impact.
4. **Correct it**: tightened the glass bead size range and added an anti-migration inner liner, confirming material compatibility and dust control. Made the high-risk edge and corner pockets smaller and optimized the quilting path and intersection reinforcement to reduce repeated puncturing. Added weight feedback and out-of-tolerance alarms to the filling equipment, controlling net weight per pocket and total blanket weight separately.
5. **Verify step by step**: rather than a factorial DOE, the measures were added one at a time in sequence, 5 blankets per step, each going through the same transit, folding and tumbling cycles before measuring corner weight deviation and leakage: the original design was 31% with 2/5 leaking; adding bead size and the liner gave 24% and 0/5; then changing pockets and quilting gave 11% and 0/5; then weight-feedback filling gave 7% and 0/5.
6. **Lock in the gate**: the weight spec defines both total blanket weight and the pocket distribution tolerance. Any change to the quilting pattern, bead spec, liner or filling equipment means repeating the cyclic verification, and PP samples can't be shaken by hand before testing. At the same time, the safety warnings and labeling requirements were filled in."

### Result
"In the last round, the 5 blankets had corner weight deviations of 5.9–8.2%, a mean of 7%, against a customer limit of 10% or less, with no leakage. It passed the gate, and the bulk order was released. The cost was resampling and three rounds of cyclic verification. The case doesn't record the dollar amount or the specific effect on the delivery date, so I won't make up figures on the spot. What the system gained: the weight spec has to define both total blanket weight and the pocket distribution tolerance, and any change to construction or filling means verifying again."

## 4. Follow-up questions and answer points

### 1. "Why no factorial DOE? How do you know how much each measure contributed?"
- This case added the measures one at a time in sequence, not a factorial design, so each step's reduction depends on the one before, and it only shows direction and rough size.
- What you can say: bead size and the liner mainly solved leakage (from 2/5 to 0/5), pocket size had the largest effect on migration (24% to 11%), and weight-feedback filling narrowed pocket-to-pocket variation further (to 7%).
- Don't describe each step's reduction as how much that measure "contributed on its own".

### 2. "Only 5 blankets per step. Does the conclusion hold up?"
- It's enough to judge direction, and enough for the gate decision: in the last round every one of the 5 blankets was at 5.9–8.2%, all below 10%, all with no leakage. It didn't pass on the mean alone.
- After that, the gate rule is the backstop: any change to the quilting pattern, bead spec, liner or filling equipment means repeating the cyclic verification.

### 3. "Is the 10% limit a regulatory requirement?"
- No. Corner weight deviation of 10% or less with no bead leakage is the customer's method and requirement, not a uniform industry or legal limit.

### 4. "Is there a mandatory safety standard for weighted blankets? How did you handle safety in use?"
- There's currently no dedicated federal mandatory standard for weighted blankets, but CPSC has issued warnings about weighted products for infants and young children.
- So the product, packaging and product page have to state that it's not for infants or for children who can't remove the blanket themselves, and advise choosing by body weight. The 15 lb version can't be sold as a children's product.
- If the product were aimed at children, the applicable regulations and third-party testing would have to be reassessed as for a children's product.

### 5. "Do the glass beads go on the fiber content label?"
- No. The fiber content of the shell fabric and the fiber batting in the liner is labeled under the FTC textile fiber identification rule (16 CFR 303). Glass beads aren't textile fibers, so they aren't subject to fiber content labeling.
- The glass beads are registered and the filling material disclosed under the stuffed-article law label requirements of the states of sale.

### 6. "The golden samples were all flat. Why do cyclic verification?"
- A static sample can't show migration: the problem only appeared after transit simulation and repeated folding.
- Shaking by hand hides migration, so the gate says PP samples can't be shaken by hand before testing.

### 7. "What's wrong with filling by time?"
- Time control has no weight feedback, so net weight varies widely between pockets, and that was one of the root causes.
- After switching to weight feedback with out-of-tolerance alarms, net weight per pocket and total blanket weight are controlled separately.

## 5. Common mistakes

- **Calling a pre-production verification failure a bulk incident**: the problem came up at the golden sample stage before any bulk order was released, and there was no bulk disposition or scrap in this case.
- **Calling the customer limit a regulation or industry standard**: 10% or less and no leakage are the customer's method and requirement.
- **Treating the sequential additions as a DOE**: each step's reduction depends on the one before and can't be split into each measure's independent contribution.
- **Saying "weighted blankets have a mandatory standard"**: there's currently no dedicated federal mandatory standard. What exists is CPSC's warning about weighted products for infants and young children.
- **Putting glass beads in the fiber content**: glass beads are handled under state stuffed-article law labels, not labeled under 16 CFR 303.
- **Talking only about 31% to 7% and not the cost**: bring up resampling and the three rounds of cyclic verification yourself. The case doesn't record a dollar amount, so say it isn't recorded.

## 6. Debrief: if I did it again

- A golden sample that looks flat statically can't show migration. The weight spec should have been written down to pocket distribution at project start.
- Cyclic load verification should have been part of sample approval from the beginning, not just static appearance, and the practice of submitting samples shaken even by hand should have been banned earlier.
- If you need to quantify each measure's independent contribution, design a factorial experiment. Sequential additions save samples, but the conclusion only goes as far as direction and size, and you should be clear about that.
