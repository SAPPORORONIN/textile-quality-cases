---
case: "APP-004"
version: "1.0.1"
updatedAt: "2026-12-12"
---
# STAR Script: APP-004 Waterproof down jacket: down leakage through the inner shell and loss of hydrostatic pressure at taped shell seams

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:APP-004).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a time two quality problems showed up at once. How did you find each root cause?" | Root cause analysis, comparison testing | Down leakage and water leakage were two independent mechanisms, each proven with its own comparison trial |
| "You found a problem halfway through bulk. What did you do with the work in progress?" | Disposition decisions, cost awareness | Taped shells couldn't be repaired and were scrapped; inner shells were opened, the down recovered, retested by lot and reused by grade |
| "The problem involved the fabric mill and the garment factory. How was the loss split?" | Cross-supplier coordination, responsibility split | Split by root cause: shells and the delay and air freight 60% mill / 40% factory, inner shells borne by the factory |

## 2. 30-second version

"We had a waterproof down jacket, 40,000 pcs. In week 2 of bulk, in-line testing found 48 fibers of down leakage through the inner shell, against a customer limit of 10 or fewer. And the taped shell seams held only 1,800 mm of hydrostatic pressure against at least 7,000 mm, with the tape lifting after 3 washes. Comparison trials separated the two mechanisms. The down leakage came from sewing at 4,000 rpm: the needle reached about 190 °C, close to the melting point of nylon 6, and melted the needle holes wider. The water leakage came from false bonding caused by silicone softener residue on the membrane, plus temperature drift on the taping machine. After slowing down with finer needles, controlling the membrane dyne level and running a tape compatibility DOE, down leakage fell to 3–6 fibers, and seam hydrostatic pressure was 9,000–10,000 mm initially and at least 7,500 mm after 5 washes. The cost was 12,000 shells scrapped, 9,000 inner shells opened up, a loss of about $406,800 and delivery pushed back 5 weeks overall."

## 3. 2-minute version

### Situation
"This was a waterproof down jacket for a US outdoor brand, 40,000 pcs at FOB $85, $3,400,000 in goods. The shell was a 2.5-layer laminate of 20D nylon 6 ripstop with a microporous PU membrane, with 10,000 mm fabric hydrostatic pressure and 13 mm hot-air taping on the structural seams. The inner shell was 20D down-proof nylon, sewn and quilted, filled with 800 FP white goose down. In week 2 of bulk, in-line testing turned up two problems. On the IDFB tumbler method, the finished inner shell leaked 48 fibers against a customer limit of 10 or fewer, mostly at the armholes and quilting corners. And on AATCC 127, the taped seams at the shoulders and back held only 1,800 mm initially, against a customer requirement of at least 7,000 mm initially and at least 5,000 mm after 5 washes. In practice the tape had already lifted after 3 washes, so it couldn't even be tested. By then 12,000 shells had been taped and 9,000 inner shells had been filled with down."

### Task
"I was the technical QA lead. I had to find the root cause of each problem, decide what to do with the work in progress, and get production going again within a delay the customer could accept."

### Action
1. **Stop the line and locate the problem first**: we stopped inner shell quilting and shell taping. Inner shell fabric specimens without any stitching leaked only 4 fibers on the same method, a pass, which showed the leakage was at the stitching, not in the fabric itself.
2. **Prove the down leakage mechanism**: we sewed 20 specimens each of the same inner shell fabric at 2,800 rpm and at 4,000 rpm. Under the microscope, the 4,000 rpm needle holes had melted, widened edges and leaked 41 fibers. At 2,800 rpm the holes were intact and leaked 9. Thermocouples put the needle at about 190 °C and 120 °C, and 20D nylon 6 melts at about 220 °C. The system cause was that the process sheet didn't set a sewing speed, so the factory raised it to 4,000 rpm to hit output.
3. **Prove the taping mechanism**: on the same roll of shell membrane, dyne pens and contact angle showed surface tension swinging between 30 and 38 mN/m, and where it was low, peel strength was only 30% of normal. FTIR found silicone softener residue. The mill had added softener after lamination, and some DWR had also seeped onto the membrane side, so the hot-melt adhesive couldn't wet the surface and formed a false bond. On the equipment side, the taping machine's hot air swung ±25 °C and didn't slow down on curves.
4. **Deal with the work in progress**: peeling the tape off the 12,000 taped shells would damage the PU membrane, so they couldn't be retaped, and every lot failed hydrostatic pressure on sampling, so they were scrapped. The 9,000 inner shells were opened on dedicated equipment and the down recovered by vacuum, then each recovery lot was retested for fill power, cluster content and cleanliness. About 70% of lots were at 800 FP or above and went back into this style. Lots at 780–795 FP couldn't support an 800 FP claim, so they went to a brand product labeled 750 FP. Replacement shells needed about 27,000 m of laminate, and the factory only had about 3% spare. So we had the mill laminate a lot of about 30,000 m of the same greige, which had been held for the next season's replenishment, using the revised process. It arrived in about 4 weeks, with every roll dyne-tested before release.
5. **Correct and verify**: inner shell sewing dropped to 2,800 rpm with a 60/8 fine needle and needle cooling air, and the needle thread changed to Tex 18 polyester corespun at SPI 12. We judged it on the finished-garment down leakage test, not on the thread "sealing" the holes. On the membrane, the mill dropped the post-lamination softener and applied DWR to the face only. Every roll is dyne-tested, and nothing below 36 mN/m gets taped, a threshold from the peel DOE. The 120 rolls in stock below the threshold went back for rewashing, and each roll was retested for dyne level, AATCC 22 spray rating and laminate peel. 104 rolls passed and were used, and 16 went back to the mill at a discount. On taping, we ran a DOE with the membrane maker and tape maker across 3 tapes × hot-air temperature × roller pressure × speed, and locked the nozzle at 600 °C (about 165 °C in the adhesive at the nip), 0.4 MPa and 4 m/min, with automatic slowdown on curves. After the temperature control module was replaced, the swing dropped to ±5 °C."

### Result
"Across the first 3 production lots on the new process, finished-garment down leakage was 3–6 fibers. Seam hydrostatic pressure was 9,000–10,000 mm initially and at least 7,500 mm after 5 washes on the customer procedure, and the peel failure mode became fabric failure rather than failure at the adhesive interface. Third-party testing all passed. After one winter on sale, all verified quality returns, warranty included, were 1.0% of units sold, with 0.6% related to down leakage or water leakage. The cost was big too: a loss of about $406,800 in actual cost. That was about $210,000 in scrapped shells, about $45,000 for down recovery and retesting, about $81,000 in fabric and labor for the opened inner shells, about $10,800 in price difference for roughly 540 kg of downgraded down, and about $60,000 for delay and partial air freight. The shell loss, plus the delay and partial air freight caused by remaking the shells, was split 60% mill and 40% factory. The inner shell rework, inner shell fabric and labor, and the downgrade price difference were borne by the factory. On timing, root cause verification and the DOE took about 3 weeks after the line stopped. The customer agreed to push delivery back 5 weeks overall, and the first 8,000 pcs were made from good fabric in stock, with some air-freighted, so they made the planned start-of-season floor set. On the system side, sewing speed, needle size, thread size, membrane dyne level and the taping window all went into the Down-Proofing and Seam-Taping Control Standard for Technical Down Jackets."

## 4. Follow-up questions and answer points

### 1. "Why wasn't the down leakage a problem with the fabric's down-proofness?"
- The same inner shell fabric without stitching leaked only 4 fibers, while the finished garment leaked 48, concentrated at the armholes and quilting corners. The problem was at the stitching.
- Then a speed comparison pinned down the mechanism: 41 fibers and melted, widened needle holes at 4,000 rpm, versus 9 fibers and intact holes at 2,800 rpm.

### 2. "The needle was 190 °C, still below nylon 6's 220 °C. How could it melt?"
- The whole fiber doesn't have to reach the melting point. Friction between needle and fabric heats things up, the fibers around the hole soften and melt locally, and once the needle comes out the hole can't close back up, so it stays permanently wider.
- Under the microscope we saw melted, widened hole edges at 4,000 rpm and none at 2,800 rpm. When you tell it, say "close to the melting point," not "reached the melting point."

### 3. "Why not just slow down? Why also change the needle and thread and add cooling air?"
- The 2,800 rpm comparison sample leaked 9 fibers, too close to the limit of 10 to leave any margin. The original 65/9 needle with a heavier needle thread was also making the holes bigger.
- So we also switched to a 60/8 fine needle and Tex 18 thread and added needle cooling air. The thread itself can't seal a needle hole, so the final verification was the finished-garment down leakage test at 3–6 fibers.

### 4. "Why scrap the 12,000 shells outright? Couldn't they be repaired?"
- Peeling off the tape damages the PU membrane, so they can't be retaped, and every lot failed hydrostatic pressure on sampling.
- The hard part after scrapping was replacement fabric: about 27,000 m was needed, and the factory only had about 3% spare. That same week we had the mill laminate the roughly 30,000 m of held greige with the revised process, which arrived in about 4 weeks. The mill put new greige into production for the brand's replenishment separately.

### 5. "Can the recovered down go straight back in?"
- Not straight back. Each recovery lot gets retested for fill power, cluster content and cleanliness.
- About 70% of lots were at 800 FP or above and went back into this style. Lots at 780–795 FP couldn't support an 800 FP claim and went to a product labeled 750 FP. About 540 kg was downgraded, at a price difference of about $20/kg, so about $10,800.

### 6. "How did you set the 36 mN/m dyne threshold? Doesn't rewashing damage the fabric?"
- The threshold came from the peel DOE: membrane surface tension swung between 30 and 38 mN/m, and where it was low, peel strength was only 30% of normal.
- Silicone softener bonds fairly firmly, so an ordinary wash might not remove it, and a harsh wash could damage the face DWR and the laminate bond. So after rewashing, every roll was retested for dyne level, AATCC 22 spray rating and laminate peel strength. Of 120 rolls, 104 passed, and the other 16 weren't used for taped shells.

### 7. "Why couldn't seam hydrostatic pressure go higher than 10,000 mm?"
- The fabric itself is rated at 10,000 mm, and seams at 9,000–10,000 mm are already near the fabric's limit. A seam won't exceed the fabric.
- The more convincing evidence is the after-wash data and the failure mode: at least 7,500 mm after 5 washes, and peel failure in the fabric, no longer a false bond at the adhesive interface.

### 8. "How was the loss split? Did the mill and the factory accept it?"
- By root cause. The shell problem had both membrane contamination and taping parameter drift, so the shell loss was split 60% mill and 40% factory. The delay and partial air freight were mostly for remaking shells, so they were split the same way.
- The down leakage root cause was sewing speed and needle heat, so the factory bore the inner shell rework, inner shell fabric and labor, and the downgrade price difference. The mill bore the rewashing and retesting costs.

## 5. Common mistakes

- **Calling customer requirements regulations**: 10 fibers or fewer, at least 7,000 mm initially and at least 5,000 mm after 5 washes are all customer requirements. The IDFB tumbler method and AATCC 127 are test methods run in the customer-specified editions and specimen preparation.
- **Merging the two problems into one root cause**: down leakage was a sewing problem (speed and needle heat), and the fabric itself passed down-proofness. Water leakage was false bonding from membrane contamination, with taping machine temperature drift stacking on top as an equipment factor.
- **Only talking about slowing down**: the 2,800 rpm comparison sample leaked 9 fibers, a very thin margin. The fix combined lower speed, a finer needle, finer thread and cooling air, verified by the finished-garment test.
- **Treating fluorine-free DWR as the cause or the cure**: the case is about DWR seeping onto the membrane plus softener after lamination. Fluorine-free DWR also reduces adhesive wetting. What changed was "DWR on the face only, no softener."
- **Presenting the 1.0% return rate as an improvement**: it's the rate of all quality returns, warranty included, after one winter on sale. The case gives no baseline to compare against, so just say 1.0%, with 0.6% related.
- **Talking only about results and skipping the cost**: a loss of about $406,800, 12,000 shells scrapped, 9,000 inner shells opened, 16 rolls of fabric discounted and delivery pushed back 5 weeks. Bring these up yourself.

## 6. Debrief: if I did it again

- The process sheet should have made the maximum sewing speed, needle size and thread size controlled parameters from the start. This time the factory sped up on its own to hit output, and the system didn't stop it.
- Membrane dyne level should be tested at incoming inspection, with the fabric spec saying "no softener or DWR migration on the membrane side." The problem would have shown up before taping, not after 12,000 pcs were already taped.
- Finished-garment down leakage and seam hydrostatic pressure tests, including after washing, should be done before bulk ramps up as far as possible. By the time in-line testing found it, a lot of work in progress was already exposed.
- Temperature control on the taping machine and a first-article peel and hydrostatic test on every shift should have been routine long before. A ±25 °C swing shouldn't wait for a failure to be noticed.
