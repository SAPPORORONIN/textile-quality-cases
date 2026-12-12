---
case: "RM-012"
version: "1.0.1"
updatedAt: "2026-12-12"
---
# STAR Script: RM-012 Polyester taffeta lining: seam slippage in a cost-down construction, caught pre-production

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:RM-012).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Purchasing brings you a cost-down proposal. How do you decide whether to accept it?" | Balancing cost and quality | Judge it on data first, then talk price |
| "Tell me about a time you stopped a problem before production." | Prevention, gates | Bulk lining hadn't been ordered yet, and the problem was stopped in development |
| "How did you persuade Purchasing to give up a cost-down?" | Cross-functional communication | Let the 2×2 comparison data make the case, and change the process rules |

## 2. 30-second version

"The fabric mill submitted a lining cost-down: weft density from 88 to 76 picks/in, plus a silicone softener, about $0.06 a meter cheaper. At the gate, weak-direction seam opening load was only 9.5 lbf against a customer requirement of 15. I had the mill run a 2×2 comparison of weft density × finish, which confirmed weft density as the main cause and the softener as a contributing factor. In the end we rejected the cost-down and moved to 90 picks/in with an anti-slip finish, giving an opening load of 18.0 lbf. The cost was giving up the savings, the new construction costing about $0.04 a meter more, and the lining order slipping about 2 weeks."

## 3. 2-minute version

### Situation
"This was a women's wool-blend coat, about 25,000 pcs, with 100% polyester taffeta lining in the body and sleeves, 75D/72F filament in warp and weft. The customer's lining spec (a customer requirement, not a legal one): 6 mm opening load per ASTM D1683 ≥ 15 lbf in both warp and weft; tear strength per ASTM D1424 ≥ 1.5 lbf. Last season's construction was 120 ends and 88 picks/in, and it passed. This season the mill submitted a cost-down: weft density down to 76 picks/in and a silicone softener at heat setting, about $0.06 a meter cheaper, with only weight and hand-feel samples attached. Tested at the development gate, weak-direction opening load was only 9.5 lbf. Bulk lining hadn't been ordered yet."

### Task
"I had to decide before the order whether this proposal was acceptable, and if not, find a construction that met the requirement with hand and delivery still under control."

### Action
1. **Verify the declaration first**: thread count retested per ASTM D3775 showed 76 picks/in on the cost-down sample, as declared. The problem was the proposal itself, not the mill misrepresenting anything.
2. **Run a 2×2 comparison**: two weft densities × two finishes, 5 specimens per cell, tested for weak-direction opening load by the customer method: 76 picks/in + silicone 9.5 lbf; 76 picks/in + anti-slip finish 12.5 lbf; 90 picks/in + silicone 14.0 lbf; 90 picks/in + anti-slip finish 18.0 lbf. Weft density had the biggest effect and the finish came second, and only the last cell was consistently above 15 lbf.
3. **Leave margin**: we chose 90 rather than last season's 88 picks/in, and the 2 extra picks are margin for weft density variation in bulk.
4. **Check side effects**: the anti-slip finish lowers tear strength: the adopted construction was 1.8 lbf weft and 2.4 lbf warp, both above 1.5; formaldehyde was retested per AATCC 112 against the customer RSL and came in below the customer limit; the hand was slightly firmer, which the customer confirmed as acceptable.
5. **Decide and lock it in**: we rejected the cost-down; after customer sign-off, bulk lining was ordered, and cutting started only after the first incoming lot passed a retest by the same method. The spec now states minimum warp and weft densities and the finish type; a cost-down proposal must include key performance data such as seam slippage and tear strength, or it doesn't enter price negotiation; and for coat and suit linings, seam slippage is tested on every incoming lot."

### Result
"Weak-direction opening load went from 9.5 to 18.0 lbf, it passed the gate and bulk was ordered. The cost was giving up about $0.06 a meter of savings, the new construction costing about $0.04 a meter more, and resampling and testing pushing the lining order back about 2 weeks. The gain on the system side: from now on, a cost-down proposal has to bring performance data before price can be discussed."

## 4. Follow-up questions and answer points

### 1. "It's only a few cents a meter. Why not accept it first and see how bulk turns out?"
- The cost-down sample's weak-direction opening load was only 9.5 lbf, below the customer spec of 15 lbf, and bulk lining hadn't been ordered.
- That's the point of the gate: stop it before the order, when the cost is just one round of sampling and about 2 weeks' delay.
- Don't make up a figure on the spot for "how much it would have cost if it reached the market". This case didn't calculate that.

### 2. "Why not keep 76 picks/in and just swap the softener for an anti-slip finish? That would still save something."
- We tried it: 76 picks/in + anti-slip finish gave only 12.5 lbf, still below 15. Weft density is the main cause, and changing only the finish isn't enough.

### 3. "What side effects does the anti-slip finish have? How did you confirm they were acceptable?"
- Tear strength drops: weft went from 2.2 to 1.8 lbf, still above 1.5.
- Formaldehyde: the finish is a formaldehyde-free colloidal silica and acrylic type, but it was still retested per AATCC 112 and came in below the customer limit.
- The hand was slightly firmer, which the customer confirmed; that wasn't QA's call alone.

### 4. "Didn't Purchasing feel you were blocking the cost-down? How did you communicate it?"
- Purchasing nearly accepted it in price negotiation because the mill submitted it as an "equivalent-quality substitute" with only weight and hand-feel samples. That's a process gap, not any one person's fault.
- So what changed was the rule: a cost-down proposal must include comparative data on key properties, or it doesn't enter price negotiation.

### 5. "Which direction is the weak one? How do you know testing one direction is enough?"
- With the seam parallel to the weft and load along the warp, the weft yarns slide along the warp yarns, which is the weak direction for this construction.
- In the other direction (seam parallel to the warp), every cell had an opening load above 20 lbf, so the focus was on the weak direction.

### 6. "Only 5 specimens per cell. Is that enough to draw a conclusion?"
- Enough to judge direction: the four cells were clearly apart, and only one was consistently above 15 lbf.
- But it isn't used as the basis for releasing bulk: cutting started only after the first bulk lining lot passed a retest by the same method.

## 5. Common mistakes

- **Calling the customer spec a legal requirement**: 15 lbf is the customer's lining spec, not a regulatory limit.
- **Getting "weft tear" backwards**: weft tear means the tear runs along the warp and breaks the weft yarns, which is the weak direction for this construction.
- **Calling 90 picks/in "the optimal solution"**: it's just the only one of the four cells consistently above 15 lbf, plus margin for bulk variation.
- **Talking only about the rejection, not the cost**: the savings given up, the extra cost per meter and the 2-week delay should all be raised.

## 6. Debrief: if I did it again

- Last season's lining spec only stated performance requirements, not minimum warp and weft densities or the finish type, which left room for an "equivalent-quality substitute". The spec should have gone down to the construction level from the start.
- If cost-down proposals had required performance data from the start, the mill would have found the problem itself before submitting, possibly saving a round of sampling and the delay.
