---
case: "APP-007"
version: "1.1.2"
updatedAt: "2026-12-12"
---
# STAR Script: APP-007 High-visibility flame-resistant workwear: reflective tape delamination and retroreflectivity loss after laundering

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:APP-007).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a multi-factor quality problem you handled. How did you separate the main cause from the secondary ones?" | Root cause analysis, stratified verification | Used stratified controls to separate primer compatibility from heat-press temperature |
| "When you change a trim or a process, how do you make sure it doesn't create a new compliance risk?" | Change management, compliance awareness | The reflective tape and heat-press settings changed, so flame resistance and arc performance had to be reconfirmed |
| "How did you deal with nonconforming work in progress that was already made?" | Disposition decisions, sampling logic | Decision lots by platen × production day, released on destructive-test sampling |

## 2. 30-second version

"We had 52,000 pcs of high-visibility flame-resistant workwear. After the first article went through 25 industrial launderings, the reflective tape lifted at the edges, and retroreflectivity dropped from 420 when new to 186 cd/lx/m², against a project requirement of 250. Stratified sampling showed the main cause was that the tape's primer wasn't compatible with the flame-resistant finished surface, and the secondary cause was that the platen edges were really only at 142–148 °C. After switching to a compatible primer confirmed by DOE, calibrating the heat-press window and rounding the corners, retroreflectivity after washing came back to 286, and retesting showed flame resistance and arc performance weren't affected. The cost was 1,100 of the 6,800 pcs already taped scrapped, a loss of about $36,500, and shipments only restarting in week 7."

## 3. 2-minute version

### Situation
"This was high-visibility flame-resistant workwear, an order of 52,000 pcs worth $1.3M, in a flame-resistant finished cotton/nylon blend. The contract required both ANSI/ISEA 107 and ASTM F1506 arc protection. The 25-cycle industrial laundering verification takes about a week, so to make the delivery date we agreed in writing with the customer on at-risk production: the heat-press step ran in parallel with first-article durability verification, and if verification failed, the factory bore the rework and scrap risk. Verification showed the reflective tape lifting at the edges on cuffs and trouser legs, and under ASTM E810 conditions retroreflectivity dropped from 420 to 186 cd/lx/m², below the contract's 250 after the specified number of washes. By then 6,800 pcs had already been taped."

### Task
"I had to bring back optical visibility after washing without damaging the flame-resistant fabric or arc performance, and decide what to do with the 6,800 pcs of work in progress."

### Action
1. **Freeze first, then stratify**: we froze work in progress using the same reflective tape lot, fabric finishing lot and heat-press equipment. We took stratified samples by supplier, primer type, platen and garment location, 10 specimens per group, and reproduced the customer's industrial laundering conditions rather than substituting home laundering.
2. **Separate the two factors**: with the same original primer, peel retention after washing was only 30% on the flame-resistant finished surface, versus 70% on greige of the same construction without the finish. Dyne pens measured about 32 mN/m on the finished fabric and about 42 mN/m on the greige. The main cause was primer incompatibility with the flame-resistant finished surface. Temperature-recording film showed about 165 °C at the platen center but only 142–148 °C in the 10 mm edge zone, below the supplier's requirement of at least 155 °C, and retention in the edge zone fell further to 17%. That was the secondary cause.
3. **Correct and verify**: in the stratified controls, a candidate polyurethane primer had 82% retention after washing. We then ran a DOE on surface energy, hydrolysis resistance and peel, and chose a compatible primer system. We optimized the heat-press window based on full-width temperature. We changed corners to rounded corners with R of at least 6 mm, and ran 20 pcs each with square and rounded corners: corner lifting after washing was 7/20 versus 1/20, which confirmed the corners amplified the problem.
4. **Recheck compliance**: the reflective tape, primer and heat-press settings had all changed, so the complete flame-resistant assembly was retested under the contract. We confirmed the ASTM F1506 requirements and arc rating (ATPV) were unaffected, and updated the label information and third-party test files.
5. **Dispose of the work in progress**: tape pressed with too little edge temperature couldn't be reliably repressed, and peeling it off would damage the flame-resistant fabric. So, with the customer's approval, we added a line of stitching about 1.5 mm from the tape edge with Tex 40 meta-aramid thread, without covering the reflective surface. The 6,800 pcs were split into 17 decision lots by platen × production day. After stitching, 3 pcs per lot went through 25 industrial launderings, and if any one failed, the whole lot wasn't released."

### Result
"After 25 industrial launderings, representative samples reached 286 cd/lx/m² and passed project acceptance. In the work in progress, 14 decision lots passed and 5,700 pcs were released. 3 decision lots failed, all from platen No. 2, and together with the destructive-test specimens, 1,100 pcs were scrapped. The loss was about $36,500 in actual cost: about $27,500 in scrap at FOB and about $9,000 for edge-stitching rework. Under the at-risk production agreement, the customer bore nothing, and the garment factory took all of it first. Because the reflective tape supplier's technical data said the original primer was suitable for flame-resistant finished fabrics, the factory then recovered half of the edge-stitching rework cost, about $4,500, from the supplier. The scrap came from platen No. 2's low edge temperature and the factory's own verification specimens, so the factory bore it. In total that was about $32,000 for the factory (about 88%) and about $4,500 for the tape supplier (about 12%). Shipments restarted in week 7 after the freeze. On the system side, retroreflectivity retention after washing became a first-article and production release condition, and at-risk production now has to state a maximum quantity."

## 4. Follow-up questions and answer points

### 1. "Initial peel force passed. How did you know the problem was the primer and not overly harsh washing?"
- The key was the control group: same primer, same industrial laundering, 70% retention after washing on unfinished greige and only 30% on the flame-resistant finished surface. The washing was the same, so the difference came from the fabric surface.
- The dyne pen data backs that up: about 32 mN/m surface tension on the finished fabric and about 42 mN/m on the greige.

### 2. "The equipment showed normal temperature. Why measure with temperature-recording film anyway?"
- About 70% of the lifted edges after washing were in the platen edge zone, and that uneven distribution was itself a sign of a heat-press problem.
- The film measures the actual temperature: about 165 °C at the center and only 142–148 °C at the edges. The prevention plan now says the first article of every shift records the actual temperature distribution, not just the set point.

### 3. "How did at-risk production get to 6,800 pcs? Was that your mistake?"
- At-risk production itself was agreed in writing with the customer. Verification takes about a week, and running in parallel was for the delivery date.
- The problem was that no maximum quantity was written down, so exposure in work in progress grew. Own that point. The prevention plan now limits this product type to no more than one heat-press shift's output.

### 4. "25 industrial launderings is a destructive test. How did you decide which of the 6,800 pcs could be released?"
- You can't wash every piece, so we split them into 17 decision lots by platen × production day, about 400 pcs each, with consistent process conditions within each lot.
- 3 pcs per lot got the full wash retest, and if any one failed, the whole lot wasn't released. All 3 failed lots came from platen No. 2, which had the biggest edge temperature gap, consistent with the secondary cause of low platen edge temperature.

### 5. "Does the edge-stitching rework affect high-visibility certification or flame resistance?"
- The thread only goes through the reflective tape and doesn't cover the reflective surface. Reflective width, placement and total area match the certified sample, and a third party rechecked it against the contract-specified ANSI/ISEA 107 edition and Type R Class 3.
- The thread is Tex 40 meta-aramid, which meets the ASTM F1506 requirement that thread not melt below 260 °C, and the supplier provided a melting point test report.

### 6. "How do you prove the rounded corners help, and aren't just for peace of mind?"
- With the new primer and new heat-press window, we ran 20 pcs each with square and rounded corners: corner lifting after washing was 7/20 versus 1/20.
- So the root cause analysis lists it as an amplifying factor, not a main cause. Before that comparison, it was only a guess.

## 5. Common mistakes

- **Calling 250 cd/lx/m² a regulatory limit**: it's this project's spec requirement, and the final judgment also depends on the contract-specified ANSI/ISEA 107 edition, material class and exposure conditions.
- **Calling ANSI/ISEA 107 and ASTM F1506 CPSC rules**: they aren't certified through a GCC; they're managed under the contract and third-party certification files.
- **Only talking about optical recovery and skipping the flame-resistance recheck**: the reflective tape and heat-press settings changed, so flame resistance and arc performance had to be reconfirmed. That's a key step in this case.
- **Getting the main and secondary causes backwards**: the main cause was primer incompatibility with the flame-resistant finished surface, low platen edge temperature was secondary, and the corners were an amplifying factor.
- **Saying the loss was shared by the supplier and factory from the start**: the at-risk production agreement put it on the garment factory in writing, with nothing for the customer. The factory took all of it first, then recovered about $4,500 from the reflective tape supplier.
- **Talking only about results and skipping the cost**: 1,100 pcs scrapped, a loss of about $36,500, and shipments only restarting in week 7. Bring these up yourself.

## 6. Debrief: if I did it again

- At-risk production should have stated a maximum quantity from the start. Then exposure in work in progress wouldn't have grown to 6,800 pcs.
- Retroreflectivity retention after washing should have been a release condition long ago. Testing only new-piece retroreflectivity leaves the durability risk to first-article verification.
- The reflective tape change review should have looked at the primer, fabric finish and heat-press settings together. The compatibility problem might have been found at sampling.
