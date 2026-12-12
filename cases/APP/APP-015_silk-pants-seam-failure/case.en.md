## 1. Background and problem

A pair of 100% Washable Silk Drawstring Wide Leg Pants has about 1,550 reviews with an overall rating of 4.58/5.0 and high overall satisfaction. On quality, however, 13 reviews reported seam tearing, with these complaint patterns:

- The inseam began to come loose after a day of wear and had fully torn by the end of the workday;
- After 1–2 wears the fabric shredded along the seam line, tearing the fabric as well as the seam;
- The side seam split on the second wear, before any washing;
- The side seam came apart after about 10–15 wears and 5–7 hand washes;
- The leg seam tore on the very first wear.

The number of complaints is a small share of total reviews (about 0.8%), but seam tearing is a serious functional failure: pants splitting while being worn damages the brand's reputation. The "washable silk" positioning also leads consumers to expect heavier use than traditional silk, raising the real stress on the seams.

The quality-related return rate is about **3.2%**, of which seam tearing accounts for about 40%.

## 2. Data analysis

The 13 seam tearing complaints were classified:

| Failure location | Count | Share | Average wears |
|---------|------|------|------------|
| Inseam | 7 | 54% | 2.3 |
| Side seam | 4 | 31% | 8.5 |
| Back rise seam | 2 | 15% | 1.5 |

The inseam and back rise seam are high-stress areas and failed earliest (1–3 wears on average); side seams failed somewhat later but still far short of a reasonable service life.

Key factors from the fishbone analysis:

- **Fabric**: silk crepe satin / crepe yarns have a smooth surface and a low inter-fiber coefficient of friction, so the sewing thread struggles to anchor;
- **Seam type**: the inseam used single-needle lockstitch (stitch type 301) with only a 1.0 cm seam allowance;
- **Stitch density**: about 3.5 stitches/cm (on the open side), so each stitch carries a large area;
- **Thread**: polyester thread is a poor friction match for silk fabric;
- **Use**: "washable" implies everyday wear; sitting, walking and squatting put far more stress on the inseam than the light wear of traditional silk pants.

## 3. Root cause analysis

1. **Insufficient seam slippage resistance**: silk crepe satin fibers are smooth and the yarns cohere weakly, so the thread anchors poorly in the fabric. Tested per ASTM D1683, the original inseam's seam slippage reached **9.2 mm** (6 mm is a common pass threshold), showing the thread pulls out of the fabric easily.
2. **Seam allowance too narrow**: a 1.0 cm seam allowance is narrow for a low-friction fabric and leaves too little fabric between the stitch line and the cut edge to anchor it; at least 1.5 cm is recommended for silk.
3. **Unsuitable seam type**: single-needle lockstitch (301) is not enough for high-stress areas in silk: once a thread breaks, the whole seam fails; a double-needle or overlocked seam adds redundancy.
4. **Stitch density too open**: 3.5 stitches/cm means each stitch takes more load; raising density to 4.5–5.0 stitches/cm spreads the stress.
5. **"Washable" positioning raises use intensity**: consumers treat this product as everyday casual pants rather than delicate silk pants, sitting down and standing up repeatedly and walking briskly, so the dynamic load on the inseam is far higher than the design assumed.

## 4. Improvement actions and verification

**PDCA cycle (sewing process optimization):**

- **Plan**: prepare a PFMEA and assess RPN separately for the inseam, back rise seam and side seams. For high-RPN items, the following improvements were set:
  - Change the inseam and back rise seam to a double-needle chainstitch with overlock (401+504 combination);
  - Increase the seam allowance from 1.0 cm to 1.5 cm;
  - Increase stitch density from 3.5 to 5.0 stitches/cm;
  - Switch to a high-tenacity polyester core-spun thread (20 tex) with a silicone surface finish to reduce needle-heat breakage.
- **Do**: make 10 revised sample pants and test seam strength and seam slippage per ASTM D1683.
- **Check**:
  - Seam slippage fell from 9.2 mm to **4.8 mm** (target ≤6.0 mm; 6 mm is a common industry pass threshold), meeting the target;
  - Seam breaking force rose from 45 N to **88 N** (target ≥67 N, about 15 lbf, the brand's internal seam strength spec for woven bottoms), meeting the target;
  - Wear simulation: 2,000 Martindale abrasion cycles on the fabric area confirmed no surface damage, and 500 tensile cycles on the seam area confirmed no thread pull-out.
- **Act**: write the revised sewing spec into this SKU's QCP (quality control plan), with first-piece confirmation before bulk.

**Supporting measures:**

- Set up a dedicated seam slippage check for all silk products (sampled before warehouse receipt), with slippage >6 mm judged nonconforming;
- Add "wear silk gently" guidance to the product page to manage consumer expectations of durability;
- Fold the silk sewing process parameters into the category SOP so new styles no longer have to work them out one by one.

**Cost note**: replacing single-needle lockstitch with double-needle chainstitch plus overlock raises sewing time by about 15%; widening the seam allowance from 1.0 cm to 1.5 cm uses about 3% more fabric in the cut pieces. Together they affect the FOB of the whole garment by about 5–7%; the case does not put a dollar figure on the reduction in returns, so whether it covers this cost has not been worked out.

**Verification result**: 10 weeks after the improved version launched, the quality return rate fell from **3.2% to 1.1%**, and there were 0 new reviews mentioning seam tearing. By return reason: seam-tear returns fell from about 1.3 percentage points (3.2% × 40%) to about 0.1; other quality reasons (snagging, stiffness and water marks after washing, and so on) fell from about 1.9 to about 1.0 percentage points. The second drop coincided with the gentle-wear and care advice added to the product page at the same time; it was not tested against a control and cannot be credited to the sewing changes. Measured seam slippage was **4.8 mm** and seam strength **88 N**, both meeting targets.

## 5. STAR talking points

- **Situation**: a pair of washable silk wide-leg pants rated highly overall, but some consumers reported seam tearing after 1–2 wears, mostly at the inseam and back rise seam.
- **Task**: analyze the root causes of seam failure in silk fabric and raise seam strength and slippage resistance in high-stress areas.
- **Action**: used a fishbone and PFMEA to pin down four key factors: seam type, seam allowance, stitch density and thread; changed the inseam to a double-needle chainstitch with overlock, increased the seam allowance to 1.5 cm and stitch density to 5.0 stitches/cm; verified seam strength and slippage per ASTM D1683.
- **Result**: seam slippage fell from 9.2 mm to 4.8 mm, seam strength rose from 45 N to 88 N, the quality return rate fell from 3.2% to 1.1% (seam-tear returns from about 1.3 to about 0.1 percentage points), and there were 0 new reviews about seam tearing during the 10-week observation period. The cost was about 15% more sewing time for the double-needle overlock, and about 3% more fabric in the cut pieces from the wider seam allowance.
