---
case: "APP-018"
version: "1.0.1"
updatedAt: "2026-12-12"
---
# STAR Script: APP-018 Quick-dry polyester polo: absorbency loss after laundering

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:APP-018).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a functional problem where new product passed and it only showed up after washing. How did you find the cause?" | Root cause analysis, experiment design | Traced the dyeing and finishing records to two changes, then confirmed with a 2 × 2 comparison that both had an effect |
| "A supplier changed the process without telling you. How did you handle it?" | Change management, supplier management | Went back to the original process, locked the chemical names, amounts and application method into the process card, and any change has to be retested and reported to the brand first |
| "The functional claim fails testing. What do you do with goods already made?" | Disposition decisions, claim compliance awareness | Uncut fabric was reworked; cut lots were released on concession with the customer's written agreement and the functional hangtag removed |

## 2. 30-second version

"A quick-dry polo ran about 180,000 pieces a year, and the customer spec required AATCC 79 absorbency time to stay at 5 s or less after 10 washes per AATCC 135. Of 24 consecutive fabric lots, only 4 passed, and the 20 failing lots averaged 33 s. I traced the dyeing and finishing records and found that the dyehouse had, without telling us, moved the hydrophilic agent from exhaust in the dye bath to padding on the stenter, and added an amino silicone softener. A 2 × 2 comparison confirmed both factors had an effect and were worst combined. After going back to dye-bath exhaust, switching to a hydrophilic-modified silicone and locking the process card, 23 of the next 24 lots passed, with a lot average of 3.5 s. The cost was about 20 more minutes per dye lot and a slightly drier hand. Garment release for the earlier failing lots was delayed about 6 days on average, 8 lots were released on concession with the functional claim removed, and the total cost was about $6,080."

## 3. 2-minute version

### Situation
"This was a men's quick-dry polo shirt, 100% polyester pique mesh knit, 150 GSM, with a 'moisture-wicking' hangtag claim. The customer was a large US retail chain's private-label activewear brand, ordering 6 times a year, about 180,000 pieces in total. The functional claim had to be backed by testing, and that was a customer spec, not a legal limit: AATCC 79 drop absorbency time of 5 s or less before washing, and still 5 s or less after 10 home launderings per AATCC 135. From the second quarter the customer sent samples from each fabric lot to a third-party lab. Before washing they were all 2–3 s, but of 24 consecutive fabric lots only 4 passed after washing. The other 20 were 12–41 s after washing, averaging 33 s. There were no return incidents, but every failing lot had to be dealt with."

### Task
"I had to find why absorbency dropped after washing, deal with the failing lots already made, and get fabric lot release back to normal."

### Action
1. **Trace the process**: comparing the dyeing and finishing records of passing and failing lots, I found two changes, neither reported to the brand. First, the hydrophilic finish (polyester-polyether block copolymer type) used to be exhausted in the 130 °C high-temperature dye bath, and to shorten the dyeing cycle the dyehouse switched to padding it on the stenter after dyeing, curing at 150 °C. Second, at a hand-feel review the buyer asked for 'softer', and the dyehouse added an amino-modified silicone softener to the pad bath. The 4 passing lots were exactly the ones finished on the old process before the change took effect.
2. **Explain it with the mechanism**: the polyester segments of a polyester-polyether hydrophilic agent co-crystallize with the polyester fiber during high-temperature dyeing and anchor on the fiber surface. Low-temperature padding only deposits it, and it comes off gradually in washing. Amino silicone turns hydrophobic methyl groups outward, so once the hydrophilic agent washes off, the hydrophobic surface shows.
3. **Verify with a 2 × 2 comparison**: one greige lot was split into 4 parts, 3 specimens per group, and after 10 washes: dye-bath exhaust plus hydrophilic-modified silicone was 3 s; padding plus hydrophilic-modified silicone was 9 s; dye-bath exhaust plus amino silicone was 16 s; padding plus amino silicone was 27 s. That last group matched bulk conditions and pointed the same way as the 33 s average of the failing lots. Both factors had an effect and were worst combined. The sample was small, so it was only used to judge direction and size.
4. **Deal with the failing lots**: 12 lots of uncut fabric were washed to remove the softener, then given dye-bath exhaust of the hydrophilic agent in the dyeing machine, and used after retesting passed. The 8 lots already cut were released on concession with the customer's written agreement, the 'moisture-wicking' hangtag was removed from the garments, and the product page made no such claim.
5. **Correct it and lock it in**: the hydrophilic agent went back to dye-bath exhaust. The softener changed to a hydrophilic-modified silicone, with the amount set for hand feel and absorbency together. The process card locks the chemical names, amounts and application method, and any change needs a 10-wash absorbency test and notice to the brand first. The dyehouse tests absorbency before washing on every dye lot, every fabric lot goes to a third party for absorbency after washing, and cutting starts only after it passes."

### Result
"Over the next 24 consecutive fabric lots after the improvement, the lot average absorbency time after 10 washes was 3.5 s, and 23 lots were 5 s or less. The one failing lot was 6 s, traced to a wrong softener metering pump setting, and after rework it retested at 4 s and was released. Garment release went back to the normal test cycle, with no more concessions needed. On cost: garment release for the earlier failing lots was delayed about 6 days on average, and 8 lots were released on concession with the functional claim removed. The loss was about $6,080 (actual cost). Of that, $3,600 for reworking 12 fabric lots was borne by the dyehouse, and $2,000 for retesting 20 lots and $480 for changing hangtags on 8 lots were borne by the brand. The improvement itself had side effects too: each dye lot takes about 20 minutes longer, and the hand is slightly drier than with amino silicone, which the buyer accepted after review."

## 4. Follow-up questions and answer points

### 1. "Before washing they were all 2–3 s. How did you know the problem was the finishing process, not the washing or the testing?"
- The 4 passing lots were exactly the ones finished on the old process before the change: same dyehouse, same greige spec, same lab, and the difference was the finishing process.
- Then it was reproduced with the 2 × 2 comparison on one greige lot. Only the finishing conditions differed, and absorbency time after washing spread from 3 s to 27 s.

### 2. "There were two changes. Which was the main cause?"
- The case's conclusion is that both factors had an effect and were worst combined. It doesn't force a ranking.
- In the comparison, padding alone was 9 s, switching to amino silicone alone was 16 s, and both together were 27 s. Each group had only 3 specimens, so it only shows direction and rough size, which is why both had to be changed back.

### 3. "The 2 × 2 had only 3 specimens per group, and 27 s doesn't match the bulk 33 s. Is the conclusion reliable?"
- I don't treat it as an exact number, only as a guide to direction. 27 s is a bit under 33 s, which could come from using a single greige lot and few specimens, so I only check that the direction agrees.
- The real confirmation comes from bulk data after the improvement: 23 of 24 consecutive lots passed, with a lot average of 3.5 s, and it was the same dyehouse and the same lab before and after, so the two are comparable.

### 4. "Why were the 8 cut lots released on concession instead of reworked?"
- Rework means washing off the softener in the dyeing machine and redoing dye-bath exhaust, which applies to uncut fabric, and 12 lots went that way.
- The 8 cut lots were released on concession with the customer's written agreement, with the 'moisture-wicking' hangtag removed and no such claim on the page. If it doesn't pass the test, you don't make the claim. You don't release it with the claim still on.

### 5. "Why was the cost split that way?"
- The dyehouse changed the finishing process without notice, so under the dyeing and finishing agreement it bore $3,600 for reworking 12 fabric lots.
- The $2,000 for retesting is part of the brand's quality confirmation process, and the $480 for hangtag changes goes with the concession the customer agreed to in writing, so the brand bore those two. The total was about $6,080.

### 6. "The hand got drier with the hydrophilic-modified silicone. What if the buyer hadn't accepted it?"
- The softener amount was set for hand feel and absorbency together, not hand feel alone.
- In an internal 5-person sensory assessment 3 people could tell the difference, and the buyer accepted it after review. That's a subjective assessment with a small sample, used only to support the decision, and I'd be clear about that limit.

### 7. "There was still 1 lot at 6 s after the improvement. Does that mean the measures didn't work?"
- That lot was traced to a wrong softener metering pump setting, with the amount over the process card. It was an execution problem, not a problem with the process route.
- That lot was washed to remove the excess softener, given more hydrophilic agent, and retested at 4 s before release. The lock-in also says that when the trend gets worse, check process card execution first, then the chemical lot.

## 5. Common mistakes

- **Calling 5 s or less a regulatory limit**: it's a customer spec that backs the functional claim, not a legal limit.
- **Mixing up the averages**: 33 s is the average of the 20 failing lots, and the average across all 24 lots is 28 s. The 3.5 s after the improvement is the average of the next 24 lots.
- **Treating the 2 × 2's 27 s as bulk data**: it's a comparison on a single greige lot with 3 specimens per group, used only to judge direction.
- **Covering only the hydrophilic agent and leaving out the softener, or forcing a ranking**: both changes had an effect and were worst combined. The softener came from the buyer asking for 'softer', and the fact that a hand-feel change didn't trigger a functional retest is one of the system causes.
- **Saying it failed before washing**: before washing they were all 2–3 s. The problem was wash durability, which is also why testing only new product couldn't find it.
- **Talking only about results and skipping the cost**: release delayed about 6 days on average, 8 lots with the functional claim removed, about $6,080 in losses, about 20 more minutes per dye lot and a slightly drier hand. Bring all of these up yourself.

## 6. Debrief: if I did it again

- The process card should lock the chemical names, amounts and application method from the start, and the dyehouse should have to notify the brand before changing the process, so a change can't slip into bulk quietly.
- When the buyer asks for a hand-feel change, absorbency after washing should be retested at the same time, not only a hand-feel review.
- Absorbency after washing should be a release condition before cutting, not tested only at lot release. That way the problem is caught at the fabric stage, and there are no 8 cut lots that can only be released on concession.
