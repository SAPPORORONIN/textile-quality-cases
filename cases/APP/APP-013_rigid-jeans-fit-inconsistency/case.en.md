## 1. Background and problem

A pair of Rigid Straight Jeans has about 2,200 reviews on its e-commerce channel with an overall rating of 4.49/5.0, a good reputation overall. On fit and sizing, however, about 33 reviews raised fit problems, with these complaint patterns:

- The waist fits but the hips and thighs are too loose, which makes the wearer look shorter;
- The leg is short while the thigh is too wide, throwing off the proportions;
- Other jeans from the same brand in the same size fit, but this style is clearly off;
- The waist is tight but everything else is loose, so the overall fit is uneven;
- The rigid fabric has no stretch, so there is almost no room for sizing error.

The product uses 100% cotton non-stretch denim. The defining feature of non-stretch fabric is that it does not adapt to the body's curves when worn, so once pattern tolerances drift from the target population's body shape distribution, the problem is magnified. The brand's stretch jeans did not draw the same level of complaints, indicating the problem is closely tied to the lack of stretch.

The size-related return rate is **11.2%** and the size exchange rate is **4.5%**, both higher than the corresponding figures for stretch jeans in the same category (about 7% and 2.5%).

## 2. Data analysis

A Pareto analysis of return and review data gave the following:

| Rank | Return/complaint reason | Share |
|------|-------------|------|
| 1 | Hips/thighs too big | 39% |
| 2 | Waist too tight | 24% |
| 3 | Leg too short | 18% |
| 4 | Runs large overall | 12% |
| 5 | Other fit issues | 7% |

The top two total 63%, pointing to design problems in the hip-to-waist and thigh grading. Stratifying further by size:

- Mid sizes (4–8): complaints center on "tight waist, loose hips", 55% of complaints in this size range;
- Large sizes (10–14): complaints center on "thighs too wide and leg too short", 48% of complaints in this size range.

Compared with the stretch style, the rigid style's size chart was oversimplified: it gave only the waist-to-size correspondence and did not list key measurements such as hip, thigh and inseam, leaving consumers little to go on when choosing a size.

## 3. Root cause analysis

1. **Unsuitable hip-to-waist grading**: the pattern's base size had a 32 cm hip-to-waist difference, while the target consumers (North American women aged 25–45) have a median actual hip-to-waist difference of about 27–28 cm. The pattern had too much ease in the hip and thigh (4–5 cm extra), so after choosing by waist, the hips and thighs were baggy.
2. **Thigh grading extrapolated linearly**: thigh grading in the large sizes increased in equal steps, ignoring the body shape of plus-size consumers: as the waist grows, the thigh usually grows less than an equal-step assumption implies, making the thighs even wider in the large sizes.
3. **Inseam not graded by size**: all sizes shared the same inseam (30-inch), so small sizes were long and large sizes short, with large-size consumers complaining most.
4. **Incomplete size guidance**: the product page showed only a waist-to-size table and did not give key measurements such as hip, thigh, and front and back rise, nor did it explain that "rigid fabric has no stretch; choose by actual measurements rather than relying on experience with stretch styles".
5. **Non-stretch fabric magnifies tolerance effects**: stretch fabric adapts within about ±2 cm, while rigid fabric has almost no effective tolerance, so the same pattern tolerance feels completely different to the consumer.

## 4. Improvement actions and verification

**PDCA round 1 (pattern optimization):**

- **Plan**: re-measure target population body data (referencing ASTM D5585 and the SizeUSA database), adjust the hip-to-waist difference from 32 cm to 28 cm; change thigh grading from equal steps to decreasing steps (3 cm per size in small sizes, 2.5 cm per size in large sizes); grade the inseam by size (+0.5 inch per size).
- **Do**: make 3 revised samples (sizes 6, 10, 14) and arrange a fit evaluation with 15 people.
- **Check**: the same 15 people tried on both the old and revised versions; average fit satisfaction score (5-point scale) rose from 3.1 to 4.2, i.e. from 62% to 84% of the maximum; "hips too big" ratings fell from 5/15 to 1/15.
- **Act**: apply the revised pattern to production across all sizes.

**PDCA round 2 (size guidance A/B test):**

- **Plan**: design a detailed size chart (waist, hip, thigh, inseam, front rise) and a "how to size rigid denim" module.
- **Do**: show the new size page to 50% of traffic (test group) and keep the original page for the other 50% (control group), running for 6 weeks.
- **Check**: size return rate was 8.1% in the test group vs 11.0% in the control group, a statistically significant difference (p<0.05); the test group's exchange rate fell slightly, by 0.4 percentage points.
- **Act**: roll out the new size guidance to all traffic.

**Overall verification**: the A/B test ran after the new pattern began arriving. Orders in both groups were shipped at random from the same inventory, so both had the same mix of old and new patterns (during the test the new pattern was about 30% of shipments, the rest old-pattern stock), and the only difference was the size guidance page: the control group (mixed stock + original page) had an 11.0% return rate and the test group (mixed stock + new guidance) 8.1%, so the 2.9 pp difference is the contribution of the size guidance under the same inventory mix. The control group was only about 0.2 pp below the pre-improvement level (11.2% → 11.0%); with the new pattern at only about 30% of shipments, this figure does not represent the full effect of the pattern. After the new guidance went live for all traffic and the old-pattern stock sold out, and after an 8-week observation period, the size-related return rate fell from **11.2% to 7.8%** (a total drop of 3.4 pp) and the size exchange rate from **4.5% to 3.1%**; the separate contribution of the pattern after the full switch was not tested against a control, and the case does not split it out. In terms of improvement effort, making 3 samples and the 15-person fitting put bulk production of the new pattern about 2 weeks behind the original plan; during the 6-week A/B test only half the traffic saw the new page, so the full rollout of the new size guidance came 6 weeks later.

## 5. STAR talking points

- **Situation**: a pair of rigid jeans had no major quality incident, but a size-related return rate of 11.2%, clearly higher than comparable stretch products; consumers commonly said the hips were too big, the waist too tight and the leg length wrong.
- **Task**: find the root causes of the fit problem in non-stretch jeans, propose pattern and size guidance improvements, and reduce returns.
- **Action**: ran a Pareto analysis of return and review data and pinned the problem on hip-to-waist and thigh grading that did not match the target population; adjusted grading parameters and the inseam grading rule; at the same time ran an A/B test on the size guidance page to verify the effect of the added information on returns.
- **Result**: size return rate fell from 11.2% to 7.8% (a total drop of 3.4 pp), and exchange rate from 4.5% to 3.1%. Under the same inventory mix, the A/B test measured a 2.9 pp contribution from the size guidance; the separate effect of the pattern was not split out. The cost was bulk production of the new pattern about 2 weeks later (samples and fitting) and the full rollout of the new size guidance 6 weeks later (A/B test).
