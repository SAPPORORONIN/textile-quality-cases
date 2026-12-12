## 1. Background and management pain points (executive summary)

In many brands' supply chain management, Sourcing places orders on "relationships" or "lowest quote wins", with no mechanism that adjusts allocation by quality performance:
- **Pain point 1: quality disconnected from orders**: factories with good quality get no more orders, while factories with repeated quality blowups keep winning orders on price, a vicious circle where bad suppliers drive out good ones;
- **Pain point 2: no objective quantitative tool**: supplier quality is judged on the subjective impressions of individual merchandisers or inspectors, with no persuasive data for management meetings;
- **Governance goal**:
  Build a **dynamic vendor quality scorecard** centered on the **quarterly business review (QBR)**, and **firmly link the overall quality score to next quarter's order allocation**, so the best suppliers grow and the worst exit.

---

## 2. Scorecard model (the library's single definition)

QA leads a 100-point scorecard, calculated automatically by the system every month and graded at the QBR every quarter. The [Sourcing SOP](doc:SOP-SOURCING) and all other documents reference this model and define no other version.

$$\text{Total} = A(35) + B(20) + C(15) + D(10) + E(10) + F(10)$$

To avoid "cliffs" at thresholds, each dimension uses linear interpolation: $\text{clamp}(x,0,1)$ limits a value to between 0 and 1.

| Dimension | Max | Data basis | Scoring formula |
| :--- | :---: | :--- | :--- |
| **A. FTR (first-time-right final inspection rate)** | 35 | Calculated from brand QA, third-party or unannounced audit results, by lot; DQA self-inspection results for comparison only | $35 \times \text{clamp}\big((\text{FTR} - 80\%)/(96\% - 80\%)\big)$ |
| **B. Lab first-pass rate** | 20 | By test request (passing on retest does not count as first pass); **regulatory failures are not scored here but trigger a red line directly** | $20 \times \text{clamp}\big((\text{pass rate} - 85\%)/(98\% - 85\%)\big)$ |
| **C. Vendor-attributable quality return rate** | 15 | Returns physically verified as caused by manufacturing defects / units shipped by the vendor; size/preference, product-page and fulfillment reasons excluded | $15 \times \text{clamp}\big((1.5\% - r)/(1.5\% - 0.5\%)\big)$ |
| **D. 8D timeliness and effectiveness** | 10 | ICA within 24 h, root cause within 7 days, effectiveness verified as planned | 10 points; 2 off for each late case, 5 off for a failed action (the same problem recurring), minimum 0 |
| **E. On-site audit / QMS** | 10 | Onboarding and unannounced audit scores (out of 100) | Audit score × 0.1 |
| **F. Documentation and traceability** | 10 | Test reports, certificates, lot traceability and UFLPA documents on time, complete and verifiable | Spot-check pass rate × 10 |

**Red-line events** (not scored; go straight to a stop-order review and may be set to Tier 4 directly): regulatory failures (lead, flammability, drawstrings, etc.), unauthorized subcontracting, falsified data, forced labor or UFLPA risk, broken-needle control failure resulting in metal left in product.

**Example**: FTR 92%, lab pass rate 95%, return rate 0.8%, 1 late 8D, audit 86 points, documentation 90%:
A = 35 × 0.75 = 26.3; B = 20 × 0.77 = 15.4; C = 15 × 0.70 = 10.5; D = 8; E = 8.6; F = 9.0; **total 77.8, Tier 2**.

---

## 3. Tiers and allocation

| Tier | Total | Position | Allocation rules |
| :---: | :---: | :--- | :--- |
| **Tier 1** | ≥ 90 with no red line | Strategic partner | May apply for +10% to +20% next season, provided: at a load rate ≤ 85% the increase can go ahead directly, at 85%–95% capacity and delivery must be reviewed first, and above 95% no more orders in principle (85% is the yellow warning line in the [Sourcing SOP](doc:SOP-SOURCING)); a single supplier's share of the category no more than 35%, and compliance and delivery reviews passed; may apply for DQA authorization; once authorized, lots with complete documents may be released on risk, still subject to unannounced audits, not an inspection waiver |
| **Tier 2** | 75 ≤ total < 90 | Qualified core supplier | Allocation maintained; routine patrol inspection; may apply for DQA authorization (eligibility and personnel assessment in [SYS-001](case:SYS-001)) |
| **Tier 3** | 60 ≤ total < 75 | Yellow card, correction required | Next season's allocation −20% to −40%; CAP issued; tightened inspection (paid by the factory per contract); two consecutive seasons at Tier 3 trigger a phase-out review |
| **Tier 4** | < 60 or a red line | Stop-order review | New orders frozen; orders in production completed or transferred by risk assessment; an exit plan (protecting orders in production and inventory); re-entry within 2 years after exit requires a new audit |

Allocation changes are decided jointly by Sourcing and QA at the QBR; the system does not "automatically add volume".

---

## 4. Results over two business years

1. **FTR (fixed cohort)**: the sourcing pool started with 86 suppliers; over two years 12 exited and 74 remained. Against a baseline of the 12 months before the scorecard, audited FTR for the 74 retained suppliers rose from **86.9%** to **91.9%**; across all suppliers (including the exited suppliers' baseline) from 86.1% to 91.9%.
   - "Tier 1 factories" are not used for a before/after comparison: under this model, non-FTR dimensions give at most 65 points, so a total ≥ 90 requires A ≥ 25 points, i.e. FTR ≥ 91.4%, so the Tier 1 list is itself selected by end-of-period FTR. The 14 Tier 1 factories at period end had FTR of 90.5% before implementation and 96.8% at period end; this difference includes selection effects and regression to the mean, so it is shown for reference only, not as a result.
2. **Supplier portfolio**: 12 suppliers left the sourcing pool over two years, 5 for quality red lines or consecutive Tier 3/4, and 7 for capacity consolidation or commercial strategy; not all exits are attributed to the scorecard.
3. **Concentration risk**: the top ten suppliers' share rose from 48% to 61%. To control concentration risk, a 35% cap on a single supplier's share of a category was set, and at least one qualified secondary factory kept for each core category.
4. **Quality returns**: on the same basis, the vendor-attributable quality return rate fell from **1.6%** to **0.9%**; the group's total return rate is driven mainly by size, preference and return policy and is not counted as a scorecard result. The 0.7 percentage points decompose by source:
   - Effect of exiting suppliers: excluding the 12 who exited, the opening baseline changes from 1.6% to 1.45%, contributing 0.15 percentage points;
   - Retained suppliers' own improvement: the 74, weighted by opening shipment mix, fell from 1.45% to 0.98%, contributing about 0.47 percentage points;
   - Share shifting to better performers: weighted by closing shipment mix, 0.9%, contributing about 0.08 percentage points.
   The retained suppliers' own improvement accounts for about two thirds, and the rest comes from portfolio changes.
5. **Collaboration**: Sourcing uses the scorecard as the basis for negotiation and allocation decisions; allocation decisions are recorded in the QBR minutes.

---

## 5. Senior interview Q&A and STAR Talking Points

> **Interviewer**: "How do you get Purchasing to support quality work? How do you make sure supplier evaluation isn't just a formality?"

- **Situation**: "Purchasing allocated orders mainly on price; factories with repeated quality problems still got orders, and QA's evaluations didn't bind Purchasing."
- **Task**: "Together with the Purchasing VP, I built a scorecard and made the scores actually change next season's allocation."
- **Action**:
  1. **Six-dimension linear model**: FTR on the audited basis, returns counting only verified vendor-attributable returns, and regulatory failures treated separately as red lines; the company keeps only this one definition;
  2. **Allocation rules**: Tier 1 can gain 10–20%, but within the load-rate limit and the 35% category share cap; Tier 3 loses volume and must correct, and Tier 4 goes to a stop-order review with an exit plan;
  3. **QBR**: every quarter, review scores and CAPs with factory management and the purchasing director.
- **Result**: "Over two years, audited FTR for the 74 retained suppliers rose from 86.9% to 91.9%; the vendor-attributable quality return rate fell from 1.6% to 0.9%, of which about 0.47 percentage points came from the retained suppliers' own improvement and the rest from supplier exits and share shifts. 12 suppliers exited, 5 of them for quality reasons. When concentration rose, we added the share cap and the secondary-factory requirement, so we didn't trade a quality problem for supply disruption risk."
