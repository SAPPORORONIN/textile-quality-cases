## 1. Background

- **Company**: U.S. apparel and home textiles brand, with annual fabric procurement of approximately 15 million meters, distributed across ~15 fabric suppliers
- **Current State**: The brand's quality management of fabric suppliers was predominantly reactive ("correct after the fact"):
  1. Incoming Quality Control (IQC) finds a problem → reject/return or 8D → supplier verbally promises improvement → the next lot may still have the same issue
  2. The brand QA team has no visibility into suppliers' process capability — they do not know what the dyeing Cpk is, nor the primary sources of fabric weight variation
  3. 8D root cause analyses frequently stop at "operator set the wrong parameters" or "raw material batch variation," lacking systematic process improvement
- **Triggering Event**: When annual incoming fabric acceptance rates were compiled, the 3 strategic fabric mills with the highest purchase volumes (accounting for 60% of total procurement) had acceptance rates of 79%, 83%, and 84%, respectively — a weighted average of **82%**. This means nearly 1 in 5 fabric lots was non-conforming, causing garment factory line stoppages waiting for material, emergency material substitutions, and delivery delays.
- **Improvement Goal**: Introduce process control capability at the 3 strategic fabric mills and raise incoming acceptance rates to above 93%.

---

## 2. Root Cause Analysis

### 2.1 Fabric Non-Conformance Pareto (3 Strategic Mills)

| Non-Conformance Type | Proportion | Typical Issues |
| :--- | :--- | :--- |
| Color deviation (ΔE out of spec) | 35% | Large lot-to-lot variation, deviation from approved lab dip |
| Fabric weight deviation | 25% | Under- or overweight beyond tolerance |
| Shrinkage out of spec | 18% | Insufficient heat-setting, inadequate pre-shrinking |
| Visual defects | 15% | Four-point system score exceeding threshold |
| Other | 7% | Hand feel, pH, colorfastness, etc. |

### 2.2 Root Causes (Systemic)

| Surface Problem | Systemic Root Cause |
| :--- | :--- |
| Large color deviation | No SPC monitoring in the dyeing workshop; recipe adjustments rely on individual dyer experience; no systematic lab-dip-to-bulk color matching process |
| Fabric weight deviation | No in-line monitoring during weaving and heat-setting; weight is checked only via offline sampling (twice per shift) — by the time a deviation is found, a large volume of non-conforming fabric has already been produced |
| Shrinkage out of spec | Pre-shrinking process parameters (speed, temperature, moisture) not standardized; different settings used by different shifts |

Core issue: The fabric mills' quality management remains at "final inspection → release if pass / rework if fail," with no process control capability.

---

## 3. System Development

### 3.1 Supplier Quality Development (SQD) Framework

Implemented in 3 phases, each approximately 3–4 months:

| Phase | Objective | Activities |
| :--- | :--- | :--- |
| **Phase 1: Measurement** | Establish process capability baseline | MSA to verify measurement systems → Collect >= 25 lots of data → Calculate Cpk |
| **Phase 2: Control** | Deploy SPC in-line monitoring | Establish control charts → Train operators to read charts → Out-of-control response procedures |
| **Phase 3: Improvement** | Process improvement for low-Cpk metrics | Root cause analysis → DOE parameter optimization → Validation → Standardization |

### 3.2 Phase 1: Measurement System Verification + Baseline

**MSA Verification (reference: [MSA Playbook](doc:PB-MSA))**:

| Metric | MSA Method | Acceptance Criteria | Measured at the 3 mills |
| :--- | :--- | :--- | :--- |
| Fabric weight | Crossed Gage R&R (3 operators x 10 samples x 3 replicates) | %Study Var <= 30% (marginally acceptable; <= 10% is excellent, reference [MSA Playbook](doc:PB-MSA)) | Mill A 18%, Mill B 14%, Mill C 21% |
| Color difference ΔE | Instrument vs. visual comparison + inter-instrument comparison | Inter-instrument ΔE deviation <= 0.15 | 0.06–0.11 |
| Shrinkage | Gage R&R (3 operators x 10 samples x 2 replicates, nested design due to destructive testing) | %Study Var <= 30% (marginally acceptable) | 24–28% |

**Process Capability Baseline**:

Data from 25+ lots was collected for fabric weight and color difference, and initial Cpk values were calculated:

| Fabric Mill | Weight Cpk | Color Difference Cpk (spec: ΔE <= 1.0) |
| :--- | :---: | :---: |
| Mill A | 0.72 | 0.58 |
| Mill B | 0.91 | 0.82 |
| Mill C | 0.85 | 0.65 |

All 3 mills had weight and color Cpk values below 1.0, indicating insufficient process capability — even if the process is "in control," it will continue to produce non-conforming output.

### 3.3 Phase 2: SPC Deployment

Deployed at each fabric mill:
- **Fabric Weight I-MR Control Chart**: Sample and weigh each roll immediately after it comes off the machine; data is entered into a visual management board; production is stopped for investigation when a point exceeds control limits (reference [SPC Playbook](doc:PB-SPC))
- **Color Difference Xbar-R Control Chart**: After each dye lot, measure ΔE at 3 positions; plot as subgroups of 3
- **Out-of-Control Response SOP**: Operator detects an out-of-control point → stop the line → notify the shift supervisor → investigate the cause → document → resume

**Training**: Brand QA engineers conducted on-site training for operators and shift supervisors at each mill (2 days per mill), focusing on "how to read control charts" and "what to do when an out-of-control signal occurs."

### 3.4 Phase 3: Process Improvement

For metrics with Cpk < 1.0, root cause analysis and improvement were conducted:

**Fabric Weight Improvement (Mill A as example)**:
- Root cause: Inconsistent stenter speed and overfeed rate settings (different shift operators had different habits)
- Improvement: Standardize stenter parameters (speed, temperature, overfeed rate) → document in SOP → lock parameters (equipment access control) → validate over 3 lots
- Result: Weight Cpk improved from 0.72 → 1.35

**Color Difference Improvement (Mill A as example)**:
- Root cause: Lab dips used a 2 kg sample dyeing machine, while bulk production used a 500 kg overflow dyeing machine; differences in liquor ratio and heating curve caused lot-to-lot variation
- Improvement: Used DOE to optimize bulk dyeing parameters (liquor ratio, heating rate, hold time) to bring bulk color closer to the lab dip
- Result: Color difference Cpk improved from 0.58 → 1.12

---

## 4. Verified Results

The SQD program spanned approximately 10 months (Phase 1: 3 months, Phase 2: 3 months, Phase 3: 4 months). After completion:

| Metric | Before | After | Target |
| :--- | :---: | :---: | :---: |
| Incoming acceptance rate (3 strategic mills, weighted) | **82%** | **95%** | 93% |
| Weight Cpk (3-mill average) | 0.83 | 1.28 (Mill A: 1.35, Mill B: 1.22, Mill C: 1.26) | >= 1.00 |
| Color difference Cpk (3-mill average) | 0.68 | 1.08 (Mill A: 1.12, Mill B: 1.05, Mill C: 1.06) | >= 1.00 |
| Garment line stoppages due to fabric non-conformance | 8.5 per quarter | 1.2 per quarter | — |

Post-improvement Cpk was calculated on 25 consecutive lots per mill after Phase 3, the same basis as the baseline. Shrinkage and visual defects were not part of this round of improvement and their results were not recorded, so the rise in incoming acceptance rate cannot be split by type of non-conformance.

---

## 5. Interview STAR Script

> **Interviewer Question**: "How do you improve supplier quality capability?"

- **Situation**: "Our 3 strategic fabric mills accounted for 60% of procurement volume, but their incoming acceptance rate was only 82%. Fabric issues were causing frequent garment factory line stoppages. Supplier quality management was stuck in a reactive '8D after the fact' mode."
- **Task**: "I was responsible for establishing a Supplier Quality Development (SQD) program — shifting from reactive correction to capability building."
- **Action**:
  1. Phase 1: Conducted MSA to verify mill measurement systems; collected 25+ lots of data to establish a Cpk baseline — all 3 mills had weight and color Cpk below 1.0;
  2. Phase 2: Deployed SPC control charts at each mill (I-MR for fabric weight, Xbar-R for color difference); trained operators and shift supervisors; established out-of-control response SOPs;
  3. Phase 3: Conducted root cause analysis and DOE optimization for metrics with Cpk < 1.0 — e.g., standardized stenter parameters to improve weight Cpk, optimized dyeing parameters to improve color Cpk.
- **Result**: "After 10 months, incoming acceptance rate rose from 82% to 95%, weight Cpk from 0.83 to 1.28, and color difference Cpk from 0.68 to 1.08. Line stoppages dropped from 8.5 to 1.2 per quarter. Investment included: brand QA engineers training operators and shift supervisors at each mill (2 days per mill), assistance deploying control chart visual boards and measurement system analysis (MSA). The key was not just telling suppliers 'you're non-conforming,' but helping them build process control capability."
