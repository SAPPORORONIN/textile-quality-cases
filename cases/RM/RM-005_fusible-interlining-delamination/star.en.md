---
case: "RM-005"
version: "1.0.1"
updatedAt: "2026-12-12"
---
# STAR Script: RM-005 Fusible interlining: wash blistering, delamination and front-panel distortion

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:RM-005).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "How do you manage change risk from trim suppliers?" | Change management, supplier management | The adhesive web change was only notified to Purchasing, so QA and process engineering didn't know; now nothing goes into production before QA sign-off |
| "Tell me about a quality problem where several factors stacked up. How did you tell primary from secondary?" | Root cause analysis, stratified verification | Splitting into batches by fusing date matched up three factors: the adhesive web change, the temperature deviation and the speed increase |
| "How did you disposition nonconforming work in process that was already made?" | Disposition decisions, awareness of cost | What could be re-fused was re-fused, pieces with irreversible heat damage were downgraded, and the loss and how it was split were made clear |

## 2. 30-second version

"On 80,000 men's dress shirts, after the first 15,200 were finished, I pulled 10 and washed them per AATCC 135. After the 3rd wash the front placket interlining bubbled and delaminated, and peel strength was only 2.8 N/cm against a customer requirement of ≥ 6.0 after 3 washes. Testing in batches by fusing date, I traced the primary cause to the supplier switching adhesive webs, with dot density falling from about 110 to about 75 dots/cm², stacked with an aged fusing machine thermocouple that put the actual roller surface temperature at about 147 °C. After reverting to the original interlining spec and calibrating the equipment, peel strength after 3 washes was 8.2–9.1 N/cm and durable press appearance grade 3.5. The cost was about 12,000 pcs stripped and re-fused and 3,200 downgraded, a total loss of about $76,520, and delivery slipped about 10 days."

## 3. 2-minute version

### Situation
"This was a men's dress shirt order, 80,000 pcs at an FOB of about $22 each, in a 60% cotton / 40% polyester poplin with fusible interlining on the front placket, under-collar and sleeve placket. After the first 15,200 garments were finished, I pulled 10 for home laundering verification per AATCC 135. After the 3rd wash, 6 had clear bubbling and delamination on the front placket interlining and 2 had lifting edges on the sleeve placket interlining. Measured peel strength was 2.8 N/cm, below the customer's requirement of ≥ 6.0 N/cm after 3 washes; AATCC 124 durable press appearance was only grade 2.5 against a customer requirement of ≥ 3.5, with the front placket badly wrinkled from the delaminated interlining."

### Task
"I was responsible for trim QA. I had to find the root cause quickly, decide how to disposition the 15,200 pcs of already-fused cut pieces, and make sure production of the remaining 64,800 pcs didn't hit the same problem."

### Action
1. **Stop the line first**: the fusing workshop stopped using this interlining lot, and the remaining 64,800 pcs of cut pieces were held unfused.
2. **Test in batches by fusing date**: the 15,200 fused pcs were split into 4 batches of about 3,800 each, with 20 pcs per batch randomly sampled, washed 3 times and tested for peel strength. The earliest, batch A, used tail stock of the old adhesive web and gave 4.5–5.8 N/cm, close to but below spec; batches B/C used the new web and gave 2.5–4.8 N/cm; the latest, batch D, was worst at 1.8–3.2 N/cm. Getting worse over time pointed to problems on both the adhesive web and the process side.
3. **Match up the factors**: the primary cause was that the supplier switched adhesive webs because the original web was discontinued, and the polyamide hot-melt adhesive dot density was about 75 dots/cm² against an original spec of about 110 dots/cm², with total coverage area down about 20%. The stacking factor was the fusing machine set to 155 °C but, with an aged thermocouple, an actual roller surface temperature of about 147 °C, below this adhesive's optimal flow temperature of about 150–160 °C, so the dots didn't melt and penetrate enough; that also explains why batch A on the old web still failed. During batch D the operator raised conveyor speed about 15%, shortening dwell time and amplifying the temperature shortfall further. The systemic cause was that the supplier's change notification went only to Purchasing, not copied to QA or process engineering, and the garment factory had no process where a trim change triggers re-verification.
4. **Grade the work in process**: batches B/C at about 7,600 pcs, batch A at about 3,800 pcs, and about 600 pcs from batch D with no heat damage, about 12,000 pcs in all, had the interlining steam-loosened and stripped, the fabric inspected piece by piece, and were re-fused with the original spec interlining. After re-fusing, 5 pcs per batch were washed 3 times, and released only with peel strength ≥ 6.0 N/cm and no visible bubbling. In batch D, 3,200 pcs had shiny press marks on the fabric from adhesive dots that had penetrated, left after stripping, and re-fusing couldn't restore the appearance. They went to the brand's outlet channel at factory store prices, with the care label changed to dry clean under 16 CFR 423, so consumers wouldn't machine wash them and get bubbling.
5. **Correct and lock in**: reverted to the original spec interlining, the supplier confirmed the adhesive web model and technical parameters in writing, and dot density is sampled at incoming inspection by microscope count. The thermocouple was replaced, with the roller surface at 155 ± 2 °C after calibration, and added to monthly calibration. Temperature, pressure and speed went on the process card, operators can't change speed on their own, and a 3-point peel strength quick test is done on the first article each day, with production continuing only at ≥ 6.0 N/cm. We published the Trim Change Notification and Re-Validation SOP: any change a supplier makes to raw materials, process or origin must be notified in writing to the brand's QA, and nothing goes into production before QA signs off."

### Result
"After reverting to the original spec interlining, first and last pieces were sampled every day for 3 days in a row. Peel strength after 3 washes was 8.2–9.1 N/cm, and durable press appearance grade 3.5; extended to 10 washes, peel strength was 6.8–7.5 N/cm, still above 6.0, with no visible bubbling. The remaining 64,800 pcs were produced under the new SOP and released after each batch passed sampling. The cost was about $76,520 in actual costs: about $36,000 in labor and trims to strip and re-fuse about 12,000 pcs, about $38,720 in downgrade loss on 3,200 pcs (FOB less about 45% salvage), and $1,800 for temperature sensor calibration. The interlining supplier bore the trim price difference and the stripping and re-fusing labor, and the garment factory bore equipment calibration and the downgrade salvage loss. Delivery slipped about 10 days: about 2 days for the line stop and batch wash testing, about 3 days for restocking interlining, calibration and the 3-wash first-article verification, and about 5 days for stripping and re-fusing 12,000 pcs with batch-by-batch retesting. The gain on the system side was closing the gap where only Purchasing knew about trim changes, and the SOP was also added to supplier qualification audit scoring."

## 4. Follow-up questions and answer points

### 1. "How did you decide the adhesive web was the primary cause, not temperature?"
- The batch data lines up: at the same low temperature, batch A on the old web tail stock gave 4.5–5.8 N/cm, and batches B/C on the new web dropped to 2.5–4.8 N/cm, so the new web is the factor that opened the gap.
- The web itself has data: dot density of about 75 versus about 110 dots/cm², with total coverage area down about 20%, which directly shrinks the effective bonding area.
- Be honest here: this case didn't run a separate "new web + correct temperature" control. The primary-versus-secondary call comes from the batch comparison and the web parameters, so don't present it as a full factorial experiment.

### 2. "Batch A used the old web. Why did it fail too?"
- Because the temperature deviation was acting on every batch: set to 155 °C, actual roller surface about 147 °C, below the adhesive's optimal flow temperature.
- So the corrective action couldn't just be reverting to the original interlining; replacing the thermocouple and monthly calibration were just as necessary.

### 3. "Why does washing make fusible interlining bubble?"
- Cotton-polyester fabric swells about 3–5% when wet, the polyester interlining only about 0.5–1%, so washing creates shear stress between the two layers.
- When the stress exceeds local bonding strength, adhesive dots break and form tiny cavities; in tumble drying, water vapor in the cavities expands and pushes the delamination into visible bubbles. The weaker the bond, the fewer washes it takes to bubble.

### 4. "Why downgrade the 3,200 pcs instead of re-fusing them? What's the thinking behind the dry clean label?"
- This lot's front placket interlining bubbled badly, and after steam stripping, adhesive dots that had penetrated to the fabric face at high temperature left shiny press marks. That's irreversible appearance damage, and re-fusing can't restore it.
- The dry clean label is to stop consumers machine washing them and getting bubbling, and the care label is marked under 16 CFR 423. The case doesn't record any dry cleaning verification on these downgraded pieces, so don't add one yourself.

### 5. "After re-fusing you only washed 5 pcs per batch. What justifies releasing them?"
- Before re-fusing, the fabric was inspected piece by piece after steam stripping, and only pieces with no heat damage to the base fabric and no hard residual adhesive were re-fused.
- Wash testing is destructive and can't be done on every piece. 5 pcs per batch washed 3 times, released only at peel strength ≥ 6.0 N/cm with no visible bubbling, is a batch sampling decision, not a piece-by-piece guarantee.

### 6. "The customer only required 3 washes. Why did you do 10?"
- 3 washes is the customer's acceptance condition; extending to 10 was to confirm the bond wasn't just scraping past the line. The result was 6.8–7.5 N/cm, still above 6.0, with no visible bubbling.

### 7. "The supplier changed the adhesive web without notice. Whose responsibility is that? Who bears the loss?"
- The supplier actually did send a change notification, but only to Purchasing, not copied to QA or process engineering, and the garment factory had no process where a change triggers re-verification. That's a process gap, not just the supplier's problem.
- Loss split: the interlining supplier bore the trim price difference and the stripping and re-fusing labor, and the garment factory bore equipment calibration and the downgrade salvage loss.

## 5. Common mistakes

- **Calling customer requirements regulations**: peel strength ≥ 6.0 N/cm and durable press appearance ≥ 3.5 after 3 washes are customer requirements; AATCC 135 and AATCC 124 are test methods; 16 CFR 423 governs the care label.
- **Getting primary and secondary backwards**: the primary cause is the adhesive web change, the temperature deviation is a stacking factor, the operator's speed increase is an amplifying factor, and change notifications reaching only Purchasing is the systemic cause.
- **Saying about 20% is how much the dot count dropped**: dot density went from about 110 to about 75 dots/cm²; the about 20% is the drop in total coverage area, because each new dot is slightly larger. Don't mix the two numbers.
- **Muddling the disposition quantities**: the first 15,200 pcs = about 12,000 stripped and re-fused + 3,200 downgraded; the 12,000 re-fused include batch A, batches B/C, and about 600 pcs from batch D with no heat damage.
- **Implying durable press appearance had margin**: after correction, durable press appearance was grade 3.5, exactly meeting the customer requirement.
- **Talking only about results, not the cost**: about $76,520 in losses, 3,200 pcs downgraded, delivery about 10 days late, and how the loss was split. Bring all of these up yourself.

## 6. Debrief: if I did it again

- The trim change notification process should have existed before this happened: the supplier's notice stopped at Purchasing, and QA and process engineering didn't know the adhesive web had changed until laundering verification found the problem.
- The fusing machine temperature was only checked against its setpoint, with no regular calibration, so nobody noticed the thermocouple aging; if the first-article peel strength quick test had been running all along, the deviation might have shown up before the first batch.
- Laundering verification was done only after the first 15,200 garments were finished, so too much work in process was exposed; when trims or the process change, first-article laundering verification should come before scaling up.
- The primary-versus-secondary call relied mainly on inferring from batch comparisons. If I'd added a "new web + correct temperature" control at the time, the root cause conclusion would be more solid.
