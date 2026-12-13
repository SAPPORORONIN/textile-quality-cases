---
case: "HT-019"
version: "1.0.1"
updatedAt: "2026-12-13"
---
# STAR Script: HT-019 Cotton sateen duvet cover and polyester velvet cushion cover: metamerism within a set, caught pre-production

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:HT-019).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Every component passed against the standard. Why didn't they match when put together?" | Professional understanding of color management | Metamerism: the two dye sets have differently shaped spectra and only matched under D65 |
| "Tell me about a time you caught a problem before production." | Prevention, gates | Bulk dyeing hadn't started, and the problem was stopped at lab-dip stage |
| "You found a gap in the approval process. How did you fix it?" | System improvement | Mixed-fiber sets now have a component-to-component MI and three-illuminant visual gate, with both pieces signed off together |

## 2. 30-second version

"A dusty-blue bedding set had a cotton sateen duvet cover dyed with reactive dyes and a polyester velvet cushion cover dyed with disperse dyes. Each passed against the standard under D65, but at the pre-production meeting customer QA put the two side by side, and under fluorescent light the velvet looked clearly purple. Retested, the MI between the components was 2.6, against a customer requirement of ≤ 1.0. I first harmonized the velvet's measurement direction, then compared the two reflectance curves and confirmed a blue dye in the velvet recipe had high reflectance above 600 nm. The dyehouse reformulated for curve shape, and by the 3rd round of lab dips MI was down to 0.7, none of the 5 observers saw an obvious difference under the three illuminants, and colorfastness retests passed. The cost was 2 extra rounds of lab dips, bulk dyeing delayed about 3 weeks, and slightly higher dye cost per meter on the new recipe."

## 3. 2-minute version

### Situation
"The product was a dusty-blue coordinated bedding set: a 100% cotton sateen duvet cover and pillowcases, reactive dyed, with 2 polyester velvet decorative cushion covers, disperse dyed, sold in one package on one page, a program of about 30,000 sets. The customer required each component to be measured instrumentally per AATCC EP6 and calculated with CMC(2:1) per AATCC EP14, ≤ 1.0 against the standard under D65/10°; metamerism index MI ≤ 1.0 between the set's components (D65 → TL84); and AATCC EP9 visual assessment with no obvious color difference under D65, TL84 and A. These are all customer requirements. In development the two pieces were submitted separately: the duvet cover was ΔE 0.6 against the standard and the velvet 0.8, each passing. At the pre-production meeting, customer QA looked at the two side by side for the first time, the velvet looked clearly purple, and the retested component-to-component MI was 2.6, with D65 → A MI of 2.1. Bulk dyeing hadn't started yet."

### Task
"I had to resolve the metamerism between the set's components to within the customer requirement before bulk dyeing, confirm the reformulation wouldn't create colorfastness problems, and add component-to-component comparison to the lab-dip approval rules."

### Action
1. **Harmonize the measurement method first**: velvet has a pile direction, and the first measurement used one direction only, a reading error of about 0.3 ΔE. We switched to measuring once in each of 4 directions, 0°/90°/180°/270°, and averaging, with the pile direction marked on the sample; the cotton sateen was folded to opacity before measuring. After remeasurement, the component-to-component color difference under D65 was 0.5.
2. **Rule out texture and gloss**: in the light booth under D65, the two side by side showed no obvious difference, and the purple cast only appeared under TL84 and A, which showed it wasn't caused by gloss or pile texture but by metamerism.
3. **Compare reflectance curves**: the two curves crossed only 3 times between 450–600 nm, and above 600 nm the velvet's reflectance was clearly higher. The velvet recipe used a blue disperse dye with high long-wavelength reflectance, and TL84 has a strong emission peak at about 610 nm, which amplified the difference, so the velvet looked redder under TL84 and appeared purple.
4. **Reformulate for curve shape**: I had the dyehouse use color-matching software targeting the shape of the reflectance curve, not just D65 color difference, and switch to a blue disperse dye with lower long-wavelength reflectance, over 3 rounds of lab dips. Round 1 gave MI 1.4, and 3/5 observers still saw a difference; round 3 gave MI 0.7, D65 → A 0.6, and 0/5 on the three-illuminant visual.
5. **Retest side effects**: with the dye changed, the velvet's colorfastness was retested to customer requirements: AATCC 16.3 xenon 20 AFU color change grade 4; AATCC 61 2A color change 4–5 and staining 4, all meeting customer requirements.
6. **Gate decision and lock it in**: the round 3 recipe passed everything, and bulk dyeing was only released after the customer signed off the lab dips. As rules: coordinated sets mixing fibers or dye systems must have the MI between components measured at lab-dip stage (D65 → TL84 and D65 → A) with a three-illuminant visual, and both pieces signed off together; dyehouse lab-dip submissions include reflectance curves; directional fabrics like velvet, corduroy and brushed fabrics have specified measurement directions and averaging rules; and the first bulk dye lot is rechecked for component-to-component MI by the same method before dyeing continues."

### Result
"Component-to-component MI fell from 2.6 to 0.7, D65 → A from 2.1 to 0.6, none of the 5 observers saw an obvious difference under the three illuminants, colorfastness passed, and bulk dyeing was released after passing the gate. The cost was 2 extra rounds of lab dips, bulk dyeing delayed about 3 weeks, and slightly higher dye cost per meter on the new recipe (the case doesn't give the amount). The system gain is that a set's colors are no longer approved only against the standard one piece at a time: component-to-component MI and multi-illuminant visual are now a lab-dip gate."

## 4. Follow-up questions and answer points

### 1. "Both pieces passed against the standard. Why didn't they match together?"
- The two pieces used two dye sets with differently shaped reflectance curves. The dyehouse only had to pass color difference under D65, and the curves crossed at only a few wavelengths.
- Under TL84 or illuminant A, with a different spectral power distribution, each band is weighted differently and the color difference appears. The samples' reflectance doesn't change with the light source; what changes is the tristimulus values the eye receives.
- The standard was a cotton fabric, and each component was only approved against the standard on its own, so nobody compared component to component at lab-dip stage. That was a process gap.

### 2. "How did you know it was metamerism and not the velvet's gloss or pile texture?"
- In the light booth under D65, the two side by side showed no obvious difference, and the purple cast only appeared under TL84 and A. If it were gloss or texture, changing the light source wouldn't make the difference appear or disappear.
- The spectral comparison backs it up: above 600 nm the velvet's reflectance is clearly higher, consistent with it looking purple.

### 3. "Why not just have the dyehouse tighten the D65 color difference?"
- The original recipe's D65 component-to-component color difference was only 0.5, but MI was 2.6; round 1 was 0.6 under D65 and MI was still 1.4. A small D65 color difference doesn't mean it still matches under another light source.
- So the color-matching target had to change to curve shape, and only round 3, with D65 0.4 and MI 0.7, met both.

### 4. "Why does the velvet's measurement direction matter so much?"
- Velvet's measured color varies with pile direction, and measuring only one direction gives a reading error of about 0.3 ΔE, which muddies the judgment.
- We switched to averaging four directions and marking pile direction; for visual assessment, the two pieces also have pile aligned away from the observer, viewed at about 45°.
- Be clear that the measurement error was interference to rule out first, not the root cause of the purple cast.

### 5. "Did changing the dye cause any other problems?"
- Colorfastness was retested to customer requirements: AATCC 16.3 xenon 20 AFU color change grade 4, requirement ≥ 4; AATCC 61 2A color change 4–5 and staining 4, requirement ≥ 3.5, all meeting the requirements.
- The cost is slightly higher dye cost per meter on the new recipe. The case doesn't give the amount, so don't make one up in the interview.

### 6. "The customer's MI only specifies D65 → TL84. Why look at illuminant A too?"
- The customer's visual assessment itself requires no obvious color difference under all three of D65, TL84 and A.
- The original recipe's D65 → A MI was also 2.1, and looking only at TL84 would miss the risk under one light source, so the locked-in rule measures both MIs.

### 7. "Was a 3-week delay worth it?"
- When the problem was found, bulk dyeing hadn't started, so the cost was only 2 rounds of lab dips, about 3 weeks' delay and slightly higher dye cost, with no work in process or finished goods to disposition.
- This case doesn't estimate how much it would have cost to find it after bulk dyeing, so don't make up that number; what I can say is that the first-lot recheck rule keeps the problem from slipping past bulk.

## 5. Common mistakes

- **Calling MI ≤ 1.0 and ΔE ≤ 1.0 regulations or industry standards**: these are all customer requirements; AATCC EP6, EP9 and EP14 are test and assessment methods, and this case involves no legal requirements.
- **Describing metamerism as "the color changes under different lights"**: the samples' reflectance doesn't change with the light source; what changes is the tristimulus values under different sources.
- **Treating the measurement direction error as the root cause**: the roughly 0.3 ΔE direction error is measurement interference; the root cause is the two dye sets' differently shaped spectra, the velvet using a blue dye with high long-wavelength reflectance, plus the process gap of approving each piece only against the standard.
- **Mixing up the two MI numbers**: 2.6 is D65 → TL84 and 2.1 is D65 → A; the adopted recipe gives 0.7 and 0.6 respectively.
- **Talking only about MI coming down, not the cost**: 2 extra rounds of lab dips, bulk dyeing delayed about 3 weeks, and slightly higher dye cost. Bring all of these up yourself.
- **Stating the visual result in absolute terms**: the accurate wording is that none of the 5 observers saw an obvious color difference under the three illuminants, not "no color difference at all".

## 6. Debrief: if I did it again

- The problem was found by customer QA at the pre-production meeting, not stopped by our own approval process. A debrief should admit up front that a set's pieces should have been signed off together from the start of development, not approved one by one against a cotton standard.
- Dyehouse color matching should have targeted curve shape and included reflectance curves from the first round, which might have saved a round or two of lab dips and shortened the delay.
- Measurement direction and averaging rules for directional fabrics like velvet should be written into the color measurement method in advance, not harmonized after a problem.
