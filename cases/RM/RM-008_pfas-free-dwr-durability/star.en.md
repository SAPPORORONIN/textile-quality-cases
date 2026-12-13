---
case: "RM-008"
version: "1.1.2"
updatedAt: "2026-12-12"
---
# STAR Script: RM-008 C0 DWR replacing PFAS: spray-rating washdown after laundering

> Practice script. This is a sample case, and "I" in the script means the Material QA lead who led the project in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:RM-008).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "How do you handle the effect of a regulation-driven material substitution on product performance?" | Balancing compliance and performance | TOF compliance is the precondition, and DOE brought back post-wash water repellency |
| "Tell me about a time you used DOE to solve a process problem." | Experimental design, factor screening | A 2³ full factorial showed curing temperature was the biggest factor, then a confirmation trial traded off hand |
| "The technical specs pass, but consumers might still be unhappy. How do you handle that?" | Consumer perspective, choice of metrics | Passing hydrostatic head doesn't mean you stay dry; the spray rating is what covers wet-out |

## 2. 30-second version

"About 60 tonnes of outdoor jacket fabric had to switch from C6 fluorinated DWR to C0 fluorine-free DWR to meet California AB 1817. The first trial batch had an initial spray rating of 90, but after 5 washes per AATCC 135 it fell to 50, against a customer requirement of ≥ 70. My read was that the finishing mill had carried over C6's 150 °C/30 s cure, so C0 didn't crosslink fully, and the softener was taking up anchoring sites. After screening with a 2³ DOE, we settled on 165 °C/50 s with softener applied after the DWR and cut to 8 g/L, and the rating after 5 washes came back to 80, with TOF < 20 ppm and hydrostatic head unaffected. The cost was about 5 more weeks of fabric development than planned, and giving up the DOE's top combination at 85 because the hand was stiff and the color slightly yellow."

## 3. 2-minute version

### Situation
"This was a 100% polyester Taslan 230T fabric with a PU microporous coating and a DWR topcoat, for a lightweight outdoor jacket, about 60 tonnes of bulk fabric, about 200,000 jackets, with a garment value of about $6,000,000. California AB 1817 bans intentionally added PFAS in textiles from January 1, 2025, with total organic fluorine (TOF) ≥ 100 ppm treated as regulated, dropping to 50 ppm from January 1, 2027. That's a legal requirement. This style is a lightweight jacket for general consumers, so it doesn't fall under the delayed exemption for 'outdoor apparel for severe wet conditions', and after switching to C0 it doesn't need that exemption anyway. The brand decided to fully phase out C6 fluorinated DWR for the 2025 fall/winter season and use C0. The first C0 trial fabric had an initial AATCC 22 spray rating of 90, about the same as C6; but it was 80 after 1 wash, 70 after 3, and only 50 after 5, against a customer requirement of ≥ 70 after 5 washes, where the original C6 formula scored 80 under the same conditions. The PU coating's hydrostatic head was still 10,200 mm after 5 washes, above the 10,000 mm requirement, so the waterproof barrier was intact, but the surface wets out and no longer beads water, and consumers feel 'soaked' when they wear it."

### Task
"I was responsible for where fabric QA and sustainability compliance meet. I had to bring the spray rating after 5 washes back above the customer requirement while keeping TOF below the AB 1817 threshold (100 ppm now, 50 ppm from 2027), without affecting the coating's hydrostatic head, the hand or the color."

### Action
1. **Find the degradation mechanism first**: C6's perfluorocarbon chains form a dense low-surface-energy layer (about 10–15 mN/m) that resists laundering abrasion; C0 is based on silicone, wax or polyurethane modifications, with a surface energy of about 20–25 mN/m and weaker wash resistance. More importantly, the process: the finishing mill had carried over C6's 150 °C/30 s, while C0's isocyanate-type crosslinker needs a higher temperature, with the supplier recommending 165 ± 5 °C/45 s, so crosslinking was incomplete and the DWR didn't anchor well. On top of that, the amino-silicone softener formed a film on the fiber surface and took up the DWR's anchoring sites.
2. **Screen factors with DOE**: a 2³ full factorial DOE with curing temperature (150 / 170 °C), curing time (30 / 60 s) and softener sequence (before / after DWR) as factors, 8 combinations with 3 specimens each, and the spray rating after 5 washes as the response. Curing temperature had the largest main effect (+25 points), time came next (+10 points), and temperature × softener sequence had a significant interaction (+8 points). The best combination, 170 °C/60 s with softener after, scored 85 after 5 washes.
3. **Trade off with a confirmation trial**: 170 °C/60 s made the hand stiff and the coating slightly yellow, so we went down to 165 °C/50 s with softener after and cut from 15 g/L to 8 g/L, which scored 80 after 5 washes, with hand and color within the customer's acceptance range.
4. **Bulk validation and compliance recheck**: 5 consecutive dye lots, about 7.5 tonnes of fabric, were finished on the new parameters, scoring 78–82 per lot after 5 washes, averaging 80, and 70–75 after 10 washes. Hydrostatic head after 5 washes was 10,300–10,700 mm, averaging 10,500 mm. A third-party lab measured TOF by combustion ion chromatography (CIC): the C0 fabric was < 20 ppm, and the C6 control about 800–1,200 ppm.
5. **Lock in the process and care information**: DWR concentration, curing temperature 165 ± 3 °C, time 50 ± 5 s, softener concentration and application step went into a controlled process card, and the finishing mill can't change them on its own. C0's water repellency is partly 'reactivated' by household dryer heat, so the customer asked for the care label to recommend 'tumble dry, medium' rather than high heat, to avoid damaging the PU coating, and for the hangtag to say that tumble drying helps restore water repellency."

### Result
"The spray rating after 5 washes went from 50 back to 80, above the customer's ≥ 70 requirement; TOF was < 20 ppm, meeting AB 1817; hydrostatic head averaged 10,500 mm, so changing the DWR didn't affect the coating. The 60 tonnes of bulk went into production on the new parameters. The cost was about 5 more weeks of fabric development than planned; for hand and color we gave up the DOE's top combination at 85 and accepted 80; and softener use was cut to 8 g/L. The case records no scrap or dollar loss."

## 4. Follow-up questions and answer points

### 1. "Hydrostatic head was still 10,200 mm after washing, so water can't get in. Why care about the spray rating?"
- Hydrostatic head covers the waterproof barrier of the PU coating, and the spray rating covers surface repellency. Once the DWR fails, the outer layer absorbs water, gets heavier and feels cold, and that's wet-out.
- Even though water doesn't get through to the inside, consumers experience it as 'not waterproof', which strongly drives returns and bad reviews. So you look at both metrics, and one can't stand in for the other.

### 2. "The DOE optimum was 85. Why not just use 170 °C/60 s?"
- At 170 °C/60 s the fabric hand was stiff and the coating slightly yellow, which is about whether the garment can sell, not just the test score.
- The confirmation trial at 165 °C/50 s, softener after at 8 g/L, scored 80 after 5 washes, above the 70 requirement, with hand and color confirmed acceptable by the customer. It's a deliberate trade-off, so say plainly what you gave up.

### 3. "How did you prove you were actually compliant after changing the DWR?"
- Compliance is about TOF: a third-party lab tested by combustion ion chromatography, and the C0 fabric was < 20 ppm, below AB 1817's current 100 ppm and the 50 ppm threshold from 2027.
- C6 fabric was also tested as a control, at about 800–1,200 ppm, showing the method can tell fluorinated finishes apart.
- Watch the wording: it's < 20 ppm. Don't call it 'zero fluorine' or 'no fluorine at all'.

### 4. "The DOE only had 3 specimens per group. What justified going straight to bulk?"
- The DOE was for screening factors and finding direction, not a basis for release.
- Release rested on the validation afterward: 5 consecutive dye lots, about 7.5 tonnes of fabric, scoring 78–82 per lot after 5 washes and averaging 80; 70–75 after 10 washes, still within requirements; hydrostatic head 10,300–10,700 mm.

### 5. "Isn't 'dryer reactivation' pushing performance responsibility onto the consumer?"
- No. The 80 was measured under the AATCC 135 procedure, which already includes a low-temperature tumble dry, so it doesn't depend on the consumer doing anything extra to pass.
- Recommending 'tumble dry, medium' on the care label and saying on the hangtag that drying helps restore repellency was the customer's request, and its role is to help consumers keep the performance. 16 CFR 423 governs the care instructions themselves; in its glossary, medium for drying just means 'set dryer at medium heat', with no temperature; the 87–111 °F Warm range is a wash water temperature and can't be used to describe drying.

### 6. "Why did the finishing mill use the wrong parameters to start with? How do you prevent it from now on?"
- C6 has a wide curing window, anywhere from 150–170 °C, so the finishing mill carried over C6's 150 °C/30 s, while the supplier recommended 165 ± 5 °C/45 s for C0.
- Prevention relies on locking down the process card: curing temperature 165 ± 3 °C, time 50 ± 5 s, DWR concentration, softener concentration and application step all go into a controlled process card, and the finishing mill can't change them on its own.

## 5. Common mistakes

- **Mixing up customer requirements and regulations**: the TOF threshold comes from California AB 1817 (100 ppm now, 50 ppm from 2027) and is a legal requirement; a spray rating ≥ 70 after 5 washes is a customer requirement, not a regulatory limit.
- **Confusing the optimal combination with the parameters adopted**: the DOE optimum was 170 °C/60 s (85 points), but what was actually adopted was the confirmation trial's 165 °C/50 s with softener after at 8 g/L (80 points).
- **Getting primary and secondary backwards**: curing temperature has the most effect, curing time comes next, and softener sequence works mainly through its interaction with temperature.
- **Using passing hydrostatic head to say 'waterproofing is fine'**: the problem in this case was exactly that hydrostatic head passed while surface repellency failed.
- **Saying 'more crosslinker' solved it**: the improvements in this case were curing temperature, time, and softener step and concentration. There's no data on changing the crosslinker amount, so don't go there.
- **Talking only about results, not the cost**: about 5 more weeks of fabric development, and giving up the 85-point combination for hand and color. Bring all of these up yourself.

## 6. Debrief: if I did it again

- The switch to C0 should have been treated as a new process from the start: comparing the supplier's recommended 165 ± 5 °C/45 s with the C6 parameters the finishing mill carried over before starting might have caught the under-crosslinking before the first trial batch, cutting part of the delay.
- Compatibility of softeners and other finishing auxiliaries should be reviewed together during the formula switch, not analyzed after the post-wash rating drops.
- 70–75 after 10 washes leaves little margin over the 70 requirement, so after bulk starts, the post-wash spray rating should keep being monitored with samples from every dye lot.
