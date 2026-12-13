## 1. Background and pre-production risk

- **Product**: Dusty-blue coordinated bedding set: 100% cotton sateen duvet cover and pillowcases (reactive dyed), with 2 polyester velvet decorative cushion covers (disperse dyed), sold in one package on one product page. Program size about 30,000 sets.
- **Customer**: Home private label of a large US retail chain.
- **Source of the requirements** (all customer requirements):
  - Each component against the customer standard: AATCC EP6 instrumental measurement (d/8° sphere, specular included SCI, large aperture), color difference calculated with CMC(2:1) per AATCC EP14, ≤ 1.0 under D65/10° (EP14 replaces the withdrawn AATCC 173 and allows both the CIEDE2000 and CMC equations; the customer specified CMC(2:1) here);
  - Between components of the set: metamerism index MI ≤ 1.0 (customer method: reference illuminant D65, test illuminant TL84, 10° observer, CIELAB ΔE*ab after multiplicative correction), plus AATCC EP9 visual assessment in a light booth under D65, TL84 and A with no obvious color difference; for visual assessment the two pieces lie side by side with pile direction aligned away from the observer, viewed at about 45°.
- **Detection**: During development the two components' lab dips were submitted separately and each passed against the standard under D65 (duvet cover ΔE 0.6, velvet ΔE 0.8). At the pre-production meeting, customer QA put the two pieces side by side for the first time and, under the meeting room's fluorescent lights, the velvet cushion cover looked clearly purple. The component-to-component MI retested at **2.6**, and MI D65 → A at 2.1. Bulk dyeing had not yet started.

## 2. Root cause analysis

1. **Two fibers, two dye systems**: Cotton is dyed with reactive dyes and polyester with disperse dyes. The two dye sets have differently shaped reflectance curves; the dyehouse only had to pass color difference under D65, and the two curves crossed at only a few wavelengths. Under TL84 or illuminant A, whose spectral power distributions differ, each band is weighted differently and the difference appears. This is metamerism: the reflectance of the two samples does not change with the light source; what changes is the tristimulus values the eye receives under each source.
2. **Velvet recipe**: The velvet's disperse recipe used a blue dye with high reflectance above 600 nm, so its long-wavelength reflectance was clearly higher than the cotton duvet cover's; TL84 has a strong emission peak at about 610 nm, which amplified this difference, so the velvet looked redder, i.e. purple, under TL84.
3. **Approval process**: Each component was approved only against the customer standard, which was a cotton fabric; nobody compared component to component at lab-dip stage, and no multi-illuminant assessment was specified.
4. **Measurement**: Velvet has a pile direction and its measured color varies with direction. The first measurement used one direction only, a reading error of about 0.3 ΔE.

## 3. Verification

1. **Harmonized measurement**: Velvet is measured once in each of 4 directions, 0°/90°/180°/270°, and averaged, with the pile direction marked on the sample; the cotton sateen is folded to an opaque number of layers. After remeasurement the component-to-component color difference under D65 was 0.5. Side by side in the light booth under D65 the two pieces showed no obvious difference, and the purple cast appeared only under TL84 and A, showing it was not caused by gloss or pile texture.
2. **Spectral comparison**: The two reflectance curves crossed 3 times between 450–600 nm, and above 600 nm the velvet's reflectance was clearly higher, consistent with the purple appearance.
3. **Reformulation**: The dyehouse used color-matching software to optimize the velvet recipe for curve shape (not just D65 color difference), switched to a blue disperse dye with lower long-wavelength reflectance, and made 3 rounds of lab dips:

   | Velvet recipe | Component ΔE under D65 | MI (D65 → TL84) | MI (D65 → A) | Three-illuminant visual (observers out of 5 seeing an obvious difference) |
   | :--- | :---: | :---: | :---: | :---: |
   | Original recipe | 0.5 | 2.6 | 2.1 | 5/5 |
   | Round 1 | 0.6 | 1.4 | 1.2 | 3/5 |
   | Round 3 (adopted) | 0.4 | **0.7** | 0.6 | 0/5 |

4. **Side-effect retest**: After the dye change, the velvet's colorfastness was retested to customer requirements: AATCC 16.3 xenon 20 AFU color change grade 4 (requirement ≥ 4); AATCC 61 2A color change 4–5, staining 4 (requirement ≥ 3.5), all meeting customer requirements. The new recipe's dye cost per meter is slightly higher.

## 4. Gate decision and standardization

- **Gate decision**: The round 3 recipe gave a component-to-component MI of 0.7 (≤ 1.0), D65 color difference of each component against the standard passed, none of the 5 observers saw an obvious difference under the three illuminants, and colorfastness passed; the customer signed off the lab dips and bulk dyeing was released. The cost was 2 extra rounds of lab dips and about 3 weeks' delay to bulk dyeing.
- **Standardization**:
  1. For coordinated sets mixing fibers or dye systems, the MI between components (D65 → TL84 and D65 → A) must be measured at lab-dip stage, with three-illuminant visual assessment, and both pieces signed off together;
  2. Dyehouse color matching targets the shape of the reflectance curve, and lab-dip submissions include reflectance curves;
  3. Directional fabrics (velvet, corduroy, brushed fabrics) have specified measurement directions and averaging rules;
  4. The first bulk dye lot is rechecked for component-to-component MI by the same method before dyeing continues.

## 5. STAR

- **Situation**: A cotton sateen duvet cover and a polyester velvet cushion cover each passed against the standard, but side by side under fluorescent light they clearly did not match; component-to-component MI was 2.6.
- **Task**: Resolve the metamerism between the set's components before bulk dyeing and change the lab-dip approval rules.
- **Action**: Harmonized the velvet measurement direction, compared the two reflectance curves, reformulated for curve shape, and after 3 rounds of lab dips retested colorfastness and three-illuminant visual.
- **Result**: Component-to-component MI fell from 2.6 to 0.7, the gate was passed and bulk released; the cost was 2 extra rounds of lab dips and about 3 weeks' delay to bulk dyeing.
