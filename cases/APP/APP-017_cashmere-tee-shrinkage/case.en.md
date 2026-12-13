## 1. Background and problem

A Mongolian Cashmere Tee has about 16,720 reviews with an overall rating of 4.78/5.0, making it the brand's best-selling cashmere item. On quality, however, 11 reviews reported severe shrinkage, with these complaint patterns:

- A size L shrank to the size of an S after hand washing;
- Washed on the machine's delicate cycle and came out clearly smaller, unwearable;
- Washed strictly per the care label and still shrank too much to fit;
- Hand washed only occasionally and worn only a few times, and already shrunk too much to keep wearing;
- Noticeably shorter after a single hand wash and drying flat;
- One consumer said bluntly: "don't hand wash it, dry clean only".

These complaints are a tiny share of total reviews (about 0.07%), but given the product's very high sales volume and the high unit price of a cashmere tee, the sense of loss for consumers and the negative impact on the brand cannot be ignored. More importantly, the care label says "Hand Wash", and consumers still saw severe shrinkage while following the care instructions, showing a gap between the care instructions and the product's actual dimensional stability.

The return rate for shrinkage is about **1.8%**.

## 2. Data analysis

Returned and complained-about samples were tested per AATCC 150 (dimensional changes of garments after home laundering):

| Test condition | Lengthwise shrinkage | Widthwise shrinkage | Internal target |
|---------|---------|---------|---------|
| Hand wash 30 °C + dry flat (1 cycle) | -8.5% | -5.2% | ≥ -3.0% |
| Hand wash 30 °C + dry flat (3 cycles) | -11.2% | -7.8% | ≥ -5.0% |
| Hand wash 30 °C + dry flat (5 cycles) | -12.8% | -9.0% | — |
| Relaxation treatment (soak in 30 °C water without agitation, dry flat) | -7.7% | -4.4% | — |
| Machine delicate 30 °C + low tumble dry (1 cycle) | -14.3% | -9.1% | — |

Relaxation and felting shrinkage were separated using the stepwise method commonly used for wool knits: the relaxation treatment only soaks the fabric without agitation, so the fiber scales do not felt and what is measured is relaxation shrinkage (-7.7% lengthwise); 5 hand washes give -12.8% lengthwise in total, and the remaining -5.1% after subtracting relaxation shrinkage is recorded as felting. Relaxation shrinkage is about 60% of the 5-wash cumulative shrinkage (7.7 / 12.8).

Even under the gentlest hand wash conditions, lengthwise shrinkage after a single wash reached **-8.5%**, far beyond the -3.0% internal target. This means a size L with a 70 cm body length shortens by about 6 cm after hand washing and fits close to an M or even an S, exactly matching what consumers described.

A 5-Why analysis comparing unwashed and washed samples:

1. **Why is the shrinkage so severe?**: the lengthwise yarns retract after washing, shortening the fabric significantly.
2. **Why do the yarns retract?**: the knit loops were stretched and set during finishing, and washing releases the internal stress, causing relaxation shrinkage.
3. **Why is relaxation shrinkage so large?**: finishing did not include adequate pre-shrinking/relaxation, so the fabric went into cutting with residual stretch stress.
4. **Why is there also felting shrinkage?**: the scales on cashmere fiber surfaces shrink directionally (felt) under agitation in water, on top of the relaxation shrinkage.
5. **Why was anti-felting treatment insufficient?**: chlorination or enzyme anti-shrink treatment was omitted for cost reasons, or its parameters were not enough.

## 3. Root cause analysis

1. **Relaxation shrinkage**: cashmere knit fabric is stretched lengthwise during dyeing and setting, and the finished garment keeps residual stress. Washing releases the stress in the loops and they retract; this is the main source of shrinkage (about 60% of the cumulative shrinkage after 5 hand washes). The root cause is the lack of an adequate relaxation/pre-shrink step in finishing: the fabric should be allowed to retract fully to equilibrium in a free state before cutting.
2. **Felting shrinkage**: cashmere fiber scales move directionally under wet agitation, and the fibers entangle, shrinking the fabric irreversibly. Cumulative felting shrinkage after 5 hand washes is about **-5.1%** (the 5-wash total of -12.8% less relaxation shrinkage of -7.7%). The root cause is that no effective anti-felting treatment (chlorination or protease treatment) was applied, so the sharp scale edges were not blunted or removed.
3. **Care instructions out of line with actual performance**: the care label says "Hand Wash", but the fabric's actual dimensional stability does not support hand washing. Consumers following the instructions still saw severe shrinkage, showing that the care label promised more washability than a product without adequate anti-shrink treatment could deliver. From a regulatory standpoint, 16 CFR 423.6(c) requires a "reasonable basis" for care instructions. The original product was labeled Hand Wash, but lengthwise shrinkage after hand washing was -8.5%, far beyond what consumers would reasonably expect, so the reasonable basis for that care instruction was insufficient. With the improved process, single hand-wash lengthwise shrinkage was -3.2% and 5-wash cumulative felting shrinkage -1.8%, which gives the Hand Wash instruction a test basis. But 423.6(c)(1) asks for reliable evidence that the product is not harmed when cleaned reasonably often per the instructions, and any shrinkage statement on the label also needs a basis: the originally proposed "2–3% shrinkage on first wash is normal" was below the measured -3.2% and had no basis, so it was replaced with wording that covers the measured value. The regulation sets no shrinkage limit; whether -3.2% is acceptable is judged by the brand standard.
4. **"Washable" consumer expectations**: the Mongolian Cashmere Tee is worn in summer, so it is washed more often than a traditional cashmere sweater, but the product's dimensional stability was not designed for frequent washing.

## 4. Improvement actions and verification

**PDCA cycle (anti-shrink process optimization DOE):**

- **Plan**: design a 2-factor DOE: anti-felting treatment (none / low chlorination / protease treatment) and relaxation pre-shrink step (standard setting / added overfeed relaxation + steam pre-shrink), targeting single hand wash lengthwise shrinkage ≥ -3.0% and cumulative felting shrinkage after 5 washes ≥ -2.0%.
- **Do**: make 6 sets of fabric swatches and test dimensional change after 1 and 5 washes per AATCC 150.
- **Check**:
  - Protease treatment + overfeed relaxation pre-shrink: single hand wash lengthwise shrinkage **-3.2%** (close to target), cumulative felting shrinkage after 5 washes **-1.8%** (meets target), hand score 4.5/5.0 (keeps the cashmere feel);
  - Low chlorination + overfeed relaxation pre-shrink: single wash lengthwise **-2.8%** (meets target), 5-wash felting **-1.5%** (meets target), but hand score 3.9/5.0, as chlorination makes the fiber slightly harsh;
  - No anti-shrink + overfeed relaxation: single wash lengthwise **-4.1%**, still too high. This shows relaxation pre-shrinking alone is not enough and anti-felting treatment is necessary.
- **Act**: choose the "protease anti-felting + overfeed relaxation pre-shrink" option, the best balance between hand and dimensional stability.

**Supporting measures:**

- Revise the care label: add a note that "may shrink about 3%–4% on first hand wash" (covering the measured -3.2%, never a range below the measured value) and recommend "dry flat, do not hang";
- Add a care guide video and a "caring for cashmere" content module to the product page;
- Add a requirement that fabric relax freely for 24 hours before cutting, written into the QCP.

**Cost note**: the added protease anti-felting treatment and 24-hour pre-cutting relaxation step lengthen the production cycle by about 2 days and raise FOB by about 6–8% (protease treatment about 4%, floor space and scheduling for the relaxation step about 2–4%).

**Verification result**: 10 weeks after the new-process lots launched, the shrinkage return rate fell from **1.8% to 0.5%**. Measured single hand wash lengthwise shrinkage is **-3.2%** (originally -8.5%), and cumulative felting shrinkage after 5 washes **-1.8%** (originally -5.1%), essentially meeting targets. The hand score is 4.5/5.0, and consumers have not perceived any loss of quality.

**Open item**: single-wash shrinkage of -3.2% is 0.2 percentage points beyond the -3.0% internal target, so it is judged close to target but not met. The -3.0% is the brand's internal target; its value follows the 3% max for dimensional change to laundering in ASTM D4156 (performance specification for women's and girls' knitted sportswear fabrics), but it is stricter: D4156 assesses after 5 launderings, and when shrinkage exceeds 3% it measures stretch after laundering per ASTM D2594 under a 2.2 N load, and the fabric conforms if shrinkage less stretch does not exceed 3% (7.2.2.2), because stretch in wear offsets part of the shrinkage of a knit. D4156 is an acceptance requirement only when purchaser and seller agree to it and otherwise a guide only (5.3), and it was withdrawn in 2023 with no replacement, so the case borrows only its calculation for knits and does not claim "meets ASTM D4156". Garments from the new process were retested this way: lengthwise cumulative shrinkage after 5 hand washes was -4.0% and lengthwise stretch after laundering 11.5%; shrinkage is below stretch, so the result is acceptable under the 7.2.2.2 calculation (for the L size with a 70 cm body length, a single hand wash at -3.2% shortens it by about 2.2 cm and 5 cumulative washes at -4.0% by about 2.8 cm, partly recovered by stretching in wear). The -3.2% is therefore not treated as a defect that must be corrected: the care label "may shrink about 3%–4% at first hand wash" covers both the single-wash and 5-wash results and stays as it is; a fine adjustment to protease concentration or relaxation time will be weighed on cost.

## 5. STAR talking points

- **Situation**: the brand's best-selling cashmere tee rated 4.78, but some consumers said a size L shrank to an S after hand washing per the label; single hand wash lengthwise shrinkage measured -8.5%, far beyond the -3.0% internal target.
- **Task**: bring shrinkage into an acceptable range while keeping the cashmere hand, so the "Hand Wash" care label is accurate.
- **Action**: used 5-Why to break shrinkage into two mechanisms, relaxation shrinkage and felting; used DOE to compare combinations of three anti-felting treatments and two pre-shrink steps; chose protease anti-felting + overfeed relaxation pre-shrink, and revised the care label and product page guidance at the same time.
- **Result**: single hand wash lengthwise shrinkage fell from -8.5% to -3.2%, cumulative felting shrinkage after 5 washes from -5.1% to -1.8%, and the shrinkage return rate from 1.8% to 0.5%, with the hand score held at 4.5/5.0. The cost was a production cycle about 2 days longer from the added protease treatment and 24-hour relaxation step, and an FOB increase of about 6–8%.
