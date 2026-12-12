---
case: "SYS-007"
version: "1.1.1"
updatedAt: "2026-12-12"
---
# STAR Script: SYS-007 Return reason master data, Pareto and cross-functional PDCA

> Practice script. This is a sample case, and "I" in the script means the quality lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:SYS-007).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "How do you turn e-commerce return data into usable quality input?" | Data governance, the quality information chain | A unified reason tree, linking order, SKU, lot and logistics data |
| "Tell me about a continuous improvement you drove with Pareto and PDCA. How do you prove the improvement is real?" | Continuous improvement, metric definitions | Physical review to verify coding accuracy, and comparing return rates only after standardizing to the base-period mix |
| "Return problems involve many departments. How do you avoid pushing it all onto suppliers?" | Cross-functional collaboration, boundaries of responsibility | Route by root-cause category to different departments, and review unclear reasons first instead of assigning blame directly |

## 2. 30-second version

"Several e-commerce platforms, customer service and the warehouse all named return reasons differently, and the first audit found only 72% of returns could be traced to a definite reason, so the quality team could only see the total return rate. I drove a unified return reason tree, linked orders, SKUs, production lots, warehouses and logistics nodes, used a weekly Pareto to find the top five reasons, and had a cross-functional group agree the boundaries of responsibility. Attributable returns rose to 94%; we physically reviewed 200 pieces a month, and coding agreement reached 87% by month 6. After 8 small PDCA projects over two quarters, the total return rate of 46 targeted SKUs fell from 14.3% to 13.2% on the same basis. The investment was about 6 weeks of IT effort, about 1.5 people a week on physical review, and about 20 extra seconds per order for customer service."

## 3. 2-minute version

### Situation
"The company sold on several e-commerce platforms, and returns happened every day, but each party named the reasons its own way: the platform said 'quality problem', customer service said 'average workmanship', and the warehouse said 'customer didn't want it'. The quality team could only see the total return rate and couldn't tell which returns were fixable product problems. The first audit found that only 72% of returns could be traced to a definite reason."

### Task
"My task was to turn scattered e-commerce return information into actionable quality input: first make reasons attributable and the coding trustworthy, then use that data to drive improvements that actually land, and be able to prove the change in return rate didn't come from changes in channel, promotions or definitions."

### Action
1. **Unify the reason tree**: primary reasons are size/fit, appearance, function, packaging, mis-picks/short-ships, consumer preference and transit damage, with secondary reasons kept, and the platforms, customer service and the warehouse all use the same codes.
2. **Connect the data chain**: we linked orders, SKU, color and size, production lot, warehouse, logistics nodes, review text and customer-service compensation; personal information keeps only the fields the business needs.
3. **Weekly Pareto and agreeing responsibility**: every week a Pareto finds the top five reasons, and QA, merchandising, customer service, fulfillment and suppliers agree the boundaries of responsibility together.
4. **Route by root cause**: minor appearance problems go to small product and process changes; product-page information problems go to content and customer-service redesign; mis-picks and short-ships go to warehouse picking error-proofing; transit damage goes to packaging and carrier reviews; returns whose reason can't be confirmed go to sample follow-up calls and physical review and aren't charged to the supplier directly.
5. **Verify coding accuracy**: 'attributable' only means a definite reason was entered, not that it was entered correctly, so every month 200 random returns are physically reviewed and compared with the system's primary reason code; the most common mix-up, 'appearance' versus 'consumer preference', was added to customer-service scripts and warehouse review points.
6. **Set PDCA closure criteria and anti-distortion rules**: each small project closes on 'raise the problem – test the hypothesis – small-batch trial – observation period – standardize'; changes to return reasons keep the original value and the person who changed it; reviews are sampled at a fixed proportion; and return rates are reported together with changes in order volume, promotions, exchanges, refunds and customer-service compensation."

### Result
"After coding was unified, attributable returns rose from 72% to 94%. Physical review agreement was 79% in the first month after launch and 87% by month 6 (Cohen's kappa 0.82). We ran 8 small PDCA projects over two quarters, and the total return rate of 46 targeted SKUs fell from 14.3% to 13.2% compared with the same two quarters of the previous year, down 1.1 percentage points; each period sold about 310,000 units, the figures were directly standardized to the base period's channel and category mix, and promotion and non-promotion weeks were calculated separately and then combined. The improvement came mainly from three categories: size/fit 5.4% → 5.0%, physically verified appearance defects 1.8% → 1.3%, and packaging and transit damage 0.6% → 0.4%. The base period predates the unified coding, so its returns were recoded once by hand; unattributed returns are about 6% in both periods, so they can be compared. Consumer preference rose from 4.8% to 5.0% and isn't counted as a result of this project. The cost: about 6 weeks of IT effort to rebuild the reason tree and integrate data, about 1.5 people a week for physical review, and about 20 extra seconds per order for customer service because coding is mandatory. The case doesn't record what that investment comes to in money."

## 4. Follow-up questions and answer points

### 1. "Attributable went from 72% to 94%. Does that mean quality got better?"
- No. It only means the reason tree covers more, so more returns have a definite reason entered; it doesn't mean product quality improved by itself.
- So return rates are tracked separately by category, and the quality result looks only at the change in return rate by reason.

### 2. "Once it's mandatory, won't customer service just pick any reason? How do you know the coding is right?"
- That risk exists, and making the field mandatory can itself inflate the attributable share.
- Every month 200 random returns are physically reviewed and compared with the system's primary reason code: agreement was 79% in the first month and 87% by month 6, with Cohen's kappa 0.82.
- Most disagreements were 'appearance' and 'consumer preference' recorded in place of each other, which was added to customer-service scripts and warehouse review points.

### 3. "The total return rate fell from 14.3% to 13.2%. Could that just be fewer promotions or a change in channel mix?"
- The comparison is the 46 targeted SKUs against the same two quarters of the previous year, with about 310,000 units sold in each period.
- Weighted by the base period's channel and category mix with direct standardization, and with promotion and non-promotion weeks calculated separately and then combined.
- The report also lists changes in order volume, promotions, exchanges, refunds and customer-service compensation, so we're not looking at one ratio alone.
- The base period predates the unified coding, so it was recoded by hand into the new reason tree; unattributed returns are about 6% in both periods, so they can be compared.

### 4. "Why not just charge returns with an unclear reason to the supplier?"
- Charging unclear returns to the supplier distorts supplier data and hides problems in the warehouse, logistics and product-page information.
- These returns go to sample follow-up calls and physical review, and only after a quality defect is confirmed do they go into supplier improvement. The appearance category in the table is 'physically verified quality defects'.

### 5. "Consumer preference returns actually went up. How do you explain that?"
- It went from 4.8% to 5.0%, a slight rise; I don't count it as a result of this project, and I don't use it to offset other improvements.
- I only talk about improvement in three categories: size/fit, appearance, and packaging and transit. Preference and 'appearance' get mixed up, which is why physical review continues.

### 6. "How many resources did this project take? Was it worth it?"
- About 6 weeks of IT effort to rebuild the reason tree and integrate data; about 1.5 people a week for physical review; about 20 extra seconds per order for customer service.
- The case doesn't convert the investment or the reduction in returns into money, so I can't give a specific ROI; I can only say what the investment and the effect each were.

### 7. "How do you stop return data from being dressed up?"
- Changes to reasons keep the original value and the person who changed it; follow-up calls and physical reviews run at a fixed proportion, never picking only the easy-to-explain samples.
- Return rate improvements are reported together with changes in order volume, promotions, exchanges, refunds and customer-service compensation.

## 5. Common mistakes

- **Treating the attributable rate as a quality result**: 72% → 94% is better data coverage; the quality result is the return rate by reason, backed by the physical review agreement rate.
- **Reporting only the total return rate without the basis**: 14.3% → 13.2% is for targeted SKUs, against the same period last year, standardized to the base-period mix, so explain the scope of the comparison and the adjustment method.
- **Counting consumer preference as a result too**: this category rose slightly and isn't a result of this project.
- **Charging returns with unclear reasons to the supplier**: this case first does follow-up calls and physical review, then agrees the boundaries of responsibility.
- **Saying the handling of personal information is a regulatory requirement**: the case says only "keep only the fields the business needs" and cites no specific regulation, so don't add a regulation's name yourself.
- **Talking only about results, not costs**: the IT effort, the weekly review staffing and the extra time per order for customer service should all be mentioned; the case doesn't record an amount, so don't make up numbers.

## 6. Debrief: if I did it again

- In the first month after launch, agreement between coding and physical review was only 79%, mostly 'appearance' and 'consumer preference' recorded in place of each other, so we should have done a small trial of coding and review before launch.
- The rules and scripts for telling 'appearance' from 'consumer preference' should have been set when the reason tree was designed, not added after launch.
- The investment and the reduction in returns weren't converted into money, which limited how persuasive the management report was, so the next step should be to add a cost-benefit basis.
