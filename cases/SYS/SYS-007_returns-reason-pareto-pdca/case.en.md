## 1. Background and problem

Return reasons were named inconsistently across e-commerce platforms: the platform said "quality problem", customer service said "average workmanship", and the warehouse said "customer didn't want it". The quality team could see only the total return rate and could not tell which returns were fixable product problems. The first audit found that only **72%** of returns could be traced to a definite reason.

## 2. Rebuilding the data chain

- Designed a unified reason tree: size/fit, appearance, function, packaging, mis-picks/short-ships, consumer preference and transit damage, keeping secondary reasons.
- Linked orders, SKU, color and size, production lot, warehouse, logistics nodes, review text and customer-service compensation; personal information is limited to the fields the business needs.
- Every week a Pareto identifies the top five reasons, and QA, merchandising, customer service, fulfillment and suppliers agree the boundaries of responsibility together.

## 3. Root Cause classification and continuous improvement mechanism

1. Minor appearance problems go to small product and process changes;
2. Product-page information problems go to content and customer-service redesign;
3. Mis-picks and short-ships go to warehouse picking error-proofing;
4. Transit damage goes to packaging and carrier reviews;
5. Returns whose reason cannot be confirmed go to sample follow-up calls and physical review, and are not charged to suppliers directly.

## 4. Verification results

- After coding was unified, attributable returns rose from **72% to 94%**; better coverage of the reason tree does not mean product quality improved by itself, so each category of return rate is tracked separately.
- **Coding accuracy**: "attributable" only means a definite reason was entered, not that it was entered correctly; making the field mandatory could also inflate the attributable share. So every month 200 random returns are physically reviewed and compared with the system's primary reason code: agreement was 79% in the first month after launch and 87% by month 6 (Cohen's kappa 0.82); most disagreements were "appearance" and "consumer preference" recorded in place of each other, which was added to customer-service scripts and warehouse review points.
- After 8 small PDCA projects over two quarters, the total return rate of the targeted SKUs (46) fell from 14.3% to 13.2% compared with the same two quarters of the previous year, down **1.1 percentage points** (about 310,000 units sold in each period). Adjustment method: weighted by the base period's channel and category mix (direct standardization), with promotion and non-promotion weeks calculated separately and then combined. By reason (all as a share of units sold):

  | Reason category | Same period last year | After improvement |
  | :--- | :---: | :---: |
  | Size/fit | 5.4% | 5.0% |
  | Appearance (physically verified quality defects) | 1.8% | 1.3% |
  | Function | 0.3% | 0.3% |
  | Packaging and transit damage | 0.6% | 0.4% |
  | Mis-picks/short-ships | 0.5% | 0.4% |
  | Consumer preference | 4.8% | 5.0% |
  | Unattributed (reason could not be confirmed) | 0.9% | 0.8% |
  | Total | 14.3% | 13.2% |

  The base period predates the unified coding, so its returns were recoded once by hand: using customer service records, review text and warehouse photos, each return's inconsistent original label was mapped into the new reason tree, and those that still could not be confirmed were listed as unattributed. Unattributed returns are about 6% in both periods (0.9 / 14.3 and 0.8 / 13.2), so the periods are comparable. The improvement came mainly from size/fit, appearance, and packaging and transit, together down 1.1 percentage points; consumer preference rose slightly and is not counted as a result of this project.
- **Investment**: about 6 weeks of IT effort to rebuild the reason tree and integrate data; about 1.5 people per week for physical review; mandatory coding adds about 20 seconds per order for customer service.
- Closure criteria were set as "raise the problem – test the hypothesis – small-batch trial – observation period – standardize", so one-off activities are not mislabeled as continuous improvement.

## 5. Preventing data distortion

1. Changes to return reasons keep the original value and the person who changed it;
2. Follow-up calls and physical reviews run at a fixed proportion, never picking only the easy-to-explain samples;
3. Return rate improvements are reported together with changes in order volume, promotions, exchanges, refunds and customer-service compensation.

## 6. STAR Talking Points

- **Situation**: returns happened every day, but the return data could not be used for quality improvement.
- **Task**: turn scattered e-commerce return information into actionable quality input.
- **Action**: unified the reason tree, connected order-level data, and drove small projects with a weekly Pareto and PDCA.
- **Result**: attributable returns rose from 72% to 94%, and agreement between coding and physical review reached 87%; the total return rate of targeted SKUs fell from 14.3% to 13.2% compared with the same period last year, mainly from size/fit, appearance, and packaging and transit. The investment was about 6 weeks of IT effort, about 1.5 people per week for physical review, and about 20 extra seconds per order for customer service.
