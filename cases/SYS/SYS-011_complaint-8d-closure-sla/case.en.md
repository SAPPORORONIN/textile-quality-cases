## 1. Background

- **Company**: U.S. apparel and home textiles brand, annual shipments of ~20 million pieces, generating approximately 180–220 8D cases per year (triggered by customer complaints, internal interceptions, and return analyses)
- **Pain Points**:
  1. **Excessive 8D closure cycle time**: Median closure time was **67 days**, with the longest exceeding 6 months. Root causes: no SLA, responsibility shifting between departments, verification data perpetually incomplete, lack of management tracking;
  2. **High repeat issue rate**: The rate of the same supplier x same failure mode being filed again within 12 months was **34%** — indicating corrective actions were superficial or never implemented;
  3. **Low claim recovery rate**: 8D delays resulted in incomplete evidence chains; suppliers contested claims arguing that "the contractual claim deadline had passed," with a claim recovery rate of only **28%** (sharing the same root cause as the [SYS-002](case:SYS-002) COPQ system challenges).
- **Improvement Goal**: Reduce 8D median closure time to <= 30 days; reduce repeat issue rate to <= 15%.

---

## 2. Root Cause Analysis

A Pareto analysis of closure times for all 8D cases from the past 18 months identified the primary causes of delay:

| Cause of Delay | Share | Description |
| :--- | :---: | :--- |
| Supplier non-responsive or delays submitting root cause report | 35% | No contractual obligation or consequences; brand QA can only "follow up" |
| Waiting for verification data (must wait for next bulk shipment to verify) | 22% | Corrective action verification window out of sync with production schedule |
| Internal cross-department coordination (QA <-> Sourcing <-> Finance) | 18% | Claims require sourcing approval and finance review; queued for signatures |
| Poor root cause analysis quality; repeated rejections and rework | 15% | Supplier 8D capability insufficient; "5-Why" stops at the first layer |
| No one tracking; case sits idle | 10% | No system, no dashboard, no escalation mechanism |

---

## 3. Improvement Plan

### 3.1 Tiered 8D SLA

Three severity tiers were defined, each with overall closure deadlines and milestone deadlines:

| Severity | Definition | Total Deadline | D3 Containment | D4 Root Cause | D5 Corrective Action | D6 Verification | D8 Closure |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Critical** | Safety / regulatory / recall-level | **14 days** | 24 h | 72 h | 5 days | 10 days | 14 days |
| **Major** | Lot rejection / large-scale rework / customer complaint | **30 days** | 48 h | 7 days | 14 days | 21 days | 30 days |
| **Minor** | Sporadic defect / process deviation | **60 days** | 5 days | 14 days | 30 days | 45 days | 60 days |

- If D6 verification requires waiting for the next bulk shipment, a "conditional closure" is permitted (D7 standardization complete + measures deployed), but must be flagged in the system as "verification pending." The system automatically triggers a verification task when the next lot ships.
- Deadlines are in calendar days. International supply chain time zone differences and factory holidays do not extend the SLA (sufficient buffer is already built in), but if a factory has a full shutdown exceeding 7 days (e.g., Chinese New Year), the QA Manager may approve a one-time extension.

### 3.2 Escalation Mechanism

```mermaid
flowchart TD
    A[8D filed; system auto-assigns SLA by severity] --> B{Milestone overdue?}
    B -->|No| C[Proceed per plan]
    B -->|Yes| D[Level 1: Auto email reminder to responsible party and their manager]
    D --> E{Overdue + 3 days?}
    E -->|No| C
    E -->|Yes| F[Level 2: QA Manager intervenes; call with supplier senior management]
    F --> G{Overdue + 7 days?}
    G -->|No| C
    G -->|Yes| H[Level 3: Quality Director escalation; freeze new orders for supplier, lifted once the D4 root cause report passes review]
    H --> I{Overdue + 14 days?}
    I -->|No| C
    I -->|Yes| J[Level 4: VP-level review; decide whether to terminate partnership]
```

Freezing new orders (Level 3) is the most effective lever — most suppliers submit their root cause report within 48 hours of receiving the freeze notice. This mechanism requires pre-authorization from the Sourcing Director and must be written into the supplier contract's quality terms.

### 3.3 Root Cause Quality Enhancement

- **Standardized 8D template**: Bilingual (Chinese/English) 8D template provided; 5-Why must reach the physical and management levels — "the operator didn't pay attention" is not acceptable as a stopping point;
- **Root cause review**: QA engineer reviews the D4 report within 48 hours of receipt; non-conforming reports are rejected with specific feedback (e.g., "the third-layer Why lacks data support"), not a vague "please supplement";
- **Supplier 8D capability training**: Quarterly online training (2 hours), using cases from the case library (e.g., [RM-001](case:RM-001), [APP-001](case:APP-001)) as teaching material to demonstrate proper root cause analysis and corrective action.

### 3.4 Repeat Issue Focused PDCA

- **Monthly Pareto**: Monthly Pareto analysis by "supplier x failure mode" dimension to identify the Top 5 repeat issue combinations;
- **Focused PDCA**: For repeat-issue combinations, launch a dedicated improvement initiative — not another 8D, but an escalation to a deeper improvement project:
  - If it is a recurring process issue, escalate to an SPC control item (reference [Control Plan Playbook](doc:PB-QCP));
  - If it is a supplier management system issue, escalate to a supplier development project (QA on-site coaching for 2–4 weeks);
  - If the same combination is filed 3 consecutive times, trigger a [SYS-003](case:SYS-003) scorecard red-line review.
- **PDCA progress reported at QBR**: Linked with the supplier Quarterly Business Review (QBR); repeat issue improvement progress is a standing QBR agenda item.

### 3.5 Integration with COPQ Claims

- Once the D4 root cause confirms the responsible party, the [SYS-002](case:SYS-002) claims process is triggered: QA submits a claim intent notice to Sourcing within 48 hours — without waiting for D8 closure;
- 8D cases closed within SLA have complete evidence chains (retained samples, test reports, root cause reports, corrective action records, verification data), significantly reducing the supplier's ability to contest on contractual time-limit grounds.

---

## 4. Validation and Results

After 12 months of implementation (compared with the prior 12 months, same organizational structure and supplier base):

| KPI | Before | After | Notes |
| :--- | :---: | :---: | :--- |
| **8D median closure time** | **67 days** | **23 days** | Critical median 11 days, Major 22 days, Minor 38 days; "conditional closures" accounted for 18%, of which 92% completed verification upon next lot shipment |
| **Repeat issue rate** | **34%** | **12%** | Same supplier x same failure mode filed again within 12 months; Top 5 repeat combinations all had dedicated PDCA projects |
| **Claim recovery rate** | **28%** | **61%** | After evidence chain completeness and submission timeliness improved, supplier successful contest rate dropped from 52% to 19%; 61% recovery rate still has room for improvement — ~$120K in disputed amounts |
| Escalations to Level 3 (new order freeze) | — | 12 per year | 10 of which were lifted after an acceptable root cause report within 48 hours of the freeze; 2 persisted for over 1 week |
| Supplier training coverage | — | 82% | 82% of active suppliers attended at least 1 session of 8D training |

**Methodological Notes**:
- The improvement in claim recovery rate cannot be attributed entirely to 8D timeliness — during the same period, the Finance department also streamlined the claim approval process (from 3-tier sign-off to 2-tier), and quality penalty clauses were added to supplier contracts.
- The 12-month window for repeat issue rate means the improvement effect requires at least one full year to be fully reflected; in the first 6 months 13 of 62 cases were repeats (21%); in the second 6 months, after return-analysis triggers were connected, cases rose to 138 with 11 repeats (8%), most of the new cases being new failure modes; for the year, 24 of 200 cases were repeats, i.e. 12%. The 12-month window for cases opened in the second 6 months has not yet run its course, so 8% is optimistic and only shows a positive trend.

---

## 5. Interview STAR Script

> **Interviewer Question**: "How did you improve the closed-loop efficiency of quality issues?"

- **Situation**: "We had about 180–220 8D cases per year with a median closure time of 67 days; 34% of issues recurred at the same supplier with the same failure mode; claim recovery rate was only 28%."
- **Task**: "I was responsible for the quality system — my goal was to transform 8D from a 'going through the motions' exercise into a truly closed-loop management tool."
- **Action**:
  1. Defined SLA by three severity tiers (Critical 14 days, Major 30 days, Minor 60 days), with automated escalation — an overdue node notifies the owner and their manager, 3 days overdue brings in the QA Manager, 7 days overdue freezes new orders, and 14 days overdue triggers a VP review;
  2. Root cause reports must reach the physical and management levels; non-conforming reports rejected within 48 hours with specific feedback; quarterly online training using case library examples for 5-Why technique;
  3. Monthly Pareto to identify Top 5 repeat-issue combinations, escalated to SPC controls or on-site coaching PDCA initiatives, tracked at QBR.
- **Result**: "Median closure time dropped to 23 days, repeat issue rate to 12%, and claim recovery rate rose from 28% to 61%. The most effective lever was the new-order freeze — triggered 12 times over the year, and 10 times it was resolved within 48 hours."
