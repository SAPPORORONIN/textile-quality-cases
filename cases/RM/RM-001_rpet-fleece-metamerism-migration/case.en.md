## 1. Background

- **Fabric**: 100% GRS-certified recycled polyester (rPET) polar fleece, 280 GSM, brushed on both sides, anti-pilled on one side
- **Customer**: a US outdoor sustainability brand
- **Colors**: deep olive green, deep charcoal
- **Parties**: Material QA (lead), fabric team, dye house engineering, the brand's Asia color office
- **Exposure**: 150 tonnes of bulk fabric, equal to about 270,000 fleece jackets (about 0.55 kg each including cutting loss), garment value about $5,250,000 (FOB, about $19.4 each)
- **How it was caught**: after the first 8 dye lots (about 1.5 tonnes each, 12 tonnes in total) came off the finishing line, QA's first-lot release testing found two kinds of problem, metamerism and thermal migration, plus a pilling failure, with the other 138 tonnes of greige not yet dyed:
  1. **Metamerism**: under D65 the visual assessment against the standard was grade 4.5 and the instrumental ΔE CMC(2:1) = 0.6; under store CWF lighting and warm home lighting (illuminant A) it turned visibly reddish brown, with ΔE up to **2.8** and a metamerism index MI (D65 → A) of **2.85** (customer requires ΔE ≤ 0.8 under the primary illuminant and MI ≤ 0.5);
  2. **Thermal migration**: wet crocking was grade 3.5 out of the dye machine but fell to **grade 1.5** after heat-setting; AATCC 61 2A staining on nylon and polyester adjacent fabrics was **grade 2.0**;
  3. In addition, ASTM D3512 pilling after 3 launderings was **grade 2.5** (requirement ≥ 3.5).

---

## 2. 8D process

```mermaid
flowchart TD
    D1[D1: Dye and color team] --> D2[D2: Quantify: MI 2.85 / wet crocking 1.5 / pilling 2.5]
    D2 --> D3[D3: Stop further dyeing + dispose of 12 tonnes already dyed]
    D3 --> D4[D4: Root cause: spectral mismatch of recipe + thermal migration + brushing parameters]
    D4 --> D5[D5: Spectral color matching + reduction clearing + low-migration softener and heat-set window + brushing/shearing parameters]
    D5 --> D6[D6: Multi-illuminant and fastness verification]
    D6 --> D7[D7: SOP for dyeing and finishing dark recycled polyester]
```

### D2: Data

| Item | Method | Customer requirement | First-lot result | Severity |
| :--- | :--- | :--- | :--- | :---: |
| Color difference, primary illuminant | ASTM D2244, ΔE CMC(2:1), D65 | ≤ 0.8 | 0.6 | Pass |
| Metamerism | Customer MI definition (D65 → CWF / A) + AATCC EP9 multi-illuminant visual | MI ≤ 0.5 | **2.85** | S = 7 |
| Wet crocking | AATCC 8 | ≥ grade 3.0 | **Grade 1.5** | S = 8 |
| Laundering staining | AATCC 61 2A | Nylon/polyester adjacent ≥ grade 3.5 | **Grade 2.0** | S = 7 |
| Pilling | ASTM D3512, after 3 launderings | ≥ grade 3.5 | **Grade 2.5** | S = 6 |

### D3: Containment and Disposition
1. **Stop**: dyeing of the 138 tonnes of greige was paused pending confirmation of a new recipe.
2. **The 12 tonnes already dyed**:
   - Polyester can be reduction-stripped and redyed. The 8 lots were stripped one by one and the residual color measured first: 6 lots had even residual color (ΔE 0.8–1.4 against undyed greige) and were redyed with the new recipe; 2 lots (3 tonnes) had an uneven ground shade after stripping (ΔE 2.1–3.5 across the fabric) and were dyed over to black and redeployed as pocketing and lining for the brand's other black styles, avoiding scrap.
   - **The 6 redyed lots (9 tonnes) could not be judged on color alone**: this fabric had already been heavily brushed and sheared with the original parameters, and the free surface fibers are irreversible damage that stripping and redyeing cannot remove; reduction stripping, redyeing at 130 °C and a second heat-set may also cause slight alkaline weight reduction of the fine-denier rPET and crush the pile. So every lot was retested for color, fastness, pilling, burst, weight and dimensions. Results: MI 0.31–0.42 (≤ 0.5 for both D65 → A and D65 → CWF), wet crocking grade 3.5–4.0 and staining ≥ 3.5 passed, but pilling after 3 launderings was only **grade 2.5–3.0**, a fail.
   - **Remedy**: a re-shearing trial on 1 lot, trimming only the free surface fibers with no further brushing: pilling rose to grade 3.5, weight fell from 276 to 269 g/m² (customer specification 280 ± 5%, i.e. 266–294 g/m²), ASTM D3786 burst strength was 92% of new fabric and met the customer requirement, post-wash dimensions were −3.8% / −2.2% (specification ±5%), and the customer's color office confirmed the hand was within the acceptable grade. The other 5 lots were re-sheared with the same parameters and released after lot-by-lot retests showed pilling grade 3.5, weight 267–272 g/m² and all other items passing.
   - **The 3-tonne gap**: after the 3 tonnes dyed black went to other styles, this order was short about 3 tonnes of fabric (about 5,450 garments at 0.55 kg each). The fabric mill knitted 3 tonnes of greige from leftover yarn of the same rPET yarn lot (about 1 week, with the GRS transaction certificate carried over from the same yarn lot), which was dyed and finished with the new recipe together with the 138 tonnes, so the order quantity was unchanged; the replacement greige cost about $9,600 (about $3.2/kg).
   - Stripping, redyeing and dyeing over cost about $54,000, re-shearing and retesting 9 tonnes about $6,000, and the replacement greige about $9,600, a total of about **$69,600**, borne by the dye house.
3. **Delivery**: sampling and confirming the new recipe took 9 days, during which the replacement greige was knitted; cutting started about 2 weeks later than planned; the garment factory adjusted its schedule, and overall garment delivery was unaffected.

### D4: Root Cause Analysis

#### 1. Why metamerism?
- **Mechanism**: metamerism means two samples match under one light source but not under another, because their **spectral reflectance curves have different shapes** and their tristimulus values happen to be equal under only one source. Reflectance is a property of the sample and does not change with the light source; what changes is how each source's spectral power distribution weights each wavelength.
- The dye-house master matched the olive green by experience with three dyes, "yellow + red + black", whose reflectance curve was clearly higher than the standard's in the 600–700 nm range (the standard had been dyed with a different set of dyes). Under D65 the tristimulus values were close; under illuminant A and CWF, which have more red, the long-wavelength difference was amplified and the color shifted reddish brown.
- **Role of rPET**: different lots of recycled chip differ in intrinsic viscosity, crystallinity and base color, which affects dye uptake and lot-to-lot shade, so dye lots must be managed by yarn lot; but it **was not the cause of this metamerism**.
- **System cause**: lab dips were assessed only under D65, and MI was never checked under the customer's secondary illuminants.

#### 2. Why did wet crocking drop after heat-setting?
- Disperse dyes are nonionic and hydrophobic; at 170–175 °C heat-setting, chain mobility in the amorphous regions of polyester increases and some dye diffuses from inside the fiber to the surface;
- The softener and surfactant applied before heat-setting dissolve disperse dyes and "hold" the migrated dye on the fiber surface as loose dye;
- Only one reduction clearing was done after dyeing, so unfixed dye in the dark shades was not fully removed.

#### 3. Why was pilling poor?
- Brushing and shearing of the polar fleece were too aggressive, creating many free fibers of uneven length; polyester is strong, so the pills do not break off easily.

### D5: Corrective actions
1. **Color matching**: spectrophotometric matching to the spectral curve, choosing a dye combination whose reflectance curve shape is close to the standard's (mainly high-sublimation-fastness disperse dyes, with specific dyes supplied by the dye maker by C.I. number and the recipe locked in the lab dip approval); lab dips must be assessed under D65, CWF and A, with MI calculated.
2. **Reduction clearing**: two reduction clearings after dyeing dark shades (sodium hydrosulfite + alkali, about 80 °C), with the end point judged by the color of the clearing liquor and wet crocking results. Reduction clearing breaks down unfixed disperse dye on the fiber surface so it can be washed off.
3. **Heat-setting and softener**: softener changed to a low-thermal-migration type; heat-set temperature lowered from 175 °C to 160 ± 3 °C, with somewhat longer dwell. Because the heat-set temperature fell, post-wash dimensional change was retested and confirmed still within the customer specification (−3.5% / −2.0%, specification ±5%).
4. **Pilling**: brushing card-wire pressure and passes reduced and shearing height optimized, improving pilling to grade 3.5. Lighter brushing changes pile height, loft and weight, so these were re-checked: weight 278 g/m² (specification 280 ± 5%), thickness 3.1 mm (approved quality sample 3.2 mm, customer tolerance ±10%), and hand confirmed within the acceptable grade by the customer's color office against the quality sample.
5. **Yarn lots**: rPET yarn is assigned to dye lots by yarn lot, and different yarn lots are never mixed in one dye lot.

### D6: Verification
- 3 consecutive lots on the new recipe, 4.5 tonnes in total, tested at a third-party lab:
  - ΔE ≤ 0.45 under D65, CWF and A, MI = **0.28**;
  - Wet crocking **grade 4.0**; AATCC 61 2A staining: nylon adjacent **grade 4.0–4.5**, polyester adjacent **grade 4.0** (both were grade 2.0 before);
  - Pilling after 3 launderings **grade 3.5**;
  - Post-wash dimensions within specification.
- For MI, both multi-illuminant visual records and instrumental data are kept; a single number is never used to claim "no color difference".
- After QA issued the fabric release green card, the 138 tonnes were dyed and finished with the new recipe in lots, with first-article release on every dye lot.

### D7: Standardization
1. Issued the "Dyeing, Finishing and Fastness Control SOP for Dark Recycled Polyester" (SOP-MAT-055): multi-illuminant lab dip assessment, reduction clearing end point, heat-set temperature and softener type are controlled items;
2. Fabric release adds a quick wet-crocking spot check after heat-setting and an MI calculation;
3. GRS transaction certificates (TC) are mapped one to one to yarn lots, supporting recycled content claims (FTC Green Guides).

---

## 3. Interview STAR Talking Points

> **Interviewer**: "How do you catch fabric risks before cutting, to avoid large garment losses?"

- **Situation**: "On 150 tonnes of rPET fleece fabric, release testing after the first 8 dye lots found the color jumped under store and home lighting, with MI 2.85, and wet crocking fell from grade 3.5 to 1.5 after heat-setting."
- **Task**: "As Material QA, I had to pin down the root cause before the remaining 138 tonnes of greige were dyed, and deal with the 12 tonnes already dyed."
- **Action**:
  1. Spectral analysis showed the experience-based recipe's reflectance curve differed from the standard at long wavelengths, a classic case of metamerism; we switched to spectral color matching, with lab dips assessed under three illuminants;
  2. The thermal migration came from 175 °C heat-setting plus softener dissolving the disperse dye, and insufficient reduction clearing; we lowered the temperature to 160 °C, switched to a low-migration softener, added a second reduction clearing, and retested post-wash dimensions;
  3. Of the 12 tonnes already dyed, 9 tonnes still failed pilling after stripping and redyeing, and were released only after re-shearing and passing retests of pilling, strength, weight and dimensions; 3 tonnes were dyed over to black and used as lining.
- **Result**: "MI fell to 0.28, wet crocking reached grade 4.0, and staining was grade 4.0–4.5 on nylon and 4.0 on polyester; the 138 tonnes were produced with the new recipe. Cutting started about two weeks late, but overall garment delivery was unaffected and no fabric was scrapped."
