## 1. Background

- **Company**: Mid-sized U.S. apparel brand, annual shipments of ~8 million pieces, working with ~55 garment suppliers, onboarding 8–12 new suppliers annually to support category expansion and capacity diversification
- **Pain Points**: New suppliers typically went from commercial engagement to first-order production in only 6–8 weeks, during which QA conducted just one on-site factory audit (2 days) focused primarily on equipment and certifications, with no structured quality capability assessment. As a result:
  1. New factories had a **first-quarter FTR (audit basis) of only 74%**, well below the 91% of established factories;
  2. New factories' first-quarter **quality-related return rate was 3.1%**, more than 2.5x the 1.2% of established factories;
  3. Approximately 30% of new factories were placed in [SYS-003](case:SYS-003) scorecard Tier 3/4 within their first quarter, triggering quota freezes or exits and wasting upfront development investment.
- **Improvement Goal**: Establish a phased new-supplier onboarding process with a scoring model to identify and close quality capability gaps before mass production; raise new-factory first-quarter FTR to >= 85% and cut the first-quarter quality-related return rate to <= 2.0%.

---

## 2. Four-Stage Onboarding Process

```mermaid
graph LR
    G1[Stage 1: Desktop Screening<br>~1 week] --> G2[Stage 2: On-Site Audit<br>~3 days]
    G2 --> G3[Stage 3: Trial Order<br>~8–12 weeks]
    G3 --> G4[Stage 4: Formal Qualification<br>+ Mentor-Guided First Quarter]
    G2 -.->|Fail| R1[Reject or Conditional Re-Audit]
    G3 -.->|Trial Fail| R2[Reject or Extend Trial]
```

### Stage 1: Desktop Screening

Before scheduling an on-site audit, publicly available information and supplier self-assessments are used to screen out clearly unqualified candidates, avoiding unnecessary travel:

| Screening Item | Requirement | Elimination Criteria |
| :--- | :--- | :--- |
| Compliance certifications | Children's products: able to support testing by a CPSC-accepted third-party lab and to provide the factory and lot records needed to issue a CPC (regulation: CPSIA certificate requirement, 16 CFR 1110); CTPAT or an equivalent supply chain security program (brand requirement; CTPAT is a voluntary CBP program); no CPSC recall history (brand requirement) | Missing any required item |
| Social responsibility | Valid third-party social audit report (WRAP/BSCI/SA8000 or equivalent) | No valid report, or most recent audit has zero-tolerance findings |
| Capacity match | Monthly capacity >= 120% of brand's estimated monthly demand (to provide buffer) | Insufficient capacity |
| Category experience | Mass production experience with similar products (fabric, process, target market) in the past 3 years | No comparable experience whatsoever |
| Quality system self-assessment | Completed standardized self-assessment questionnaire (needle detection, AQL inspection, laboratory, 8D process, etc.) | Self-assessment reveals absence of basic quality control processes |

### Stage 2: On-Site Quality Audit

A 3-day structured audit led by a Senior QA, covering six dimensions with weighted scoring (0–100 per dimension):

| Dimension | Weight | Audit Scope |
| :--- | :---: | :--- |
| **Quality Management System** | 20% | Organizational structure, QC staffing ratio, SOP completeness, 8D process, corrective/preventive action records |
| **Process Control** | 25% | Work instruction (WI) compliance rate at critical processes, in-line inspection frequency, first-piece approval, SPC or X-bar records |
| **Equipment & Metrology** | 15% | Key equipment maintenance plan and execution, needle detector multi-point calibration, gauge calibration certificate validity |
| **Laboratory Capability** | 15% | In-house or external lab capability, coverage of routine fabric and garment testing, MSA records |
| **Compliance & Traceability** | 15% | Content labeling process, Restricted Substance List (RSL) management, raw material lot traceability to yarn/fabric lot |
| **Continuous Improvement** | 10% | Return/complaint analysis, improvement project records, management review frequency |

**Scoring Outcome and Decisions**:

| Weighted Total Score | Decision |
| :---: | :--- |
| >= 80 | Proceed directly to Stage 3 trial order |
| 65–79 | Conditional pass: issue a Corrective Action Plan (CAP), 60-day deadline to remediate and re-audit critical items; proceed to Stage 3 upon passing re-audit |
| < 65 | Fail; may reapply after 6 months |

Red-line items (automatic disqualification regardless of total score):
- Needle detector missing or calibration records falsified
- No process inspection records whatsoever
- Use of brand-prohibited restricted substances with no alternative plan
- UFLPA Entity List association (UFLPA import compliance, enforced by CBP: goods made in Xinjiang or with an Entity List company involved are presumed made with forced labor and barred from import)

### Stage 3: Trial Order

After passing the on-site audit, 1–2 trial orders are placed (3,000–5,000 pieces each) to validate mass-production capability:

- **Process monitoring**: QA engineer on-site for key checkpoints during the trial (spreading/cutting, first-piece approval, in-line inspection, end-line inspection, packing);
- **Acceptance criteria**: Same AQL plan and testing requirements as regular bulk production, but with mandatory Tightened Inspection per [SYS-009](case:SYS-009) new-factory rules;
- **Data collection**: Trial order FTR, defect type Pareto, process capability, and on-time delivery rate serve as evidence-based data for the qualification assessment;
- **Trial failure handling**: If any trial order has FTR < 75% or a Critical defect occurs, onboarding is suspended; a root cause analysis and corrective action plan are issued, with a 90-day deadline for a second trial; if the second trial also fails, the onboarding process is terminated.

### Stage 4: Formal Qualification with Mentor-Guided First Quarter

After passing the trial order, the factory is formally added to the Approved Supplier List (ASL), but the first quarter (first 3 months or first 5 bulk lots, whichever is longer) operates under a mentorship program:

- **Assigned mentor**: Each new factory is assigned a Senior QA as a mentor, responsible for weekly remote meetings and at least 2 on-site visits during the first quarter;
- **First-quarter inspection level**: Mandatory Tightened per SYS-009; transitions to Normal after 5 consecutive passes;
- **First-quarter review**: At the end of the first quarter, the QA Manager and Sourcing Director jointly review: FTR >= 85% with no Criticals → transition to regular management; FTR 75–84% → extend mentorship by 1 quarter; FTR < 75% → downgrade to conditional supplier with a 10% quota cap.

---

## 3. Quantified Results

Over 18 months of implementation, covering 16 factories onboarded through the new process (compared with 14 factories onboarded under the old process during the prior 18 months, with a similar category mix):

| KPI | Before (Old-Process New Factories, First Quarter) | After (New-Process New Factories, First Quarter) |
| :--- | :---: | :---: |
| **FTR (audit basis)** | **74%** | **88%** |
| **Quality-related return rate** | **3.1%** | **1.5%** |
| First-quarter Tier 3/4 classification rate | 30% (4 out of 14) | 6% (1 out of 16) |
| Onboarding-to-first-order cycle | 6–8 weeks | 14–18 weeks |
| First-year supplier retention rate | 64% (9 out of 14 retained) | 88% (14 out of 16 retained) |

**Methodological Notes**:
- FTR and return rate comparisons use first-quarter data from new factories; category mix and complexity were not perfectly identical between the two groups, but the sourcing team confirmed similar category distribution (basics 60%, moderate complexity 30%, high complexity 10%).
- The onboarding cycle extended from 6–8 weeks to 14–18 weeks — this is an intentional front-loaded investment. Reduced first-quarter quality issues translated into significantly lower hidden costs from rework, replacement shipments, and 8D resolution. Using the [SYS-002](case:SYS-002) COPQ framework, new-process factories' first-quarter failure costs were estimated at approximately 40% of old-process factories'.
- The quality-related return rate counts returns attributed to factory manufacturing defects after physical review / units shipped, excluding non-quality reasons such as size or style.
- Mentorship program labor cost was approximately $2,500/factory/quarter (Senior QA time allocation): about $40,000 for the first quarter of all 16 factories, plus about $5,000 for 2 factories whose first-quarter FTR was 75–84% and whose mentorship was extended by 1 quarter, about $45,000 over the 18 months; over the same 18 months, the estimated first-quarter COPQ savings of the 16 factories were about $180,000 — a positive return on investment.

---

## 4. Interview STAR Script

> **Interviewer Question**: "How do you ensure new suppliers don't drag down overall quality?"

- **Situation**: "We onboarded 8–12 new suppliers annually, but the qualification process consisted of just a 2-day factory visit. New factories had a first-quarter FTR of only 74%, quality return rate of 3.1%, and about 30% were placed in low-tier scorecard categories within their first quarter."
- **Task**: "I led the redesign of the supplier onboarding process, targeting first-quarter FTR >= 85% for new factories."
- **Action**:
  1. Established a four-stage process — desktop screening, on-site audit, trial order, formal qualification — with the on-site audit scored across six dimensions plus red-line automatic disqualifiers;
  2. Trial orders mandated Tightened inspection with QA on-site for key checkpoints; two failed trials meant termination;
  3. First-quarter mentorship — each new factory assigned a Senior QA mentor with weekly remote check-ins + on-site visits; joint review at quarter-end to determine retention.
- **Result**: "Under the new process, 16 factories achieved first-quarter FTR of 88% and quality return rate of 1.5%; first-year retention rose from 64% to 88%. The trade-off was extending the onboarding cycle from 6–8 weeks to 14–18 weeks, and by the COPQ estimate, first-quarter failure costs were about 40% of the old process."
