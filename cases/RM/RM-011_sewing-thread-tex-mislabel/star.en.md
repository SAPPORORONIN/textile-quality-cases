---
case: "RM-011"
version: "1.0.3"
updatedAt: "2026-12-12"
---
# STAR Script: RM-011 Core-spun sewing thread mislabeled by size: low seam strength in work trousers

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:RM-011).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a time a trim supplier's mistake affected garments." | Root cause analysis, supplier management | Tracing a seam failure back to the thread size, then to the thread mill not clearing labels at an order changeover |
| "When you found the problem, some had already been produced. How did you define the scope?" | Traceability, containment | Thread lot numbers, machine-level issue records and cutting bundle tickets pinned it to 9,600 pcs |
| "How do you decide between rework and scrap? Who bears the loss?" | Disposition decisions, cost and responsibility | Resewing cost less than the goods' value, so rework; the loss was split under the trim supply agreement |

## 2. 30-second version

"In in-line seam testing of work trousers, one lot from line 3 averaged only 42 lbf back rise seam breaking force against a customer requirement of 50, with the thread breaking first in all 5 specimens, while other lines were at 62–68 lbf. I tested linear density and found thread labeled Tex 40 was actually only 27.4 tex, and traced it to the thread mill running two same-shade orders consecutively on the winder without clearing labels at the changeover. Thread lot and issue records pinned the scope to 9,600 pcs, which were unpicked and resewn, and the unused wrong thread was returned; incoming inspection added linear density and single-end strength tests. Reworked lots sampled at 61–67 lbf, lots after switching back to the correct thread averaged 64 lbf, and no goods reached the customer. The cost was about $28,504 in rework, scrap and air freight, with 144 pcs scrapped during unpicking, 9,456 pcs released, and 3,000 pcs switched to air freight to hold delivery."

## 3. 2-minute version

### Situation
"This was a men's work trousers order, 40,000 pcs at FOB $13.5, in 340 GSM 100% cotton twill, with 301 lockstitch on the back rise and 516 safety stitch on the inseam, sewn with khaki polyester core-spun thread, spec Tex 40. The customer spec (a customer requirement, not a legal one): back rise seam breaking force ≥ 50 lbf, by the customer's finished-seam method referencing ASTM D1683, 5 specimens per lot; thread Tex 40 with single-end breaking strength ≥ 24 N (ASTM D204). The garment factory ran in-line seam tests on every production lot as the customer requires, and one lot from line 3 averaged 42 lbf on the back rise seam, with the thread breaking first and the fabric intact in all 5 specimens, while other lines' lots in the same period were 62–68 lbf."

### Task
"I had to find why the strength was low, define the affected scope and disposition, hold the delivery date, and stop thread specification errors from happening again."

### Action
1. **Check the thread itself first**: the thread broke first and the fabric was intact, so I tested the thread first. Per ASTM D204, the thread lot used on line 3 measured 27.4 tex linear density and 17.2 N single-end strength, against 39.6–40.8 tex and 25.1–26.3 N for other thread lots. The label said Tex 40, but the thread was close to Tex 27.
2. **Isolate the thread lot**: by lot number, we found 1,800 cones from the same lot, of which 120 had been used up and 60 partly used on the machines, and all 1,620 unused cones were quarantined. 30 cones were sampled for linear density, and all were around Tex 27.
3. **Trace the garments**: machine-level issue records showed this thread went only to 4 machines on line 3 for the back rise and inseam, and was used for 6 working days; other operations used another thread lot, which sampled normal. Daily reports and cutting bundle tickets pinned it to 9,600 pcs: 7,200 in process and 2,400 packed awaiting shipment, with nothing shipped yet. Thread used was about 400 km, matching the consumption for 9,600 pcs (about 40 m each), so the scope added up.
4. **Trace to the thread mill and verify**: the mill had two khaki orders the same day, this order's Tex 40 and another customer's Tex 27, same shade and same cone tubes, produced one after the other on the same winder; at the changeover, the leftover Tex 40 labels from the previous order weren't cleared and were applied to Tex 27 cones, and outgoing inspection only checked shade and cone weight. The label printing log showed 1,800 extra labels printed for this order, matching the number mislabeled. Then on the same line 3 machine, with the same fabric lot, SPI and needle, 5 specimens sewn with correct Tex 40 thread gave 64 lbf, ruling out machine and fabric causes.
5. **Disposition**: unused and partly used mislabeled cones were returned to the thread mill for replacement. Trousers in process and packed alike had the wrong-thread seams unpicked and resewn with Tex 40 thread through the original needle holes; resewing a packed piece cost about $2.6, less than the goods' value, so they were reworked rather than scrapped. 5 pcs per lot were tested for back rise seam breaking force, and released only if they passed. Rework took about 8 working days, and 3,000 pcs were switched to air freight to meet the customer's DC arrival date.
6. **Prevent recurrence**: the thread mill clears and checks labels at changeover, samples each lot for linear density before labeling, and uses different colored cone tubes for different thread sizes; the garment factory tests 3 cones per incoming thread lot for linear density and single-end strength and issues thread only after passing; the workshop runs a first-article seam test on each line for every production lot, plus an extra one when the thread lot changes; and the PFMEA added 'wrong thread specification' as a failure cause."

### Result
"Reworked lots, 5 pcs each, tested at 61–67 lbf back rise seam breaking force; after switching back to the correct thread lot, line 3's subsequent lots averaged 64 lbf. Over the next 3 months, incoming inspection covered 46 thread lots, all passing linear density and strength. No goods reached the customer. The cost was about $28,504 in losses (actual cost): $7,920 to unpick and resew work in process, $6,240 to unpack, unpick, resew and repack packed goods, $1,944 for 144 pcs scrapped where the fabric was cut during unpicking, about $2,800 for testing and tracing, and $9,600 to air-freight 3,000 pcs; 9,456 pcs were finally released. On responsibility, the thread mill bore thread replacement, resewing labor and scrap under the trim supply agreement, air freight was split equally between the thread mill and the garment factory, and testing and tracing was borne by the garment factory as part of its own quality confirmation and tracing process; also, the garment factory's incoming inspection checked only shade and quantity and didn't catch the wrong thread size either."

## 4. Follow-up questions and answer points

### 1. "Seam strength was low. Why go straight to the thread instead of the sewer or the machine?"
- The failure mode pointed the way: in all 5 specimens the thread broke first and the fabric was intact, so the weak link was the thread.
- Other lines in the same period were 62–68 lbf and only line 3 was low, so I first checked what was different about the thread lot line 3 used.
- Machine and fabric were finally ruled out with a control trial: same machine, same fabric lot, same SPI and needle, 64 lbf after switching to the correct thread.

### 2. "How did you set the 9,600-pc scope and make sure nothing was missed?"
- Three lines of evidence backed each other up: the number of cones for the thread lot number, machine-level issue records (sent only to 4 machines on line 3, used for 6 working days), and line 3's daily reports with cutting bundle tickets.
- Then a cross-check on thread consumption: about 400 km used, matching 9,600 pcs at about 40 m each.
- Side seams, waistband and other operations used another thread lot, which sampled normal for linear density, so the scope wasn't widened.

### 3. "Why not just scrap the 2,400 packed pcs?"
- Resewing cost about $2.6 a piece, less than the goods' value, so rework made more sense.
- In heavy cotton twill, resewing through the original needle holes doesn't open them into holes, and the appearance is acceptable; each lot was repacked only after sample breaking-force tests passed.
- Unpicking carries its own risk: 24 of the packed pieces were cut by the seam ripper and scrapped, and that counts in the cost.

### 4. "Tex 27 and Tex 40 look the same. How could the factory possibly catch it?"
- Precisely because they're the same shade on the same cone tubes, you can't catch it by eye, so it takes testing: incoming inspection only checked shade, quantity and label, with no linear density or strength test, and that was the gap on the garment factory's side.
- The fix added checks at both ends: the thread mill color-codes cone tubes by thread size and tests linear density before labeling; the garment factory tests 3 cones per thread lot for linear density and single-end strength.

### 5. "How did you prove the thread mill mislabeled the cones, rather than shipping the wrong thread in the first place?"
- Mill records: the two orders ran consecutively on the same winder in the same shift, and 1,800 extra Tex 40 labels were printed for this order, matching the number mislabeled.
- A stock check at the mill found the 1,800 Tex 40 cones short-shipped on this order still in its warehouse.
- The quarantined cones measured 26.9–27.8 tex and 16.8–17.6 N single-end strength, consistent with the mill's retained sample from the other customer's Tex 27 order.

### 6. "Could the other customer have received the wrong thread too?"
- The thread mill checked the other customer's Tex 27 order carton by carton for quantity and labels, found no problem, and notified that customer in writing.
- When you tell it, only mention this step that the case verified. Don't speculate about the impact on them.

### 7. "Why didn't the thread mill bear the whole loss?"
- The wrong labels were the thread mill's responsibility, so replacement, resewing labor and scrap were on the mill.
- The garment factory's incoming inspection checked only shade and quantity and didn't stop it either. Air freight was split equally, and the case doesn't say what the equal split was based on; the $2,800 for testing and tracing was borne by the garment factory, as part of its own quality confirmation and tracing process.

## 5. Common mistakes

- **Calling the customer spec a legal requirement**: back rise ≥ 50 lbf and single-end strength ≥ 24 N are both customer specs, not regulatory limits; ASTM D1683 is only a reference for the customer's method.
- **Saying the root cause was only "the thread mill mislabeled"**: the direct cause was not clearing labels at changeover, but the systemic causes also include thread sizes that look the same, the mill not rechecking linear density before shipping, and the garment factory not testing linear density and strength at intake.
- **Presenting 64 lbf as the rework result**: reworked lots sampled at 61–67 lbf; 64 lbf is the average of line 3's subsequent lots after switching back to the correct thread, and also the control trial result.
- **Saying "all reworked and released"**: of the 9,600 pcs, 144 were cut during unpicking and scrapped, and 9,456 were released.
- **Talking only about results, not the cost**: about $28,504 in losses, 144 pcs scrapped, about 8 working days of rework and 3,000 pcs on air freight. Bring all of these up yourself, and make clear how the parties split it.

## 6. Debrief: if I did it again

- Incoming inspection should have been testing linear density and single-end strength long before. Checking only shade, quantity and label meant relying entirely on the supplier's label, and the wrong thread only surfaced in in-line seam testing after it was already sewn into 9,600 pcs.
- A first-article seam strength test whenever the thread lot changes would have had a chance to catch it the day the lot changed, rather than waiting for the lot test 6 working days later.
- Unpicking led to 144 pcs scrapped, so before rework, the unpicking method and operators' skill should have been assessed first to reduce unpicking damage.
