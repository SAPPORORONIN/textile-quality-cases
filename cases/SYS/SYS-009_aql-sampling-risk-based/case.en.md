## 1. Background

- **Company**: U.S. apparel and home textiles brand, annual shipments of ~15 million pieces, working with ~90 suppliers
- **Previous Inspection Model**: All suppliers across all product categories used a uniform ANSI/ASQ Z1.4 Normal Inspection Level II, with AQL Critical = 0 / Major = 2.5 / Minor = 4.0. Regardless of a factory's historical quality performance, every lot was inspected under the same plan.
- **Pain Points**:
  1. **Over-inspection of high-performing factories**: Established factories with 20+ consecutive lots at zero Majors were still subjected to full inspection every lot. QA inspectors spent significant time at these factories with almost no interception value; average shipping wait was 2.8 days;
  2. **Insufficient detection at high-risk factories**: New factories in their first quarter or those with recent 8D cases were also only on Normal; the AQL 2.5 sample size was insufficient for detecting sporadic defects in small lots;
  3. **Resource waste**: The brand's annual inspection expenditure was approximately **$1,850,000**, but 60% was spent on low-risk factories that contributed only 15% of interceptions.
- **Improvement Goal**: Establish a risk-based dynamic inspection scheme that concentrates inspection resources toward the high-risk end without reducing overall interception capability; all-supplier weighted FTR target (audit basis) ≥ 93%.

---

## 2. Risk Classification Model

### 2.1 Supplier Quality Risk Tiers

Based on rolling 12-month data, suppliers were classified into four tiers:

| Risk Level | Qualification Criteria | Corresponding Inspection Plan |
| :--- | :--- | :--- |
| **Level 1 (Skip-Lot)** | >= 15 consecutive lots passed under Normal, [SYS-003](case:SYS-003) scorecard Tier 1, no Critical defects | Skip-Lot (Z1.4 has no skip-lot procedure; this one is company-defined with reference to ANSI/ASQ S1): 1 out of every 5 lots receives full Normal/II inspection; the other 4 are released based on the factory's DQA report (must be a [SYS-001](case:SYS-001) authorized factory) |
| **Level 2 (Reduced)** | Meets the four Z1.4 conditions for switching from normal to reduced (see 2.2), and scorecard Tier 1 or Tier 2 | Reduced Inspection: per Z1.4 Reduced plan, sample size ~40% of Normal |
| **Level 3 (Normal)** | Default level; starting level for new factories after completing the transition period | Normal Inspection: Z1.4 Normal/II, AQL 0/2.5/4.0 |
| **Level 4 (Tightened)** | 2 out of the last 5 lots rejected, or a Critical defect occurred, or scorecard Tier 4 | Tightened Inspection: per Z1.4 Tightened plan; a cumulative 5 lots rejected while on Tightened triggers order suspension and a [SYS-003](case:SYS-003) red-line review |

### 2.2 Switching Rules

Switching among Normal, Reduced and Tightened follows the Z1.4 switching rules as a minimum, without simplification; the scorecard and Critical-defect conditions the brand adds only make switching stricter. Z1.4 itself has no skip-lot procedure, so entry to and exit from Skip-Lot follow company rules set with reference to ANSI/ASQ S1:

```mermaid
stateDiagram-v2
    [*] --> Normal: New factory transition period complete
    Normal --> Tightened: 2 out of 5 lots rejected
    Tightened --> Normal: 5 consecutive lots passed
    Tightened --> OrderSuspension: cumulative 5 lots rejected while on Tightened
    Normal --> Reduced: four Z1.4 conditions + scorecard Tier 1/2
    Reduced --> Normal: any condition such as 1 lot rejected
    Normal --> SkipLot: 15 consecutive lots passed + Tier 1 + DQA authorized
    SkipLot --> Normal: Selected lot rejected
```

- **Normal to reduced** (all four Z1.4 conditions met):
  1. The preceding 10 lots were all on normal inspection and all were accepted;
  2. The total number of nonconforming units in the samples from those 10 lots does not exceed the limit number in Z1.4 Table VIII, looked up by the total sample size of the 10 lots and the AQL of the defect class, with Major and Minor counted separately;
  3. Production is at a steady rate;
  4. The responsible authority considers reduced inspection desirable and approves it; in this program the brand QA manager confirms it on the quality data platform.

  The brand adds scorecard Tier 1 or Tier 2.
- **Reduced back to normal** (any one Z1.4 condition): 1 lot rejected; a lot whose nonconforming count exceeds the reduced plan's Ac but does not reach Re, which is accepted, with normal inspection resuming from the next lot; production becomes irregular or interrupted; other conditions warrant a return to normal inspection.
- **Worked example for switching to reduced (simulated data)**: the "knit tops" track of a knit T-shirt supplier, lot size between 3,201 and 10,000 pcs, Normal/II code letter L, 200 pcs sampled per lot, Major AQL 2.5 at Ac 10 / Re 11 and Minor AQL 4.0 at Ac 14 / Re 15. Ten consecutive lots were all accepted, a total of 2,000 sample units, which falls in the 2,000–3,149 band of Table VIII, with a Major limit number of 40 and a Minor limit number of 68. The 10 lots had 31 Major nonconforming units in total (2–5 per lot) and 52 Minor (4–7 per lot), both within the limit numbers, with no Critical; production was steady and the scorecard was Tier 2, so after the QA manager confirmed, Reduced inspection started from lot 11 with 80 pcs sampled per lot, 40% of Normal. Had the 10 lots had 42 Major nonconforming units in total, they would exceed the limit number of 40 and could not switch to reduced, even with every lot accepted.
- **Minimum switching unit**: Tracked per "supplier x product category" combination; shirts and bedding from the same supplier follow two independent switching tracks.
- **New factories**: First 5 lots mandated as Tightened (regardless of scorecard); after 5 consecutive passes, transitions to Normal — transition period complete. Aligned with the [SYS-010](case:SYS-010) new supplier onboarding process.
- **Seasonal categories**: Combinations with no shipments for over 6 months revert one level upon resumption (Skip-Lot → Reduced → Normal).

### 2.3 Product Category Risk Weighting

Not all categories carry the same risk. For the following high-risk categories, AQL Major was tightened from 2.5 to 1.5:
- Children's products (severe consequences for Critical defects; tightening the AQL is a brand requirement, as regulations do not set AQLs)
- High-visibility safety apparel (functional requirements, ANSI/ISEA 107)
- Filled bedding (fill uniformity, labeling compliance)

---

## 3. Implementation and Resource Reallocation

### 3.1 Inspection Resource Allocation Changes

| Risk Level | No. of Suppliers | Shipment Volume Share | Pre-Improvement Resource Share | Post-Improvement Resource Share | Pre-Improvement Spend | Post-Improvement Spend |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Level 1 (Skip-Lot) | 12 | 28% | 28% | 8% | about $518,000 | about $122,000 |
| Level 2 (Reduced) | 22 | 30% | 30% | 18% | about $555,000 | about $274,000 |
| Level 3 (Normal) | 41 | 32% | 32% | 42% | about $592,000 | about $638,000 |
| Level 4 (Tightened) | 15 | 10% | 10% | 32% | about $185,000 | about $486,000 |

Resource share is measured as brand inspection spend (in-house inspection, third-party inspection and unannounced audits): $1,850,000 before and $1,520,000 after.

After the change, **74% of inspection resources were concentrated on Level 3 and Level 4** (previously only 42%). For Level 4 tightened factories, inspector density was reduced from an average of 1 inspector per 3 factories to 1 inspector focused on 1–2 factories, and inspection frequency changed from a single pre-shipment inspection to in-line inspection + pre-shipment final inspection.

### 3.2 Data System Support

- Every lot inspection result is entered in real time into the quality data platform; the system automatically calculates the next lot's inspection level per switching rules — inspectors cannot manually override;
- Monthly auto-generated switching trajectory reports for each supplier are reviewed by the QA Manager for anomalies (e.g., factories frequently toggling between Normal and Tightened — potentially indicating a systemic but unstable problem).

---

## 4. Quantified Results

After 12 months of implementation (compared with the prior 12-month period, same supplier cohort):

| KPI | Before | After | Notes |
| :--- | :---: | :---: | :--- |
| **FTR (audit basis, all-supplier weighted; target ≥ 93%)** | **89.2%** | **93.5%** | Split by shipment-volume weighting: Level 3 factories about 82.3% → 93.4%, contributing about +3.6 percentage points (inspection resources 32% → 42%); Level 4 factories 72% → 84%, about +1.2 points (tightened plan + concentrated resources); Level 1/2 factories 96% → 95.2%, about −0.5 points, within expectations |
| **Shipping wait time (all-supplier weighted)** | **3.2 days** | **1.4 days** | Skip-lot factories: 0.3 days (released on DQA report only); tightened factories: 4.1 days (dual inspection) |
| **Brand inspection expenditure (in-house inspection, third-party inspection and unannounced audits; excluding the data platform and training)** | **$1,850,000/year** | **$1,520,000/year** | Net savings of ~$330,000 (18%), primarily from reduced Level 1/2 inspection frequency (about −$677,000 combined); Level 4 expenditure increased by about $301,000 and Level 3 by about $46,000 |
| Level 4 → Level 3 transitions | — | 6 out of 15 | Transitioned to Normal after 5 consecutive Tightened passes; improvement is sustainable |
| Level 4 order suspensions | — | 2 out of 15 | A cumulative 5 lots rejected while on Tightened triggered [SYS-003](case:SYS-003) red-line review |

**Methodological Notes**: The FTR improvement cannot be attributed entirely to the inspection scheme change — tightened factories simultaneously received more on-site guidance and in-line inspections during the same period. The scheme adjustment and resource reallocation worked in combination. The slight FTR decline at Level 1/2 factories (96% → 95.2%, down 0.8 percentage points) requires continued monitoring: further declines may indicate that skip-lot frequency is too high and reversion rules need tightening.

---

## 5. Interview STAR Script

> **Interviewer Question**: "How would you design a scientific inspection scheme to balance cost and risk?"

- **Situation**: "All 90 suppliers were inspected under the same AQL plan. 60% of inspection resources were spent generating only 15% of interceptions. Annual inspection expenditure was $1.85 million, but detection capability at high-risk factories was insufficient."
- **Task**: "I led the redesign of the inspection system, with the goal of concentrating resources toward the high-risk end without lowering overall FTR."
- **Action**:
  1. Classified suppliers into four tiers based on 12-month quality history and scorecard ratings, mapped to skip-lot (company-defined with reference to ANSI/ASQ S1) and to the Z1.4 reduced, normal and tightened plans; switching within Z1.4 strictly followed its switching rules;
  2. Freed inspection resources from Level 1/2 and concentrated them on Level 3/4; increased in-line inspections at tightened factories;
  3. System automatically calculates switching levels — inspectors cannot manually override; monthly review of switching trajectory anomalies.
- **Result**: "Overall FTR improved from 89.2% to 93.5%, with shipment-weighted contributions of about 3.6 percentage points from Level 3 factories and about 1.2 from Level 4. Shipping wait time dropped from 3.2 days to 1.4 days. Inspection expenditure saved approximately $330,000. However, Level 1/2 FTR dipped by 0.8 percentage points — flagged for ongoing monitoring."
