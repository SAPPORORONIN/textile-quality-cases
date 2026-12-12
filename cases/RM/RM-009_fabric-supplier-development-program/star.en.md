---
case: "RM-009"
version: "1.0.4"
updatedAt: "2026-12-12"
---
# STAR Script: RM-009 Fabric supplier quality development program: from corrective-driven to capability building

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:RM-009).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "How do you improve a supplier's quality capability?" | Supplier development, systems thinking | Moving from "send an 8D when something goes wrong" to helping mills build process control capability |
| "How do you use SPC and Cpk to manage suppliers?" | Correct use of statistical tools | MSA first, then a Cpk baseline, then control charts, and finally improvement on low-Cpk metrics |
| "Tell me about a long, cross-organizational improvement project you drove. How did you measure the results?" | Project management, metric definitions | 3 phases over about 10 months, judged on three kinds of metric: incoming acceptance rate, Cpk and line stoppages |

## 2. 30-second version

"3 strategic fabric mills made up 60% of our purchasing, and their weighted incoming acceptance rate was only 82%, nearly 1 in 5 lots non-conforming, with garment factories often stopping lines to wait for fabric. I ran a supplier quality development (SQD) program in 3 phases, measure, control and improve. First MSA, and a Cpk baseline from 25 or more lots, which showed weight and color Cpk below 1.0 at all 3 mills; then weight and color control charts in the mills, with training for operators and shift supervisors; and finally root cause analysis and DOE on the low-Cpk metrics. After about 10 months, incoming acceptance reached 95%, and line stoppages fell from an average of 8.5 per quarter to 1.2. The cost was a cycle of about 10 months, plus brand QA engineers' time training on site (2 days per mill), helping deploy visual boards and doing measurement system analysis (MSA); the case doesn't record the dollar amount of that investment."

## 3. 2-minute version

### Situation
"We were a US apparel and home textiles brand buying about 15 million meters of fabric a year across about 15 fabric suppliers. Fabric mill quality management was basically after-the-fact correction: when IQC found a problem we rejected the lot or sent an 8D, the supplier promised verbally to improve, and the next lot might still have the problem. We also didn't know the mills' process capability, what the dyeing Cpk was or where weight variation came from; 8D root causes often stopped at 'operator set the wrong parameters' or 'raw material lot variation'. In the annual figures, our 3 biggest strategic fabric mills had acceptance rates of 79%, 83% and 84%, a weighted 82%, causing garment factory line stoppages waiting for fabric, emergency fabric substitutions and late deliveries."

### Task
"I was responsible for setting up a fabric supplier quality development program to move these 3 mills from correction-driven to capability building, with a target incoming acceptance rate of 93% or higher. The 93% was an internal improvement target the brand set, not a regulatory requirement."

### Action
1. **Find the main problems first**: a Pareto of the 3 mills' non-conformances showed color deviation 35%, weight deviation 25%, shrinkage 18%, visual defects 15% and other 7%. The deeper causes fell into three groups: the dyeing workshops had no SPC and recipes relied on master dyers' experience; weaving and heat-setting had no in-line monitoring, with weight checked offline only twice per shift; and pre-shrinking parameters weren't standardized, so different shifts used different settings.
2. **Phase 1, measure**: verify the measurement system first. Weight and shrinkage got Gage R&R, judged at %Study Var ≤ 30% (that's only marginally acceptable; ≤ 10% is excellent); color got instrument-versus-visual and inter-instrument comparison, with inter-instrument ΔE deviation ≤ 0.15. Shrinkage testing is destructive, so it used a nested design. Measured %Study Var at the three mills: weight at mill A 18%, mill B 14%, mill C 21%; shrinkage 24–28%; inter-instrument ΔE deviation 0.06–0.11. Then we collected 25 or more lots of data to calculate Cpk: weight Cpk was 0.72 at mill A, 0.91 at mill B and 0.85 at mill C; color Cpk (with ΔE ≤ 1.0 as the spec) was 0.58, 0.82 and 0.65, all below 1.0.
3. **Phase 2, control**: each mill got a weight I-MR control chart (each roll weighed as it comes off the machine, and the machine stopped for investigation when a point exceeds control limits) and a color Xbar-R control chart (ΔE measured at 3 positions per dye lot); and an out-of-control response SOP: stop the line, notify the shift supervisor, investigate, document, resume. Brand QA engineers trained operators and shift supervisors on site, 2 days per mill, focused on reading control charts and what to do when a point goes out of control.
4. **Phase 3, improve (mill A as the example)**: the root cause on weight was inconsistent stenter speed and overfeed settings across shifts, so we standardized speed, temperature and overfeed in the SOP, locked the parameters with equipment access control, and verified 3 lots first; weight Cpk went from 0.72 to 1.35. That Cpk was calculated on 25 consecutive lots after Phase 3, the same basis as the baseline, not on the 3 lots. The root cause on color was lab dips on a 2 kg sample dyeing machine and bulk on a 500 kg overflow dyeing machine, where differences in liquor ratio and heating curve caused lot-to-lot variation, so we used DOE to optimize bulk liquor ratio, heating rate and hold time, and color Cpk went from 0.58 to 1.12."

### Result
"The whole program took about 10 months, with the 3 phases taking 3, 3 and 4 months. The 3 strategic mills' weighted incoming acceptance rate rose from 82% to 95%, above the 93% target; the 3-mill average weight Cpk rose from 0.83 to 1.28, and color Cpk from 0.68 to 1.08, both past the 1.00 target; garment line stoppages from non-conforming fabric fell from an average of 8.5 per quarter to 1.2. On cost: this was a long project of about 10 months, and brand QA engineers had to train on site (2 days per mill), help the mills deploy control chart visual boards and do measurement system analysis (MSA). The case doesn't record what that investment came to in money; the stop-the-line-when-out-of-control rule also adds stoppages for investigation at the mills, which the case doesn't quantify either."

## 4. Follow-up questions and answer points

### 1. "Why do MSA first instead of going straight to control charts?"
- If the measurement system itself varies a lot, control charts and Cpk reflect gauge and operator error, not process variation.
- So Phase 1 did Gage R&R and instrument comparison first, then collected 25 or more lots of data for the baseline.
- Be clear about the criteria: %Study Var ≤ 30% is only marginally acceptable, so don't say "the measurement system was excellent". Shrinkage GR&R measured 24–28%, close to the 30% ceiling, so only marginally acceptable.

### 2. "What does Cpk below 1.0 tell you? Isn't the process in control?"
- Being in control and being capable are different things. Even in statistical control, Cpk < 1.0 means the process will keep producing non-conforming output.
- So Phase 2's control charts address "is it stable", and Phase 3's parameter improvements address "is it good enough".

### 3. "How exactly did you fix lot-to-lot color variation?"
- Mill A did lab dips on a 2 kg sample dyeing machine and bulk on a 500 kg overflow dyeing machine, with different liquor ratios and heating curves.
- We used DOE to optimize bulk liquor ratio, heating rate and hold time so bulk shade came closer to the lab dip, and color Cpk went from 0.58 to 1.12.
- What mills B and C did specifically isn't covered in this case, which only gives their improved Cpk (1.05, 1.06). Don't make up their improvement measures.

### 4. "Acceptance went from 82% to 95%. Was that all down to SPC?"
- You can't say that. Over the 10 months we did MSA, control charts, training, parameter standardization and DOE together; the case says the rise in acceptance can't be split by type of non-conformance, and shrinkage and visual defects have no improvement data this round, so you can't credit it all to SPC.
- What you can say is that the three groups of metrics moved in the same direction: acceptance rate, both Cpks and line stoppages all improved.
- Be clear about the definition: acceptance here is the brand QA/IQC first-pass judgment on incoming fabric, not garment final inspection.

### 5. "How much did this cost? Were the suppliers willing to cooperate?"
- The investment was brand QA engineers' time on site (training, 2 days per mill), helping deploy control chart visual boards and doing measurement system analysis (MSA), plus a cycle of about 10 months. The case doesn't record an amount, so don't make up a number on the spot.
- What got suppliers on board was that we weren't just telling them "you're non-conforming", we brought measurement, control charts and parameter optimization methods to help them build capability.

### 6. "Shrinkage was third on the list. How did you handle it?"
- The root cause analysis says pre-shrinking speed, temperature and moisture weren't standardized, with different shifts using different settings; Phase 1 also did MSA on shrinkage.
- But the case's improvement results only cover weight and color, with no shrinkage Cpk or post-improvement data. Say honestly that no results were recorded for this part; don't say "the shrinkage problem was solved too".

## 5. Common mistakes

- **Calling 93% or Cpk ≥ 1.00 an industry standard or regulation**: 93% is this program's internal target, and Cpk 1.00 is the target value set in this case.
- **Calling MSA's 30% "passing with flying colors"**: ≤ 30% is marginally acceptable, and ≤ 10% is excellent.
- **Saying all 3 mills did what mill A did**: specific measures like parameter locking and DOE are only described for mill A; mills B and C only have results.
- **Getting the acceptance rate definition wrong**: 95% is the brand QA/IQC first-pass judgment on incoming fabric, not the garment final inspection pass rate, and it doesn't cover suppliers beyond the 3 strategic mills.
- **Overstating the training**: on-site training was 2 days per mill, only in Phase 2, not a resident presence and not in every phase.
- **Talking only about improvement, not investment**: the cycle of about 10 months and the on-site training manpower should both be raised, while making clear the case doesn't record an amount.

## 6. Debrief: if I did it again

- The improvement results only covered weight and color; shrinkage (18%) and visual defects (15%) have no recorded post-improvement data, and the next round should bring them into Cpk or other process metrics too.
- Color Cpk after improvement was 1.08, just past the 1.00 target with little margin, so the control charts should keep being tracked rather than treating the project as finished.
- The program covered only the 3 strategic mills, and the other suppliers are still in after-the-fact correction mode; this measure–control–improve approach could be turned into a standard process and rolled out by purchasing volume.
- At kickoff, the on-site manpower and mill stoppages for investigation should have been recorded too, so the investment and return could be stated clearly at close.
