---
case: "SYS-001"
version: "1.0.3"
updatedAt: "2026-12-12"
---
# STAR Script: SYS-001 From end-of-line inspection to supplier designated-QA self-inspection with unannounced audits

> Practice script. This is a sample case, and "I" in the script means the quality director in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:SYS-001).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "How do you see the relationship between 'adding inspectors' and 'building a quality system'?" | Quality strategy | Moving from end-of-line inspection to factory self-assurance plus audits |
| "Tell me about a system-level change you led. How did you measure whether it succeeded?" | Change leadership, metric definitions | Comparing the same cohort, and breaking out the cost shifting yourself |
| "If you hand inspection to the factories, how do you stop them faking it?" | Risk control | Unannounced audits, agreement rate and kappa, and suspension of authority |

## 2. 30-second version

"The company shipped 30 million units a year, with a final AQL inspection on every shipment. Third-party inspection fees plus in-house inspection staff and travel cost $2.8M a year, and the first-time inspection pass rate sat around 83%. I drove DQA factory self-release: factory inspectors trained for 80 hours and passed a blind-sample assessment, and once authorized they release their own goods, with the brand doing only 15–20% unannounced audits. After 18 months, the audited FTR for the same cohort of 38 authorized factories rose from 86.4% to 95.1%, and shipment waits got 3.1 days shorter on average. Brand quality management spend fell from $2.8M to about $1.91M a year, a saving of about $886K; but about $660K of that is DQA labor shifted to the factories, so on a total supply-chain cost basis the net saving is about $226K."

## 3. 2-minute version

### Situation
"The company shipped 30 million units a year, across apparel and home textiles. The old model was 80-plus full-time and third-party QCs doing a final AQL sampling inspection on every shipment. There were three problems: high cost, with third-party inspection fees plus in-house staff and travel at $2,800,000 a year; bulk goods piling up at the end of the factory line waiting for inspection, stuck an average of 3–5 days, often missing vessels in peak season; and factories pushing quality responsibility onto brand QA, with the first-time inspection pass rate stuck at 83% and a risk of inspection fraud."

### Task
"My job was to change this model without lowering the quality floor: cut brand inspection spend by more than 30%, raise the audited FTR of authorized factories above 95%, and shorten shipment waits."

### Action
1. **Certify factory inspectors**: candidates came only from inspection team leaders with 3 or more years of floor experience and a clean record; 40 hours of theory and 40 hours of practical training; an assessment on 100 blind samples (with 120 known defects and 30 defect-free pieces), requiring a Major miss rate ≤ 5%, no missed Critical defects and kappa ≥ 0.80 on defect classification, with a retest every year. Authorization is release authority within the brand's contracts, not a license.
2. **Set an authorization threshold**: the factory must be Tier 1 or Tier 2 on the [SYS-003](case:SYS-003) scorecard with no red lines. Once authorized, it's "DQA self-release plus 15–20% unannounced audits", not an inspection waiver.
3. **Audits and suspension**: unannounced audits compare piece by piece on the same order and sampling frame, requiring verdict agreement ≥ 95% and kappa ≥ 0.80; any major escape or falsified data means immediate suspension and a return to third-party inspection on every lot, paid by the factory under the contract.
4. **Digital records**: DQAs upload photos, measurements, scan records and needle detector calibration videos in real time on mobile at the inspection, with GPS watermarks and timestamps, to prevent entries made after the fact.
5. **Link to purchasing**: scorecard tiers are linked to purchase allocation, and Tier 1 can apply for more volume.
6. **Place the existing staff**: of the original 80 QCs, 34 were internal employees, 28 of whom moved into unannounced audit and DQA training roles and 6 left; third-party resident staff fell as contracts expired."

### Result
"Over 18 months, 45 core suppliers (about 70% of shipments) entered the program, 38 were authorized (about 62%), and 7 failed or passed only conditionally and stayed on third-party inspection of every lot. The audited FTR for the same cohort of 38 authorized factories rose from 86.4% to 95.1%; shipment waits fell from 3.8 days to 0.7; the quality return rate fell from 1.8% to 1.4%. Brand quality management spend on a full-cost basis fell from $2,800,000 a year to $1,914,000, an annualized saving of about $886,000 (32% lower), checked by Finance. But I'll say it up front: about $660,000 of that is DQA labor shifted to the factories, so on a total supply-chain cost basis the net saving is about $226,000; on top of that there was a one-time $300K for platform development and a one-time cost of about $90K for staffing changes. The roughly 30% of shipments outside the program still had the old final inspection."

## 4. Follow-up questions and answer points

### 1. "FTR went from 83% to 95%. Couldn't that just be from picking the good factories?"
- There would be selection bias, so we don't compare the pre-transformation baseline for everyone with post-transformation data from authorized factories.
- The baseline is the 38 authorized factories' own data for the 12 months before authorization: 86.4% → 95.1%.
- All suppliers over the same period went 83.2% → 88.7% as a comparison; unauthorized factories and those outside the program went 79.5% → 80.8% over the same period, little change.

### 2. "Is FTR before and after the transformation the same thing?"
- No. Before, it's the brand's final inspection pass rate on lots first presented by the factory; after, it's the pass rate of DQA-released lots in unannounced audits and third-party re-inspection, with a DQA screen in between.
- For comparability, it's also converted to "passed on first presentation and passed audit": 98.6% × 95.1%, about 93.8%.

### 3. "You saved $886,000. Weren't you just pushing the cost onto the factories?"
- Partly, yes. The factories pay for the DQA staff, about 110 across the 38 factories, about $660,000 a year, so the net saving on total supply-chain cost is only about $226,000.
- Then you check whether the factories priced it back into FOB: FOB for same-category, same-complexity styles changed +0.4%, against +0.5% at unauthorized factories, with no sign of it being priced back, and tracking continues quarterly.
- The benefits of shorter lead times and higher FTR weren't converted into money, and the case doesn't say why, so answer it as "not converted, so the ROI is conservative".

### 4. "How do you stop factories faking their self-inspection?"
- Unannounced audits, judging DQAs on agreement rate and kappa, not just comparing defect counts.
- Major escapes or falsification trigger immediate suspension and a return to third-party inspection on every lot, paid by the factory.
- One signal: the DQA self-inspection pass rate was 98.6%, 3.5 points above the audited basis. That gap is used to decide retests and downgrades, not treated as a result.

### 5. "What happened to the original QC team? Did anyone lose out?"
- Of 34 internal employees, 28 moved into unannounced audit and DQA training roles and 6 left, with retraining and severance a one-time cost of about $90K.
- Be candid about the staffing cost. Don't say "everyone was transitioned".

### 6. "Did you really solve inspection fraud?"
- Complaints fell from 4–6 a year (1–2 confirmed by investigation) to 2 a year (0 confirmed).
- Before and after, both the number of complaints and the number confirmed are reported. No confirmed case doesn't mean the risk is gone for good.

### 7. "What about the 7 factories that weren't authorized?"
- They failed or passed only conditionally, stayed on third-party AQL inspection of every lot with costs unchanged, and are listed separately in the cost segment table.

## 5. Common mistakes

- **Saying only "we saved $890K" without mentioning cost shifting**: it's the first thing an experienced interviewer will ask, so break out the $660,000 shifted yourself.
- **Calling it an "inspection waiver"**: once authorized, it's self-release plus 15–20% unannounced audits.
- **Presenting the 98.6% DQA self-inspection pass rate as a result**: results use only the audited basis.
- **Mixing FTR definitions**: the definitions differ before and after, so when you cite the converted 93.8%, explain how it was calculated.
- **Presenting the total return rate as a result**: the total return rate is driven mainly by size, preference and policy, so use only the physically verified quality return rate.

## 6. Debrief: if I did it again

- The program covered only about 70% of shipments, and the roughly 30% outside it is still on the old model, which is the focus of the next phase.
- The benefits of shorter lead times and higher FTR weren't converted into money, so the ROI reported to management was conservative. The case doesn't say why they weren't converted, and I should admit that part of the value still isn't clearly stated.
- A sizable part of the cost saving was cost shifting, so at project kickoff the target should have been set on total supply-chain cost, not just brand spend.
