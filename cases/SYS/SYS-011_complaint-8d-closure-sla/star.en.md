---
case: "SYS-011"
version: "1.1.2"
updatedAt: "2026-12-12"
---
# STAR Script: SYS-011 Complaint and internal quality issue 8D closure-time management

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case who owned the quality system. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:SYS-011).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "How did you make closing the loop on quality issues more efficient?" | System building, process management | Use a Pareto to find the causes of delay first, then set SLAs and escalation by severity tier |
| "A supplier keeps stalling on its root cause report. What do you do?" | Supplier management, cross-functional collaboration | The lever of freezing new orders needs Purchasing's authorization in advance and has to be written into the contract's quality terms |
| "The 8D is closed but the problem keeps coming back. How do you handle it?" | Effectiveness of corrective actions, continuous improvement | A monthly "supplier × failure mode" Pareto, with repeat issues escalated to focused PDCA |

## 2. 30-second version

"The company had about 180–220 8Ds a year, with a median closure time of 67 days; the share of the same supplier and failure mode filed again within 12 months was 34%, and claim recovery was only 28%. I first ran a Pareto of delay causes across the previous 18 months of 8Ds, then set SLAs in three tiers, Critical, Major and Minor, with a four-level escalation whose top level freezes the supplier's new orders; at the same time I raised the quality of root cause reports and escalated repeat issues to focused PDCA. After 12 months, median closure time fell to 23 days, the repeat issue rate to 12%, and claim recovery rose to 61%. The cost: new orders were frozen 12 times in the year, 2 of them lasting more than 1 week; part of the recovery gain came from Finance's process changes and contract penalty clauses in the same period, so it can't all be credited to the 8D work; and about $120K is still in dispute."

## 3. 2-minute version

### Situation
"This was a US apparel and home textiles brand shipping about 20 million pieces a year, with about 180–220 8Ds filed a year from customer complaints, internal interceptions and return analysis. There were three problems: first, closure was too slow, with a median of 67 days and the longest over 6 months; second, there were many repeat issues, with 34% of same-supplier × same-failure-mode cases filed again within 12 months, which showed corrective actions were superficial or never carried out; third, claim recovery was only 28%, because 8D delays left the evidence chain incomplete and suppliers refused claims on the grounds that the contractual time limit had passed."

### Task
"I owned the quality system. The goals were to bring the median 8D closure time within 30 days and the repeat issue rate within 15%, so 8D went from a formality to a management tool that actually closes the loop."

### Action
1. **Find the causes of delay first**: I ran a Pareto on closure times for all 8Ds in the previous 18 months. Suppliers not responding or delaying their root cause report was 35%, waiting for the next bulk lot to verify was 22%, internal coordination among QA, Purchasing and Finance was 18%, poor root cause analysis being sent back repeatedly was 15%, and cases left idle with nobody tracking them was 10%.
2. **Tiered SLAs**: Critical (safety, regulatory or recall level) has a total limit of 14 days, Major 30 days and Minor 60 days, with milestone limits for D3 containment, D4 root cause, D5 actions and D6 verification in each tier. Where D6 has to wait for the next bulk lot, a 'conditional closure' is allowed, but the system flags it 'verification pending' and automatically triggers a verification task when the next lot ships.
3. **Four escalation levels**: an overdue milestone first sends automatic email reminders to the owner and their manager; at 3 days overdue the QA manager steps in with a call to the supplier's senior management; at 7 days the quality director escalates and freezes the supplier's new orders, lifted only once the D4 root cause report passes review; at 14 days it goes to a VP-level review that decides whether to end the partnership. Freezing new orders needs the sourcing director's authorization in advance and is written into the quality terms of the supplier contract.
4. **Raise root cause quality**: a bilingual Chinese and English 8D template, with the 5-Why required to reach the physical and management levels; QA engineers review the D4 report within 48 hours of receipt and give specific requirements when sending it back; a 2-hour online training every quarter, using cases from this library as teaching material.
5. **Focused PDCA for repeat issues**: a monthly Pareto by 'supplier × failure mode' identifies the Top 5 combinations. Recurring process problems are escalated to SPC control items, supplier management system problems to 2–4 weeks of on-site QA coaching, and 3 consecutive cases for the same combination trigger an [SYS-003](case:SYS-003) scorecard red-line review; progress is reported at the supplier QBR.
6. **Link to claims**: once D4 confirms the responsible party, QA submits a claim request to Purchasing within 48 hours without waiting for D8 closure, tying into the [SYS-002](case:SYS-002) COPQ claims process."

### Result
"After 12 months, compared with the previous 12 months (same organization and supplier base), the median 8D closure time fell from 67 days to 23, with Critical at a median of 11 days, Major 22 and Minor 38; the repeat issue rate fell from 34% to 12%; claim recovery rose from 28% to 61%, and the suppliers' success rate in contesting claims fell from 52% to 19%. 82% of active suppliers attended at least 1 8D training session. I'll raise the costs and limits myself: new order freezes were triggered 12 times in the year, 2 of them lasting more than 1 week; conditional closures were 18%, and 92% of them, not all, completed verification when the next lot shipped; a 61% recovery rate still has room to improve, with about $120K in dispute. The recovery gain can't all be attributed to 8D timeliness, because in the same period Finance cut claim approval from 3 levels of sign-off to 2, and quality penalty clauses were added to contracts. The case doesn't record the cost of the system, training and review."

## 4. Follow-up questions and answer points

### 1. "How did you know the main cause of delay was suppliers, not yourselves?"
- A Pareto on closure times for all 8Ds in the previous 18 months, not gut feeling.
- Suppliers not responding or delaying was 35%, the largest; but internal cross-functional coordination was also 18% and nobody tracking was 10%, which are our own problems, so the plan has the system track SLAs automatically and escalate level by level, not just push suppliers.

### 2. "Won't freezing new orders hurt the supply relationship or affect delivery?"
- The freeze is Level 3, triggered only at 7 days overdue, with two buffer levels before it: email reminders and the QA manager's call.
- This lever needs the sourcing director's authorization in advance and is written into the contract's quality terms; it isn't a spur-of-the-moment QA decision.
- Of the 12 freezes in the year, 10 were lifted after an acceptable root cause report within 48 hours of the freeze, but 2 lasted more than 1 week, and you should be open about that cost. The case doesn't quantify the delivery impact during freezes, so don't make it up.

### 3. "Isn't 'conditional closure' just a way to go easy and pad the closure time?"
- Conditional closure is only for cases where D6 has to wait for the next bulk lot, and it requires D7 standardization to be complete, the actions deployed, and a 'verification pending' flag in the system that automatically triggers verification when the next lot ships.
- Conditional closures were 18%, and 92% of them completed verification when the next lot shipped. When you give the 23 days, explain this basis at the same time.

### 4. "Claim recovery rose from 28% to 61%. Was that all your doing?"
- No. In the same period Finance cut claim approval from 3 levels of sign-off to 2, and quality penalty clauses were added to contracts, both of which push recovery up.
- What I can say is that once evidence chain completeness and submission timeliness improved, the suppliers' success rate in contesting claims fell from 52% to 19%.
- 61% still has room to improve, and about $120K is still in dispute.

### 5. "The repeat issue rate fell to 12%. Is a 12-month window enough to prove the effect?"
- The repeat issue rate is defined as the same supplier × the same failure mode filed again within 12 months, so the window itself needs a full year to show fully.
- Look at it in halves: in the first 6 months, 13 of 62 cases were repeats (21%); in the second 6 months, after return analysis was connected, 138 cases were filed with 11 repeats (8%), most of the new cases being new failure modes; for the year, 24 of 200 cases, which is 12%. The observation window for the second 6 months hasn't run its course, so 8% is optimistic, and we can only say the trend is positive.

### 6. "What happens to the SLA over a Chinese New Year shutdown? Do time zone differences count?"
- Limits are in calendar days, and time zone differences and factory holidays don't extend the SLA, because the limits already have buffer built in.
- When a factory is fully shut down for more than 7 days, the QA manager can approve a one-time extension.

### 7. "Suppliers' root cause reports are poor. How do you fix that?"
- The template requires the 5-Why to reach the physical and management levels, not stop at 'the operator didn't pay attention'.
- Review within 48 hours, and when sending a report back, give specific requirements, such as 'the third-level Why lacks data support', not a vague 'please add more'.
- The quarterly online training covered 82% of active suppliers, not all of them.

## 5. Common mistakes

- **Calling the SLAs and order freezes regulatory requirements**: the SLA is an internal brand management rule, and freezing new orders is an agreement written into the quality terms of the supplier contract that needs the sourcing director's authorization in advance; "regulatory" in the Critical tier is just one category in the severity definition.
- **Crediting the whole recovery gain to 8D**: Finance's simplified process and the contract penalty clauses in the same period both contributed, so separate them proactively.
- **Giving 23 days without mentioning conditional closure**: conditional closures were 18%, and if you don't explain the basis you'll be asked whether you padded the number.
- **Saying order freezes "work every time"**: 2 of the 12 lasted more than 1 week.
- **Talking only about results, not costs**: the 2 freezes lasting more than 1 week, about $120K in dispute and the attribution limits on recovery should all be mentioned; the case doesn't record the investment cost, so don't make it up.

## 6. Debrief: if I did it again

- The authorization for freezing new orders and the contract terms should have been agreed before rolling out the SLAs, so the last lever of the escalation mechanism has real backing.
- Claim recovery, Finance's process changes and the contract penalty clauses all happened in the same period, so we should have designed in advance a basis that could separate their contributions.
- The verification completion rate for conditional closures needs ongoing tracking, and anything not verified with the next lot needs a fallback, or the improvement in closure time is worth less.
