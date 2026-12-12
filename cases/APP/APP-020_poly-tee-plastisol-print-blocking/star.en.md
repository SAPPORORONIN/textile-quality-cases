---
case: "APP-020"
version: "1.0.2"
updatedAt: "2026-12-12"
---
# STAR Script: APP-020 Plastisol print blocking to polybags after sea freight on polyester athletic T-shirts

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:APP-020).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a problem you only found once goods reached the customer's warehouse. How did you handle goods already landed and in transit?" | Containment, disposition decisions | 100% sorting at the DC: marked pieces downgraded, unmarked pieces released on concession with release paper, with the customer's written agreement |
| "When two causes combine to create a problem, how do you prove what each one does?" | Root cause analysis, verification design | Stratified by print week, then a single-factor reducer gradient and a hot-bagging reproduction, while ruling out under-curing |
| "The factory changed the process on its own for hand feel or output. How do you stop it happening again?" | Change management, system improvement | The formula and cooling before bagging became QCP key parameters, any change needs QA approval and a retest, and anti-blocking is sampled on every bulk lot |

## 2. 30-second version

"A polyester athletic T-shirt order was 60,000 pieces. After sea freight to the DC, the large plastisol chest print was stuck to the polybags, and tearing them apart left glossy marks and film residue on some prints. Retained samples from the first shipment rated only grade 2 anti-blocking under the customer method, against a requirement of grade 4 or better. I stratified by print week, then ran a formula gradient and a hot-bagging reproduction, and confirmed two causes: the print shop had raised the reducer to 20%, above the ink maker's recommended limit of 10%, and had removed the cooling rack, so shirts were bagged about 2 minutes out of the dryer. After going back to the 8% formula and the cooling step, anti-blocking returned to grade 4. The cost was 8,070 marked pieces sold as downgrades, a loss of about $66,661, and the first shipment going on shelf about 3 weeks late."

## 3. 2-minute version

### Situation
"This was a men's 100% polyester single jersey athletic T-shirt, 140 GSM, with a large plastisol print on the chest. The order was 60,000 pieces at $6.8 FOB, $408,000 in goods value. The customer spec required packaged-aging anti-blocking of grade 4 or better, which is a customer requirement, not a legal one: print face against PE polybag film, about 3.5 kPa, 24 h in a 50 °C oven, cooled 30 min, then peeled and rated. The first shipment of 30,000 pieces went out in summer and took about 5 weeks by sea and rail to the DC. Receiving inspection found prints stuck to the bags, some prints marked after tearing them open, and a few letters with lifted edges. At that point a second shipment of 18,000 pieces was in transit, and the factory held another 7,000 pieces printed and packed plus 5,000 cut but not yet printed."

### Task
"I had to find the cause, decide what to do with the goods landed, in transit and in factory stock, and get production back to reliably hitting grade 4."

### Action
1. **Freeze first**: the DC froze the first 30,000 pieces and held them off shelf, the second shipment went straight into a quarantine area on arrival, and the factory stopped printing and packing.
2. **Stratify and quantify**: the DC sampled 50 cartons, 1,800 pieces, by the print date on the carton marks and opened the bags. In week 1 there was a cooling rack, blocking was 14%, and nothing was marked. In weeks 2–3 shirts were bagged about 2 minutes out of the dryer, blocking was 52%, and 24% were marked after peeling. First-shipment retained samples rated grade 2. The formula was the same in both periods; the only difference was hot bagging.
3. **Separate the two factors**: one drum of ink was printed at 8%, 14% and 20% reducer on the same press with the same drying, and after cooling they rated grade 4, 3.5 and 3. The 20% formula bagged directly at 65 °C without cooling, then aged by the customer method, rated grade 2, matching the first-shipment retained samples, and the 8% formula bagged hot the same way rated 3.5. An infrared thermometer on site showed print surfaces at 65–70 °C when bagged.
4. **Rule out under-curing**: temperature strips and a thermocouple showed an ink film temperature of 156–160 °C, within the ink maker's recommended 150–160 °C. After 5 washes per the care label there was no cracking or loss, so it wasn't an adhesion problem.
5. **Disposition**: a third party unbagged and sorted all 48,000 pieces from the first and second shipments, piece by piece, which took about 3 weeks. The 8,070 marked pieces couldn't be repaired. They had brand identification removed and were sold at a discount to off-price channels, keeping the fiber content, origin and care labels, and the care and content label carrying the RN number stayed with them. The unmarked pieces still had a formula that was too soft, rating only grade 3 after cooling, and in trials a sheet of silicone release paper over the print face reached grade 4.5. The customer agreed in writing to a concession release of the unmarked pieces and the 7,000 pieces in factory stock with release paper and new bags. The 5,000 cut but unprinted pieces were printed with the corrected formula and step and released normally.
6. **Correct and standardize**: the reducer went back to 8% and was written into the print process card, and any change needs QA approval and a retest. The cooling rack was restored, prints are folded only after the surface drops below 35 °C, and that's spot-checked every shift. Every print lot is sampled for anti-blocking and packed only after passing. The QCP made the formula and cooling before bagging key parameters, and any hand-feel change must be retested for both anti-blocking and wash durability."

### Result
"The 5,000 pieces made on the new process came in 3 print lots, all grade 4 anti-blocking. 2 repeat orders, 24,000 pieces in total, followed, and the DC opened 40 cartons, 1,440 pieces, and found no blocking over 8 weeks of observation. The cost was a loss of about $66,661 (actual cost): $24,645 and $18,126 for downgrading the marked pieces in the two shipments, $20,640 for unbagging, sorting and repacking at the DC, $1,050 for repacking factory stock, and $2,200 for testing and tracing. The garment factory changed the formula and the packing step without notice and bore 80%. The brand bore 20%, because the buyer asked for a hand-feel change without requiring a retest. The first shipment went on shelf about 3 weeks late. The 8% formula feels slightly stiffer, and the cooling rack cuts print line output per shift by about 8%. Grade 4 only just meets the requirement, so summer shipments keep the release paper as a precaution."

## 4. Follow-up questions and answer points

### 1. "How did you know it was hot bagging and not just a formula that was too soft?"
- First the stratification: weeks 1 and 2–3 both used the 20% formula, and the only difference was whether the shirts cooled before bagging. In the hot-bagging weeks blocking rose from 14% to 52%, and marks only showed up in the hot-bagging weeks.
- Then the reproduction: the 20% formula rated grade 3 after cooling and grade 2 after hot bagging, and even the 8% formula bagged hot only reached 3.5. Both factors were at work, and correcting either one alone wasn't enough.

### 2. "Could it have been a low cure temperature and poor adhesion?"
- Temperature strips and a thermocouple showed an ink film temperature of 156–160 °C, within the ink maker's recommended 150–160 °C.
- After 5 washes per the care label, the print had no cracking or loss. So under-curing was ruled out, and the problem was a soft film whose surface turned tacky under heat and pressure.

### 3. "Why couldn't the marked pieces be reworked, only downgraded?"
- A plastisol print is a continuous film of PVC resin fused with plasticizer. Glossy marks pulled into the surface and embedded film residue can't be removed, and the print can't be stripped and reprinted.
- When downgrading, brand identification comes off, but the fiber content, origin and care labels stay. The RN number is printed on the care and content label and stays with it, which meets the 16 CFR 303 requirement for manufacturer or dealer identity. The downgraded pieces are still sold to consumers, so the care instructions on that label, which 16 CFR 423 requires, have to stay too.

### 4. "Why couldn't the unmarked pieces just be rebagged and released?"
- These goods still had the 20% reducer formula, which rates only grade 3 by the customer method after cooling, so they could block again after rebagging.
- In trials, silicone release paper between the print face and the bag rated grade 4.5. The release was a concession release, and it depended on the customer's written agreement.

### 5. "The buyer asked for a softer hand. How do you see that, and how was responsibility split?"
- The formula change itself was made by the print shop: it raised the reducer to 20%, above the ink maker's recommended limit of 10%, without telling QA or retesting anti-blocking, so the garment factory bore 80%.
- The buyer said 'softer' at the TOP sample review but didn't ask for a retest, and the customer's QA agreed the brand would bear 20%. The prevention measures say any hand-feel change must be retested for anti-blocking and wash durability at the same time, not just reviewed for hand.

### 6. "Why was the second shipment's marked rate lower than the sampling estimate?"
- The second shipment was all produced with hot bagging, and 100% sorting found 19% marked, below the sampling result for the hot-bagging weeks.
- It may be because the second shipment was about 4 weeks in transit, arrived at the end of summer, and saw less container heat, but there are no temperature records to confirm it, so when you answer, make clear this is only a guess.

## 5. Common mistakes

- **Mixing up three kinds of requirement**: anti-blocking of grade 4 or better is a customer spec, not a legal requirement. Curing at 150–160 °C and reducer no more than 10% are the ink maker's recommendations. Keeping the RN number (the 16 CFR 303 manufacturer or dealer identity) and the care instructions (16 CFR 423) on downgrades is the legal requirement.
- **Giving only one cause**: a soft formula and hot bagging are two causes that combined, and you have to show each with the stratification and the reproduction, not just say "the factory changed the formula".
- **Leaving out what was ruled out**: under-curing was ruled out by the temperature measurements and the wash test. Skip that step and the interviewer will ask about adhesion.
- **Calling a concession release a pass**: the unmarked pieces rated only grade 3 after cooling. They were released only after release paper got them to grade 4.5 and the customer agreed in writing.
- **Saying grade 4 means the problem is fully solved**: grade 4 only just meets the requirement, and summer shipments keep the release paper as a precaution.
- **Talking only about results and skipping the cost**: about $66,661 in losses, 8,070 pieces downgraded, the first shipment on shelf about 3 weeks late, a slightly stiffer hand and about 8% less output per shift. Bring all of these up yourself.

## 6. Debrief: if I did it again

- The print formula should have been a QCP key parameter much earlier, so changing the reducer ratio triggered a retest. The problem would have stopped right after the TOP sample instead of being found at the DC.
- A change made for output, like adding a press and removing the cooling rack, should go through review the same way a formula change does, and the print cooling time or surface temperature before packing should be set in advance.
- Testing anti-blocking once at PP stage isn't enough. Sampling every bulk lot is what catches the problem before packing.
- When the buyer asks for a hand-feel change, QA should require anti-blocking and wash durability to be retested at the same time, and not let a hand-feel review decide the formula on its own.
