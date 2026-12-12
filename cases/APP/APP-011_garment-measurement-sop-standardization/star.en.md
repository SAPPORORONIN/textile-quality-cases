---
case: "APP-011"
version: "1.0.1"
updatedAt: "2026-12-12"
---
# STAR Script: APP-011 Garment measurement SOP standardization: improving cross-factory measurement consistency

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:APP-011).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "How do you make sure suppliers in several countries all inspect to the same standard?" | Building systems, cross-factory consistency | Illustrated SOP + standard gauges + training and assessment + annual MSA |
| "How do you tell whether a quality problem is a process problem or a measurement problem?" | MSA, reading the data | A baseline attribute agreement analysis first, with kappa at only 0.62 |
| "How much of the metric improvement in your project was actually your doing?" | Attribution, honesty | Not all of the FTR gain came from this project; only the directly attributable part is claimed |

## 2. 30-second version

"We had about 45 factories in 5 countries. One quarter, FTR dropped to 86.3%, size-related lot rejections were 38% of all rejections, and 55% of those had passed factory self-inspection but failed brand DQA final inspection. A baseline MSA found cross-factory kappa was only 0.62, so a lot of rejections were really just people measuring differently. I rebuilt the measurement SOP for 20 key POMs with photos, videos and gauge specs, distributed one standard tape measure, trained and assessed every factory face to face, and made MSA an annual check. After 6 months, size-related rejections fell to 14% and kappa rose to 0.88. The cost was the investment in reshooting the SOP, buying standard gauges and training factory by factory, and the case doesn't record the amount. The factory-vs-DQA measurement mismatch rate fell to 12%, which still hasn't reached the target of 10% or less."

## 3. 2-minute version

### Situation
"This was a US mid-market casual apparel brand buying about 8 million pcs a year from about 45 factories in 5 countries. The brand had a Garment Measurement Standard PDF, but its methods weren't precise. Chest, for example, just said 'measure horizontally 1 inch below the armpit', and some factories started from the top of the underarm seam while others started where the seam ends, a difference of 0.5–1.0 cm. Gauges weren't standard either: metal rulers, tape measures and homemade measuring boards were all in use, and differences in tape tension made measurements on stretch fabrics swing by ±1.5 cm. QC training was passed from master to apprentice. One quarter, FTR fell to 86.3%, size-related rejections were 38% of all lot rejections, and 55% of those were POs that passed factory self-inspection and then failed brand DQA final inspection."

### Task
"I was responsible for building one garment measurement SOP across all factories, verifying measurement consistency with MSA, and bringing size-related rejections below 15% of all rejections."

### Action
1. **Start with a baseline MSA to separate process differences from measurement differences**: we ran an attribute agreement analysis across 5 core factories and brand DQA on 30 garments covering T-shirts, shirts and pants, including samples at the spec limits. 2 QC staff per factory plus 3 from DQA measured 5 key POMs, with values a brand QA engineer measured on a coordinate measuring table as the reference answer. Agreement between appraisers was 67%, agreement with the reference was 72%, and kappa was 0.62. Across factories, the standard deviation for the same sample was ±0.8 cm, and ±1.4 cm on stretch fabric.
2. **Find the root cause**: a 5-Why traced it to the SOP having been converted in 2018 from an Excel measurement sheet, text only with no illustrations. Nobody owned SOP maintenance or MSA verification. And the SOP didn't specify gauges, so factories bought their own.
3. **Rebuild the SOP**: we rewrote the SOP for 20 key POMs across five major categories, with grading referenced to the ASTM D5585 adult female body measurement table. Each POM got one page: the name in Chinese and English and its number, front and side photos marking the start and end points, a 15–30 second how-to video, the specified gauge, the method differences between stretch and non-stretch fabrics, and 2–3 common wrong ways to measure.
4. **Standardize the gauges**: metal rulers for lengths, calibrated tape measures for circumferences, and a calibrated tape plus a 200 cN tension device for circumferences on stretch fabric, all to 1 mm, with set frequencies for calibration or tension checks. Every factory used the same brand-specified tape measure model, bought centrally and distributed.
5. **Train and assess**: a brand QA engineer did the first face-to-face training at every factory, and new hires used online video training. Within 1 week of training came a hands-on assessment with 10 reference samples and 5 POMs, and you passed only with deviation from the reference within ±0.5 cm and kappa of 0.80 or higher.
6. **Make MSA part of the system**: a cross-factory comparison once a year, using 30 samples that cover limit sizes, with pass criteria of kappa of 0.80 or higher and appraiser agreement of 85% or higher. A factory QC team that misses has to retrain and retest within 30 days."

### Result
"After 6 months, size-related rejections fell from 38% to 14% of rejections, meeting the target of 15% or less. Cross-factory kappa rose from 0.62 to 0.88. The repeat rate for size-related 8Ds fell from 28% to 9% against a target of 10% or less. That's 6-month data, while the registry definition uses 12 months, so it needs to be rechecked at 12 months. FTR across all categories went from 86.3% to 93.1%. But I'd make two points upfront. Not all of the FTR gain came from the measurement SOP, because other improvement work ran at the same time. And of the drop in size rejections, about half was real improvement in size accuracy, and the other half was removing false rejections caused by different measuring methods. The factory-vs-DQA measurement mismatch rate fell from 55% to 12%, still short of the 10% target. The investment included rebuilding the SOP and shooting videos for 20 POMs, buying standard gauges for 45 factories, and face-to-face training, and the case doesn't record what that cost."

## 4. Follow-up questions and answer points

### 1. "What makes you say it was a measurement problem and not the factories doing bad work?"
- The trigger was that 55% of size rejections were the same PO passing factory self-inspection and failing DQA final inspection: the same goods, opposite conclusions.
- The baseline MSA used coordinate measuring table values as the reference answer, and cross-factory kappa was only 0.62, with a standard deviation of ±0.8 cm across factories for the same sample and ±1.4 cm on stretch fabric. If the measurement system isn't reliable, you can't use it to judge the process.
- But you can't say it was all measurement either: about half of the drop in size rejections was real improvement in size accuracy.

### 2. "FTR went from 86.3% to 93.1%. Was that all this project?"
- No. Other improvement work ran at the same time, so not all of the FTR gain came from the measurement SOP.
- What's directly attributable is size-related rejections falling from 38% to 14% of rejections, and that's what I lead with when talking about results.

### 3. "Isn't writing the method clearly enough? Why standardize the gauges too?"
- The gauge itself is a source of variation. Differences in tape tension made stretch fabric measurements swing by ±1.5 cm, and no matter how clearly the method is written, that won't go away.
- So the SOP specifies a gauge by category, adds a 200 cN tension device for circumferences on stretch fabric, has one tape measure model bought and distributed centrally, and sets a quarterly tension check.

### 4. "After training, how do you know QC can actually measure?"
- A hands-on assessment within 1 week of training: 10 reference samples, 5 POMs, and you pass only with deviation within ±0.5 cm and kappa of 0.80 or higher.
- New hires go through online video training, instead of relying only on master-to-apprentice training.

### 5. "Won't the results slide back after six months?"
- One root cause was that nobody owned SOP maintenance and MSA verification, so we made MSA a cross-factory comparison once a year, with 30 samples that cover limit sizes.
- The criteria are kappa of 0.80 or higher and appraiser agreement of 85% or higher, and a factory that misses retrains and retests within 30 days.

### 6. "The mismatch rate is 12% and missed the 10% target. How do you see that?"
- Admit it straight out. Don't cover it up with the other metrics that did hit their targets.
- What you can talk about is the direction and the other metrics: size rejections at 14% met the target of 15% or less, and kappa at 0.88 beat the 0.80 criterion. Closing the gap means continuing to track it by factory and POM through the annual MSA.

### 7. "How much did this project cost?"
- The investment was rebuilding the SOP for 20 POMs (including shooting videos), buying standard gauges for 45 factories, and face-to-face training factory by factory.
- The case doesn't record the amount. Say that when you tell it, and don't estimate a number yourself.

## 5. Common mistakes

- **Calling ASTM D5585 a measurement method standard or a regulation**: this case only uses its adult female body measurement table as a grading reference, and no regulatory requirements are involved. The methods, gauges and pass criteria are all the brand's own SOP.
- **Calling kappa of 0.80 or higher and ±0.5 cm mandatory industry requirements**: these are internal criteria the brand set for assessments and the annual MSA.
- **Counting the whole FTR gain as the project's result**: other improvement work ran at the same time, and what's directly attributable is the share of size-related rejections.
- **Saying "it was all measurement, the factories were fine"**: about half of the drop in size rejections was real improvement in size accuracy, and only the other half was removing false rejections.
- **Only talking about the metrics that hit target**: the factory-vs-DQA mismatch rate was 12%, short of the target of 10% or less. Bring that up yourself.
- **Filling in numbers the case doesn't have**: the case records neither the investment amount nor the appraiser agreement after the improvement, so don't make them up.

## 6. Debrief: if I did it again

- MSA should have become routine much earlier. From 2018 the SOP was text only and nobody verified it, so measurement problems were treated as quality problems for a long time.
- The baseline MSA only covered three categories, T-shirts, shirts and pants, while the SOP rebuild covered five. Outerwear and skirts should have had a baseline for measurement consistency too.
- The factory-vs-DQA mismatch rate missed the target of 10% or less and has moved into the annual MSA, tracked by factory and POM. If I did it again, I'd break it down by factory and POM at the 6-month review instead of waiting for the annual MSA.
