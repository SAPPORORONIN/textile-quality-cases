---
case: "HT-014"
version: "1.1.2"
updatedAt: "2026-12-12"
---
# STAR Script: HT-014 Down duvet insert with persistent down leakage: improving fabric downproofness, raw material and quilting process

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:HT-014).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "How do you solve down leakage in down products?" | Root cause analysis, multi-factor improvement | Tightened raw material, fabric and sewing at the same time, each backed by test data |
| "Tell me about continuous improvement driven by consumer reviews." | Metric definitions, closed-loop verification | How the complaint rate is defined, a 12-week comparable observation, review keyword alerts |
| "Raising the spec adds cost. How do you weigh that?" | Balancing cost and experience | FOB up about 4–6%, and the denser fabric gives up some breathability and loft |

## 2. 30-second version

"After launch, our white goose down duvet insert drew concentrated down leakage complaints: leakage-related negative reviews were 1.8% of reviews in the same period, against about 0.3–0.5% for competing products in the category. A fishbone diagram broke it down to three places: measured down cluster content was 82–85%, below the spec of ≥ 85%, with down fiber and small feathers at 15–18%; the fabric was 233TC, right at the 230TC spec minimum; and the quilting needle holes weren't sealed at all. The fix was raising the minimum down cluster content to 90% with down fiber ≤ 5%, upgrading the fabric to 280TC with air permeability tightened to ≤ 1.0 cc/s/cm², and switching to a #9 needle plus heat-sealing the needle holes. After a 12-week comparable observation, the complaint rate fell to 0.35%, meeting the 0.5% target. The cost was about $8–12 more FOB per piece (about 4–6%), and the denser fabric also slightly reduced the insert's breathability and loft."

## 3. 2-minute version

### Situation
"The product was a white goose down duvet insert sold through DTC e-commerce channels in the US market. After launch, down leakage complaints stood out among low-score reviews, and the descriptions were very consistent, like 'feathers all over the room every morning' and 'even a duvet cover can't stop it'. Calculated as leakage-related negative reviews divided by total reviews in the same period, the down leakage complaint rate was 1.8%, against 0.3–0.5% for competing products in the category. The product's overall rating was reasonable, but this problem led directly to returns and bad reviews, and left unfixed it would keep eroding the brand's reputation."

### Task
"I had to find where the leakage came from across raw material, fabric and sewing process and fix it, getting the down leakage complaint rate below 0.5% while keeping the cost increase within an acceptable range."

### Action
1. **Fishbone diagram**: Man and Machine were ruled out: differences in filling technique don't affect leakage, and the quilting machine's stitch spacing was even. The problem was in Material and Method. Measured down cluster content was 82–85%, with some lots below the spec of ≥ 85%. Down fiber and small feathers made up 15–18%, and these fine fibers penetrate fabric most easily. The fabric was 233TC against a 230TC spec minimum, so its downproofness was at the threshold. Quilting used a standard #11 needle with a needle hole diameter of about 0.9 mm, and there was no heat sealing after quilting. Broken down fiber content wasn't in incoming inspection either. Vibration in transport and storage may speed up fiber escaping through needle holes.
2. **Confirm the gap with data**: fabric air permeability to ASTM D737 (125 Pa pressure difference) was 1.8 cc/s/cm², against a good industry level of ≤ 1.0. The finished product averaged 18 fibers out after 50 cycles of the EN 12132-1 rubbing method, against a good level of ≤ 8. The estimated contribution of the three root causes was raw material 45%, fabric 30% and needle holes 25%.
3. **Tighten raw material**: I agreed new grading standards with the down supplier: minimum down cluster content raised from 85% to 90%, down fiber content changed from unlimited to ≤ 5%, bulk sorting, and lot-by-lot incoming inspection.
4. **Upgrade the fabric**: from 233TC to 280TC, with the air permeability requirement tightened from ≤ 2.0 to ≤ 1.0 cc/s/cm². Hand and breathability were evaluated together at sampling, because an overly dense downproof fabric hurts the insert's comfort and needs balancing.
5. **Change the quilting process**: switched to a #9 needle with a needle hole diameter of about 0.7 mm, and added a needle-hole heat-sealing step after quilting, 120 °C for 2s. A small pilot of 200 pieces came first, then a 30-day internal use test.
6. **Lock it in**: the new raw material and fabric specs went into the purchase specification as critical control points; heat sealing went into the production SOP with mandatory first-article inspection; bulk is sampled quarterly for leakage testing; and down leakage keywords in consumer reviews are monitored monthly, with leakage keyword reviews over 0.8% of that month's reviews a yellow alert and over 1.5% red.

### Result
"After the improvement, fabric air permeability was 0.9 cc/s/cm², the finished product averaged 5 fibers out after 50 rubbing cycles, and measured down cluster content was 91–93%. In the 30-day internal use test, daily visible leakage went from 'clearly visible' to 'an occasional 1–2 fibers'. In a 12-week comparable observation after launch, against the same 12 weeks before the improvement, the down leakage complaint rate fell from 1.8% to 0.35%, meeting the 0.5% target. There were two costs: the fabric upgrade and higher down cluster content raised FOB by about $8–12 per piece (about 4–6%); and after going to 280TC, the insert's breathability and loft dropped slightly, so the product description added an explanation of the 'breathable downproof fabric'. I'd also make clear that the three areas were adjusted at the same time, so the drop in complaints can't be attributed entirely to one measure."

## 4. Follow-up questions and answer points

### 1. "How is the 1.8% down leakage complaint rate calculated? Is it a return rate?"
- It isn't a return rate. The definition is leakage-related negative reviews divided by total reviews in the same period.
- The before-and-after comparison uses 12 weeks after the improved product launched against the same 12 weeks before, with the same definition: before, 74 of 4,110 reviews mentioned leakage; after, 16 of 4,570. The case doesn't record return rate data before and after, so I don't use it.

### 2. "How did you rank the three root causes? Were 45%, 30% and 25% measured?"
- They're estimated contributions, not verified one by one. Say up front that they're estimates.
- The case only says they're estimates and doesn't record how they were estimated. What I can talk about is the mechanism: down fiber and small feathers at 15–18%, and fine fibers penetrate fabric most easily; fabric at 233TC right at the spec minimum, with air permeability of 1.8 against a good level of ≤ 1.0; and unsealed needle holes as the third exit.

### 3. "If fabric was one of the bottlenecks, why not just change the fabric?"
- Down leakage is two things: what wants to get out and where it gets out. Changing only the fabric leaves the high down fiber content, and the needle holes are still a path.
- Tightening all three at once was the confident option. The cost is that you can't attribute the effect to a single factor, and that needs saying in the result.

### 4. "Doesn't going to 280TC fabric affect how it sleeps?"
- It does. The case records that at 280TC the insert's breathability and loft dropped slightly.
- Hand and breathability were evaluated together at sampling, not air permeability alone; and on the market side, the product description explains it's a 'breathable downproof fabric' so consumer expectations match.

### 5. "Cost went up 4–6%. How did you convince the team?"
- About $8–12 more FOB per piece, within an acceptable range. The comparison is against the returns and bad reviews from a 1.8% down leakage complaint rate, and the ongoing erosion of reputation.
- The case doesn't quantify how much fewer returns saved, so I only say the cost increase is acceptable, and don't claim something like 'the savings far outweigh the cost' with no numbers behind it.

### 6. "How do you make sure it doesn't come back?"
- Raw material: down cluster and down fiber content inspected lot by lot, with nonconforming lots rejected. Fabric: downproof testing is a mandatory incoming inspection item. Process: heat sealing is a first-article check item.
- Market side: down leakage keywords in reviews monitored monthly, with > 0.8% yellow and > 1.5% red alerts; bulk sampled quarterly for leakage testing, keeping trend data.

### 7. "Is air permeability ≤ 1.0 a regulatory requirement?"
- No. Air permeability is tested to ASTM D737, and ASTM D737 and the IDFB Testing Regulations are both test methods. ≤ 1.0 cc/s/cm² is the good industry level in the case, which we wrote into our own purchase specification after the improvement.
- This case involves no regulatory limits, so don't describe it as a compliance requirement.

## 5. Common mistakes

- **Calling the complaint rate a return rate**: 1.8% and 0.35% are leakage-related negative reviews as a share of reviews in the same period, not a return rate.
- **Calling the estimated contributions measured values**: 45%, 30% and 25% are estimates; the case didn't verify each factor separately.
- **Crediting the whole drop in complaints to one measure**: raw material, fabric and process were adjusted at the same time, and the case says clearly it can't be attributed entirely to a single factor.
- **Calling ≤ 1.0 or the test methods regulations**: ASTM D737, EN 12132-1 and IDFB are all test methods, and ≤ 1.0 is a good industry level that later became an internal spec; this case involves no regulatory limits.
- **Talking only about results, not the cost**: about $8–12 more FOB per piece (about 4–6%), and slightly lower breathability and loft. Bring both up yourself.
- **Saying "the savings from fewer returns far outweigh the added cost"**: the case has no money data on this, so you can't say it.

## 6. Debrief: if I did it again

- Fabric at 233TC right at the 230TC minimum, and some lots of down cluster content below spec, were visible before bulk production. A spec minimum isn't a safety margin, and downproof margin should have been built in at project start.
- Broken down and down fiber content weren't inspected on incoming material, which effectively let through the part of the raw material most likely to leak. That was a gap in incoming control.
- Launching the three measures together worked fast, but their separate contributions can't be told apart. If time allowed, I'd verify the measures in stages, so that later cost optimization would know which one could be relaxed.
- Down leakage only surfaced through consumer reviews. Review keyword alerts should be set up at launch, not added after a problem.
