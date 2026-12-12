---
case: "SYS-012"
version: "1.0.4"
updatedAt: "2026-12-12"
---
# STAR Script: SYS-012 Product recall process building and annual simulation drills

> Practice script. This is a sample case, and "I" in the script means the QA director in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:SYS-012).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Is your company ready for a recall? How do you make sure the team can respond fast in an emergency?" | Emergency response, putting a system into practice | A paper procedure isn't capability; use drills to expose gaps, then close them one by one |
| "When a safety problem comes up, how do you scope the impact quickly?" | Traceability, data systems | PO to factory lot had no system mapping; once WMS added a lot dimension, scope was set by lot |
| "When do you have to report to the regulator, and who decides?" | Regulatory awareness, division of responsibility | Failing a rule or limit CPSC enforces (such as excess lead) is reported directly under CPSA 15(b); a suspected defect is assessed by Legal as a "substantial product hazard", and even a reasonable suspicion means contacting CPSC within 24 hours; QA doesn't decide alone |

## 2. 30-second version

"An annual retest of bulk retained samples showed a children's hooded jacket's coating had 110 ppm lead, above the 90 ppm CPSIA sets. It took us 72 hours to make a first cut at the affected lots. I then ran a tabletop exercise, and total trace time was still 72 hours: 48 of them were spent phoning factories to dig through paper records, 3 roles couldn't be reached, and the warehouse could only isolate by whole SKU, inflating scope 5–8 times. I set up a four-level response classification and a recall response team with two people per role, added a lot dimension to the WMS, wrote lot number requirements into supplier contracts, and set an annual drill program. In the second full-process drill 6 months later, trace time fell to 8 hours, against a target of within 24 hours. The cost was about $45,000 for WMS customization and about 3 months to implement; and that's drill data, so a real recall might stretch to 12–16 hours."

## 3. 2-minute version

### Situation
"The company was a US apparel and home textiles brand importing about 12 million pieces a year from about 60 suppliers in Asia, including children's apparel. The brand had a Product Recall Procedure written in 2019, about 12 pages, setting out the CPSA Sec. 15(b) reporting obligation and recall classifications, but it had never been drilled. The trigger was a third-party lab report: an annual retest of bulk retained samples of a children's hooded jacket found 110 ppm lead in the coating, while the coating limit under CPSIA Sec. 101(f) / 16 CFR 1303 is 90 ppm; pre-shipment testing had passed. Handling it took 72 hours just to make a first cut at the lot scope, and key data went missing several times along the way."

### Task
"I owned the quality system and had to turn the paper procedure into a recall response capability that could be executed, drilled and measured, with a target trace time of ≤ 24 hours, validated through annual simulation drills."

### Action
1. **Use an exercise to find the gaps first**: after the lead incident was handled, I ran a cross-functional tabletop exercise with the scenario 'a lot of children's sleepwear fails flammability testing and has already shipped to retail'. It exposed several problems: the recall owner named in the procedure was still the quality director post from the old org structure, vacant for 3 months, so recall duties actually sat with me but the procedure hadn't been updated and there were no alternate contacts; PO to factory production lot had no system mapping, so finding the factories' paper records took 48 hours; the WMS had only SKU-level inventory, inflating scope 5–8 times; Legal had no notification template and PR wasn't on the list; people understood differently when a 15(b) report is due; and e-commerce stop-sale needed IT, with nobody on weekend duty.
2. **Four-level response classification**: Level 1 safety recall activates the response team within 4 hours with VP-level approval; Level 2 voluntary corrective action starts within 24 hours; Level 3 quality recall starts within 48 hours; Level 4 monitoring completes a preliminary assessment within 5 business days.
3. **Rebuild the communication chain**: the Recall Response Core Team (RCRT) is convened by the QA director, with Legal, Supply Chain, Retail/E-commerce, PR and Finance each having a primary and an alternate contact, and the contact list updated quarterly. The 15(b) decision goes to Legal under the 'report upon knowing' principle: even a reasonable but unconfirmed suspicion means contacting CPSC within 24 hours, because the penalty risk for late reporting under CPSA Sec. 20 far outweighs the cost of a premature report; when a product fails a limit CPSC enforces, as with this lead exceedance, it's reported directly, without first assessing whether it's a substantial hazard.
4. **Fill in traceability**: at WMS intake, the production lot number on the packing list is scanned and linked to carton number, PO and SKU, an investment of about $45,000 and about 3 months to implement; supplier contracts require lot numbers on packing lists and carton labels, traceable to fabric and trim lots and production dates, with factories that can't comply losing points on the [SYS-010](case:SYS-010) compliance dimension; IT built a lot query interface with a query target of < 30 minutes.
5. **Set a drill program**: at least 1 full-process drill a year (tabletop plus hands-on), plus 1 tabletop exercise that tests only the communication chain and decision speed; before a drill we only announce 'there's a drill this week' without revealing the scenario; the warehouse actually does lot isolation, IT actually does e-commerce stop-sale, and Legal actually drafts the CPSC report; after each drill we debrief, and gaps are closed before the next drill."

### Result
"6 months after the first exercise and 3 months after WMS lot tracking went live, we ran a second full-process drill with the scenario of a drawstring strangulation hazard on children's outerwear. Trace time fell from 72 hours to 8; the affected scope was set by lot as 3 of 12 lots; unreachable roles fell from 3 to 0; Legal finished a draft CPSC report within 4 hours; the warehouse completed lot isolation within 2 hours; and the retail operations team now had self-service stop-sale permissions, completing e-commerce stop-sale in 15 minutes. The cost was about $45,000 for WMS customization and barcode printers, and about 3 months to implement. I'll also explain that these are drill-condition numbers: participants knew it was a drill, and there was no outside pressure from CPSC, retailers or the media, so in a real scenario 8 hours might stretch to 12–16 hours, still within the 24-hour target. The case doesn't record what handling the lead incident itself cost."

## 4. Follow-up questions and answer points

### 1. "8 hours is drill data. Could you do that in a real recall?"
- It's not the same thing. In a drill participants know it's a drill, even if they don't know the scenario, and there's no interference from CPSC, retailers or the media.
- My estimate is that a real scenario might stretch to 12–16 hours, still within the 24-hour target. When you say this, make clear it's an estimate, not measured.
- What the drill proves is that the process can be executed and the data chain is connected, not how fast it goes under real pressure.

### 2. "Where exactly did the 72 hours get stuck?"
- In the first exercise, 48 hours went into finding factory production records: carton to PO could be traced in the WMS, but PO to factory production lot had no system mapping, so we could only phone factories to dig through paper records.
- Another 24 hours went into compiling channel data.
- So the improvement focused on a lot dimension in the WMS and lot number requirements for suppliers, not on getting people to run faster.

### 3. "In the lead exceedance, why didn't you report to CPSC right away?"
- At the time the QA manager decided not to report under 15(b) yet, on the grounds that the lot scope and whether it was a substantial product hazard still had to be confirmed. On later review, that decision was wrong.
- 110 ppm lead exceeds the 90 ppm limit, so the product failed a regulatory limit CPSC enforces, which by itself triggers a 15(b) report without first arguing whether it's a substantial hazard; under CPSC's interpretation it should be reported within 24 hours of knowing, and the lot scope can be supplemented after the report.
- In the new process, the 15(b) decision belongs to Legal, not QA alone: a failed limit is reported directly; a suspected defect is assessed against the Recall Handbook definition of "substantial product hazard", and even a reasonable but unconfirmed suspicion means contacting CPSC within 24 hours.
- If asked whether it was reported later or how the product was handled: the case doesn't record that, and I won't fill in times or numbers.

### 4. "How big is the difference between isolating by SKU and isolating by lot?"
- The WMS used to have only SKU-level inventory, so it couldn't tell safe lots from problem lots within one SKU, and the whole SKU had to be handled, inflating scope 5–8 times.
- The second drill set scope by lot: 3 of 12 lots were affected, and the warehouse completed lot isolation within 2 hours.

### 5. "What if a supplier can't do lot traceability?"
- The lot number requirement is written into the supplier contract: packing lists and carton labels show the production lot number, traceable to fabric and trim lots and the production date.
- Factories that can't comply lose points on the [SYS-010](case:SYS-010) compliance dimension. This is the brand's contract requirement for suppliers, not a regulation.

### 6. "How did you fix the broken communication chain? How do you make sure it doesn't happen again?"
- In the first exercise, calling down the procedure's list, 3 roles couldn't be reached: the recall owner 'quality director' (an old-structure post vacant for 3 months), PR (not on the list) and the IT staff handling retail stop-sale (no weekend coverage). There were no alternate contacts at all.
- Every role now has a primary and an alternate contact with mobile numbers, and the list is updated quarterly. In the second drill, 0 roles were unreachable.
- The drill itself is a check too: every time, we look at whether anyone couldn't be reached.

### 7. "Won't the drills become a formality?"
- The scenario isn't revealed in advance; we only announce 'there's a drill this week'.
- There's a hands-on part: the warehouse really does lot isolation, IT really does e-commerce stop-sale, and Legal really drafts a CPSC report.
- We assess trace time, the communication chain, whether the classification was right, isolation time and the quality of the report draft, and gaps have to be closed before the next drill.

## 5. Common mistakes

- **Presenting the drill's 8 hours as real recall capability**: also explain the limits of drill conditions, and that a real scenario might stretch to 12–16 hours.
- **Calling the 24-hour trace target a regulatory requirement**: ≤ 24 hours is the company's own improvement target; the 90 ppm coating lead limit comes from CPSIA Sec. 101(f) and 16 CFR 1303, the 15(b) reporting obligation comes from the CPSA, and supplier lot numbers are a contract requirement, so keep the three apart.
- **Saying the lead exceedance still needed a "substantial hazard" assessment before reporting**: failing a limit CPSC enforces itself triggers a 15(b) report, and the QA manager's decision to hold off in the case is a mistake that was corrected, not a practice to copy.
- **Saying QA decides on its own whether to report to CPSC**: in the new process Legal assesses it, and QA does the preliminary assessment and classification.
- **Mixing up the two 72 hours**: the lead incident took 72 hours to make a first cut at the lot scope; the tabletop exercise's total trace time was 72 hours, with 48 hours finding factory records and 24 hours compiling channel data.
- **Saying pre-shipment testing missed the lead**: pre-shipment testing passed, and the problem was found in the annual retest of bulk retained samples.
- **Talking only about results, not costs**: the WMS investment of about $45,000, about 3 months to implement, and the gap between drill data and a real recall should all be raised proactively.

## 6. Debrief: if I did it again

- The recall procedure was written in 2019 but not exercised until the lead exceedance. A procedure should be drilled as soon as it's written, and the contact list should have had alternates from the start with regular updates, so a vacant key post doesn't break the reporting chain.
- Lot traceability should be a basic requirement at supplier onboarding and when building the WMS, not something we find missing, with no PO-to-factory-lot mapping, only when a recall is needed.
- In the lead incident, the QA manager held off reporting on the grounds that 'we still need to confirm whether it's a substantial hazard', and that decision was itself wrong: failing the lead limit should be reported within 24 hours. If I did it again, I'd hand it to Legal the same day to report directly as a limit exceedance and supplement the lot scope later, rather than waiting for the new process afterwards to sort out responsibilities.
- Drill data can't reflect the outside pressure of a real recall, so a next step could be adding simulated interference from outside stakeholders to drills, to get results closer to the real thing.
