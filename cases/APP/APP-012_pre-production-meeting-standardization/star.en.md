---
case: "APP-012"
version: "1.0.1"
updatedAt: "2026-12-12"
---
# STAR Script: APP-012 Pre-production meeting standardization: from going through the motions to a risk-interception engine

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:APP-012).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "How do you make sure quality is controlled before production?" | Upfront prevention, process gates | A standard agenda plus red-flag holds, so the PP meeting can actually stop cutting |
| "How do you make sure problems found in the meeting really get solved?" | Closing the loop | Action items have an owner and a date, a reminder goes out 3 days before cutting, and anything still open triggers a hold automatically |
| "Give me an example of turning a process from box-ticking into something that actually works." | Building systems, getting factories on board | Mandatory roles, a QA engineer in charge, and a link to the QCP |

## 2. 30-second version

"The brand required a PP meeting before bulk production on every PO, but in practice the agenda wasn't standard, key factory supervisors often didn't show up, and nobody followed up on what was found. In one quarter, 3 POs in a row were rejected for problems that were 'known before production but not dealt with'. I standardized the PP meeting: a 9-item mandatory checklist plus red-flag hold rules, so if any red flag triggers, the QA engineer can issue a hold on cutting. Action items are tracked in the system, and risk points go straight into the QCP. After 2 quarters, the pre-production interception rate rose from 22% to 68%, those rejections fell from an average of 3.2 a quarter to 0.4, and FTR went from 87.5% to 94.2%. The cost was writing the SOP, building an action-tracking module in the system, and rolling out training to 35 factories, and the case doesn't record what that cost."

## 3. 2-minute version

### Situation
"This was a US apparel brand buying about 6 million pcs a year from about 35 garment suppliers. The brand required a PP meeting before bulk on every PO, but there were four problems in practice. The agenda wasn't standard: some factories only talked about delivery, and some only looked at fabric approval samples. Cutting supervisors and print and embroidery workshop supervisors often didn't attend, so nobody raised special-process risks. Problems found in the meeting were written in a notebook, and two weeks later, when bulk started, some still weren't solved. And the PP meeting and the QCP were two separate things, so high-risk points didn't get extra inspection in the QCP. In one quarter, 3 POs in a row were rejected, for fusible interlining compatibility, print registration error and zipper shade difference, and the review showed every one of them had shown signs before production."

### Task
"I was responsible for turning the PP meeting from a formality into a key risk-interception gate, so problems already found before production got solved before bulk."

### Action
1. **Set the roles**: on the factory side, attendance became mandatory for the quality manager (who chairs), the production planning supervisor, the cutting supervisor, the sewing supervisor and special-process supervisors (print, embroidery, washing or fusing, depending on the product). On the brand side, a QA engineer leads, not a junior QC, because a junior QC can't lead a risk discussion.
2. **Set the agenda and the red flags**: a 9-item mandatory checklist covering fabric, trims, fabric-trim compatibility, measurements and fit, special processes, regulatory compliance, packaging, delivery and capacity, and past lessons. Each item has a red-flag rule, for example bulk fabric ΔE (CMC 2:1, D65/10°) above 1.0 or a weight deviation above 5%, a shrinkage difference above 2%, a key measurement on the PP sample off by more than 1 cm, or a special process without an approved trial sample.
3. **Give the authority to hold**: if any red flag triggers, the outcome is a hold on cutting. The QA engineer can issue it directly without asking a director. The reason and the expected resolution time go into the system, and cutting starts only after a recheck passes.
4. **Track action items**: action items go into the quality management system, each with an owner and a due date. 3 days before the cutting date, the system automatically reminds people about open items, and anything still open automatically triggers a hold.
5. **Link it to the QCP**: high-risk process points get tightened in the QCP, from sampling to 100% inspection or more frequent checks. Fabric-trim compatibility risks get a first-piece confirmation point, and past lessons get targeted inspection items."

### Result
"After 2 quarters, the pre-production interception rate rose from 22% to 68%. Rejections caused by problems 'known before production but not dealt with' fell from an average of 3.2 a quarter to 0.4. The PP meeting completion rate rose from 75% to 98%. The on-time closure rate for action items was 91%, with no data from before. FTR across all categories went from 87.5% to 94.2%, beating the 93% target. On cost, the investment included writing the SOP, building an action-tracking module in the quality system, and rolling out training to 35 factories. The case doesn't record the money or hours spent, or how many days of cutting delay the red-flag holds caused, and it doesn't record the loss on the 3 rejected POs that triggered all this either. I'd say plainly that none of that was quantified, and I won't make up a number."

## 4. Follow-up questions and answer points

### 1. "The brand already required PP meetings. Why were problems still slipping through?"
- Requiring a meeting doesn't mean it's held well. Before the change, only 75% were held, the ones that were held had no standard agenda, and key supervisors often didn't come.
- More importantly, there was no closed loop. Problems went in a notebook with no follow-up and didn't go into the QCP, so the 3 rejected POs had shown signs before production and still weren't stopped.

### 2. "Won't red-flag holds hurt delivery? Won't factories push back?"
- A hold isn't open-ended. The reason and the expected resolution time go into the system, and cutting starts once a recheck passes.
- Delivery and capacity are agenda items too. For example, planning to cut before all the fabric has arrived is itself a red flag.
- Be honest: the case doesn't record how many holds there were or how many days of delay, so I won't say "it didn't affect delivery."

### 3. "Interception went from 22% to 68%. Is that just more problems being written down in the meeting?"
- The interception rate is defined as problems found and solved before production, divided by all problems known before bulk. Make that definition clear first.
- The case also stresses that the biggest value isn't finding more problems but getting the ones found solved before bulk. That's why I put more weight on the outcome metric, rejections: from an average of 3.2 a quarter to 0.4.

### 4. "How do you make sure action items really get closed?"
- Every action item has an owner and a due date, the system sends a reminder 3 days before the cutting date, and anything open triggers a hold automatically. It doesn't rely on anyone remembering.
- The on-time closure rate is 91%, but there's no data from before, so I can only state the current level, not how much it improved.

### 5. "How does linking the PP meeting to the QCP actually work?"
- Risks found in the PP meeting are written straight into that PO's QCP.
- High-risk process points: the matching inspection point goes from sampling to 100% inspection, or gets checked more often. Fabric-trim compatibility risks: add a first-piece confirmation point. Past lessons: add targeted inspection items.

### 6. "Why does it have to be a QA engineer and not a junior QC?"
- In the root cause analysis, on-site staff not being senior enough was one of the "people" causes. A junior QC can't lead a risk discussion with factory supervisors.
- Issuing a hold on cutting also takes enough judgment and authority. That does mean more QA engineer time, and the case doesn't record how much headcount it added.

### 7. "FTR went from 87.5% to 94.2%. Was that all the PP meeting?"
- That's a weighted average across all categories after 2 quarters, and the case didn't use a control group to separate out other factors.
- So when I tell it, I lead with rejection counts and the interception rate, and treat FTR as the overall result without crediting all of it to the PP meeting.

## 5. Common mistakes

- **Calling the red-flag thresholds regulations or industry standards**: ΔE above 1.0, a 5% weight deviation, a 2% shrinkage difference and 1 cm on key measurements are all hold rules this case's SOP set itself, not legal limits.
- **Calling the PP meeting a legal requirement**: it's the brand's requirement for suppliers. The regulatory compliance item on the agenda (labels, test plan, a CPC for children's products) only confirms in the meeting whether they're done.
- **Only saying "we found more problems"**: this case is about action tracking and red-flag holds, so known problems get solved before bulk. A PP meeting without tracking is just a status report.
- **Saying "action item closure rose to 91%"**: there's no data from before, so you can only say it was 91% after the change.
- **Talking only about results and skipping the cost**: name the investment in writing the SOP, building the system module and training 35 factories, and admit that the money, hours and hold delays weren't recorded.

## 6. Debrief: if I did it again

- We should have started recording action item closure and hold delays before the change. Otherwise you can only tell half the story on results, and you can't explain the cost.
- The money and hours invested should have been tracked from the start of the project, so the return could be explained clearly to management.
- Fabric and trim approval was done on the PD side, and QA only saw the physical goods for the first time at the PP meeting. That disconnect should have been fixed sooner, with QA involved at the approval stage instead of relying entirely on the PP meeting to catch things.
