## 1. Background and business pain points (executive summary)

In many multinational apparel and home-textile companies, quality problems stay at the level of "technical defects", with no **direct link to financial data (the P&L)**:
- **Pain point 1: quality losses are a muddle**: rework labor, air freight differences, fabric scrap, overseas carton re-sorting and complaint penalties are scattered across production, logistics and merchandising, with no unified **COPQ (cost of poor quality)** database;
- **Pain point 2: endless disputes over claims (low claim recovery rate)**: after a bulk quality incident, suppliers deflect responsibility with "the spec sheet wasn't clear", "the sample was approved" or "the delivery date was too tight"; the historical actual claim recovery rate was only **28%**, and the company silently absorbed about $2 million a year in hidden losses;
- **Transformation goal**:
  The QA lead, with Finance and Purchasing, uses PAF as the framework for total cost of quality, puts internal and external failure costs on a single COPQ basis, and builds a cross-border mechanism for assigning responsibility and recovering claims, raising quality management to the level of the P&L. The goals are to cut failure cost by more than 30% and raise recovery on confirmed claims above 90%.

---

## 2. Building the classic PAF financial model of COPQ for apparel and textiles

```mermaid
graph TD
    COQ[Total cost of quality / PAF] --> Prevention[1. Prevention cost<br>DFQ / training / system certification / audits]
    COQ --> Appraisal[2. Appraisal cost<br>third-party testing fees / fabric and goods inspection fees / lab equipment]
    COQ --> InternalFail[3. Internal failure cost<br>cut-part scrap / sewing rework labor / dye-lot reprocessing]
    COQ --> ExternalFail[4. External failure cost<br>complaint compensation / port returns / air-freighted replenishment / destruction]

    InternalFail --> BadCOPQ[⚠️ Core reduction target: cost of poor quality COPQ]
    ExternalFail --> BadCOPQ
```

> **Basis**: in PAF, prevention, appraisal, internal failure and external failure together make up the total cost of quality. This case defines COPQ as internal failure cost plus external failure cost; if a company includes other opportunity losses in COPQ, Finance must define them uniformly and keep the same basis in every period, and prevention and appraisal spend must never be treated as "poor-quality losses".

### COPQ accounting detail and responsibility table

| Failure type | Loss category | Calculation and financial evidence | Party recovered from |
| :--- | :--- | :--- | :--- |
| **Internal** | **Fabric/trim defect scrap** | Yards scrapped × purchase unit price + freight already incurred (IQC nonconformance scrap note) | Weaving/dye mill / trim supplier |
| **Internal** | **Sewing/finishing rework labor** | Rework headcount × rework hours × standard hourly rate | Garment sewing factory |
| **Internal** | **Second-round testing and re-inspection fees** | Third-party lab invoices for retesting, allocated per the contract and the confirmed liability split | Responsible supplier / brand / shared |
| **External** | **Air freight difference after an ocean delay** | (Actual air freight − planned ocean freight) × quality liability share (logistics statement) | Factory/dye mill that caused the delay |
| **External** | **Carton re-sorting labor in a US bonded zone/destination port** | Invoices from a local US third-party rework company ($45–$65 per labor hour) | Factory involved |
| **External** | **Retailer refunds and non-compliance penalties (chargebacks)** | Buyer debit memo / chargeback notice | Responsible supplier |

---

## 3. "Drill-through" responsibility assignment and closed-loop claims for cross-border quality incidents

```mermaid
sequenceDiagram
    autonumber
    participant Factory as Responsible supplier (mill / factory)
    participant QA as Quality director / QA team
    participant Sourcing_Fin as Purchasing & Finance
    participant Legal as Brand Legal

    QA->>QA: Issue the 8D report and characterize responsibility with 5-Why
    QA->>QA: Collect financial evidence and calculate the COPQ loss assessment
    QA->>Sourcing_Fin: Submit a quality accountability and claim request
    Sourcing_Fin->>Factory: Send a formal claim letter proposing the deduction or payment plan agreed in the contract
    alt Factory accepts the claim
        Factory->>Sourcing_Fin: Sign a compensation agreement; deduction or payment executed per contract and Finance approval
    else Factory disputes the claim
        QA->>Legal: Hand over the sealed-sample evidence chain, raw test data and signed PPM minutes
        Legal->>Factory: Start legal arbitration and freeze purchase allocation
    end
```

Before any claim, a cross-functional responsibility matrix must separate **supplier-caused, brand-caused, shared responsibility and force majeure**, and confirm direct losses, foreseeable indirect losses and the liability split. Deducting from unpaid invoices or deposits cannot be decided by QA alone; it needs a basis in the purchase contract or a supplementary agreement and approval by Purchasing, Finance and, where needed, Legal; disputes follow the negotiation, arbitration or litigation route agreed in the contract.

---

## 4. Business and management results (business ROI)

After 12 months of system-wide rollout and digital COPQ monitoring:
- **Failure cost (COPQ, before recovery)**: on a single basis, from **$2,100,000 per year** before to **$1,350,000 per year**, down **$750,000 (−36%)**. This is a reduction in quality failures themselves, from corrective actions on the top five Pareto items. Volume and mix correction: shipments in the 12 months before and after were about 24.5 million and 25.2 million units (+2.9%); per thousand units shipped, COPQ fell from about $85.7 to about $53.6, a similar drop of about 38%; each category's share of shipments differed by no more than 2 percentage points.
- **Net loss to the company after recovery**: before, confirmed supplier-liable claims were about $1.0M with 28% recovered, a net loss of about $1.82M; after, confirmed supplier-liable claims were about $0.60M with 94.2% recovered, a net loss of about $0.79M. Net loss fell by about **$1.03M**, of which about $0.75M came from fewer failures and about $0.28M from better recovery.
- **Note**: recovery shifts cost to the responsible party; it is not a reduction in total supply-chain cost. To stop suppliers pricing claim costs back into FOB, Sourcing tracked same-category FOB over the same period (no abnormal increase in the observation period), and favored "technical support + installment deductions" for factories that cooperated with corrections. The new prevention and appraisal spend (about $180,000 per year) is reported separately; after deducting it, the company's annual net benefit is about **$0.85M**.
- **Supplier claim recovery rate**: with "claims whose responsibility is confirmed and that are due" as the denominator, from **28% to 94.2%**; amounts in dispute, not yet due, or brand-liable are excluded from that denominator, so the amount in dispute (about $90,000 at period end) and its aging are reported alongside, to prevent "improving" the rate by moving hard-to-collect amounts out of the denominator.
  - **Where the "before" denominator came from**: there was no responsibility-assignment mechanism before, so the 28% was calculated early in the rollout by QA and Finance retrospectively assigning every claim from the previous 12 months under the new responsibility matrix: claims retrospectively confirmed as supplier-liable and due were about $1.0M, with about $0.28M recovered; about $0.35M was still in dispute at the time of the review (mostly aged over 180 days) and was excluded from the denominator.
  - **Comparison basis including disputed amounts**: counting disputed amounts in the denominator too, the rate was about 21% before ($0.28M / $1.35M) and about 82% after ($0.565M / $0.69M). Both bases show clear improvement, so it did not come from moving amounts out of the denominator;
- **Air freight difference**: expedited air freight caused by quality fell from about $410,000 per year to about $74,000 per year, down **82%**.

---

## 5. Interview STAR Talking Points

> **Interviewer**: "As a quality director, how do you report the value of quality to the CEO or CFO? How do you balance large quality claims with supplier relationships?"

### Answer
- **Situation**: "The company had large hidden quality losses every year from fabric defects, garment rework and air-freighted replenishment (over $2 million a year), but the financial statements couldn't capture them accurately, the claim recovery rate was under 30%, and suppliers constantly disputed responsibility."
- **Task**: "I led a group-level COPQ accounting and recovery system that translated quality data into the language of finance; the goals were to cut failure cost by more than 30% and raise recovery on confirmed claims above 90%."
- **Action**:
  1. **Built PAF accounting detail**: with Finance, set clear standard hourly rates and formulas for scrap and air freight differences, turned losses into auditable financial evidence, and reported total cost of quality and COPQ separately;
  2. **Built a controlled, closed-loop evidence chain**: from PPM minutes and sealed-sample tags to third-party test reports, with version control, access control, audit logs and sample chain-of-custody records, so responsibility was decided on verified facts;
  3. **Balanced the negotiation**: used a strategy of 'persuade with facts, stepped deductions, technical support'. Good factories that actively cooperated with 8D corrections could offset part of the indirect losses through rework labor or installment deductions, pushing them to improve process capability at the source.
- **Result**: "Failure cost itself fell from $2.1 million to $1.35 million, down 36%; recovery on confirmed claims rose from 28% to 94.2% (from about 21% to about 82% including disputed amounts), and the company's net loss fell by about $1.03 million in total; after deducting about $180,000 a year of new prevention and appraisal spend, the annual net benefit was about $0.85 million. When reporting to the CFO I listed 'losses reduced' and 'claims recovered' separately, because the latter is only a cost transfer; I also tracked FOB over the same period to confirm suppliers had not priced the claim costs back in."
