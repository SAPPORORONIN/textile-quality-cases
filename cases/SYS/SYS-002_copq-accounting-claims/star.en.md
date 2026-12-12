---
case: "SYS-002"
version: "1.0.2"
updatedAt: "2026-12-12"
---
# STAR Script: SYS-002 COPQ accounting, failure cost reduction and supplier claim recovery

> Practice script. This is a sample case, and "I" in the script means the quality director in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:SYS-002).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "How do you make the value of quality work clear to a CEO or CFO?" | The language of finance, metric definitions | A single PAF basis, and reporting "fewer failures" separately from "claims recovered" |
| "How do you balance large quality claims with supplier relationships?" | Negotiation and partnership, risk control | A responsibility matrix plus an evidence chain to assign liability, and technical support and installment deductions for factories that cooperate on corrections |
| "Your claim recovery rate went up. How do you prove you didn't just change the denominator?" | Data integrity | Define the denominator, and report disputed amounts, aging and a basis that includes disputes alongside it |

## 2. 30-second version

"The company had over $2 million a year in quality losses scattered across production, logistics and merchandising, with no single basis, and the historical claim recovery rate was only 28%. I led Finance and Purchasing in using the PAF framework to put internal and external failure costs on one COPQ basis, and set up a responsibility matrix and a controlled evidence chain to assign liability and recover costs. After 12 months, COPQ (before recovery) fell from $2,100,000 a year to $1,350,000, down 36%; recovery on claims confirmed as supplier-liable rose from 28% to 94.2%. The company's net loss fell by about $1.03M, with about $0.75M from fewer failures and about $0.28M from better recovery, and the latter is only a cost transfer, not a drop in total supply-chain cost; after deducting about $180,000 a year of new prevention and appraisal spend, the company's annual net benefit was about $0.85M."

## 3. 2-minute version

### Situation
"Quality problems in the company had always stayed at the level of technical defects, with no link to the P&L. Rework labor, air freight differences, fabric scrap, overseas carton re-sorting and complaint penalties were scattered across production, logistics and merchandising, with no single COPQ database; losses topped $2 million a year, yet the financial statements couldn't pull them together. After a bulk incident, suppliers would often deflect with 'the spec sheet wasn't clear', 'the sample was approved' or 'the delivery date was too tight', and the historical actual claim recovery rate was only 28%."

### Task
"I had to build a group-level COPQ accounting and recovery system that turned quality data into the language of finance. The goals were to cut failure cost by more than 30% and raise recovery on confirmed claims above 90%."

### Action
1. **Set a single accounting basis**: PAF is the framework for total cost of quality, with prevention, appraisal, internal failure and external failure adding up to total cost of quality; this case defines COPQ as internal plus external failure, and prevention and appraisal spend doesn't count as a 'poor-quality loss', so the two are reported separately.
2. **Set up loss categories and formulas**: with Finance, we set standard hourly rates and formulas for each category: scrap, rework labor, second-round testing, air freight differences, destination-port carton re-sorting ($45–$65 USD per labor hour) and retailer chargebacks. Each one maps to verifiable financial evidence and a party to recover from.
3. **Build a controlled evidence chain**: PPM minutes, sealed-sample tags and third-party test reports all got version control, access control, audit logs and sample chain-of-custody records, so the responsible party was decided on verified facts.
4. **Assign liability across functions before claiming**: a responsibility matrix first separates supplier-caused, brand-caused, shared responsibility and force majeure, and confirms direct losses, foreseeable indirect losses and the liability split. Deductions from invoices or deposits need a basis in the purchase contract or a supplementary agreement and approval by Purchasing, Finance and, where needed, Legal; QA doesn't decide unilaterally. When a factory refuses a claim, the evidence chain goes to Legal, which starts arbitration and freezes purchase allocation.
5. **Balance the relationship**: the approach was 'persuade with facts, stepped deductions, technical support'. Factories that actively cooperated on 8D corrections could offset through rework labor or installment deductions, with part of the indirect losses waived.
6. **Cut failures at the source**: corrective actions on the top five Pareto items, plus digital COPQ monitoring."

### Result
"After 12 months, COPQ (before recovery) fell from $2,100,000 a year to $1,350,000, down $750,000 (−36%). Per thousand units shipped, it fell from about $85.7 to about $53.6, a similar drop of about 38%, which rules out the effect of volume changes. Recovery on confirmed claims rose from 28% to 94.2%, and from about 21% to about 82% on a basis that includes disputed amounts. Quality-caused air freight fell from about $410,000 to about $74,000, down 82%. The company's net loss fell from about $1.82M to about $0.79M, about $1.03M less, with about $0.75M from fewer failures and about $0.28M from better recovery. I'll raise the costs and limits myself: recovery only shifts cost to the responsible party and isn't a drop in total supply-chain cost; about $180,000 a year of new prevention and appraisal spend comes off, leaving an annual net benefit of about $0.85M; about $90,000 was still in dispute at period end; part of the indirect losses was waived for factories that cooperated on corrections, and the case doesn't record how much; and COPQ itself is still $1,350,000 a year."

## 4. Follow-up questions and answer points

### 1. "Recovery reached 94.2%. Did you move the hard-to-collect amounts out of the denominator?"
- The denominator is defined as "claims whose responsibility is confirmed and that are due", and amounts in dispute, not yet due, or brand-liable aren't in it.
- Precisely because that gap exists, the amount in dispute (about $90,000 at period end) and its aging are reported alongside.
- There's also a comparison basis including disputed amounts: about 21% before ($0.28M / $1.35M) and about 82% after ($0.565M / $0.69M). Both bases improved clearly.

### 2. "There was no responsibility-assignment mechanism before. How was the 28% calculated?"
- Early in the rollout, QA and Finance went back through every claim from the previous 12 months and assigned responsibility under the new matrix.
- Claims retrospectively confirmed as supplier-liable and due were about $1.0M, with about $0.28M recovered; about $0.35M was still in dispute at the time of the review, mostly aged over 180 days, and wasn't in the denominator.
- Be clear that this is a retrospective basis, not a figure tracked in real time that year.

### 3. "Could COPQ have fallen just because volume or category mix changed?"
- Shipments in the 12 months before and after were about 24.5 million and 25.2 million units (+2.9%), so volume actually rose slightly.
- Per thousand units shipped, COPQ fell from about $85.7 to about $53.6, a similar drop of about 38%.
- Each category's share of shipments differed by no more than 2 percentage points before and after, so the mix barely changed.

### 4. "You reported $1.03M to the CFO. Can all of it count as quality's achievement?"
- You can't lump it together. About $0.75M is fewer failures themselves, from corrective actions on the top five Pareto items; about $0.28M is better recovery, which is only a cost transfer.
- The new prevention and appraisal spend of about $180,000 / year is listed separately, and after deducting it the annual net benefit is about $0.85M.
- Total cost of quality and COPQ are reported separately, and prevention and appraisal spend isn't treated as a 'poor-quality loss'.

### 5. "With recovery this aggressive, won't suppliers price it back into FOB, or will relationships sour?"
- Sourcing tracked same-category FOB over the same period, with no abnormal increase in the observation period.
- Factories that cooperated on corrections got 'technical support + installment deductions' first, with rework labor or installment deductions allowed and part of the indirect losses waived.
- Only those that refused claims went down the route of evidence handover, legal arbitration and frozen purchase allocation.

### 6. "When QA finds a supplier liable, can it deduct from the invoice directly?"
- No. Deducting from unpaid invoices or deposits needs a basis in the purchase contract or a supplementary agreement and approval by Purchasing, Finance and, where needed, Legal.
- Disputes follow the negotiation, arbitration or litigation route agreed in the contract. QA produces the 8D, the liability determination and the COPQ loss assessment, and submits a claim request, while the formal claim letter goes out from Purchasing and Finance.

### 7. "The supplier says 'the sample was approved' or 'the spec sheet wasn't clear'. How do you respond?"
- First the responsibility matrix separates supplier-caused, brand-caused, shared responsibility and force majeure, and the brand-caused part isn't claimed from the supplier.
- The evidence comes from the controlled evidence chain: signed PPM minutes, sealed-sample tags and raw test data, with version control, audit logs and sample chain-of-custody records, so liability is decided on verified facts.

## 5. Common mistakes

- **Calling recovery a cost reduction**: the $0.28M from better recovery only shifts cost to the responsible party, and total supply-chain cost doesn't fall because of it, so talk about it separately from the $0.75M in fewer failures.
- **Counting prevention and appraisal spend in COPQ**: in this case COPQ covers only internal and external failure; the scope of COPQ is defined uniformly by Finance, and the basis has to stay the same from period to period.
- **Reporting only 94.2% without the denominator**: also give the denominator definition, the about $90,000 in dispute at period end, and the basis including disputes going from about 21% to about 82%.
- **Saying QA can deduct unilaterally**: deductions rest on the purchase contract or a supplementary agreement and need approval by Purchasing, Finance and, where needed, Legal. It isn't QA's power, and it isn't a regulatory requirement.
- **Talking only about the net loss reduction, not the new spend**: about $180,000 a year of prevention and appraisal spend has to come off, so the annual net benefit is about $0.85M, not $1.03M.

## 6. Debrief: if I did it again

- The 28% before the rollout was calculated retrospectively, so the baseline isn't as solid as real-time data; the responsibility matrix and evidence collection should have been set up earlier, and the about $0.35M of disputed claims in the review, mostly aged over 180 days, shows that liability needs to be assigned early.
- Part of the indirect losses was waived for factories that cooperated on corrections, and the case doesn't record the amount; waivers should be tracked separately so the cost of the partnership can be stated clearly to the CFO.
- FOB showed no abnormal increase only within the observation period, and whether claim costs get priced back needs long-term tracking; the observation-period conclusion can't be treated as final.
