---
case: "HT-020"
version: "1.0.1"
updatedAt: "2026-12-12"
---
# STAR Script: HT-020 Cotton terry bath towel: excessive length shrinkage after laundering

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:HT-020).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a continuous improvement you took on proactively, without an incident." | Continuous improvement, data-driven | Long-term release on concession isn't normal; a same-dye-lot comparison found the main cause |
| "Shrinkage after laundering was out of spec. How did you find the root cause?" | Understanding the mechanism, experiment design | Zero-overfeed tenter drying "froze" latent shrinkage into the finished goods |
| "You changed one parameter and another indicator drifted. What did you do?" | Systems thinking, managing side effects | Longer woven length pushes up fabric weight, so the pile ratio was adjusted at the same time with customer approval |

## 2. 30-second version

"A continuing style of 100% cotton terry bath towel had a customer spec of length dimensional change ≥ -6.0% after 3 washes per AATCC 135, but the past 24 production lots averaged -8.6% per lot, only 9 lots passed, and the rest were released on concession. I split one dye lot across 3 drying methods and confirmed zero-overfeed tenter drying was the main cause. We switched to the idle relax conveyor dryer, lengthened the woven length by about 4%, and set a maximum load. After the change, 38 of 40 lots passed, with a lot average of -4.9%. The cost was about 3% more cotton yarn cost per towel, slightly lower loops, one extra drying shift, and fabric weight close to the upper spec limit that needs ongoing monitoring."

## 3. 2-minute version

### Situation
"The product was a 100% cotton terry bath towel, labeled 30 × 56 in, 600 GSM, a continuing style for a US retail customer's home private label, at about 6–7 production lots a month. The customer specification (a customer requirement, not a legal one): whole towels washed 3 times per AATCC 135, length ≥ -6.0%, width ≥ -4.0%. There was no return incident, but over the past 24 production lots, about 4 months, the length lot average was -8.6%, only 9 lots passed, and the rest were released on concession; width was always within the limit. The customer asked for improvement before the next season's contract."

### Task
"I had to bring length shrinkage after laundering back within spec, consistently, before the next season's contract, without letting finished size, fabric weight or other indicators drift."

### Action
1. **Map the process route**: greige was rope-dyed on overflow machines, hydro-extracted and opened, then dried on a tenter frame at zero overfeed, then cut and hemmed. The ground warp is under tension in the warp direction in both weaving and wet processing, so zero-overfeed drying sets the ground weave in a stretched state. In home laundering the tension is released, the loops stand up, and the length shrinks back.
2. **Same-dye-lot comparison**: one dye lot was opened and split into 3 parts, 3 towels each, washed 3 times by the customer method. Tenter at 0% overfeed gave length -8.4% (close to bulk); tenter at 6% overfeed gave -6.3%, still failing (limit -6.0%); the relax conveyor dryer gave -4.6%. Width went from -2.1% to -3.0%, slightly more but still within the limit. With only 3 towels per group, it was only used to see direction and magnitude.
3. **Change the process**: towels moved to the relax conveyor dryer, with a maximum load per meter of belt, belt speed and air temperature specified. The idle relax dryer was overhauled and put back into service, with no new equipment purchased.
4. **Compensate dimensions**: since the fabric now retracts in the factory, woven length was increased by about 4% and loom width by about 1.5%, and finished width on the first 10 lots measured 29.8–30.2 in.
5. **Control fabric weight**: without adjustment, weight would rise to about 633 GSM, above the 630 GSM upper limit of 600 GSM ± 5%. So the pile-to-ground warp length ratio was reduced from 4.2 to 4.0. The pile ratio is a parameter in the customer specification, and the change was approved by the customer in writing. Absorbency time was retested per AATCC 79: 2.8 s before the change and 3.0 s after.
6. **Lock it in**: the process card specifies drying method and load, and switching back to tenter drying requires revalidating shrinkage after laundering; finished-goods acceptance also looks at dimensions after laundering; every production lot is tested for shrinkage after laundering and only released when it passes; and shrinkage trend and fabric weight are reviewed quarterly."

### Result
"Over 40 production lots after the change, about 6 months, the length lot average improved from -8.6% to -4.9%, 38 of 40 lots were ≥ -6.0%, and width was always within -4.0%. The 2 failing lots were -6.4% and -6.7%, traced to belt loads above the limit where the fabric piled too thick, and the load was then added to the first-article check. The cost needs to be clear too: cotton yarn cost per towel rose about 3%; loops are slightly lower; the relax dryer has about 30% less capacity than the tenter, so drying added one shift; and fabric weight on the first 10 lots averaged 622 GSM, within spec but with limited margin, so it's a monitored item."

## 4. Follow-up questions and answer points

### 1. "Why not just increase overfeed instead of switching dryers?"
- We tried it: tenter at 6% overfeed gave length -6.3%, still failing (limit -6.0%).
- Relax drying lets the fabric retract fully while wet before drying, giving length -4.6%, and only that gave a stable margin.

### 2. "Finished dimensions ex-factory were always in spec. Why didn't anyone notice before?"
- The factory had switched to tenter drying to raise capacity, and acceptance only looked at finished dimensions ex-factory.
- Finished length 'passed' in the stretched state, which hid the latent shrinkage. That's why locking it in added dimensions after laundering to acceptance.

### 3. "Lengthening the woven length, won't fabric weight go over?"
- It would. Without adjustment it's about 633 GSM, above the 630 GSM upper limit.
- At the same time, the pile-to-ground warp length ratio went from 4.2 to 4.0, and the first 10 lots came in at 615–628 GSM, averaging 622 GSM, within spec but with limited margin.
- The pile ratio is a parameter in the customer specification, and this change was approved by the customer in writing, not decided by the factory or QA alone.

### 4. "Do lower loops affect absorbency?"
- Per AATCC 79, after 3 washes, 5 towels each: absorbency time was 2.8 s before the change and 3.0 s after.
- This case only records this one set of data, so don't add unsupported claims on the spot like 'still meets such-and-such limit'.

### 5. "Why did width shrinkage actually get bigger?"
- In the same-dye-lot comparison, width went from -2.1% to -3.0%, slightly more but within -4.0%.
- The cause wasn't verified separately. It's presumably related to the relax dryer having no width control, and the magnitude is under 1 percentage point. Make clear it's a presumption.

### 6. "Is the data before and after comparable? What about the different seasons?"
- Same factory, same yarn specification, same lab, and a similar color mix.
- The seasons differed, but shrinkage is driven mainly by the drying method, and seasonal effects on workshop temperature and humidity don't change the conclusion.

### 7. "2 lots still failed. What do you make of that?"
- The 2 lots were -6.4% and -6.7%, traced to belt loads above the limit and fabric piled too thick.
- The correction was adding the load to the first-article check, not claiming the new process has 'completely solved' it.

## 5. Common mistakes

- **Calling the customer spec a regulation**: -6.0% / -4.0% and 600 GSM ± 5% are all customer specifications, not legal requirements.
- **Treating this as incident handling**: there was no return incident; it's continuous improvement after long-term release on concession, so don't make up a disposition or loss amounts.
- **Talking only about better shrinkage, not side effects**: cotton yarn cost, lower loops, an extra shift and the small weight margin all need bringing up yourself.
- **Treating the same-dye-lot comparison as a statistical conclusion**: each group has only 3 towels, which only shows direction and magnitude; the bulk effect comes from the 40 lots after the change.
- **Presenting the cause of the width change as proven**: the case says clearly it's a presumption, not separately verified.

## 6. Debrief: if I did it again

- The factory switched drying from relax to tenter for capacity, and it wasn't treated as a process change needing validation. That's a system gap, and the drying method should have been written into the process card from the start.
- Acceptance only looking at ex-factory dimensions is what let lots failing on shrinkage be released on concession for so long. Dimensions after laundering should have been a release condition from project start.
- The limited weight margin is a risk this improvement left behind, and the quarterly review has to stop anyone from lengthening the woven length further to chase shrinkage.
