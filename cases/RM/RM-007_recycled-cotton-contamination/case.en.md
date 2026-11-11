## 1. Background and Pre-Production Risk

An American casual brand planned to launch a "Recycled Series" T-shirt, using a 50% post-consumer recycled cotton / 50% virgin cotton ring-spun blended single jersey knit fabric at 180 GSM. The bulk plan called for 35 metric tons of fabric, corresponding to approximately 160,000 T-shirts.

During the fabric development stage, the first development sample (approximately 500 m of fabric) was inspected under a light box and the following issues were found:
1. **Foreign-colored fiber specks**: Blue, red, and black fiber fragments scattered across the white greige fabric, approximately 3–8 occurrences per meter; some foreign-colored specks remained visible after piece dyeing (especially in light colors);
2. **Hard contaminants**: Occasional 1–3 mm hard particles embedded in the fabric surface with a foreign-body feel upon touch, preliminarily identified as button fragments or plastic residue;
3. **Metal wire**: 2 instances of metal wire detected in 500 m (approximately 5 mm in length), originating from metal zipper teeth or metal-core sewing thread in the waste garments;
4. **Four-point system score**: **42 points/100 yards** (customer limit: <= **28 points/100 yards**);
5. **Lint shedding**: Cumulative lint shedding rate after 3 washes was **4.8%** (customer requirement: <= **3.0%**); hand feel was rough and stiff.

The fabric qualification review determined: **not approved**, bulk order placed on hold.

---

## 2. Risk Definition and Stratification

Stratified traceability was performed on the recycled cotton raw material and blended yarn:

| Layer | Inspection Content | Result |
| :--- | :--- | :--- |
| Recycled cotton Lot A (sourced from dark-colored waste garments) | Foreign-colored fiber ratio, short fiber rate, contaminants | Foreign-colored fiber approximately 1.2% (target < 0.3%); short fiber rate 38% (virgin cotton approximately 15%); button fragments 3 pieces/kg |
| Recycled cotton Lot B (sourced from white/light-colored waste garments) | Same as above | Foreign-colored fiber approximately 0.4%; short fiber rate 32%; fewer contaminants |
| Virgin cotton control | Same as above | Foreign-colored fiber < 0.05%; short fiber rate 14%; no contaminants |
| Blended yarn evenness | USTER evenness CVm% | Blended yarn 18.2% (all-virgin cotton yarn 12.5%, customer target <= 14%) |

**Conclusion**: Contaminants primarily originated from recycled cotton Lot A (dark-colored source); the high short fiber rate is an inherent characteristic of recycled cotton (mechanical opening cuts fibers); yarn unevenness was driven by the short fiber rate.

---

## 3. Root Cause Analysis

```mermaid
flowchart TD
    R1[Yarn defects and contaminants] --> C1[Foreign-colored fibers]
    R1 --> C2[Hard contaminants]
    R1 --> C3[Metal wire]
    R1 --> C4[Yarn unevenness and lint shedding]
    C1 --> D1[Fibers from opened dark-colored waste garments mixed in]
    C2 --> D2[Buttons, pulls, and other hardware not removed before opening]
    C3 --> D3[Metal zipper teeth and metal-core sewing thread not detected]
    C4 --> D4[Mechanical opening cuts fibers → high short fiber rate → poor spinning cohesion]
```

1. **Foreign-colored fibers**: Post-collection waste garments were sorted only by broad color categories (dark/light/white), not by fiber content; dark-colored polyester and acrylic fibers mixed into the cotton became short fiber specks after opening and could not be fully removed during subsequent carding.
2. **Hard contaminants**: Buttons, pulls, snaps, and other hardware from recovered garments should have been removed during the pre-processing step (cutting and removal) before opening, but this recycled cotton supplier's pre-processing line lacked automatic optical sorting and relied on manual inspection — resulting in a high miss rate.
3. **Metal wire**: The opening line had no inline metal detector; metal-core sewing thread and zipper teeth fragments entered the opening machine directly.
4. **Short fiber rate and lint shedding**: Mechanical opening inherently cuts fibers — this is an intrinsic characteristic of recycled cotton that cannot be entirely eliminated. However, this supplier performed only a single opening pass (blade-type) without a second refining pass (sawtooth-type) to reduce the proportion of ultra-short fibers. The high short fiber rate resulted in poor fiber cohesion during spinning, yarn unevenness, excessive yarn hairiness, and severe lint shedding from the finished fabric.

---

## 4. Pre-Production Corrective Actions and Verification

### 4.1 Requirements for the Recycled Cotton Supplier

1. **Pre-processing**: Add automatic optical sorting (near-infrared NIR fiber identification to remove non-cotton fibers and hard contaminants); manual sorting serves as a supplement, not the sole method.
2. **Metal detection**: Install an inline metal detector at the opening line exit (sensitivity <= 1.5 mm ferrous, <= 2.0 mm non-ferrous metal); detection triggers line stop and removal.
3. **Secondary refining opening**: Add a sawtooth-type refining opening after the initial opening pass to reduce the proportion of ultra-short fibers.
4. **Tightened incoming inspection**:
   - Foreign-colored fiber ratio <= 0.3% (visual counting method, 5 samples of 10 g each per lot);
   - Short fiber rate (< 12.7 mm) <= 25% (HVI test);
   - Metal contaminants: each lot passed through metal detector, detection triggers rejection;
   - Hard contaminants: 1 kg sample per lot manually inspected, > 0 pieces/kg triggers rejection.

### 4.2 Spinning Process Adjustments

- The recycled-to-virgin cotton blend ratio was adjusted from 50:50 to 40:60 (recycled cotton reduced to 40%) to improve yarn evenness and fiber cohesion. Fiber content labels are marked per actual composition (16 CFR 303), and the recycled content claim per FTC Green Guides (16 CFR 260) reads "40% recycled cotton" as stated, rather than a generic "recycled series."
- An additional combing pass was added after carding (to remove short fibers and residual contaminants); although the sliver yield decreased by approximately 8%, yarn quality improved.

### 4.3 Verification

Two improved lots of recycled cotton (2 metric tons each) were processed through the new spinning, knitting, and dyeing procedures for verification:

| Item | Before Improvement | After Improvement | Customer Requirement |
| :--- | :--- | :--- | :--- |
| Four-point system defects | **42** points/100 yards | **18** points/100 yards | <= 28 |
| Lint shedding rate | **4.8%** | **2.1%** | <= 3.0% |
| Yarn evenness CVm% | 18.2% | 13.8% | <= 14% |
| Foreign-colored fibers | 1.2% (Lot A) | 0.18% | <= 0.3% |
| Metal contaminants | 2 instances/500 m | 0 instances/2,000 m | 0 |

Four-point system defects dropped from 42 to **18 points/100 yards**, lint shedding rate from 4.8% to **2.1%**, both meeting customer requirements.

### 4.4 Timeline and Cost

- Supplier opening line retrofitting (adding optical sorting and metal detector) took approximately 6 weeks; secondary opening equipment was already available from the supplier and required approximately 2 weeks for commissioning.
- Spinning, knitting, and dyeing of two verification lots took approximately 3 weeks.
- Bulk fabric ordering was delayed approximately 10 weeks compared to the original plan.
- Recycled cotton unit cost increased approximately 15% (approximately +$0.30/kg) due to additional sorting and refining opening; the 40:60 blend ratio yarn cost was approximately $0.10/kg lower than 50:50 (virgin cotton is cheaper), largely offsetting each other. The additional combing yield loss was absorbed by the spinning mill in their pricing.

---

## 5. Pre-Production Gate Formalization

1. Fabric qualification for recycled cotton fabrics must include four-point system score, lint shedding rate, yarn evenness CVm%, foreign-colored fiber ratio, and metal detection records.
2. Recycled cotton supplier qualification now requires on-site inspection of the opening line (optical sorting, metal detector, secondary refining opening); suppliers lacking these are not included on the approved supplier list.
3. Recycled content claims and fiber content labels are finalized only after review by compliance personnel per FTC Green Guides and 16 CFR 303.

---

## 6. Interview STAR Script

> **Interviewer question**: "What quality challenges have you encountered in sustainable materials sourcing?"

- **Situation**: "The brand was launching a recycled series T-shirt; the 50/50 recycled cotton blend fabric sample scored 42 points/100 yards on the four-point system (limit 28), lint shedding rate at 4.8% (limit 3.0%), and had metal wire and button fragment hard contaminants."
- **Task**: "I was responsible for fabric qualification and needed to find a production-viable quality window within the inherent limitations of recycled raw materials."
- **Action**:
  1. Stratified traceability revealed that dark-sourced recycled cotton had 1.2% foreign-colored fiber content and 38% short fiber rate, and the supplier's opening line lacked optical sorting and metal detection;
  2. Required the supplier to add NIR optical sorting, inline metal detection, and secondary refining opening, and tightened incoming inspection standards;
  3. Adjusted the blend ratio from 50:50 to 40:60, added a combing pass to remove short fibers, and updated the recycled content claim to the actual 40%.
- **Result**: "Defects dropped to 18 points/100 yards, lint shedding to 2.1%, metal contaminants to zero. The cost was a bulk order delay of approximately 10 weeks, and the recycled content ratio was reduced from 50% to 40% — the marketing claim was adjusted, but product quality was reliable."
