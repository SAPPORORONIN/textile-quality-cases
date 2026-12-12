## 1. Background and problem

A cotton waffle throw (100% cotton, waffle weave) from a US DTC home textile brand drew persistent complaints that it was **too thin / flimsy** on its e-commerce channel. The feedback was concentrated and specific:

- "Way too thin, not like a blanket at all"
- "Thin and limp, like a piece of gauze"
- "Much thinner than the version I bought before"
- "It definitely won't survive a few washes"
- "Has no weight at all in your hands"

Thinness complaints stood out among low-score reviews. Some returning customers said outright that "the new version is thinner than the old one", suggesting the product had its fabric weight cut in an earlier iteration. The throw is positioned as a "luxury waffle throw" (retail $89–119), and consumers have high expectations for heft and texture.

**Thinness complaint rate**: 2.4% (thin/flimsy/fragile-related negative reviews / total reviews in the same period), high for the cotton throw category.

---

## 2. Root cause analysis

### 2.1 Complaint text Pareto

| Complaint keyword | Count | Share |
| :--- | :---: | :---: |
| too thin | 18 | 40% |
| flimsy/lightweight | 12 | 27% |
| no weight | 8 | 18% |
| thinner than before | 7 | 16% |

Shares are rounded to whole numbers and total 101%.

### 2.2 5-Why analysis

1. **Why do consumers find it too thin?** → The fabric weight is not enough to give the heft a "throw" should have
2. **Why is the fabric weight not enough?** → In the previous cost optimization iteration, fabric GSM was cut from 340 g/m2 to 280 g/m2 (an 18% reduction)
3. **Why was the cut so large?** → The cost optimization also changed the yarn spec (from 16S/2 two-ply to 21S single yarn), lowering both yarn cost and weight
4. **Why is the waffle texture weak?** → The 21S single yarn is fine and soft, so the raised waffle cells are too shallow (measured 1.2 mm vs 2.0 mm on the old version), and the texture dropped sharply
5. **Why was the loss of texture overlooked?** → The cost optimization review only looked at GSM and tensile strength, and did not evaluate cell height or perceived heft

### 2.3 Root cause summary

| Root cause | Area | Contribution (estimated) |
| :--- | :--- | :---: |
| Fabric GSM cut by 18% (340 → 280 g/m2) | Raw material / cost optimization | 40% |
| Yarn spec changed from two-ply to single, cells too shallow | Raw material / weaving | 35% |
| Cost optimization review did not include subjective hand or cell structure | Design / process | 25% |

### 2.4 Comparison test data

| Test item | Current version | Old version | Competitor A | Competitor B |
| :--- | :---: | :---: | :---: | :---: |
| Fabric GSM (ASTM D3776) | 280 | 340 | 360 | 320 |
| Yarn spec | 21S/1 | 16S/2 | 16S/2 | 20S/2 |
| Cell height mm | 1.2 | 2.0 | 2.3 | 1.8 |
| Perceived heft score (5-point scale, n=20) | 2.1 | 3.8 | 4.2 | 3.5 |

---

## 3. Improvement actions (PDCA)

### Plan

1. **Restore fabric weight**: from 280 g/m2 to 350 g/m2 (slightly above the old 340, to offset weight loss after washing)
2. **Restore the yarn spec**: from 21S single yarn back to 16S/2 two-ply to give the waffle cells more structural support
3. **Optimize weaving parameters**: raise the weft density and adjust warp tension on the dobby looms, targeting a cell height ≥ 2.0 mm
4. **Set up a cost optimization review gate**: any future spec change must include a subjective hand blind test and a cell structure measurement

### Do

- Discuss the new spec (16S/2 two-ply yarn, 350 GSM target) with the fabric supplier and verify on samples
- Tune cell depth parameters on the looms and weave a small 500 m trial
- Test the new fabric's stability after washing (GSM retention after 5 home launderings)
- Cost analysis: restoring the yarn and weight is expected to raise FOB from about $32 per piece by about $5–7

### Check

- Measured GSM of the new fabric was 348–355 g/m2, in spec
- Measured cell height was 2.1 mm (old version 2.0 mm), back to the old level
- GSM retention after 5 washes was 92% (about 320–327 g/m2 after washing), above the old version's about 306–313 g/m2 after 5 washes under the same conditions (old retention 90–92%)
- The perceived heft blind test score (n=30) was 4.0 (out of 5); the earlier 2.1 and the old version's 3.8 come from the n=20 comparison test in section 2.4, with a different panel and method, so before and after can only be compared for direction
- Tear strength rose from 12 N before improvement to 18 N, improving durability as well

### Act

- The new spec (16S/2 two-ply yarn + 350 GSM + cell height ≥ 2.0 mm) is written into the fabric purchase specification
- The old 280 GSM spec is discontinued
- The product page adds a "thick waffle weave" selling point and a photo comparing actual thickness
- Every bulk lot is sampled for GSM and cell height
- A spec change review checklist is set up: any change affecting fabric weight, yarn or weaving parameters must come with a subjective hand blind test report

---

## 4. Verified results

Over a 16-week comparable observation (16 weeks after the new version launched vs the same 16 weeks of the old version):

| Metric | Before | After | Target |
| :--- | :---: | :---: | :---: |
| Thinness complaint rate | **2.4%** | **0.5%** | 0.8% |
| Fabric GSM (ASTM D3776) | 280 | 350 | ≥ 340 |
| Cell height mm | 1.2 | 2.1 | ≥ 2.0 |
| Perceived heft score (5-point scale; before: n=20 comparison test, after: n=30 blind test, different basis) | 2.1 | 4.0 | ≥ 3.5 |

**Notes**:
- In essence the improvement "corrected over-aggressive cost optimization": the product went too far in one spec cut, and consumers voted with bad reviews. Complaints dropped sharply once the spec was restored
- FOB rose by about $5–7 per piece (about 16–22%); the thinness complaint rate and thickness score showed it was necessary, and the case does not quantify return costs. More importantly, it protected the brand's "luxury" positioning
- The "thinner than before" complaints show that some returning customers track product quality; these consumers are the brand's most valuable source of feedback

---

## 5. Standardization

1. Waffle throw fabric GSM becomes a mandatory incoming inspection item; below 340 g/m2 is not released
2. Cell height is sampled on every lot; below 2.0 mm is not released
3. Any fabric spec change (weight, yarn, weaving parameters) must pass the spec change review gate, including a subjective hand blind test, cell structure measurement and a post-wash stability test
4. Monitor "thin" keywords in consumer reviews monthly, with alert thresholds

---

## 6. STAR talking points

> **Interviewer question**: "How do you balance product cost optimization and quality?"

- **Situation**: "Our cotton waffle throw had a thinness complaint rate of 2.4%; consumers said it was 'so thin it's like gauze'. Analysis showed the previous cost optimization had cut fabric GSM from 340 to 280, changed the yarn from two-ply to single, and dropped cell depth from 2.0 mm to 1.2 mm. Cost went down, but consumers didn't buy it."
- **Task**: "I needed to restore the product's texture, and set up a mechanism so future cost optimization would not go too far again."
- **Action**:
  1. Restored the yarn spec and fabric weight (280 → 350 GSM) and optimized weaving parameters to restore cell depth;
  2. FOB rose by about $5–7 per piece (about 16–22%), and I used the complaint rate and thickness score to show it was necessary; the case does not quantify return costs;
  3. Set up a spec change review gate: any change affecting hand must come with a subjective blind test and a structure measurement report.
- **Result**: "After 16 weeks, the thinness complaint rate fell from 2.4% to 0.5%, and the perceived heft score recovered from 2.1 to 4.0 (different panels before and after, so this shows direction only). The biggest lesson learned: cost optimization cannot look only at lab data (GSM and strength); it must also evaluate the subjective experience consumers can perceive. A cell depth drop from 2.0 mm to 1.2 mm is just a number on a spec sheet, but consumers notice it the moment they touch it."
