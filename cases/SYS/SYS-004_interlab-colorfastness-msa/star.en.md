---
case: "SYS-004"
version: "1.0.1"
updatedAt: "2026-12-12"
---
# STAR Script: SYS-004 Conflicting colorfastness verdicts across labs and rebuilding the measurement system

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:SYS-004).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Different labs give opposite test verdicts. How do you handle it?" | Measurement system analysis, technical judgment | First decide whether it's a product difference or a measurement system difference, and don't pick a lab |
| "Tell me about a time you used data to prove 'the problem isn't the product, it's the measurement'." | Root cause analysis, paired verification | Break it into seven steps, and use paired retests to quantify each root cause's contribution |
| "How do you measure whether an improvement really worked? How do you set the baseline?" | Metric definitions, comparability | Use centrally sampled round 0 as the baseline, not the 68% from routine submissions |

## 2. 30-second version

"On the same lot of dark knit fabric, the brand lab rated wet crocking grade 2, the supplier lab grade 3–4, and the third party grade 3; Purchasing kept resubmitting samples and release was delayed. I didn't pick one lab to believe. I broke the measurement system into seven steps and used paired retests to find the largest source: the supplier lab's wet crock cloth pick-up was only 50–55%, below the 65 ± 5% AATCC 8 requires, reading on average 0.8 grade higher. After we unified the method edition, the sampling diagram and pick-up weighing, verdict agreement across the 3 labs on 32 blind samples rose from 75% in round 0 before correction to 94% in round 2, and kappa from 0.48 to 0.87. The investment was about $11,500 in testing fees for three rounds of blind samples, about 2 person-days of retraining per lab, and about $2,000 for the supplier lab's balance and humidity-controlled cabinet."

## 3. 2-minute version

### Situation
"This was dark knit fabric in development. On the same lot, the brand lab rated wet crocking grade 2, the supplier lab grade 3–4, and the third-party report grade 3. The customer requires wet crocking ≥ grade 3, so the three reports gave opposite pass/fail verdicts. As a result, Purchasing resubmitted samples repeatedly, release was delayed, and there were disputes over 'lab shopping'. Looking back over the previous 6 months, of the 50 lots all 3 labs had tested, only 34 had identical pass/fail verdicts, that is 68%. But those were routine submissions with each lab taking its own samples, so the differences mixed in the effect of sampling location."

### Task
"I first had to answer one question: did the dispute come from product differences or from measurement system differences? If it was the measurement system, I had to rebuild it to the point where the 3 labs gave consistent verdicts."

### Action
1. **Contain first**: release decisions based on a single lab's report were suspended, and retained samples from the same lot were kept under one numbering system.
2. **Break down the measurement system**: I split the differences into seven steps: specimen orientation and sampling location, crock cloth wet pick-up, crockmeter finger load, conditioning time, light source and viewing conditions, rater grading, and equipment condition. Qualified labs ran a blind-sample comparison with the same method edition, recording raw readings, photos and environmental conditions.
3. **Paired retests to separate root-cause contributions**: on the same 8 dark samples, the supplier lab tested wet crocking at 50–55% and at 65% pick-up; 50–55% read on average 0.8 grade higher, the largest single source. Comparing the selvedge with ≥ 10 cm from it, the selvedge read on average 0.4 grade higher. Not-yet-retrained and retrained raters each graded once, with an average difference of 0.2 grade. Finger load and intermediate equipment checks were within allowed limits on review, with no detectable effect on these differences.
4. **Correct**: we issued a controlled method edition, sampling diagram and conditioning conditions, with every lab using the same specimen preparation instruction, and set up annual blind-sample rater assessment, light booth checks, intermediate checks of finger load and crock cloth pick-up (confirmed by weighing every time), and a review mechanism for abnormal results.
5. **Assess agreement with the right method**: wet crocking results are visual gray scale grades in 0.5-grade steps with no continuous readings, so we used confusion matrices and Cohen's kappa, not ASTM E691, which is for numerical results. Each round had 32 blind samples (16 dark, 16 medium/light), sampled, numbered and distributed centrally by the brand lab; a round 0 was run before correction as the baseline, and two more rounds after correction."

### Result
"Blind samples where all 3 labs' verdicts agreed rose from 24/32 (75%) in round 0 to 28/32 (88%) in round 1 and 30/32 (94%) in round 2; verdict kappa went from 0.48 to 0.71 and then 0.87; identical grades went from 41% to 78%, and grades within 0.5 from 72% to 97%. The 2 disagreeing samples left in round 2 both sat on the grade 3 boundary and went back to retained-sample review. Release disputes and repeat submissions fell noticeably, but the case doesn't give how many. On cost: about $11,500 in testing fees for three rounds of blind samples, about 2 person-days of rater retraining per lab, and about $2,000 for the supplier lab's additional balance and humidity-controlled storage cabinet. The case doesn't record the days or amounts of delivery delay caused by repeat submissions and delayed release during the dispute. To prevent recurrence, annual approval of contract labs includes the method edition, MSA results and proficiency testing records; major decisions keep a sealed sample and complete raw records; and any change in method, equipment, staff or specimen preparation triggers a new comparison."

## 4. Follow-up questions and answer points

### 1. "Routine submissions were 68% and after the improvement 94%. Why don't you say you went from 68% to 94%?"
- The two numbers use different bases. 68% is routine submissions where each lab took its own samples, so the differences include the effect of sampling location.
- The comparable baseline is round 0: central sampling before correction, each lab testing with its original method and practice, with 75% verdict agreement. So the improvement is 75% → 94%, and 68% is context only.

### 2. "How did you know the problem was the measurement system and not uneven fabric in this lot?"
- Retained samples from the same lot under one numbering system were sampled centrally by the brand lab and distributed as blind samples, which ruled out differences in the samples themselves.
- The paired retests were all done on the same samples: change only one variable (pick-up, sampling location or rater) and see how the grade moves. Pick-up alone produced an average 0.8 grade higher reading.

### 3. "Which of the root causes was the main one? What about the equipment?"
- Crock cloth pick-up was the largest single source (on average 0.8 grade higher), then sampling location (the selvedge on average 0.4 grade higher), then raters (an average difference of 0.2 grade).
- Equipment calibration certificates were complete; the problem was the lack of routine intermediate checks, so its condition on the test day couldn't be proved. But in this review, finger load and equipment condition had no detectable effect on the differences, so it can't be called the main cause.

### 4. "Why use kappa instead of the usual Gage R&R or ASTM E691?"
- Wet crocking is a visual gray scale grade in 0.5-grade steps with no continuous readings. ASTM E691 is for the repeatability and reproducibility of numerical results, so it doesn't fit.
- Agreement on ordinal results is assessed with confusion matrices and Cohen's kappa. Verdict agreement is cut at the customer requirement of wet crocking ≥ grade 3, and grade agreement is reported separately.

### 5. "There were still 2 disagreements in round 2. How do you decide them? Can you go with the majority of labs passing it?"
- No. Abnormal results have to go back to raw data and retained-sample review, and "most labs passed it" doesn't replace technical judgment.
- Both samples sat on the grade 3 boundary and went back to retained-sample review. 94% doesn't mean the problem is fully gone, and you should say so plainly.

### 6. "How much did this cost? Was it worth it?"
- About $11,500 in testing fees for three rounds of blind samples, about 2 person-days of retraining per lab, and about $2,000 for the supplier lab's additional balance and humidity-controlled storage cabinet.
- The benefit was a noticeable drop in release disputes and repeat submissions, but the case doesn't convert that into numbers or money, so don't estimate a figure yourself when answering.

### 7. "How do you stop labs from fighting again later?"
- Annual approval of contract labs includes the method edition, MSA results and proficiency testing records.
- Major quality decisions keep at least one sealed sample and complete raw records.
- Any change in method, equipment, staff or specimen preparation triggers a new comparison.

## 5. Common mistakes

- **Using 68% as the baseline**: 68% is routine submissions that include sampling differences, context only; the improvement compares centrally sampled round 0 at 75% with round 2 at 94%.
- **Calling wet crocking ≥ grade 3 a standard or regulatory limit**: ≥ grade 3 is a customer requirement; AATCC 8 is the test method, and crock cloth pick-up of 65 ± 5% is a requirement of the method itself.
- **Getting the main and secondary causes backwards, or treating equipment as the main cause**: the largest single source quantified by paired retests is crock cloth pick-up (on average 0.8 grade higher), then sampling location (0.4 grade) and raters (0.2 grade); the inconsistent method editions (conditioning, number of strokes) weren't quantified separately; equipment and finger load had no detectable effect this time, and the problem was missing intermediate check records.
- **Saying the supplier lab went easy on purpose**: the case records insufficient pick-up causing a systematic high reading and sampling taken from the lighter selvedge, with nothing about motive, so don't embellish.
- **Saying the dispute was "fully resolved"**: 2 boundary samples still disagreed in round 2, and repeat submissions "fell noticeably" without being quantified.
- **Talking only about results, not costs**: about $11,500 in testing fees, about 2 person-days of retraining per lab and about $2,000 in equipment should all be raised proactively; the case doesn't record the days or amounts of delivery delay, so don't make them up.

## 6. Debrief: if I did it again

- The labs were using different editions of the customer method, which shows the method edition should have been controlled long before and written into contract lab approval, not unified only once a dispute broke out.
- Calibration certificates were complete but routine intermediate checks were missing, so the condition on the test day couldn't be proved. Intermediate checks and crock cloth pick-up weighing should have been routine requirements from the start.
- The repeat submissions and delivery delays during the dispute left no quantified record, so afterwards we couldn't say how much loss the rebuild avoided; next time that cost should be recorded starting from containment.
