---
case: "SYS-003"
version: "1.0.2"
updatedAt: "2026-12-12"
---
# STAR Script: SYS-003 Dynamic vendor quality scorecard linked to order allocation

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case who led the scorecard rollout. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:SYS-003).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "How do you get Purchasing to support quality work?" | Cross-functional influence | Quality scores actually change next season's allocation, decided jointly by Sourcing and QA at the QBR |
| "How do you make sure your supplier evaluation isn't just a formality?" | Metric design, data definitions | A six-dimension linear model, one definition company-wide, FTR on the audited basis, returns counting only verified vendor-attributable returns |
| "Tell me about a system project you led. How do you prove the result isn't a selection effect?" | Attributing results | A fixed-cohort comparison, the return-rate improvement split by source, and no before/after comparison on the Tier 1 list |

## 2. 30-second version

"Purchasing used to allocate orders mainly on past relationships and quotes, so factories with good quality got no more orders, while factories with repeated problems kept winning orders on low prices. I led the build of a 100-point, six-dimension quality scorecard, calculated by the system every month and graded every quarter at the QBR, with the tier linked to next season's allocation; events like regulatory failures, falsified data and UFLPA risk aren't scored but go straight to a stop-order review as red lines. Two years later, audited FTR for the 74 retained suppliers rose from 86.9% to 91.9%, and the vendor-attributable quality return rate fell from 1.6% to 0.9%, with about 0.47 percentage points of that from the retained suppliers' own improvement. The cost was a changed supplier portfolio: 12 exited, only 5 for quality reasons; the top ten suppliers' share rose from 48% to 61%, so we added a 35% cap on a single supplier's category share and a secondary-factory requirement."

## 3. 2-minute version

### Situation
"Purchasing placed orders mainly on past relationships or whoever quoted lowest, with no mechanism to adjust allocation by quality performance. Quality and orders were disconnected: good factories got no more orders, and factories with frequent problems kept winning orders on low prices. Supplier evaluation rested mostly on the impressions of individual merchandisers or inspectors, there was no persuasive quantitative data for management meetings, and QA's evaluations didn't bind Purchasing. The sourcing pool started with 86 suppliers."

### Task
"Together with the Purchasing VP, I had to build a dynamic quality scorecard centered on the QBR, so the overall quality score actually changed next quarter's allocation, with only this one definition kept company-wide."

### Action
1. **Six-dimension linear model**: 100 points in total: A. FTR 35 points, B. lab first-pass rate 20, C. vendor-attributable quality return rate 15, D. 8D timeliness and effectiveness 10, E. on-site audit / QMS 10, F. documentation and traceability 10. Each dimension interpolates linearly between its lower and upper thresholds, so there's no "cliff" at a threshold. FTR uses only results from brand QA, third-party or unannounced audits, with DQA self-inspection results for comparison only; returns count only the part physically verified as caused by manufacturing defects, excluding size preference, product-page and fulfillment reasons.
2. **Red lines kept separate**: regulatory failures (lead, flammability, drawstrings, etc.), unauthorized subcontracting, falsified data, forced labor or UFLPA risk, and broken-needle control failure leaving metal in product aren't scored; they go straight to a stop-order review and can be set to Tier 4 directly. Regulatory failures in the lab dimension aren't deducted in B either, so a high score can't "average away" a red line.
3. **Linking tiers to allocation**: Tier 1 (≥ 90 with no red line) can apply for +10% to +20%, but only at a load rate ≤ 85% can the increase go ahead directly (85%–95% is reviewed first, and above 95% no more orders in principle), a single supplier's share of the category can't exceed 35%, and compliance and delivery reviews must pass; Tier 2 (75 ≤ total < 90) keeps its allocation; Tier 3 (60 ≤ total < 75) loses 20% to 40% of next season's allocation, gets a CAP and tightened inspection, paid by the factory per contract, and two consecutive seasons at Tier 3 trigger a phase-out review; Tier 4 (< 60 or a red line) has new orders frozen, orders in production completed or transferred by risk assessment, and an exit plan.
4. **Joint decisions at the QBR**: every quarter we reviewed scores and CAPs with factory management and the purchasing director. Allocation changes are decided jointly by Sourcing and QA at the QBR and recorded in the QBR minutes; the system doesn't "automatically add volume".
5. **Controlling concentration**: as share moved to good factories, we set a 35% cap on a single supplier's category share and kept at least one qualified secondary factory for each core category.

### Result
"After two business years, against a baseline of the 12 months before the scorecard, audited FTR for the 74 retained suppliers rose from 86.9% to 91.9%; across all suppliers (including the exited suppliers' baseline) it went from 86.1% to 91.9%. On the same basis, the vendor-attributable quality return rate fell from 1.6% to 0.9%: excluding the exited suppliers contributed 0.15 percentage points, the retained suppliers' own improvement about 0.47 percentage points, and share shifting to better performers about 0.08 percentage points, so own improvement is about two thirds. Sourcing also started using the scorecard as the basis for negotiation and allocation decisions.

I'll raise the costs myself: 12 suppliers left the sourcing pool over two years, only 5 of them for quality red lines or consecutive Tier 3/4, while the other 7 left for capacity consolidation or commercial strategy, so not all of it can be credited to the scorecard; the top ten suppliers' share rose from 48% to 61%, raising concentration risk, which is why we added the share cap and the secondary-factory requirement. The case doesn't record the staff or system cost of running the scorecard, or the switching cost from reduced allocations and exits, so I won't give an amount."

## 4. Follow-up questions and answer points

### 1. "Could the FTR gain just come from weeding out bad factories?"
- That's possible, so the main result uses a fixed cohort: the 74 retained suppliers compared with themselves, 86.9% → 91.9%.
- The all-supplier figure (including the exited suppliers' baseline) of 86.1% → 91.9% is only supplementary, because it mixes in portfolio changes.

### 2. "Why not just show how much the Tier 1 factories improved?"
- Under this model, non-FTR dimensions give at most 65 points, so a total ≥ 90 requires A ≥ 25 points, i.e. FTR ≥ 91.4%. The Tier 1 list is itself selected by end-of-period FTR.
- The 14 Tier 1 factories at period end had FTR of 90.5% before implementation and 96.8% at period end; that difference includes selection effects and regression to the mean, so it's for reference only, not a result.

### 3. "The return rate fell from 1.6% to 0.9%. How much of that came from the scorecard?"
- Split by source: excluding the 12 exited suppliers changes the opening baseline from 1.6% to 1.45%, contributing 0.15 percentage points; the 74, weighted by opening shipment mix, fell from 1.45% to 0.98%, about 0.47 percentage points; weighted by closing shipment mix it's 0.9%, so share shifts contributed about 0.08 percentage points.
- The retained suppliers' own improvement is about two thirds, and the rest comes from portfolio changes.
- The group's total return rate is driven mainly by size, preference and return policy, so it isn't counted as a scorecard result.

### 4. "Giving more volume to good factories, aren't you putting all your eggs in one basket?"
- That did happen: the top ten suppliers' share rose from 48% to 61%.
- So a Tier 1 increase has three constraints: first, load rate (≤ 85% can increase directly, 85%–95% needs a capacity and delivery review first, above 95% no more orders in principle); second, a single supplier's category share no more than 35%; third, compliance and delivery reviews passed. On top of that, each core category keeps at least one qualified secondary factory, so we don't trade a quality problem for supply disruption risk.

### 5. "Why aren't regulatory failures deducted from the score, but treated as a separate red line?"
- If they were deducted from the score, a factory doing well on the other dimensions could still sit at Tier 2, with the regulatory risk hidden by a high score.
- A red-line event goes straight to a stop-order review and can be set to Tier 4 directly.

### 6. "Why would Purchasing listen to QA? Won't it cause conflict with Purchasing?"
- The scorecard was built together with the Purchasing VP, and allocation changes are decided jointly by Sourcing and QA at the QBR and recorded in the minutes; it isn't decided by QA alone or by the system automatically.
- The score is quantitative with a single definition, so Purchasing can use it directly for negotiation and allocation decisions.

### 7. "How is the score calculated? Give an example."
- FTR 92%, lab pass rate 95%, return rate 0.8%, 1 late 8D, audit 86 points, documentation 90%: A = 26.3, B = 15.4, C = 10.5, D = 8, E = 8.6, F = 9.0, total 77.8, Tier 2.
- Linear interpolation makes the score move continuously with performance, so it doesn't swing sharply just because a factory falls slightly short of a threshold.

### 8. "Were all 12 exited suppliers removed by the scorecard?"
- No. 5 left for quality red lines or consecutive Tier 3/4, and the other 7 for capacity consolidation or commercial strategy.
- Tier 4 isn't a blanket stop either: orders in production are completed or transferred by risk assessment, and an exit plan protects orders in production and inventory.

## 5. Common mistakes

- **Using the Tier 1 factories' 90.5% → 96.8% as the result**: that list is selected by end-of-period FTR, with selection effects and regression to the mean; the result uses only the 74-supplier fixed cohort's 86.9% → 91.9%.
- **Crediting the whole return-rate improvement to the factories**: of the 0.7 percentage points, about 0.47 comes from the retained suppliers' own improvement, and the rest from exits and share shifts.
- **Saying all 12 exits were weeded out by the scorecard**: only 5 were for quality reasons.
- **Calling it "automatic volume increases" by the system**: allocation is decided jointly by Sourcing and QA at the QBR, and a Tier 1 increase is also limited by load rate and the 35% share cap.
- **Presenting internal rules as regulations**: the tier thresholds, the 85% load-rate warning line and the 35% share cap are internal company rules; only the regulatory failures and UFLPA risk among the red lines involve regulations, and the two should be kept apart.
- **Scoring or reporting results with DQA self-inspection or the group's total return rate**: FTR uses only the audited basis, and returns count only verified vendor-attributable returns.
- **Talking only about results, not costs**: concentration rising from 48% to 61% and the supplier exits should be raised proactively.

## 6. Debrief: if I did it again

- The concentration cap and the secondary-factory requirement should have been designed together with the allocation rules when the scorecard launched, not added after the top ten's share had risen to 61%.
- The cost of running the scorecard and switching suppliers wasn't recorded, so in management reviews I could only talk about quality metrics and couldn't explain return on investment.
- I'd design the result definitions around a fixed cohort and a source breakdown from the start, so the team doesn't tell the story with the Tier 1 list or all-supplier data first and then have to redo it under follow-up questions.
