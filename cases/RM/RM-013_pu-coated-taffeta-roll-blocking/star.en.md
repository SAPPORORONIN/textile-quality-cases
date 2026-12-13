---
case: "RM-013"
version: "1.0.1"
updatedAt: "2026-12-12"
---
# STAR Script: RM-013 PU-coated nylon taffeta: blocking in the roll

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:RM-013).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a problem where the equipment showed normal but the process had actually drifted. How did you find it?" | On-site verification, measurement system awareness | The control system measured air temperature, and a traveling logger found the fabric was actually about 22 °C cooler |
| "When two factors are present at once, how do you tell the main cause from a contributing one?" | Root cause analysis, DOE | A split trial on one paste lot on the pilot line pulled temperature and crosslinker apart |
| "How did you disposition nonconforming fabric that had already reached downstream?" | Disposition decisions, awareness of cost | Unopened rolls were post-cured, retested and released, blocked parts were removed, and cut panels were scrapped and recut with compensation under the agreement |

## 2. 30-second version

"On PU-coated nylon taffeta, two garment factories reported the coated face sticking to the back of the next layer when unrolling. Retesting 30 lots, the median blocking grade was only 2, against a customer spec of ≥ 4. I stratified by before and after an oven overhaul, then measured fabric temperature with a logger traveling with the fabric, and found the exhaust damper had been left fully open after the overhaul, so the last zone's fabric was only about 128 °C, about 22 °C below the setpoint; hand-dosed crosslinker also varied a lot. A split trial on the pilot line confirmed low temperature was the main cause and short crosslinker a contributing factor. After locking the damper, charting weekly temperature surveys, switching crosslinker to a metering pump and adding a cooling cylinder before winding, 37 of 40 lots after the change were ≥ 4, median 4. The cost was post-curing the failing lots already shipped, scrapping and recutting about 1,900 cut panels with about $14,500 in compensation from the mill, a slightly firmer coating, and the extra testing workload of weekly temperature surveys and a blocking test on every lot."

## 3. 2-minute version

### Situation
"The fabric was 70D nylon taffeta with a one-side solvent-based two-component PU coating, for rainwear and lightweight waterproof jackets, supplied in rolls to several garment factories. The customer's fabric spec (a customer requirement, not a legal one): blocking by the customer's roll-simulation method, coated face against back, about 20 kPa pressure, 50 °C / 24 h, graded 1–5, requirement ≥ 4; hydrostatic pressure per AATCC 127, ≥ 3,000 mm before washing. Over the last 3 months, two garment factories reported blocking on unrolling, with the coating glossy or flaking once pulled apart, slower spreading, and some cut panels downgraded for appearance. I retested 30 coating lots: median blocking grade 2, only 11 lots ≥ 4, with hydrostatic pressure passing on all of them."

### Task
"I had to find the cause of blocking and get coating lots consistently to grade 4, while dispositioning the failing lots that had already shipped."

### Action
1. **Stratify by time**: of the 8 lots before the overhaul, 7 were ≥ 4; of the 22 after it, only 4 were ≥ 4. The problem pointed to what changed around the oven overhaul.
2. **Measure actual fabric temperature**: a temperature logger traveling with the fabric measured fabric temperature. The last zone was set to 150 °C, but measured only about 128 °C. The reason was that the exhaust damper was left fully open after the overhaul, drawing off a large share of hot air; the control system measures air temperature, so it showed normal.
3. **Check crosslinker addition**: operators added crosslinker by hand per drum, and a check of 12 drums found additions ranging from -30% to +15% of the recipe amount.
4. **Separate the factors with a split trial**: one paste lot split into cells on the pilot line, 3 lengths coated per cell: 128 °C at the recipe amount, grade 2; 140 °C at the recipe amount, grade 3; 150 °C at 70% of the recipe amount, grade 3; 150 °C at the recipe amount, grade 4.5. Low temperature was the main cause and short crosslinker a contributing factor. Another length at 150 °C with the recipe amount was stored at 45 °C and at 30 °C for 1 week each and graded 4–4.5 both times, showing that with full crosslinking, winding and warehouse temperature aren't the main cause.
5. **Correct and prevent recurrence**: the damper opening was calibrated and locked, while keeping the online solvent monitor at ≤ 25% LEL and staying above the minimum safe exhaust volume; fabric temperature is surveyed weekly with a traveling logger, last-zone fabric temperature goes on a control chart, and the line stops for checks outside 148–155 °C; crosslinker is now dosed by a metering pump in proportion to resin flow, with an alarm; a cooling cylinder keeps fabric ≤ 35 °C before winding; and every coating lot is tested for blocking and released only at ≥ 4.
6. **Disposition lots already shipped**: of the 19 failing lots, the 7 in the mill's warehouse and the unopened or partly used rolls at the garment factories were post-cured at standard temperature, and released or exchanged after each roll retested at ≥ 4; parts that had already blocked, gone glossy or flaked can't be restored by post-curing, so the garment factories removed them at spreading."

### Result
"Over 40 coating lots in about 3 months after the change, the median blocking grade was 4, with 37 lots ≥ 4 and 3 lots at 3.5, all on the day the metering pump's tubing was replaced, and those retested at 4 after post-curing and were released. Last-zone fabric temperature stayed within 148–155 °C for all 12 weeks, neither garment factory reported blocking on unrolling in the 2 months after the change, and hydrostatic pressure was above 3,000 mm both before and after. The cost: the failing lots already shipped had to be post-cured; about 1,900 cut panels with appearance defects were scrapped and recut, with the mill compensating about $14,500 for fabric and recutting labor under the supply agreement; the coating was slightly firmer with fuller crosslinking; and weekly temperature surveys and a blocking test on every lot added testing workload. On the system side, restart acceptance after maintenance now includes measured fabric temperature, crosslinker ratio, last-zone fabric temperature and winding temperature are listed as critical parameters, and blocking became an outgoing lot test."

## 4. Follow-up questions and answer points

### 1. "The control system showed normal temperature. Why measure with a traveling logger anyway?"
- The stratification already pointed to before and after the overhaul: 7 of 8 lots passed before it, and only 4 of 22 after.
- The control system measures air temperature, not fabric temperature. With the damper fully open, hot air gets drawn off, and the air probe still shows normal; only a traveling logger shows the fabric was actually only about 128 °C.

### 2. "How did you establish that temperature was the main cause, not variation in crosslinker dosing?"
- One paste lot split into cells on the pilot line: with the recipe amount unchanged, raising temperature from 128 °C to 150 °C took it from grade 2 to 4.5; holding 150 °C with only 70% of the recipe crosslinker gave grade 3.
- So low temperature is the main cause and short crosslinker a contributing factor, and both needed fixing.

### 3. "Do the winding temperature and hot summer warehouse count as causes?"
- Fully crosslinked samples stored at 45 °C and 30 °C for 1 week each both graded 4–4.5, so they aren't the main cause.
- But they make blocking worse when crosslinking is incomplete, so we still added a cooling cylinder to keep fabric ≤ 35 °C before winding.

### 4. "Couldn't you just close the exhaust damper a bit? Why stress the safe exhaust volume?"
- This coating is solvent-based (a DMF system), and closing the exhaust too far raises the solvent concentration inside the oven.
- So when calibrating the opening, we also kept the online solvent monitor at ≤ 25% LEL, and the opening can't go below the minimum safe exhaust volume. You don't trade safety for temperature.

### 5. "How did you handle the fabric that had already shipped? Who bore the loss?"
- Unopened and partly used rolls, and the 7 lots in the mill's warehouse, were post-cured at standard temperature, and released or exchanged after each roll retested at ≥ 4.
- Parts already blocked, glossy or flaking can't be restored by post-curing and were removed at spreading; about 1,900 cut panels with appearance defects were scrapped and recut, with the mill paying about $14,500 under the supply agreement.

### 6. "There were still 3 failing lots after the change. How do you explain that? Why not report Cpk?"
- All 3 were grade 3.5, on the day the metering pump's tubing was replaced, and retested at 4 after post-curing and were released. The case doesn't say whether tubing changes were added to the checklist, so you can raise that as an improvement suggestion.
- Blocking is graded 1–5, which isn't suited to Cpk, so only the pass rate and grade distribution are reported.

## 5. Common mistakes

- **Calling the customer spec a legal requirement**: blocking ≥ 4 and hydrostatic pressure ≥ 3,000 mm are the customer's fabric spec, not regulatory limits; AATCC 127 is a test method.
- **Getting main and contributing causes backwards**: low cure temperature is the main cause, short crosslinker a contributing factor, and winding and warehouse temperature aren't the main cause when crosslinking is complete.
- **Saying "the equipment broke"**: the oven itself wasn't broken. The damper was left fully open after the overhaul, and the control system measured air temperature, so it showed normal.
- **Saying post-curing saved all the fabric**: parts already blocked, glossy or flaking can't be restored and can only be removed, and the cut panels had to be scrapped and recut.
- **Talking only about results, not the cost**: about 1,900 panels scrapped, about $14,500 in compensation, a slightly firmer coating and the added testing workload. Bring all of these up yourself.
- **Calculating Cpk on graded data**: blocking is graded data, so report only the pass rate and grade distribution.

## 6. Debrief: if I did it again

- Restart acceptance after equipment maintenance should have included measured fabric temperature from the start, and the problem might have been caught on the first lot after the overhaul rather than waiting for garment factories to report it.
- Before the change, blocking wasn't an outgoing lot test, so the blocking risk was left to surface downstream at unrolling.
- The variation in hand-dosed crosslinker had existed for a long time. Critical parameters should be written clearly on the process card and controlled by metering, not left until they stack with a temperature problem to show up.
