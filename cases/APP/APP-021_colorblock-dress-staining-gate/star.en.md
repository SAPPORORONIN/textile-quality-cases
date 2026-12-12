---
case: "APP-021"
version: "1.0.2"
updatedAt: "2026-12-12"
---
# STAR Script: APP-021 Navy staining onto white panels of a cotton color-block dress, caught before production

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:APP-021).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a time you stopped a problem before cutting." | Prevention, gates | The first bulk dye lot was tested at the gate before cutting, so the problem stopped at the fabric stage |
| "A supplier changed its process on its own. How did you find out and confirm it?" | Root cause analysis, single-factor verification | A gradient on one length of dyed fabric changing only the after-treatment, with the first row reproducing the bulk result |
| "There was a way to make the numbers look better. Why didn't you use it?" | Side-effect assessment, seeing the whole picture | A fixing agent added another half grade on staining, but light fastness fell below the customer requirement |

## 2. 30-second version

"A cotton color-block dress had a deep navy body sewn directly to a white yoke, about 22,000 pieces. The first bulk dye lot of the navy was tested at the gate before cutting, and AATCC 61 2A cotton staining was only grade 2.5 against a customer requirement of 3.5. After 5 washes the pre-production samples' white yoke was clearly bluish. The cause was that the dyehouse had cut soaping from two at 95 °C to one at 80 °C without telling the brand, and residual hydrolyzed dye moved onto the white panels in washing. I ran a gradient on one length of dyed fabric changing only the after-treatment, and settled on going back to two 95 °C soapings with no fixing agent. After the additional soaping the bulk lot reached grade 4.0 cotton staining and the garment white panels grade 4, and it passed the gate and went to cutting. The cost was about a 1-week delay on that fabric, rework paid by the dyehouse, and about $0.05 more per meter once the process was locked."

## 3. 2-minute version

### Situation
"This was a women's color-block dress in 100% cotton single jersey, 180 GSM. The body is deep navy, reactive dyed, and the yoke and cuffs are the same fabric in white, with the two colors sewn directly together in the garment. The program was about 22,000 pieces. The customer spec (a customer requirement, not a legal one): fabric colorfastness to laundering per AATCC 61 2A, multifiber staining of grade 3.5 or better; garments washed 5 times per AATCC 150 and the care label procedure, white panel staining of grade 4 or better; plus requirements for light fastness, color difference and dimensional change. The first bulk dye lot of the navy, about 6,000 m, was tested at the gate before cutting, and cotton staining was only grade 2.5. 3 pre-production samples made from this lot, after 5 washes, had a clearly bluish white yoke, staining grade 3. Bulk cutting hadn't started yet."

### Task
"I had to find the cause before cutting and decide whether this fabric could be used. If the process had to change, the change couldn't bring new problems in light fastness, color difference, shrinkage or hand."

### Action
1. **Check for process changes**: last season's solid-color style in the same shade passed under the old process. Following it back to the dyehouse, I confirmed that to shorten dyeing cycles and save water it had cut the after-dyeing soaping from 'two at 95 °C' to 'one at 80 °C', without telling the brand.
2. **Lay out the mechanism**: part of a reactive dye bonds covalently to cellulose and is fixed, while another part hydrolyzes and stays on the fiber only by physical adsorption. A deep shade uses a lot of dye and carries a lot of hydrolyzed dye, which has to come off with hot soaping and thorough rinsing. The white panels are the same cotton fiber, with the same affinity for hydrolyzed dye as the navy, so a color-block style is riskier than a solid-color one.
3. **Run a single-factor gradient**: using the same greige lot and the same recipe, the dyehouse dyed one more batch on a production machine, and after fixation and before soaping, one length of fabric was split into 4 parts, changing only the after-treatment. Cotton staining was: one soaping at 80 °C, grade 2.5; one at 95 °C, grade 3.0; two at 95 °C, grade 4.0; two at 95 °C plus a cationic fixing agent, grade 4.5. The first row matched the bulk result, and the step-by-step improvement fit the residual hydrolyzed dye mechanism.
4. **Assess the fixing agent's side effects**: the fixing agent could add another half grade, but light fastness by AATCC 16.3 xenon arc at 20 AFU fell from grade 4 to 3.5, below the customer requirement of grade 4 or better, and the shade turned redder, needing color re-approval. So no fixing agent.
5. **Release on the bulk lot itself**: the trial batch only set the process. The first bulk lot went back to the dyehouse for two 95 °C soapings, which also washed out the softener, so it was softened, dried and compacted again, then retested. From then on every dye lot is released on both fabric staining and garment wash staining, with garment wash staining done on sewn swatches joining navy and white, 3 per lot."

### Result
"After the additional soaping, the bulk lot had AATCC 61 2A cotton staining of grade 4.0, with every other multifiber strip at grade 4 or better. 5 garments washed 5 times showed white panel staining of grade 4 on 4 pieces and 4.5 on 1. Against the approved standard, CMC(2:1) ΔE was 0.6, and after 3 washes per AATCC 135 length was -3.8% and width -2.9%, all within spec, and the buyer confirmed the hand matched the pre-production sample. It passed the gate and went to cutting. The cost: the additional soaping and refinishing delayed this lot's fabric by about 1 week, with the rework cost borne by the dyehouse, which had changed the process without notice. Each batch's after-treatment takes about 45 minutes longer and uses more water, and the dyehouse said this season's quote had been costed on one soaping, so after negotiation it went up about $0.05 per meter. The sewn swatch test adds about 1 day before cutting on each lot. And we gave up the extra half grade of staining the fixing agent could have given. On the system side, process cards for deep reactive shades lock the number and temperature of soapings and the number of rinses, and color-block styles get a garment wash staining test at development stage."

## 4. Follow-up questions and answer points

### 1. "Last season's solid-color style in the same shade passed. Why didn't it work this season?"
- Fabric staining was only grade 2.5 because the dyehouse cut soaping from two at 95 °C to one at 80 °C, leaving more residual hydrolyzed dye. Last season's solid-color style was tested on the old process.
- The color-block design is another layer: the white parts are the same cotton fiber and pick up dye that comes off.
- Passing AATCC 61 as a solid color doesn't mean passing as a color-block style. That's the design factor in this case.

### 2. "How did you know it was the soaping and not the dye or the recipe?"
- The gradient used the same greige lot, the same recipe and one length of dyed fabric, changing only the after-treatment, with everything else the same.
- The first row, 'one at 80 °C' (cotton staining grade 2.5, garment white panels grade 3), matched bulk and reproduced the problem, and as soaping temperature and number went up, staining improved step by step.

### 3. "The fixing agent reached grade 4.5. Why not use it?"
- It solved the staining but brought a new problem: light fastness fell from grade 4 to 3.5, below the customer requirement of grade 4 or better.
- The shade turned redder, so color difference would need re-approval. Two 95 °C soapings already reached grade 4.0, which meets the 3.5 requirement, so there was no reason to risk failing light fastness for an extra half grade.

### 4. "The gradient only made 3 garments per group. Is that enough for a conclusion?"
- It's enough to judge direction, not enough to release. Fabric staining was 3 specimens per group by the customer method, and the groups were clearly apart.
- Release rested on retesting the bulk lot itself after the additional soaping: fabric cotton staining of grade 4.0, and white panels on all 5 garments at grade 4 or better.

### 5. "Could the additional soaping damage other properties?"
- It washes out the softener, so the fabric was softened, dried and compacted again, then retested for fabric staining, garment panel staining, color difference and shrinkage.
- Color difference was CMC(2:1) ΔE 0.6 (requirement 1.0 or less), dimensional change was -3.8% length and -2.9% width (requirement -5% or better), and the buyer confirmed the hand. It wasn't QA's call alone.

### 6. "Who paid for the rework and the price increase?"
- The dyehouse paid for reworking this lot, because it changed the process without notice.
- Two 95 °C soapings add about 45 minutes and more water per batch, and the dyehouse said this season's quote had been costed on one soaping. The outcome of negotiation was writing it into the process card at about $0.05 more per meter, in exchange for a locked process where any change needs a retest and notice to the brand.

### 7. "The care label says 'wash with like colors'. Isn't that enough?"
- No. A color-block style is two colors sewn into one garment, and consumers can't wash them separately. That line on the care label can't replace a colorfastness requirement, and this case wrote that into the lock-in measures.

## 5. Common mistakes

- **Calling the customer spec a legal requirement**: grade 3.5, grade 4, ΔE of 1.0 or less and the rest are customer specs. There's no regulatory requirement in this case.
- **Calling the main cause a design problem**: the main cause was the dyehouse reducing soaping and leaving residual hydrolyzed dye. The color-block design amplifies the risk, and the system causes are that the process card wasn't locked and color-block styles weren't wash-tested as garments at development stage.
- **Presenting the fixing agent as "the better option"**: its staining grade is higher, but light fastness falls to 3.5, which doesn't meet the customer requirement.
- **Using the trial batch's results as the basis for release**: the trial batch only sets the process. Release rests on the bulk lot's retest after the additional soaping.
- **Talking only about results and skipping the cost**: about a 1-week delay, about $0.05 more per meter, about 45 more minutes and more water per batch, and about 1 more day before cutting per lot. Bring all of these up yourself.

## 6. Debrief: if I did it again

- The dyeing and finishing process card should lock the number and temperature of soapings and the number of rinses from the start, and the dyehouse should have to retest and notify the brand before changing the process. Then the problem wouldn't wait until a bulk lot to show up.
- Color-block styles should require a garment wash staining test at development stage, rather than reusing a solid-color style's fabric colorfastness result.
- The after-treatment conditions should go into the process requirements at quoting, so the price increase doesn't get negotiated only after the gate.
