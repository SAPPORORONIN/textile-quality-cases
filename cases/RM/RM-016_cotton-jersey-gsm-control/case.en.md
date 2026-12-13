## 1. Background and problem

- **Fabric**: 100% combed cotton single jersey, Ne 30/1 ring-spun yarn, open-width finished, finished weight 150 g/m², used for basic T-shirts. Knitting and dyeing-finishing are at the same mill, about 50 t a month.
- **Customer**: The basics private label of a large US retail chain; the T-shirts are sewn by a separate garment factory.
- **Source of the requirements**: Customer fabric specification (not a legal requirement): weight 150 g/m² ± 5% (142.5–157.5 g/m²), ASTM D3776, tested after 24 h conditioning per ASTM D1776, 5 specimens per lot; dimensional change after 3 washes per AATCC 135 (normal cycle, 27 °C, tumble dry), ≥ -5% in both length and width.
- **Problem**: Over 40 consecutive fabric lots at the garment factory's incoming inspection, the average of lot mean weights was **143 g/m²**, range 139–147, with 14 lots below the lower limit. T-shirts from light lots feel thin, though no return incident resulted. Handling of the failing lots:
  - 13 lots at 140–142.4 g/m²: accepted under a written customer concession, with a 3% deduction from the mill under the contract;
  - 1 lot at 139.4 g/m²: rejected and returned to the mill, which moved it to another customer's order with a lower weight specification, labeled at its actual weight.

## 2. Stratification and root cause

1. **Stratification by stenter width**: Of the 40 lots, 26 were set at 72 in on the stenter, averaging 141.6 g/m²; 14 were set at 68 in, averaging 145.6 g/m². The garment factory's marker required a cuttable width of 70 in, so the mill stretched the width to 72 in to guarantee it, while this construction relaxes naturally to about 68 in at 150 g/m². Stretching leaves fewer loops per unit area, so weight drops, and it also leaves width shrinkage to appear in laundering.
2. **Loop length**: A yarn length meter was used on each of the 24 circular knitting machines to measure yarn length per 100 needles and convert it to loop length: target 2.85 ± 0.03 mm, but 9 machines ran at 2.90–2.96 mm. The positive feed tape pulleys had been adjusted without rechecking, so loops were too long, the fabric knitted more open and weight was low.
3. **Yarn count**: Incoming yarn sampled at Ne 30.2–30.8, about 0.7–2.7% on the fine side, lowering weight correspondingly by about 1–3%, a secondary factor.
4. **System cause**: The mill set yarn length only at machine start-up and did not recheck it by shift; stenter width was set to meet the width requirement without being controlled together with weight; the weight and width requirements conflicted, and this had never been taken up jointly with the customer and the garment factory.

## 3. Verification (single-factor trials)

1. **Stenter width**: One greige roll was split into 3 lengths, changing only the stenter width, with all other conditions the same:

   | Stenter width | Weight | Width change after 3 washes |
   | :--- | :---: | :---: |
   | 72 in | 143 g/m² | -4.8% |
   | 70 in | 147 g/m² | -3.9% |
   | 68 in | 151 g/m² | -3.0% |

   The wider the stretch, the lower the weight and the more the width shrinks after washing, with 72 in already close to the -5% limit; length change was similar for all three, about -3.5%.
2. **Loop length**: On the same circular knitting machine with the same yarn lot, loop length was set to 2.95 mm and to 2.85 mm and finished at 68 in: weight 146 g/m² and 151 g/m² respectively.
3. 5 specimens per condition; the trials only confirm direction and magnitude.

## 4. Improvement actions

1. **Knitting**: Loop length rechecked on every machine every shift with the yarn length meter; outside 2.85 ± 0.03 mm, the feed pulleys are adjusted and recorded;
2. **Finishing**: Stenter width set at 68 in from the target weight and relaxed width, with compactor overfeed, and width and weight recorded together;
3. **Marker**: The garment factory changed the cuttable width from 70 in to 66 in and redid its markers;
4. **Yarn**: Yarn count tested on every incoming lot, and yarn lots deviating by more than ±1.5% are allocated separately.

**Side effects and cost**: Fabric is priced by the kilogram, so with weight back at the specification midpoint each T-shirt uses about 5% more fabric by weight; the narrower cuttable width also lowers marker efficiency slightly. These costs were shared after negotiation among the customer, the mill and the garment factory.

## 5. Verification

- Over 50 consecutive fabric lots after the change (about 3 months), the average of lot mean weights was **151 g/m²**, range 147–155, and all 50 lots were within specification;
- Width change after 3 washes improved from -3.6% to -4.9% before to -2.8% to -3.6%, further from the limit;
- Before and after used the same mill, the same yarn supplier and the same lab, with the same test method and conditioning.

## 6. STAR

- **Situation**: Over 40 consecutive lots, the combed cotton jersey for basic T-shirts averaged 143 g/m², and 14 lots fell below the 142.5 lower limit.
- **Task**: Find why the weight was low and keep fabric lots stable within specification.
- **Action**: Stratifying by stenter width and knitting machine showed that stretching to 72 in and long loops on 9 circular machines were the main causes; after single-factor trials on width and loop length confirmed them, loop length was rechecked on every machine by shift, the stenter width changed to 68 in, and the garment factory moved to a 66 in marker.
- **Result**: After the change 50 lots averaged 151 g/m², all within specification, and width shrinkage after washing also improved. The cost was about 5% more fabric by weight per T-shirt and slightly lower marker efficiency, after 13 earlier lots had been accepted under concession and 1 rejected.
