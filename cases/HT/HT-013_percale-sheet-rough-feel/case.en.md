## 1. Background and problem

An organic cotton percale sheet set (200TC plain weave) from a US DTC home textile brand holds an overall rating of 4.51 on its e-commerce channel (7,046 reviews), making it a high-rated best seller. Text clustering of low-score reviews, however, found about 34 reviews complaining of **rough / scratchy / stiff hand feel**, a significant share of the 1–2 star reviews. Consumers described it as:

- "Feels like sandpaper, all crinkled"
- "Not soft at all, stiff as a board, has to be ironed before use"
- "Very scratchy, poor quality"
- "Still rough after several washes"
- "Rough, nothing like hotel-quality bedding"

Percale is known for a crisp, cool hand (compared with silky sateen), but the complaints went well beyond the normal "percale feels a bit crisp" range, and some consumers said it "did not improve after washing", pointing to both a process problem and a product communication problem.

**Touch complaint rate**: 0.48% (touch-related negative reviews / total reviews in the same period; 10 of 2,080 reviews in the 16 weeks before improvement, and the lifetime total of 34 / 7,046 is also about 0.48%), high for the category.

---

## 2. Root cause analysis

### 2.1 Complaint text Pareto

| Complaint keyword | Count | Share |
| :--- | :---: | :---: |
| rough | 14 | 41% |
| stiff | 9 | 26% |
| scratchy/itchy | 7 | 21% |
| sandpaper | 4 | 12% |

### 2.2 5-Why analysis

1. **Why do consumers find it rough?** → The fabric surface has a lot of hairiness with protruding fiber ends, and its stiffness exceeds consumer expectations
2. **Why is there so much surface hairiness?** → Desizing in pretreatment was incomplete, and residual size stiffened the yarn; there was also no bio-polishing step to remove surface hairiness
3. **Why was desizing incomplete?** → The supplier used a standard desizing process and did not optimize enzymatic desizing temperature and time for organic cotton (size adheres more strongly)
4. **Why does washing not help?** → Residual size dissolves slowly in cold home washing; it takes 5–8 hot washes to soften noticeably
5. **Why is the gap between expectation and reality so large?** → The product page said "crisp and cool" but did not explain percale's break-in behavior, so consumers expected softness out of the box

### 2.3 Root cause summary

| Root cause | Area | Impact |
| :--- | :--- | :--- |
| Incomplete desizing, high residual size | Dyeing and finishing pretreatment | New product feels stiff and improves slowly over repeated washing |
| No bio-polishing (cellulase) step | Dyeing and finishing, after-finish | Yarn surface hairiness not removed, rough touch |
| Product page sets no break-in expectation | E-commerce operations | Consumers expect softness out of the box, but it takes several washes |

---

## 3. Improvement actions (PDCA)

### Plan

1. Optimize desizing: adjust the enzymatic desizing recipe for organic cotton (amylase concentration +30%, temperature raised from 60°C to 70°C, dwell time extended from 30 to 45 minutes), targeting residual size < 0.5%
2. Add a cellulase bio-polishing step: after dyeing and before heat setting, add a cellulase treatment (acid cellulase 2–3% owf, 50°C, 40 min) to remove surface hairiness and improve softness
3. Add percale characteristics and care guidance to the product page

### Do

- Tune desizing parameters jointly with the fabric supplier and verify on a small lot (500 m)
- After bio-polishing, quantify softness on a Handle-O-Meter (an internal modified method referencing AATCC TM 202; the standard outputs an RHV value, which this case converts to a 1–5 subjective rating)
- Add to the product page: "Percale is known for its crisp, cool feel, and a slightly crisp hand out of the box is normal. It softens gradually over 3–5 washes; we recommend washing once before first use."

### Check

- Handle-O-Meter softness score rose from 2.5 before improvement to 4.0 (5-point scale), above the 3.5 target
- Small-lot consumer blind test (n=30): the share rating the improved fabric "soft" rose from 23% to 72%
- After the product page update, "feels stiff" inquiries to customer service fell by about 40%
- Strength side-effect check: after bio-polishing, fabric tear strength fell from 18.5 N to 16.8 N (about 9% lower), still above the customer sheet specification's tear strength minimum of 8.0 N (tested to ASTM D1424) and within the safety margin; burst strength (tested to ASTM D3786) fell from 285 kPa to 262 kPa (about 8% lower). The customer specification sets no burst limit; burst is an internal reference item, and the drop is within the 10% allowed for internal process changes. The cellulase conditions (2–3% owf, 50°C, 40 min) are a mild treatment, so strength loss is controlled.

### Act

- The new desizing plus bio-polishing process is written into the fabric purchase specification and run by the supplier in bulk
- Every bulk fabric lot is tested on the Handle-O-Meter before leaving the mill, and lots scoring below 3.5 are not released; in addition, one lot per quarter is retested to confirm process stability
- All percale products use the updated product description template

**Cost note**: The process improvement (optimized desizing plus a new cellulase bio-polish) raises fabric processing cost by about $0.30–0.50/m (about 3–5%); the case does not record any matching return or rating benefit.

---

## 4. Verified results

Over a 16-week comparable observation (16 weeks before vs 16 weeks after, excluding holiday-season effects; the touch complaint rate was 10 / 2,080 before and 3 / 2,450 after):

| Metric | Before | After | Target |
| :--- | :---: | :---: | :---: |
| Touch complaint rate | **0.48%** | **0.12%** | 0.15% |
| Handle-O-Meter softness score | 2.5 | 4.0 | 3.5 |
| Share of touch keywords in 1–2 star reviews | 28% | 8% | < 15% |

**Notes**:
- The drop in touch complaints is attributed to both the process change (about 60%) and product page expectation management (about 40%); both were implemented at the same time and cannot be fully separated
- Crispness is part of percale's positioning; the goal is not to make percale feel like sateen but to eliminate the extreme "rough / scratchy" feedback

---

## 5. Standardization

1. Add acceptance criteria for residual size and post-bio-polish softness to the organic cotton percale fabric purchase specification
2. Every bulk fabric lot is tested on the Handle-O-Meter before leaving the mill; lots scoring below 3.5 are not released; in addition, one lot per quarter is retested to confirm process stability
3. Before launch, new percale products must use the standardized product description template, including the break-in explanation
4. Monitor touch keywords in consumer reviews monthly, with alert thresholds

---

## 6. STAR talking points

> **Interviewer question**: "How do you handle consumer complaints about a product's hand feel?"

- **Situation**: "One of our best-selling organic cotton percale sheet sets rated 4.5+, but 'rough / scratchy' was the top complaint keyword in low-score reviews, with a touch complaint rate of 0.48%. Percale is a crisp fabric by nature, but the feedback went beyond the normal range."
- **Task**: "I needed to separate 'crispness that is part of the product positioning' from 'roughness caused by an inadequate process', while also managing consumer expectations."
- **Action**:
  1. Audited the supplier's pretreatment process and found incomplete desizing (size adheres more strongly to organic cotton, so the standard process was not enough) and no bio-polishing step;
  2. Tuned desizing parameters with the supplier and added a cellulase bio-polish, verified on a small lot before bulk;
  3. Added a break-in explanation for percale to the product page to set reasonable expectations.
- **Result**: "After 16 weeks, the touch complaint rate fell from 0.48% to 0.12%. The process improvement (optimized desizing plus a new cellulase bio-polish) raised fabric processing cost by about $0.30–0.50/m (about 3–5%); the case does not record any matching return or rating benefit. The key was not simply to 'make percale soft': its crispness is a selling point, but the extreme roughness from an inadequate process had to go, and consumers needed to know that this kind of fabric takes a few washes to reach its best hand."
