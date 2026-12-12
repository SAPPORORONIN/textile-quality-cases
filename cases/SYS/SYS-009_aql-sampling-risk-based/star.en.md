---
case: "SYS-009"
version: "1.2.3"
updatedAt: "2026-12-12"
---
# STAR Script: SYS-009 Risk-tiered dynamic sampling: from uniform AQL to skip-lot and tightened switching

> Practice script. This is a sample case, and "I" in the script means the quality lead in the case who led the redesign of the sampling system. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:SYS-009).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "How would you design a scientific sampling plan that balances cost and risk?" | Sampling plan design, risk thinking | Four tiers by supplier quality history, with resources concentrated at the high-risk end |
| "Inspection resources are limited. How do you decide where to put people?" | Resource allocation, data-driven decisions | Before the change, 60% of spend produced only 15% of interceptions; after, 74% of resources were on Level 3/4 |
| "If you relax inspection or skip lots, how do you make sure nothing goes wrong?" | Risk control, rule governance | Reduced, normal and tightened switch per Z1.4, skip-lot is company-defined with reference to ANSI/ASQ S1; the system calculates the level with no manual override, and a rejected selected lot reverts immediately |

## 2. 30-second version

"The company had about 90 suppliers, all sampled the same way regardless of factory or category, with Z1.4 Normal/II and AQL 0/2.5/4.0. Annual inspection spend was about $1,850,000, 60% of it on low-risk factories that contributed only 15% of interceptions, while high-risk factories were under-inspected. Using the last 12 months of quality data and the scorecard, I put suppliers into four tiers: skip-lot, reduced, normal and tightened. Reduced, normal and tightened switch per Z1.4; for example, switching to reduced takes 10 consecutive accepted lots, total nonconforming units within the limit number, steady production and approval, while skip-lot is company-defined with reference to ANSI/ASQ S1. The system calculates the tier automatically, and inspection resources are concentrated on Level 3 and Level 4. After 12 months, all-supplier weighted FTR rose from 89.2% to 93.5%, shipping wait fell from 3.2 days to 1.4, and net inspection savings were about $330,000. The cost: inspection spend on tightened factories rose by about $301,000, their shipments wait 4.1 days, and Level 1/2 factories' FTR dipped from 96% to 95.2%, which needs ongoing monitoring."

## 3. 2-minute version

### Situation
"This was a US brand shipping about 15 million pieces of apparel and home textiles a year, with about 90 suppliers. Every supplier and every category used ANSI/ASQ Z1.4 Normal Inspection Level II, with AQL Critical 0, Major 2.5 and Minor 4.0, and every lot was sampled under the same plan regardless of the factory's history. There were three problems: established factories with 20+ consecutive lots without a Major defect still got full sampling every lot, so inspectors spent a lot of time and intercepted almost nothing, and shipments waited 2.8 days on average; new factories in their first quarter or factories with a recent 8D were also only on Normal, and AQL 2.5 had weak detection of sporadic defects in small lots; and of the brand's roughly $1,850,000 annual inspection spend, 60% went to low-risk factories that contributed only 15% of interceptions."

### Task
"My task was to build a risk-tiered dynamic sampling plan that concentrated inspection resources at the high-risk end without lowering overall interception capability. The target for all-supplier weighted, audited FTR was 93%."

### Action
1. **Four risk tiers**: tiers are set from rolling 12-month data. Level 1 skip-lot requires ≥ 15 consecutive lots accepted under Normal, [SYS-003](case:SYS-003) scorecard Tier 1, no Critical defects, and must be a [SYS-001](case:SYS-001) DQA-authorized factory; 1 in every 5 lots gets full Normal/II sampling and the rest are released on the DQA report. Level 2 reduced must meet the four Z1.4 conditions for switching from normal to reduced, plus scorecard Tier 1 or Tier 2, and uses the Z1.4 Reduced plan with a sample size about 40% of Normal. Level 3 is the default tier. Level 4 tightened covers factories with 2 of the last 5 lots rejected, a Critical defect, or scorecard Tier 4, and uses the Z1.4 Tightened plan.
2. **No simplification of switching rules**: the Z1.4 switching rules are the minimum among Normal, Reduced and Tightened, with the brand adding scorecard and Critical-defect conditions; Z1.4 has no skip-lot, so skip-lot rules are company-defined with reference to ANSI/ASQ S1. Under Tightened, 5 consecutive accepted lots return to Normal, and a cumulative 5 lots rejected while tightened suspends orders and triggers an SYS-003 red-line review; on Reduced, 1 rejected lot, a nonconforming count between Ac and Re, or irregular production, and on Skip-Lot a rejected selected lot, all return immediately to Normal. Switching is counted separately for each 'supplier × category'; new factories are forced to Tightened for their first 5 lots, tying into the [SYS-010](case:SYS-010) onboarding process; and a combination with no shipments for more than 6 months reverts one tier on its first lot back.
3. **Tighten high-risk categories separately**: for children's products, high-visibility safety apparel and filled bedding, AQL Major was tightened from 2.5 to 1.5.
4. **Reallocate resources**: inspection resources freed from Level 1/2 moved to Level 3/4. At tightened factories, inspectors went from covering 3 factories each on average to focusing on 1–2, and inspection changed from a single pre-shipment inspection to in-line inspection plus a pre-shipment final inspection.
5. **Lock it into the system**: every lot's result is entered into the quality data platform in real time, the system automatically calculates the next lot's inspection tier, and inspectors can't override it manually; a monthly switching trajectory report is generated, and the QA manager focuses on factories that keep toggling between Normal and Tightened."

### Result
"After 12 months, compared with the 12 months before for the same supplier cohort: all-supplier weighted FTR rose from 89.2% to 93.5%; weighted by shipment volume, Level 3 factories (about 82.3% to 93.4%) contributed about 3.6 percentage points, Level 4 factories (72% to 84%) about 1.2 percentage points, and Level 1/2 factories pulled it down by about 0.5 percentage points. All-supplier shipping wait fell from 3.2 days to 1.4, and skip-lot factories needed only 0.3 days. Brand inspection spend (in-house inspection, third-party inspection and unannounced audits, excluding the data platform and training) fell from $1,850,000 a year to $1,520,000, a net saving of about $330,000 (18%); 74% of inspection resources were concentrated on Level 3 and Level 4, against only 42% before. Of the 15 tightened factories, 6 moved back to Normal, and 2 had orders suspended after a cumulative 5 lots rejected under Tightened and went to red-line review. The costs need to be clear too: Level 4 inspection spend rose by about $301,000, and tightened factories' shipments wait 4.1 days because of double inspection; Level 1/2 factories' own FTR dipped from 96% to 95.2%, down 0.8 percentage points, and is under ongoing monitoring. Also, the FTR gain can't all be credited to the sampling plan, because tightened factories also got more on-site guidance and in-line inspection over the same period."

## 4. Follow-up questions and answer points

### 1. "FTR went from 89.2% to 93.5%. Did the sampling plan do that?"
- Not all of it can be attributed to the plan. Tightened factories got more on-site guidance and in-line inspection over the same period, so it's the combined result of the plan change and resource reallocation.
- The comparison is 12 months before and after for the same supplier cohort. Weighted by shipment volume, Level 3 factories contributed about 3.6 percentage points and Level 4 factories only about 1.2, because they're only 10% of shipments; don't say it "came mainly from Level 4".

### 2. "Level 1/2 FTR went down. Did you relax too much?"
- It fell from 96% to 95.2%, within expectations, but you should say it yourself, not hide it.
- It's under ongoing monitoring: if it keeps falling, that may mean skip-lot frequency is too high and the reversion rules need tightening.
- The existing safety net: on Reduced, 1 rejected lot, a nonconforming count between Ac and Re, or irregular production, and on Skip-Lot a rejected selected lot, all return immediately to Normal.

### 3. "A net saving of $330,000. Where did the money come from? Did anything go up?"
- The saving came mainly from less frequent inspection at Level 1/2.
- Level 4 spend actually rose by about $301,000 (about $185,000 to $486,000), and Level 3 rose by about $46,000; that's money deliberately spent at the high-risk end, so not every tier went down.
- At heart the plan reallocates resources; it doesn't simply cut inspection.

### 4. "Skip-lot factories are released on their DQA report. How do you stop the factory going easy on itself?"
- The bar for skip-lot is high: ≥ 15 consecutive lots accepted under Normal, scorecard Tier 1, no Critical defects, and it must be an SYS-001 DQA-authorized factory.
- It isn't an inspection waiver: 1 in every 5 lots still gets full Normal/II sampling, and a rejected selected lot returns immediately to Normal.
- A combination with no shipments for more than 6 months reverts one tier on its first lot back, so old records don't stay valid indefinitely.

### 5. "Why separate tracks by 'supplier × category' rather than by supplier?"
- The same supplier may perform differently on shirts and bedding, so they're two independent switching tracks.
- That way a problem in one category doesn't drag another category into Tightened, and good performance in one category can't earn relaxation for another.

### 6. "Inspectors can't override the tier manually. Isn't that too rigid?"
- The system calculates the tier automatically under the switching rules so the rules actually get followed, avoiding relaxation as a personal favor.
- The flexibility sits in the monthly review: the QA manager reads the switching trajectory report, and factories that keep toggling between Normal and Tightened may have a systemic but unstable problem that needs its own analysis.

### 7. "How do you handle new factories and high-risk categories?"
- New factories are forced to Tightened for their first 5 lots regardless of scorecard, then move to Normal after 5 consecutive accepted lots, tying into the SYS-010 new supplier onboarding process.
- For children's products, high-visibility safety apparel and filled bedding, AQL Major is tightened from 2.5 to 1.5, for these reasons: Critical defects in children's products have severe consequences, and tightening to 1.5 is an internal brand requirement, since regulations don't set AQLs; high-visibility safety apparel has functional requirements (ANSI/ISEA 107); filled bedding has fill uniformity and labeling compliance.

### 8. "What earns a switch to reduced? Are 10 consecutive accepted lots enough?"
- No. Under Z1.4, four conditions must all be met: the preceding 10 lots were all on normal inspection and all accepted; total nonconforming units in those 10 lots' samples don't exceed the limit number in Table VIII, with Major and Minor counted separately; production is steady; and the responsible authority approves, which in this case is the QA manager confirming on the platform. The brand adds scorecard Tier 1 or Tier 2.
- A simulated example: 200 pcs sampled per lot, 2,000 pcs over 10 lots, a Major limit number of 40 and a Minor limit number of 68. The 10 lots had 31 Major and 52 Minor in total, both within the limits, so Reduced starts from lot 11 with 80 pcs sampled per lot. With 42 Major in total, it couldn't switch even if every lot was accepted.

## 5. Common mistakes

- **Calling Z1.4 or the AQL values regulatory requirements**: ANSI/ASQ Z1.4 is a sampling standard, and AQL 0/2.5/4.0 and the tightening to 1.5 for high-risk categories are plan parameters the brand set itself, not legal limits.
- **Saying the switch to reduced just needs "10 consecutive accepted lots"**: Z1.4 also requires total nonconforming units in the 10 lots to stay within the Table VIII limit number, steady production and approval by the responsible authority; without any one of them, you can't switch.
- **Calling skip-lot a Z1.4 plan**: Z1.4 has only normal, reduced and tightened plans and their switching rules; skip-lot is covered separately by ANSI/ASQ S1, and this case's skip-lot conditions are company-defined with reference to S1.
- **Calling skip-lot an inspection waiver**: skip-lot means 1 in every 5 lots gets full sampling and the rest are released on the authorized factory's DQA report, and a rejected selected lot returns immediately to Normal.
- **Talking only about savings, not added spend**: alongside the net saving of about $330,000, Level 4 spend rose by about $301,000 and tightened factories' shipments wait 4.1 days.
- **Crediting the whole FTR gain to the sampling plan**: the case's notes on method say tightened factories also had on-site guidance and in-line inspection over the same period.
- **Avoiding the Level 1/2 FTR dip**: 96% down to 95.2% is a risk signal to raise proactively, not a decimal to ignore.
- **Saying 1.4 days means every factory got shorter waits**: it's an all-supplier weighted average, with skip-lot factories at 0.3 days and tightened factories at 4.1 days.

## 6. Debrief: if I did it again

- The tightened sampling plan and on-site guidance went in at the same time, so afterwards their separate contributions couldn't be untangled. Next time I'd decide at the design stage how to assess them separately.
- The Level 1/2 FTR dip is only under "ongoing monitoring"; the trigger for tightening the reversion rules should have been set in advance at launch, not debated once the data gets worse.
- The goal was "without lowering overall interception capability", but the results report FTR, wait days and spend, not interceptions by tier after the change. To make it more solid, I'd report the post-change distribution of interceptions too, against the earlier "60% of spend producing only 15% of interceptions".
