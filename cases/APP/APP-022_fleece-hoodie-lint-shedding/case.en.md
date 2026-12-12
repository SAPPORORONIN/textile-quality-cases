## 1. Background and problem

- **Product**: Men's hoodie in 60% cotton / 40% polyester loopback fleece, 280 GSM, with the back loops raised (napped) and sheared into fleece. About 240,000 pcs a year in 4 colors.
- **Customer**: The basics private label of a large US retail chain.
- **Source of the requirements**: Customer specification (not a legal requirement): lint loss in laundering ≤ 0.5%. Customer gravimetric method: 3 specimens of 50 × 50 cm per fabric lot, edges overlocked so that raveling edges are not counted; weighed after conditioning per ASTM D1776, washed and dried 3 times under AATCC 135 conditions (normal cycle, 27 °C, tumble dry medium), conditioned and weighed again, and the mass loss calculated. Fabric lots may be cut only after passing.
- **Problem**: From Q2, 11 of 18 consecutive fabric lots failed, with an 18-lot mean of **0.9%**; lots in the previous year were generally 0.25-0.35%. Because this is a release test before cutting, no garments were affected, but the failing lots had to be dealt with:
  - 9 lots went back to the mill for additional tumble de-linting, retested at 0.38-0.48%, and were cut after passing;
  - 2 lots (1.4% and 1.5%) were still about 0.6% after de-linting, were rejected at the mill's cost and moved to other uses without a lint requirement;
  - cutting of these lots was delayed by about 5 days on average.

## 2. Stratification and root cause

1. **Stratification**: Using the mill's finishing records, the 18 lots split into two periods:

   | Fabric lots | Raising | Tumble de-linting | Lint loss | Failing lots |
   | :--- | :--- | :--- | :---: | :---: |
   | Lots 1-7 | Worn card clothing, 4 passes | Yes | 0.38-0.49%, mean 0.45% | 0/7 |
   | Lots 8-18 | Worn card clothing, 4 passes | No (de-linter under repair for 5 weeks) | 0.9-1.5%, mean 1.18% | 11/11 |

   Lots 1-7 passed, but were above the previous year's 0.25-0.35% and close to the limit; lots 8-18, which skipped de-linting, all failed.
2. **Mechanism**:
   - Raising uses the steel wires on card-clothed rollers to hook and pull fibers out of the loops into a pile. When the card clothing wears, the wire points become blunt and hooked, so more fibers are broken instead of pulled out, leaving more short and broken fibers in the pile that shed in laundering. To keep the same pile hand, the mill increased raising from 3 passes to 4, producing still more broken fibers.
   - Tumble de-linting tumbles the fabric in hot air under suction, removing loosened short fibers beforehand. Skipping this step leaves those fibers in the fabric to shed in the consumer's first few washes.
3. **Verification**:
   - **De-linting comparison**: One roll from lot 12 was split in two lengths, one not de-linted and one tumble de-linted for 20 min: lint loss 1.2% and 0.44% respectively;
   - **Card clothing comparison**: From the same greige lot, worn card clothing at 4 passes and new card clothing at 3 passes (pile height and hand confirmed equal against the buyer's hand standard), both tumble de-linted: lint loss 0.45% and 0.31% respectively; under the microscope, the shed fibers from the worn card clothing sample had a clearly higher share shorter than 5 mm;
   - 3 specimens per group; conclusions are for direction and rough magnitude only.
   - **Primary and secondary**: the direct cause was skipping de-linting while the de-linter was under repair (1.2% without, 0.44% with); the secondary cause was worn card clothing plus a 4th raising pass, which pushed the baseline close to the limit (0.45% vs 0.31%). Both had to be fixed.
4. **System cause**: Card clothing was not inspected and replaced by running meters; de-linting was not on the mill's list of mandatory operations and could be skipped during equipment repair; the mill did not self-test lint loss, so the problem surfaced only in the customer's release test.

## 3. Improvement actions

1. New card clothing fitted on the raising machine and raising returned to 3 passes; card clothing inspected by running meters, replaced when due and recorded;
2. Tumble de-linting made a mandatory operation; the style may not ship while the equipment is out of service; suction and filters checked every shift;
3. The mill self-tests lint loss on every lot and submits the result with the fabric lot release documents.

**Side effects and cost**: New card clothing and restored de-linting add about $0.03 per yard to the mill's cost, borne by the mill; pilling retested per ASTM D3512 (after 3 launderings) was grade 3.5 both before and after the change, no worse; the hot-air tumbling of de-linting preshrinks the fabric, and dimensional change after laundering retested per AATCC 135 remained within the customer specification.

## 4. Verification

- Over 20 consecutive fabric lots after the change (about 3 months), the lot mean lint loss was **0.35%**, with 19 of 20 lots ≤ 0.5%;
- The only failing lot, at 0.56%, traced to a clogged filter on the de-linter and insufficient suction; after cleaning it was de-linted again, retested at 0.40% and released;
- Before and after used the same mill, the same greige specification and the same lab, with a similar color mix in both periods (dark shades about half); the fabric has no softener finish, so the mass loss is mainly shed fiber, and the periods are comparable.

## 5. Standardization

1. Key parameters of raising, shearing and de-linting (card clothing condition, number of passes, de-linting time and suction) are written into an appendix to the fabric specification, and changes must be notified to the brand;
2. When equipment repair affects a key operation, the mill must give advance notice and suspend shipment of the style;
3. Lint loss of fleece fabrics is trended quarterly, and when it approaches the limit the card clothing and de-linting records are checked first.

## 6. STAR

- **Situation**: 11 of 18 consecutive lots of fleece hoodie fabric failed lint loss, with a mean of 0.9% against a customer requirement of ≤ 0.5%.
- **Task**: Find the cause and get fabric lot release back to normal.
- **Action**: Stratified by finishing records and found the failures concentrated in lots that skipped de-linting while the de-linter was under repair, while earlier lots were already near the limit because of worn card clothing and 4 raising passes; confirmed both causes with de-linting and card clothing comparisons (skipped de-linting as the direct cause, worn card clothing and the extra raising pass raising the baseline), replaced the card clothing, returned raising to 3 passes and made de-linting mandatory.
- **Result**: After the change 19 of 20 lots passed, with a mean of 0.35%. The cost was additional de-linting on 9 lots, 2 lots rejected, cutting delayed by about 5 days on average, and about $0.03 more per yard at the mill.
