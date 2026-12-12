## 1. Background

- **Product**: men's heavyweight vintage destroyed tapered jeans
- **Customer**: a US youth denim fashion brand
- **Fabric**: 13.5 oz, 100% cotton ring-spun right-hand twill denim, rope-dyed indigo
- **Wash process**: enzyme stone wash + local potassium permanganate spray (PP spray) + ozone fading + sodium bisulfite neutralization
- **Parties**: QA (lead), wash-house engineer, fabric team, Sourcing, third-party lab
- **Order**: 60,000 pcs, FOB $28, goods value $1,680,000
- **Problem**: after the goods arrived at the US DC, the customer's third-party lab failed them at receiving:
  1. **Tear strength** (ASTM D1424): knee destruction area **1.3 lbf** (customer requires ≥ 2.0 lbf in destruction areas), body **3.0 lbf** (requires ≥ 3.5 lbf); during try-on the edges of the destroyed holes tore at the slightest pull;
  2. **Odor**: a distinct sulfur/acid smell on opening the bag, rated **3.5** under the customer's sensory procedure (3 trained assessors, 0–4 scale), against a requirement of ≤ 2;
  3. **pH** (AATCC 81): **4.2**, customer spec 5.5–7.5 (a customer release standard, not a US legal limit);
  4. **Wet crocking** (AATCC 8): **grade 1.5**, customer requires ≥ 2.0 (the relaxed requirement common for indigo denim).

---

## 2. 8D process

```mermaid
flowchart TD
    D1[D1: Wash chemistry and QA team] --> D2[D2: Quantify: tear / pH / odor / wet crocking]
    D2 --> D3[D3: DC hold + wash-house line stop + disposition decision]
    D3 --> D4[D4: Root cause: PP + ozone + stone wash oxidation combined / insufficient rinsing after neutralization]
    D4 --> D5[D5: Laser replaces most PP + controlled neutralization and rinsing + wet crocking improvement]
    D5 --> D6[D6: New process on 40,000 pcs verified load by load]
    D6 --> D7[D7: Wash chemicals and pH release-at-unload SOP]
```

### D2: Data

| Item | Method | Customer requirement | Receiving result | Severity |
| :--- | :--- | :--- | :--- | :---: |
| Tear strength (destruction area) | ASTM D1424 | ≥ 2.0 lbf | **1.3 lbf** | S = 8 |
| Tear strength (body, weft) | ASTM D1424 | ≥ 3.5 lbf | **3.0 lbf** | S = 7 |
| pH | AATCC 81 | 5.5–7.5 | **4.2** | S = 7 |
| Odor | Customer sensory procedure (0–4 scale) | ≤ 2 | **3.5** | S = 7 |
| Wet crocking | AATCC 8 | ≥ grade 2.0 | **Grade 1.5** | S = 6 |

### D3: Containment and Disposition
1. **Hold**: the DC held all 60,000 pcs; the wash house stopped using this process, and all POs in the wash were suspended.
2. **Retest by wash lot**: under the original process a "wash lot" was defined by PO and color, about 7,500 pcs each (several wash loads); all 8 wash lots were tested: destruction-area tear 1.1–1.6 lbf, body 2.8–3.2 lbf; **every lot failed**.
3. **Why rework is not possible**: pH and odor can be improved by rewashing, but the drop in tear strength is oxidative degradation of the cellulose and **cannot be restored by rework**. Rewashing in the US would not fix the strength problem either.
4. **Disposition**: the customer rejected the 60,000 pcs and deducted payment under the contract; the goods had brand identification removed and were recycled for fiber under third-party supervision, with a disposal certificate. The customer set the replacement order at 40,000 pcs, arriving at the US DC about 9 weeks after the customer confirmed it. Replacement fabric came from the mill's stock: the same 13.5 oz denim is a year-round fabric for the brand, the mill keeps about 70,000 yards on hand, and the replacement needed about 60,000 yards, so no re-spinning, dyeing or weaving was required. Schedule: week 1, allocate and retest fabric and verify the laser window and tear strength on fabric swatches; weeks 2–4, cut and sew; weeks 4–5, wash with the new process and test lot by lot; weeks 6–9, ocean freight, customs clearance and DC receipt.
5. **Loss**: rejected goods value $1,680,000 (at FOB) + disposal and logistics about $60,000 (actual spend), a total of about $1,740,000 (actual cost basis); under the contract it is borne by the garment supplier responsible for washing and deducted from later payments in 4 installments (approved by Sourcing, Finance and Legal).

### D4: Root Cause Analysis

#### 1. Why are both the destruction areas and the body brittle? (several oxidizing steps combined)
- **Potassium permanganate**: the PP spray concentration reached 5.5% (process card 2.5%), with a long contact time. While oxidizing the indigo, permanganate also oxidizes cellulose to oxycellulose (more carbonyl and carboxyl groups), lowering the degree of polymerization.
- **Ozone**: ozone fading also oxidizes cellulose in the wet state; this lot's ozone time was 40% longer than the process card, to compensate for uneven PP.
- **Heavy stone washing**: adds mechanical damage to fibers already weakened by oxidation; the destruction areas were already abraded thin, so they dropped the most.
- **Verification**: the same fabric was processed in three groups: stone wash only; stone wash + PP; stone wash + PP + ozone, with PP concentration and ozone time at the actual bulk parameters (5.5%, process-card time +40%). Body tear was 4.6, 3.8 and 3.0 lbf respectively, a cumulative effect matching the bulk results.
- **Control group (process-card parameters)**: stone wash + PP 2.5% + process-card ozone time gave body tear 3.9 lbf and destruction-area tear 2.2 lbf, both meeting requirements. So the main cause was the wash house's overdosing of PP and extended ozone; but the process card itself had little margin (the destruction area was only 0.2 lbf above the requirement), so the corrective action replaced most PP with laser. The responsibility finding stands: production to the process card would have met the requirements, and the overdosing was an unauthorized change by the wash house.

#### 2. Why is the pH low and why the odor?
- Residue after PP treatment (manganese dioxide) is **reduced and removed with sodium bisulfite under acidic conditions**, which itself introduces acidity and sulfite.
- The wash house cut neutralization from 20 minutes to 8 and followed it with only one cold rinse, without thorough rinsing or pH adjustment in the final bath.
- Residual sulfite and acidic substances produced an irritating sulfurous/acidic odor in sealed packaging during hot ocean transit. Smell alone cannot identify SO₂ or H₂S; in this case residual sulfite testing and headspace GC-MS confirmed sulfur-containing volatiles.

#### 3. Why is wet crocking poor?
- After heavy washing, a lot of loose indigo and abraded fiber dust remained on the surface, and the final rinsing was insufficient; indigo denim already has low wet crocking, and poor rinsing pulled the grade down further.

#### 4. System cause
- Wash recipe parameters (PP concentration, ozone time, neutralization time) were not controlled; the wash house increased them on its own to get the look, without telling the customer and without a pre-shipment tear test.

### D5: Permanent corrective actions
1. **Less chemical oxidation**: most whiskers and hand-sanding effects done by laser instead (laser develops the look by ablating surface indigo, which also causes local carbonization and strength loss, so laser energy and pattern density are also set by tear testing); the remaining PP spray is locked at ≤ 2.5%, with spray amount controlled by weighing.
2. **Ozone**: time and concentration locked to the process card, with parameters recorded by the machine for every load.
3. **Neutralization and rinsing**: PP residue is now reduced and removed with hydrogen peroxide under weakly acidic conditions (here hydrogen peroxide acts as a reducer of manganese dioxide; dosage and temperature must be controlled, as excess further damages the fiber); followed by two hot rinses, with the final bath adjusted to pH 6–7 with a mild alkali/buffer, and test strips confirming no residual peroxide or sulfite.
4. **Wet crocking**: an added soaping to remove loose dye, and a softener chosen that does not reduce wet crocking.
5. **Enzyme wash**: neutral cellulase at 45 °C, with a maximum treatment time set from tear testing.

### D6: Verification (new process, 40,000 pcs, controlled load by load)
- pH measured on every load at unloading; tear and wet crocking tested on every wash lot.
- Results: destruction-area tear **2.6–3.0 lbf**, body **4.2–4.6 lbf**; pH **6.3–6.9** (mean 6.6); odor **≤ 1**; wet crocking **grade 2.0–2.5**.
- Capability assessment: for traceability, the new process redefined a "wash lot" as 10 consecutive loads of the same shift and recipe (about 1,300 pcs), giving 30 wash lots for the 40,000 pcs. pH is continuous data: the pH meter's measurement system %GRR was 6%; with 2 unload readings per wash lot as a subgroup, 30 subgroups, the process was stable with mean 6.6 and Cpk = **1.9**. Tear is a destructive test with limited samples, so no Cpk is calculated; release is first on "every lot passes + minimum value".
- 12 weeks after the replacement reached stores, the verified quality return rate (all quality reasons) was **0.7%**, of which tear- and odor-related returns were 0.4%.

### D7: Standardization
1. Issued the "Denim Wash Chemicals and pH/Odor Control SOP" (SOP-WASH-028): PP concentration, ozone time, and neutralization and rinsing steps are controlled parameters, and changes go through an ECN.
2. pH checked on every load at unloading by test strip plus pH meter; tear and wet crocking tested on every wash lot, with packing only after a pass.
3. A 24 h sealed-bag odor assessment on samples before packing.

---

## 3. Interview STAR Talking Points

- **Situation**: "60,000 vintage jeans were sampled on arrival at the US DC: tear strength in the destroyed areas was only 1.3 lbf, pH was 4.2, and there was a distinct sulfur smell."
- **Task**: "I had to decide whether the goods could be saved, find the root cause, and get the replacement order delivered safely."
- **Action**: "I first retested by wash lot and confirmed every lot failed on strength; the fiber had been oxidatively degraded and rework couldn't bring it back, so I persuaded the customer and supplier to reject and recycle under the contract rather than do a pointless rewash. Then three comparison groups showed the cause was permanganate, ozone and heavy stone washing combined, with the pH and odor coming from insufficient rinsing after neutralization. To correct it, we moved most hand-sanding effects to laser, locked the PP and ozone parameters, rebuilt the neutralization and rinsing steps, and measured pH on every load."
- **Result**: "On the 40,000-piece replacement, destruction-area tear was 2.6–3.0 lbf, pH stable around 6.6 and odor ≤ 1; 12 weeks after launch the quality return rate was 0.7%, of which tear- and odor-related returns were 0.4%. The first lot's loss of about $1,740,000 (rejected goods value $1,680,000 plus $60,000 in disposal and logistics) was borne by the supplier in installments under the contract."
