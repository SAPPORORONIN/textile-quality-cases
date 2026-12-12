---
case: "HT-001"
version: "1.0.1"
updatedAt: "2026-12-12"
---
# STAR Script: HT-001 400TC Egyptian cotton sateen bedding: tear strength and seam slippage

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:HT-001).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Durable press and tear strength pull against each other. How do you balance them?" | Technical trade-offs | DP only needs to be enough, tear comes first, and a control rule manages the margin |
| "Tell me about a bulk quality incident you handled." | 8D closure, disposition and cost | Disposition in tiers by finishing lot, with the loss and the recovery stated clearly |
| "A supplier changed the process without approval. How did you find out and hold them accountable?" | Supplier change management | The changes didn't go through an ECN; recovery under the contract; the parameters became controlled parameters |

## 2. 30-second version

"A 50,000-set order of 400TC sateen bedding was tested before shipment, and weft tear was only 1.4 lbf against a customer requirement of 3.0. I retested in tiers by finishing lot and found the problem concentrated in lots after the dye mill moved to a high-speed curing range, raised the temperature and added resin, where excessive crosslinking destroyed the strength. Passing lots were released after further testing, failing fabric and finished goods were sold as downgrades, and the customer agreed to a 6-week delay. After correction, weft tear was 3.9 lbf and seam opening load 26.5 lbf, and quality returns in the 6 months after launch were 0.3% of units sold. The loss of about $1.07M (actual cost before recovery) was borne by the dye mill under the contract."

## 3. 2-minute version

### Situation
"The product was a 400TC Egyptian long-staple cotton sateen four-piece set, an order of 50,000 sets at $75 FOB, about $3.75M in goods value. Pre-shipment testing at the customer-designated lab found three problems: tear strength was 1.7 lbf warp and 1.4 lbf weft, against a requirement of 3.0 or more; seam 1/4 in opening load was only 5.8 lbf, against 15 or more; and after 3 washes there were holes at stressed points on the hems. By then 18,000 sets were already packed, and there were another 120,000 m of finished fabric in the warehouse."

### Task
"I had three things to do: stop the loss first and decide which goods could ship and which couldn't; find the root cause; and get later production to meet both durable press and strength, with the loss landing on whoever was responsible."

### Action
1. **Containment**: cutting and shipping stopped, the 18,000 sets were red-tagged and quarantined, and the 120,000 m of fabric were sealed.
2. **Tier by finishing lot**: the 120,000 m came from 12 finishing lots. The first 3 were finished on the old curing range with the original process and tore at 3.0–3.3 lbf, a pass. The last 9 moved to the high-speed curing range and tore at 1.3–1.9 lbf, all failing. The finished sets used another 14 finishing lots, all after the machine change, and their retained samples also failed on retest.
3. **Find the root cause**: the dye mill had made two changes at once, neither through an ECN. Resin went from 60 to 90 g/L, and after moving to the high-speed curing range the dwell time got shorter, so it raised the temperature from 160 °C to 175 °C to compensate. We ran a 2×2 factorial of resin × temperature, with an old-range control: the higher temperature was the primary cause (about −1.0 lbf), the extra resin the secondary cause (about −0.6 lbf), and the equipment itself wasn't the main cause. DP had reached 4.2, far beyond the 3.5 requirement, which was itself a sign of over-finishing. Seam slippage had a separate cause: excess silicone softener, plus a 301 lockstitch with only a 0.6 cm seam allowance.
4. **Disposition**: crosslinking damage is irreversible, so no rework. The 3 passing lots were released after further seam and formaldehyde testing. The 90,000 m of failing fabric went to buyers for non-bedding uses. The 18,000 finished sets had brand identification removed and were sold as seconds, relabeled per FTC requirements. The customer accepted a 6-week delay, and the remaining 32,000 sets got a 5% delay discount.
5. **Correct it**: resin at 45 g/L, curing at 160 °C, dwell back to about 3 min; the softener changed to mainly polyethylene; duvet covers and pillowcases changed to French seams, and sheet hems to a 516 safety stitch with a 1/2 in seam allowance. I deliberately didn't go back to the original 60 g/L, because that left only about 0.2 lbf of tear margin. At 45 g/L, DP only had a margin of 3.6 against 3.5, so a control rule keeps DP in check.
6. **Standardize**: resin concentration, curing temperature and softener type became controlled parameters. Every finishing lot is tested for tear and seam first, then DP, and the fabric green card is issued only when all three pass."

### Result
"The trial gave tear of 4.3 lbf warp and 3.9 lbf weft, seam opening load of 26.5 lbf and DP of grade 3.6–3.8, and the first 3 production lots on the new process, 9 finishing lots in total, all passed. In the 6 months after launch, verified quality returns were 0.3% of units sold. The cost was clear too: a 6-week delay, and an actual cost loss of about $1.07M (before recovery), made up of $643,500 for finished goods, $230,400 for fabric, $120,000 in delay discounts and $76,100 for retesting, expediting and administration. Under the contract it was borne by the dye mill that changed the process without approval. By case closure $640,000 had been recovered, and the remaining $430,000 is deducted over 6 months."

## 4. Follow-up questions and answer points

### 1. "Why not rework instead of downgrading?"
- The cellulose degradation from resin crosslinking is irreversible, and stripping the resin needs an acid treatment that damages the fiber further.
- Sewing rework can only improve seam slippage. It can't restore the fabric's tear strength.

### 2. "The 3 good lots already passed tear. Why test them further?"
- Those 3 lots still used the original silicone softener recipe, and passing tear doesn't mean passing seams and formaldehyde.
- With the new seam construction, 5 sets per lot were made: seam opening load 18.6–20.4 lbf, formaldehyde 52–61 ppm (customer RSL 75 or less), DP grade 3.9. They were released only after all three passed.

### 3. "How did you know it was the temperature and not the new equipment itself?"
- In the factorial, the high-speed curing range was slowed down to restore a dwell of about 3 min, then compared with the original process on the old range: 3.2 against 3.1 lbf. The results were close, which shows the equipment wasn't the main cause.
- At 175 °C, dwells of 1.5 min and 3 min gave similar results too, so the damage came from the high temperature, not the dwell time.

### 4. "Why choose 45 g/L instead of going straight back to the original 60 g/L?"
- At 60 g/L tear was 3.1–3.2 lbf, only about 0.2 lbf over 3.0, and the lowest of the first 3 bulk lots was exactly 3.0.
- At 45 g/L tear was 3.8 lbf, at the cost of DP at only 3.6. Low tear leads to holes in use, while low DP only affects appearance, so I chose strength.
- The rule: if any finishing lot has DP below 3.6, raise resin within the 45–55 g/L window and retest tear.

### 5. "Why would the dye mill accept a $1.07M loss?"
- The contract says losses from unapproved changes to finishing parameters are borne by the dye mill, and neither change, to resin concentration or curing temperature, went through an ECN.
- It's deducted from the mill's later processing fees: $640,000 recovered by case closure, and the remaining $430,000 over 6 months.
- That's why I report the "actual cost before recovery", not a "net loss": once recovery is complete, the company's net loss is close to 0 (the [GOV-03](doc:GOV-03) definition).

### 6. "What's the Cpk on the new process?"
- I don't report a Cpk. There are only 9 finishing lots so far, which isn't enough for a credible Cpk, and it will be assessed after 25 finishing lots.
- What I can report is that all 9 finishing lots passed lot by lot, with a minimum tear of 3.6 lbf.

### 7. "At project start, Merchandising wanted to label it 600TC. How did you handle that?"
- Counted per ASTM D3775, with a plied yarn counted as one: 260 ends + 140 picks = 400TC.
- This yarn count and weave can't fit 600 yarns, so you could only "make up the number" by counting plied yarns as several, which the FTC regards as misleading. So it was labeled at the actual 400TC.

## 5. Common mistakes

- **Calling $1.07M the "net loss"**: it's the actual cost before recovery. Once recovery is complete, the company's net loss is close to 0. Keep the two definitions apart.
- **Talking only about the DOE and not the disposition**: the interviewer will definitely ask "what happened to the original goods", and you need to give the quantity and decision for each part.
- **Saying "resin was halved" without giving the baseline**: halved is relative to the 90 g/L the dye mill changed to without approval. The new recipe is also lower than the original process's 60 g/L, which is deliberate strength margin.
- **Crediting all the seam improvement to the softener**: the seam construction (French seam plus a wider allowance) is the main improvement, and the softener only adds extra margin.

## 6. Debrief: if I did it again

- Finishing parameters weren't controlled parameters from the start, and the equipment change didn't go through an ECN. That's a system gap, not just the dye mill's problem, and you should admit it yourself in the debrief.
- Fabric release tested only DP and not tear and seams, which is what let the problem run until just before shipment. The current dual-control release rule should have been in place at project start.
- The 600TC dispute was settled at project start, and you can use it as a good example of "compliance up front", but don't let it take over the main story of the incident.
