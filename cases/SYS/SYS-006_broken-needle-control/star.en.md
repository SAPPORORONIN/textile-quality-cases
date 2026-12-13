---
case: "SYS-006"
version: "1.0.3"
updatedAt: "2026-12-13"
---
# STAR Script: SYS-006 Tracing broken needle fragments and the needle-detection blind spot for styles with metal trims

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:SYS-006).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a safety issue on the line. How did you set the isolation scope with incomplete information?" | Containment and traceability | Isolate at the widest scope first, then use the needle issue log and bundle tickets to narrow 1,260 pcs to 380 |
| "The needle detector keeps alarming on products with metal trims. How do you handle it?" | Foreign-object control, understanding equipment capability | Prefer non-ferrous trims; if they can't be changed, staged detection + local detection + manual checks, with no claim that one device rules out all metal risk |
| "You find a procedure has been bypassed for a long time. What do you do with goods that already went out?" | Risk assessment, disposition decisions | Re-inspect at the factory and the DC; the sold portion can't be re-inspected piece by piece, so the customer, Legal and QA assess it jointly and keep monitoring |

## 2. 30-second version

"A needle broke on a lockstitch machine; the operator found two fragments and kept working, and only after the shift was the tip found missing. The style had a metal zipper whose slider spring is steel, so the needle detector alarmed constantly, and the factory had long since bypassed it with manual spot checks only. I first isolated the line's whole afternoon output of 1,260 pcs, then used the needle issue log and bundle tickets to narrow the scope to 380 pcs, and found the tip with whole-piece needle detection. There were also 7,340 earlier pcs of the style made while the detector was bypassed; 5,740 at the factory and the DC, together with this event's other 880, 6,620 pcs in all, were re-inspected with X-ray plus local needle detection, and no fragments were found; the 1,600 already on shelves or sold were assessed as not requiring a recall, with complaints monitored. Afterwards we set up a broken-needle line-stop procedure and scan timestamps, and in blind drills fragment reassembly or isolation fell from 95 minutes to 25. The cost was 1 piece scrapped and about $22,500 in re-inspection and line-stop costs, borne by the garment factory under the quality agreement."

## 3. 2-minute version

### Situation
"A needle broke on a lockstitch machine in the sewing room; the operator found two fragments and kept working, and only after the shift was it found that the tip was still missing. The style used a metal zipper whose slider has a steel, ferromagnetic locking spring, so garments set off the needle detector constantly, and the factory had been bypassing the detector with manual spot checks only. 1,260 pcs fell within the affected time window, and the risk scope couldn't be confirmed right away. Worse, all 5 broken-needle records from the period when the detector was bypassed said only 'found', with no way to prove the fragments had been fully reassembled."

### Task
"I had two things to do: first, locate this needle tip quickly, set this event's isolation scope and deal with earlier products of the style made while the detector was bypassed; second, build an executable foreign-object control plan for products with metal trims, so the floor no longer had to bypass equipment on the spot."

### Action
1. **Line stop and reassembly**: we stopped the machine immediately and locked it along with the cut bundles, WIP and finished goods from the same time window; we reassembled the fragments against a complete needle of the same type, and production didn't resume until the missing part was found.
2. **Narrow the scope with existing paper records**: there were no scan timestamps yet, and the operator only remembered 'the needle broke in the afternoon', so the initial isolation was the whole line's afternoon output of 1,260 pcs. The needle issue log showed this machine drew a new needle at 13:40, so the break must have happened a few minutes earlier; the operator's bundle tickets showed 380 pcs in bundles that passed through this machine after 13:30.
3. **Split re-inspection**: of the 380 pcs, 140 didn't have zippers yet and got whole-piece needle detection, which found the tip in 1 of them, completing the reassembly; the 240 with zippers were re-inspected with 'local needle detection avoiding the trim area + manual check'. The other 880 pcs hadn't passed this machine during the break period, but they hadn't been through the detector either, so they were released only after re-inspection under the plan for earlier goods of the style.
4. **Trace earlier goods of the style**: checked against bundle tickets and shipping records, 7,340 pcs were produced while the detector was bypassed, excluding this event's 1,260. 3,140 finished pcs at the factory were unpacked, with the zipper area checked on site by a third-party service provider's X-ray foreign-object inspection and other areas by local needle detection; 2,600 pcs at the US DC not yet on shelves were quarantined there and re-inspected by a third party with the same plan; the 1,600 pcs already on shelves or sold couldn't be re-inspected piece by piece, so they went to a joint assessment by the customer, Legal and QA.
5. **Change the procedure and the equipment checks**: we issued a broken-needle line-stop procedure that fully records machine lock, fragment reassembly, supervisor check, the affected time window and product quarantine; set up scan timestamps on machines and production bundles; and moved the needle detectors to multi-point, multi-direction sensitivity checks before, during and after each shift, with test card specifications approved per the customer procedure.
6. **A control route for styles with metal trims**: the tech pack preferably specifies non-ferrous trims, such as sliders without steel springs and brass or aluminum hardware, used with detectors that detect only ferromagnetic metal; where they can't be replaced, a combination of 'needle detection of cut parts or semi-finished goods before trims are attached + local needle detection after trims are attached, avoiding the trim area + manual foreign-object checks'."

### Result
"This time, paper records narrowed the isolation scope from 1,260 pcs to 380 and the tip was found. In the 1 piece that held it, the tip had pierced the fabric and left a hole when removed, so it was scrapped with QA supervisor sign-off; the other 139 went back to the line, and the 240 and the 880 were released after re-inspection found nothing. 6,620 pcs were re-inspected at the factory and the DC (5,740 earlier pcs of the style plus this event's other 880), with no needle fragments found; the 1,600 pcs already on shelves or sold were assessed as not requiring a recall, the conclusion was recorded, and consumer complaints were screened weekly for 6 months for the keywords 'puncture, metal, sharp object', with no related complaints as of the assessment. On the procedure, in blind drills the time from line stop to 'fragments fully reassembled or isolation scope fixed' fell from 95 minutes to 25, and three blind drills in a row isolated the affected products accurately. The cost: 1 piece scrapped; about $4,000 in line-stop and re-inspection labor and about $18,500 for X-ray and needle-detection re-inspection at the factory and the DC (including this event's other 880 pcs), about $22,500 in total (actual cost), borne by the garment factory under the quality agreement clause that 'costs caused by unapproved deviation from the needle-detection procedure are borne by the factory'. The 1,600 pcs already on shelves or sold couldn't be re-inspected, so that risk can only be managed by assessment and monitoring."

## 4. Follow-up questions and answer points

### 1. "The operator only remembered 'the needle broke in the afternoon'. How could you narrow 1,260 pcs to 380?"
- Not from memory, but from two existing paper records: the needle issue log showed this machine drew a new needle at 13:40, so the break must have happened a few minutes earlier.
- Each bundle ticket has a stub torn off per bundle with the bundle number and quantity, and 380 pcs in bundles passed through this machine after 13:30.
- Narrowing the scope also held up because the tip was eventually found within these 380 pcs, completing the reassembly. If it hadn't been found, we couldn't have released only the products outside that scope.

### 2. "The needle tip was found. Why not release the other 880 pcs right away?"
- For this break, those 880 pcs hadn't passed this machine during the break period and the fragments had been fully reassembled, so the risk from this event was closed.
- But like earlier goods of the style they had never been through the needle detector, and the earlier 5 broken-needle records said only 'found', so undetected fragments were possible; they were released only after re-inspection under the plan for earlier lots of the style.

### 3. "The detector kept alarming on this style, and the factory had no choice but to bypass it. How did you solve that?"
- The alarm came from the slider's steel, ferromagnetic locking spring, so the whole garment would always set off the detector; the problem wasn't broken equipment but that this kind of product had no alternative foreign-object control plan prepared in advance.
- The preferred route is to specify non-ferrous trims in the tech pack, used with detectors that detect only ferromagnetic metal; where they can't be replaced, needle-detect cut parts or semi-finished goods before trims are attached, do local detection avoiding the trim area after trims are attached, and add manual foreign-object checks.
- The prevention rules require new styles with metal trims to have an approved foreign-object control route before the PP meeting, with test card specifications approved per the customer procedure.

### 4. "On what basis did you not recall the 1,600 pcs already on shelves or sold? Isn't that too risky?"
- It wasn't QA's decision alone; it was a joint assessment conclusion by the customer, Legal and QA, and it was recorded.
- One basis was that no needle fragments were found in the 6,620 pcs re-inspected at the factory and the DC.
- Not recalling doesn't mean zero risk, so it came with 6 months of weekly complaint keyword screening, with no related complaints as of the assessment.

### 5. "95 minutes down to 25. Is the baseline this real event?"
- No. 95 minutes was the first blind drill using the old practice before the new procedure was issued, and 25 minutes is the average of three blind drills after it.
- This real event was found only after the shift and took far longer than either, so it can't be the baseline, or the improvement would be exaggerated.
- Also, if fragments aren't all found, the isolated lots are fully re-inspected per the procedure, with re-inspection time counted separately and not included in the 25 minutes.

### 6. "Why did the factory bear the $22,500?"
- The quality agreement has a clause that costs caused by unapproved deviation from the needle-detection procedure are borne by the factory. The factory bypassed the detector without approval, so it falls under that clause.
- Break the cost down: about $4,000 in line-stop and re-inspection labor, and about $18,500 for X-ray and needle-detection re-inspection at the factory and the DC (including this event's other 880 pcs).

### 7. "What was the root cause? Just the operator not finding all the fragments?"
- It wasn't only an individual mistake but four system gaps: broken-needle records said only 'found', with no fragment count or shape and no comparison against a complete needle; the isolation scope relied on memory, with no automatic timestamps or production bundle scan records; the needle detector was tested at a single point only at shift start, leaving sensitivity blind spots at the conveyor edges and in different orientations; and styles with metal trims had no alternative foreign-object control plan prepared in advance.

## 5. Common mistakes

- **Saying "if it passed the needle detector, there's no metal"**: passing needle detection only proves nothing was detected within the stated equipment capability and test conditions, not that the product is absolutely free of metal foreign objects; this case doesn't claim one device can rule out all metal risk.
- **Calling the test card specification a regulatory requirement**: in this case the test card specification is approved per the customer procedure, the cost allocation rests on a quality agreement clause, and the case cites no regulation.
- **Talking only about this event's 1,260 pcs, not earlier goods of the style**: the key to this case is that once we found the detector had been bypassed for a long time, we traced the earlier 7,340 pcs, including those already at the DC and those already on shelves or sold.
- **Using the real event as the drill baseline**: 95 minutes and 25 minutes are both blind drill data; the real event took far longer than either and isn't used as a baseline.
- **Saying scan timestamps were how the scope was narrowed this time**: scan timestamps were set up only after the event; this time it was the needle issue log and bundle tickets.
- **Talking only about results, not costs**: 1 piece scrapped, about $22,500 in re-inspection and line-stop costs, and the 1,600 pcs on shelves or sold that could only be assessed and monitored should all be raised proactively.

## 6. Debrief: if I did it again

- Styles with metal trims should have had an approved foreign-object control route before the PP meeting, rather than waiting for the detector to alarm and leaving the floor to bypass the equipment on the spot.
- Broken-needle records should long ago have been required to give the fragment count and shape and compare against a complete needle; because they said only 'found', none of the earlier 5 breaks could prove the fragments were reassembled, which is what widened the trace to earlier lots of the style.
- Needle issue, return and scrap quantities should be balanced daily, and machines and production bundles should have had scan timestamps much earlier; without timestamps this time, we could only narrow the scope from the needle issue log and bundle tickets.
