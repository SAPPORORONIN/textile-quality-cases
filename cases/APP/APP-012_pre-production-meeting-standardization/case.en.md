## 1. Background

- **Company Profile**: An American apparel brand with annual procurement of approximately 6 million pieces, sourced from about 35 garment suppliers
- **Current State**: The brand required a Pre-Production Meeting (PP Meeting) before bulk production for each PO, but in practice:
  1. **Non-standardized agenda**: Some factories only discussed delivery dates, others only reviewed fabric confirmation samples — there was no unified checklist
  2. **Key personnel absent**: Factory cutting supervisors and print/embroidery workshop supervisors frequently did not attend, meaning risk points related to special processes went unraised
  3. **No action tracking**: Issues identified in pre-production meetings were recorded in notebooks with no system to track whether they were closed — two weeks later when bulk production started, some issues remained unresolved
  4. **No QCP linkage**: Pre-production meetings and Quality Control Plans (QCP) were two separate processes — high-risk points identified in pre-production meetings were not automatically written into the QCP for enhanced inspection
- **Triggering Event**: Three POs in a single quarter were rejected due to issues that were "known before production but not addressed" — including an interlining compatibility issue (similar to [RM-005](case:RM-005)), print registration error, and zipper color discrepancy. Post-mortem review found that all these issues had shown signals at the pre-production stage but were not systematically intercepted
- **Improvement Objective**: Standardize the pre-production meeting process to make it a critical gate for risk interception; all-category FTR target ≥ 93%

---

## 2. Root Cause Analysis (Fishbone Diagram)

| Dimension | Root Cause |
| :--- | :--- |
| **Man** | On-site QA personnel were too junior (entry-level QC) to lead risk discussions; key factory roles were absent |
| **Method** | No standardized agenda or checklist; no tracking system for pre-production meeting conclusions |
| **Material** | Fabric and trim confirmation was disconnected from pre-production meetings — fabric confirmation was completed on the PD side, and QA saw the physical materials for the first time at the PP meeting |
| **Machine** | QCP and pre-production meetings were two independent processes with no linkage |
| **Environment** | Factories viewed pre-production meetings as "a formality imposed by the brand" and had low engagement |

---

## 3. System Development

### 3.1 Pre-Production Meeting Standardized SOP

**Required attendees** (factory side):
- Factory quality manager (meeting chair)
- Production planning supervisor
- Cutting workshop supervisor
- Sewing workshop supervisor
- Special process workshop supervisor (print / embroidery / wash / bonding, as applicable)

**Brand side**: QA engineer (not an entry-level QC)

### 3.2 Standardized Agenda (Mandatory Checklist)

| Agenda Item | Inspection Content | Red Flag Rule (any trigger → hold cutting) |
| :--- | :--- | :--- |
| **Fabric confirmation** | Compare bulk fabric against approved sample (color, hand feel, GSM) | Delta-E (CMC 2:1, D65/10 degrees) > 1.0 or GSM deviation > 5% |
| **Trim confirmation** | Physical verification of zippers, buttons, interlining, elastic bands, etc. | Any trim not received or non-conforming to approved sample |
| **Fabric-trim compatibility** | Interlining-to-fabric fusing trial results, zipper-to-fabric color matching | Peel strength < minimum value or shrinkage rate difference > 2% |
| **Dimensions and fit** | Confirm latest Tech Pack version, verify grading table, fit pre-production sample | Key dimension deviation > 1 cm on pre-production sample |
| **Special processes** | Confirm process parameters and trial samples for print / embroidery / wash | No trial sample or trial sample not approved |
| **Regulatory compliance** | Label content, testing plan, CPC (children's products) confirmation | Testing incomplete or label content errors |
| **Packaging** | Folding method, hangtag placement, carton marking specifications | Not confirmed |
| **Delivery and capacity** | Production schedule, fabric arrival timing, capacity bottlenecks | Fabric not fully received but cutting is scheduled |
| **Historical lessons** | Check case library: historical quality issues for same factory / same category / same fabric | Corrective actions for similar issues not verified |

### 3.3 Red Flag Hold Mechanism

When any "Red Flag Rule" is triggered, the pre-production meeting conclusion is **hold cutting**:
- The QA engineer has the authority to issue a hold order without director approval
- The hold reason and expected resolution time are recorded in the system
- Cutting may proceed only after the issue is resolved and re-verified

### 3.4 Action Tracking

Action items generated from pre-production meetings are entered into the quality management system:
- Each action item has an **owner and due date**
- All action items must be closed before cutting — the system automatically sends reminders for open items 3 days before the cutting date
- Open items → automatic hold trigger

### 3.5 QCP Linkage

Risk findings from pre-production meetings are directly written into the PO's QCP:
- High-risk process points → corresponding inspection points in the QCP are tightened (from sampling to 100% inspection, or increased inspection frequency)
- Fabric-trim compatibility risks → additional first-piece confirmation points added to QCP
- Historical lessons → targeted inspection items added to QCP

---

## 4. Verified Results

Two quarters after standardized pre-production meeting implementation:

| Metric | Before | After |
| :--- | :---: | :---: |
| FTR (all categories, target ≥ 93%) | **87.5%** | **94.2%** |
| Pre-production interception rate (issues found and resolved at the pre-production stage / all issues known before bulk production) | 22% | 68% |
| Rejections due to "known before production but not addressed" issues | 3.2 per quarter | 0.4 per quarter |
| Pre-production meeting convening rate | 75% | 98% |
| Action item on-time closure rate | No data | 91% |

**Note**: The greatest value of standardizing pre-production meetings is not "finding more problems" but "ensuring that identified problems are resolved before bulk production." Action tracking and the red flag hold mechanism are key — a pre-production meeting without tracking is merely a reporting session.

---

## 5. Interview STAR Script

> **Interviewer question**: "How do you ensure quality control at the pre-production stage?"

- **Situation**: "Three POs in a single quarter were rejected due to issues that were 'known before production but not addressed.' Post-mortem revealed that pre-production meetings were perfunctory — no standard agenda, key roles absent, and no tracking system for identified issues."
- **Task**: "I was responsible for transforming pre-production meetings from a formality into a critical gate for risk interception."
- **Action**:
  1. Developed a standardized PP meeting SOP: 9-item mandatory checklist + red flag hold rules (any red flag triggers a hold on cutting, with QA authorized to issue the hold);
  2. Mandated required attendees from the factory side (quality manager, cutting/sewing/special process supervisors), and upgraded the brand-side lead to QA engineer;
  3. Entered action items into the system for tracking, with automatic reminders for open items 3 days before cutting;
  4. Linked PP meeting risk findings directly to the QCP, with tightened inspection for high-risk points.
- **Result**: "Pre-production interception rate rose from 22% to 68%, FTR improved from 87.5% to 94.2%. Investment included: SOP development, quality system development for the action tracking module, and training rollout across 35 factories. The most critical change was that rejections due to 'known before production but not addressed' issues dropped from 3.2 per quarter to 0.4."
