## 1. Background and pre-production risk

- **Product**: Women's color-block dress in 100% cotton single jersey, 180 GSM. The body is deep navy (reactive dyed), and the yoke and sleeve cuffs are the same fabric in white; the two colors are sewn directly together in the garment. Program about 22,000 pcs.
- **Customer**: The women's private label of a large US retail chain.
- **Source of the requirements**: Customer specification (not a legal requirement):
  - Fabric colorfastness to laundering: AATCC 61 2A (49 °C, 45 min, 50 steel balls), multifiber staining ≥ grade 3.5 (AATCC EP2 Gray Scale);
  - Color-block garment laundering: garment washed 5 times per AATCC 150 using the care label procedure (cold machine wash, tumble dry low), white panel staining ≥ grade 4;
  - Colorfastness to light: AATCC 16.3 xenon arc at 20 AFU, color change ≥ grade 4;
  - Color difference: against the approved standard, CMC(2:1) ΔE ≤ 1.0 (calculated per AATCC EP14, which replaces the withdrawn AATCC 173); dimensional change after 3 washes per AATCC 135, ≥ -5% in both length and width.
- **Risk**: The first bulk dye lot of the navy (about 6,000 m) was tested at the gate before cutting, and AATCC 61 2A cotton staining was only **grade 2.5**; 3 pre-production samples made from this lot, after 5 washes, showed a clearly bluish white yoke, staining grade 3. Bulk cutting had not started.

## 2. Root cause analysis

1. **Mechanism**: In reactive dyeing, part of the dye forms covalent bonds with cellulose and is fixed, while another part reacts with water to form hydrolyzed dye, held on the fiber only by physical adsorption. Deep shades (about 6% owf for this color) carry a lot of hydrolyzed dye, which must be removed by hot soaping and thorough rinsing; residual hydrolyzed dye comes off in home laundering and is picked up by the white panels, which are also cotton, causing staining.
2. **Process change**: To shorten dyeing cycles and save water, the dyehouse cut the after-dyeing soaping from "two soapings at 95 °C" to "one soaping at 80 °C" without telling the brand. Last season's solid-color style in the same shade passed under the old process.
3. **Design factor**: The dark and white parts are the same fiber, so the white areas have the same affinity for hydrolyzed dye as the navy, and staining risk is higher than in solid-color styles; passing AATCC 61 as a solid color does not mean passing as a color-block style.
4. **System cause**: The dyeing and finishing process card did not lock the number and temperature of soapings; color-block styles were not required to pass a garment wash staining test at development stage.

## 3. Verification (single-factor gradient)

Using the same greige lot and the same recipe, the dyehouse dyed one more batch on a production machine; after fixation and before soaping, one length of fabric was taken out and split into 4 parts, changing only the after-treatment, and tested by the methods in section 1:

| After-treatment | AATCC 61 2A cotton staining | White panel staining after 5 garment washes |
| :--- | :---: | :---: |
| One soaping at 80 °C (bulk condition) | Grade 2.5 | Grade 3 |
| One soaping at 95 °C | Grade 3.0 | Grade 3.5 |
| Two soapings at 95 °C | **Grade 4.0** | Grade 4 |
| Two soapings at 95 °C + cationic fixing agent | Grade 4.5 | Grade 4.5 |

- Staining improved step by step with soaping temperature and number, consistent with the "residual hydrolyzed dye" mechanism; the first row matches the bulk result.
- **Side effects of the fixing agent**: A cationic fixing agent adds another half grade, but colorfastness to light by AATCC 16.3 xenon arc at 20 AFU fell from grade 4 to grade 3.5 (customer requirement ≥ grade 4), and the shade turned redder, needing color re-approval. The fixing agent was therefore not used.
- Only 3 garments were made per group, for direction only; fabric staining used 3 specimens per group by the customer method.

## 4. Gate decision and standardization

- **Gate decision**: Two soapings at 95 °C restored, with no fixing agent. The trial batch in section 3, at cotton staining grade 4.0 and white panels grade 4, fixed the process; release rested on retesting the bulk lot itself:
  - The first bulk dye lot had already had one 80 °C soaping plus softening and compacting. It went back to the dyehouse for two 95 °C soapings, which also washed out the softener, so it was softened, dried and compacted again;
  - Retest of the bulk lot after the additional soaping: AATCC 61 2A cotton staining **grade 4.0** (≥ grade 3.5), with all other multifiber strips ≥ grade 4; 5 garments made from this lot and washed 5 times showed white panel staining of grade 4 on 4 pcs and grade 4.5 on 1 pc (≥ grade 4); CMC(2:1) ΔE 0.6 against the approved standard, and after 3 washes per AATCC 135 length -3.8% and width -2.9%, all within specification; the buyer confirmed the hand matched the pre-production sample;
  - With these passing, the gate was passed and cutting started; every later dye lot is released on both fabric staining and garment wash staining. Garment wash staining uses sewn swatches joining navy and white fabric (3 per lot) instead of garments, adding about 1 day before cutting.
- **Cost**: The additional soaping and refinishing delayed this lot's fabric by about 1 week, with the rework cost borne by the dyehouse because it changed the process without notice. Each batch's after-treatment takes about 45 minutes longer and uses more water; the dyehouse said this season's quote had been costed on one soaping, and after negotiation two 95 °C soapings were written into the process card at about $0.05 more per meter.
- **Standardization**:
  1. Process cards for deep reactive shades lock the number and temperature of soapings and the number of rinses; changes require colorfastness retesting and notice to the brand;
  2. Color-block styles get a garment wash staining test at development stage, and the gate looks at both fabric and garment results;
  3. "Wash with like colors" on the care label is no substitute for colorfastness requirements.

## 5. STAR

- **Situation**: For a color-block dress, the first bulk dye lot of the navy fabric showed only grade 2.5 cotton staining by AATCC 61, and the white yoke of pre-production samples turned bluish after washing, against a customer requirement of grade 3.5.
- **Task**: Find the cause before cutting and decide whether the fabric could be used.
- **Action**: Traced the problem to the dyehouse cutting soaping from two at 95 °C to one at 80 °C; an after-treatment gradient on one length of dyed fabric confirmed residual hydrolyzed dye as the main cause; a fixing agent would lower light fastness, so it was not used.
- **Result**: With two 95 °C soapings restored, cotton staining reached grade 4.0 and the white garment panels grade 4, and cutting started after the gate was passed. The cost was a delay of about 1 week on that fabric lot (rework borne by the dyehouse) and about $0.05 more per meter from the dyehouse once the process was locked.
