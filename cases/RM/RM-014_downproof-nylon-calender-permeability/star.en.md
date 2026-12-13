---
case: "RM-014"
version: "1.0.1"
updatedAt: "2026-12-12"
---
# STAR Script: RM-014 Calender temperature out of control drives air permeability of nylon downproof fabric over limit

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:RM-014).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a time you used data to find an equipment root cause." | Root cause analysis, stratified verification | Stratified by calendering time, then measured roll surface temperature and confirmed by recalendering |
| "Nonconforming material was already partly in production. How did you disposition it?" | Disposition decisions, judging by stage | Cut panels scrapped, uncut fabric recalendered, conforming lots released |
| "The supplier's COA passed, but the incoming fabric failed. What do you make of that?" | Supplier management, release system | The COA carried type-test data; release has to rest on actual lot testing and system links |

## 2. 30-second version

"On a 20D nylon downproof taffeta for down jackets, lots 3 and 4 had lot mean air permeability of about 1.9 cc/s/cm² against a customer fabric spec of ≤ 1.0, and downproofness of 28 and 31 fibers against ≤ 10. The garment factory had already cut shell panels for 4,200 jackets on the strength of the mill's COA. Stratifying by calendering time, I found the failing rolls were all made while a thermocouple was faulty, with the roll surface measuring only 152 °C while the display showed 185 °C. The 22,440 uncut yards went back to the mill for recalendering and came back at a lot mean of 0.6; the cut panels couldn't be recalendered and were scrapped. The cost was about $34,201 in losses, and those 4,200 jackets were about 4 weeks late."

## 3. 2-minute version

### Situation
"This was 30,000 adult down jackets, with shell and lining in 20D nylon 6 filament high-density plain-weave taffeta, hot calendered on one side, water-repellent finished, no coating. The fabric order was 75,000 yd in 5 lots of 15,000 yd each at $3.2/yd, worth $240,000. The customer's fabric spec (a customer requirement, not a legal one): air permeability per ASTM D737 at 125 Pa ≤ 1.0 cc/s/cm²; downproofness by the IDFB tumbling method with the customer's counting rule ≤ 10 fibers; and the customer also required each fabric lot to be released by the garment factory's lab before cutting. When lot 3 arrived, delivery was tight, so the garment factory cut shell panels for 4,200 jackets on the strength of the mill's COA, using 7,560 yd. 4 days later the lab results came out: lots 3 and 4 had lot mean air permeability of about 1.9, with single rolls at 1.6–2.3, and downproofness of 28 and 31 fibers. Lots 1 and 2 were 0.6–0.7, with downproofness of 4–6 fibers. The panels hadn't been filled with down yet."

### Task
"I had to find why lots 3 and 4 were over the limit, decide what to do with the cut panels and the uncut fabric, and get later fabric lots passing consistently."

### Action
1. **Freeze first**: the 7,440 uncut yards of lot 3 and the 15,000 yd of lot 4 were quarantined, cutting of this fabric was suspended, and lot 5 was held at the mill pending retest.
2. **Stratify by production time**: matching roll-by-roll air permeability to calendering time, rolls of lots 1 and 2 made before the thermocouple failed were 0.5–0.8, rolls of lots 3 and 4 made during the failure were 1.6–2.3, and rolls of lot 5 made after replacement were 0.5–0.7.
3. **Confirm the root cause by measurement**: the calender steel roll is heated by thermal oil, and temperature control reads a thermocouple at the thermal oil outlet. After the thermocouple sheath cracked it read high, so the controller showed 185 °C while a contact thermometer measured the roll surface at only 152 °C. With a cooler roll, the yarns flatten less and spring back more, leaving bigger gaps, so air permeability rises and down works out more easily.
4. **Confirm by recalendering and disposition**: 3 failing rolls were recalendered at a measured roll surface of 185 °C, giving air permeability of 0.6, 0.7 and 0.6, and downproofness of 5 fibers; tear strength warp/weft fell from 1.6/1.5 to 1.5/1.4 lbf, still above 1.0; spray rating was 90 before and after, and luster was slightly higher but within the customer's appearance standard. Once confirmed, all 22,440 uncut yards went back to the mill for recalendering and were released after roll-by-roll retests. The 7,560 yd of cut panels couldn't be recalendered, and adding a downproof inner liner would change the product construction, which the customer didn't accept, so they were scrapped and the mill supplied 7,560 yd of replacement fabric. Lot 5 retested roll by roll at 0.5–0.7 and was released.
5. **Close the system gaps**: the mill now tests air permeability roll by roll on every lot and enters it in the COA, with type-test data marked separately; calender roll surface temperature is measured and recorded every shift, the machine stops for checks if it differs from the display by more than 5 °C, and thermocouples are on periodic calibration; and the garment factory's cutting room system doesn't issue fabric until the lab release result is entered."

### Result
"The 22,440 recalendered yards were retested roll by roll at a lot mean air permeability of 0.6, all ≤ 1.0, with downproofness sampled at 4–7 fibers; replacement and later fabric lots were 0.5–0.8. The panels hadn't been filled, so no down was lost. The cost was about $34,201 in losses (actual cost): $24,192 for scrapped panels, $1,470 in cutting labor, $4,039 for recalendering and retesting, $2,600 for testing and tracing, and $1,900 for transport both ways; replacement fabric took about 3 weeks, those 4,200 jackets were about 4 weeks late, and the customer agreed to split shipments. On responsibility, the mill bore the panel scrap by supplying 7,560 yd of replacement fabric free (greige from stock, dyed and finished), which is the $24,192 of fabric value in the ledger, and also bore recalendering and transport; the garment factory broke the no-cutting-before-release rule and bore the cutting labor; and testing and tracing were split equally."

## 4. Follow-up questions and answer points

### 1. "How did you establish it was calender temperature and not something else?"
- The chain of evidence has three links: stratifying by calendering time put the failing rolls exactly between the thermocouple failing and being replaced; a contact thermometer measured the roll surface at 152 °C while the display showed 185 °C; and recalendering at a measured 185 °C brought all 3 rolls back to 0.6–0.7.
- Recalendering restoring it shows the problem was at the calendering step, and that it's reversible.

### 2. "Why couldn't the cut panels be saved?"
- Calendering has to be done on full-width continuous fabric, and cut panels can't be recalendered.
- Adding a downproof inner liner would change the product construction and weight, which the customer didn't accept. So they could only be scrapped, with the mill supplying 7,560 yd of replacement fabric.

### 3. "Did recalendering have side effects? How did you confirm it could be released?"
- Tear strength warp/weft fell from 1.6/1.5 to 1.5/1.4 lbf, still above the customer's 1.0 requirement.
- Spray rating was 90 before and after recalendering; luster was slightly higher than the approved sample, within the customer's appearance standard.
- Bulk wasn't released on the trial result: all 22,440 yd were retested roll by roll for air permeability and tear strength, and released only if they passed.

### 4. "The mill's COA said it passed. Why did it still go wrong?"
- The air permeability field on the COA carried type-test data from development, not actual testing of the lot.
- So it changed to: the COA must carry actual test data for the lot, with type-test data marked separately, and the mill tests air permeability roll by roll on every lot.

### 5. "The garment factory cut early. How was responsibility split?"
- The customer required each fabric lot to be released by the lab before cutting, and the garment factory broke that rule, so it bore the $1,470 in cutting labor.
- The mill lost control of its equipment and didn't test lot by lot for the COA, so it bore the panel scrap by supplying 7,560 yd free (greige from stock, dyed and finished), which is the $24,192 of fabric value in the ledger, and also bore recalendering and transport; testing and tracing at $2,600 was split equally.
- Prevention doesn't rely on reminders but on the system: the cutting room system doesn't issue fabric until the release result is entered.

### 6. "How was lot 5 handled? Did it need recalendering too?"
- Lot 5 was produced after the thermocouple was replaced. It was held at the mill first, retested roll by roll at 0.5–0.7, and released as passing, with no recalendering needed.

### 7. "Why did the temperature control fail for so long without anyone noticing?"
- Calender temperature was only read off the controller display, with no periodic measurement of the roll surface, so when the sensor itself broke, the display still looked "normal".
- So we added a roll surface measurement every shift, a stop for checks if it differs from the display by more than 5 °C, and periodic calibration of the thermocouples.

## 5. Common mistakes

- **Calling the customer spec a legal requirement**: air permeability ≤ 1.0, downproofness ≤ 10 fibers and no cutting before release are all the customer's fabric spec and rules, not regulations.
- **Being too specific about the downproofness method**: this case only goes as far as the downproofness tumbling method in the IDFB Testing Regulations, with the part and edition as cited in the customer spec and still to be verified. Don't make up an edition number on the spot.
- **Getting displayed and actual temperature backwards**: the display showed 185 °C and the actual roll surface was 152 °C; the thermocouple read high, so not enough heat was actually supplied.
- **Saying all the fabric was recalendered**: only the 22,440 uncut yards were recalendered; the 7,560 cut yards were scrapped; lots 1, 2 and 5 retested as passing and were released directly.
- **Talking only about recovery, not the cost**: about $34,201 in losses, 4,200 jackets about 4 weeks late, and tear strength slightly lower after recalendering. Bring all of these up yourself.

## 6. Debrief: if I did it again

- The mill's COA should have been required to carry actual lot test data from the start, with type-test data marked separately, and the problem would have been caught when lot 3 arrived.
- When delivery was tight, the garment factory could skip lab release and cut early, which shows the rule existed only on paper. The system link between cutting room issue and lab results should have been in place before the project started, not added after something went wrong.
- Reading critical process parameters only off the controller display isn't enough; parameters like roll surface temperature that directly affect performance should have been in the spec and measured periodically from the start.
