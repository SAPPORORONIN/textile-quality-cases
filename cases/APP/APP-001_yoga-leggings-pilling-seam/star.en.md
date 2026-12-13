---
case: "APP-001"
version: "1.0.2"
updatedAt: "2026-12-12"
---
# STAR Script: APP-001 High-stretch yoga leggings: pilling in wear and flatlock seam cracking

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:APP-001).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about the toughest apparel quality crisis you've handled." | Crisis handling, root cause verification | Two defects surfaced at once after launch, and each root cause was confirmed with a comparison trial |
| "How did you handle defective product and fabric that were already out there?" | Disposition decisions, loss accounting | 35,000 pcs in stock recycled with labels removed, 60 tonnes of fabric rejected, 18 tonnes of greige finished with the new process |
| "How do you prove a corrective action actually worked?" | Verification method, metric definitions | 3 production lots of verification, Cpk on seam breaking force, 12 weeks of quality-return tracking after relaunch |

## 2. 30-second version

"We had 220 GSM nylon/spandex yoga leggings. Four weeks after launch, with about 15,000 pcs sold, the physically verified quality return rate went from 1.1% for similar styles to 7.4%. The leggings pilled after a few wears and the seams cracked in squats. I used comparison trials to confirm two root causes. The fabric mill had increased brushing on its own, which broke the surface nylon filaments. And the looper thread and stitch settings left too little thread reserve, so the seam cracked at just 42% elongation. After the fix, pilling reached grade 3.5–4.0, seam breaking force went from 18.5 to 56.8 lbf, and over 12 weeks after relaunch the quality return rate fell to 0.9%. The cost was real: 35,000 pcs in stock recycled with labels removed, 60 tonnes of finished fabric rejected, COPQ of about $1.44M, the remaining order cut from 250,000 to 180,000 pcs, and delivery pushed back 7 weeks."

## 3. 2-minute version

### Situation
"These were women's high-waisted paneled yoga leggings in a 75% nylon 66 / 25% spandex double-sided brushed warp knit, 220 GSM. The order was 300,000 pcs at FOB $15, $4.5M in goods, made at a garment factory in Vietnam. Four weeks after the first 50,000 pcs launched, with about 15,000 sold, the e-commerce return rate rose from the brand's usual 19% for similar styles to 27%. Customer service reviewed the returned units with a standard set of reason codes, and the confirmed quality return rate went from 1.1% to 7.4%. One-star reviews focused on two things: pilling on the inner thigh after about 3 wears, and the crotch cross seam and waistband seam cracking during squats. First-lot testing gave pilling of grade 1.5 on ASTM D4970 and grade 2.0 on D3512, against a customer requirement of at least 3.5. Under the customer's seam extension method, first-crack elongation was only 42% against a requirement of at least 120%, and breaking force was 18.5 lbf against at least 40 lbf."

### Task
"I led the 8D. My job was to confirm the root causes by testing as fast as possible, decide what to do with the stock and the fabric, and get production back on track."

### Action
1. **Contain first**: I froze all 35,000 unsold pcs from the first lot. 31,800 at the DC went on WMS hold, and 3,200 on store shelves were pulled back to the DC. Replenishment and e-commerce sales stopped. The garment factory paused cutting and sewing, the 60 tonnes of finished fabric were sealed, and customer service opened unconditional returns and exchanges for anything already sold.
2. **Split out the pilling cause with a comparison trial**: we finished the same greige with heavy brushing and with light brushing. The heavily brushed sample had far more broken surface filaments, burst strength dropped 18%, and it pilled at grade 1.5. The lightly brushed sample reached 3.5. The system cause was that brushing parameters weren't in the fabric spec, so the mill adjusted them for a softer hand without telling the customer or retesting pilling.
3. **Split out the seam cause with a single-variable trial**: the fabric itself stretched to about 180%, but the seam cracked at 42%, so the problem was the stitch. The looper thread was ordinary spun polyester (40s/2), looper tension was too tight, and SPI was only 9–10. On the same machine, we changed only the looper thread to textured nylon and raised SPI to 13, and first-crack elongation went above 140%. That confirmed the main cause was too little thread reserve in the stitch, not the fabric. The system cause was that the tech pack only gave SPI. It didn't specify the looper thread type or a seam extension acceptance test, and the PP sample was only checked for appearance.
4. **Make the disposition calls**: we re-inspected the 35,000 pcs in stock to AQL, and both defects were everywhere. Pilling can't be reworked, and unpicking and resewing in the US would cost more than the product was worth, so the brand had them recycled with labels removed and got a disposal certificate. For the 60 tonnes of heavily brushed fabric, we tried an anti-pilling finish on retained samples, but it only reached grade 2.5–3.0, so the whole lot was rejected. The mill also had 18 tonnes of unbrushed greige, which we used after finishing it with the new process.
5. **Fix it permanently**: we used a DOE to set the brushing window for roller grit, pressure, wrap angle and speed, and wrote it into the fabric spec, with the anti-pilling finish only as a backup. We switched the looper thread to textured nylon at SPI 12–14, set the looper tension and differential feed window from seam extension curves, and checked for puckering and needle holes at the same time. We also moved to a 65/9 light ballpoint needle so it wouldn't cut the spandex.
6. **Verify and lock it in**: across the first 3 production lots on the new process, about 75,000 pcs, every dye lot pilled at grade 3.5 or better, and the first article on every shift passed seam extension. Seam breaking force had a %GRR of 9%, and after 60 subgroups the Cpk was 1.45. We issued SOP-ENG-089 for thread and stitch specs. The QCP now has every flatlock machine sew a 30 cm test strip at the start of each shift and stretch it to twice its length for 10 cycles. The PFMEA RPN for seam bursting went from 200 to 96.

### Result
"After 3 washes, pilling was grade 3.5–4.0 on D4970 and 3.5 on D3512. Average first-crack elongation was 145%, and breaking force went from 18.5 to 56.8 lbf. Over 12 weeks after relaunch, the quality return rate fell to 0.9%, and the total return rate came back to 19.5%, close to the usual 19% for similar styles. The cost was high. COPQ was about $1.44M in actual cost, with goods at FOB. That breaks down into $525,000 to scrap the 35,000 pcs in stock, about $720,000 for the 60 tonnes of rejected fabric, about $55,000 for roughly 1,110 quality returns plus customer service and logistics, $44,100 for roughly 2,940 units returned for other reasons and recycled with the stock, and about $100,000 for testing, expediting and management. None of the roughly 4,050 units that came back after sale (about 1,110 for quality and about 2,940 for other reasons) were resold; they were recycled with the stock with labels removed. Re-knitting and finishing took 5–6 weeks, so the customer cut the remaining order from 250,000 to 180,000 pcs and pushed delivery back 7 weeks. On responsibility, the fabric mill bore the fabric loss. The finished-goods loss was split 60% fabric / 40% stitching, and because the tech pack had gaps, the factory and the brand negotiated how to share the stitching part."

## 4. Follow-up questions and answer points

### 1. "A 27% total return rate isn't crazy for apparel e-commerce. Why did you call it a quality problem?"
- The total e-commerce return rate for apparel includes size, preference and other reasons and usually runs 15–30%, so you can't judge from the total alone.
- Our KPI was the quality return rate, based on customer service reviewing the actual returned units with standard reason codes. It went from 1.1% for similar styles to 7.4%, and the one-star reviews centered on pilling and seam cracking. We reported the two rates separately.

### 2. "How did you rule out the fabric just not having enough stretch?"
- The fabric's elongation at break was about 180%, and the seam cracked at 42%. That gap tells you the problem is the stitch.
- Single-variable check: same machine, same fabric, change only the looper thread to textured nylon and raise SPI to 13, and first-crack elongation goes above 140%. How far a flatlock seam stretches depends mostly on the thread stored in the stitch, not on how much the thread itself stretches.

### 3. "So why not just raise the SPI?"
- That doesn't work on its own. Raising SPI doesn't replace controlling thread reserve, because looper thread type, looper tension and differential feed all affect it.
- So the corrective action was SPI 12–14 plus a tension and differential feed window set from seam extension curves, checking for puckering and needle holes, and a test strip stretch every shift written into the QCP.

### 4. "Why reject the 60 tonnes outright instead of reworking them?"
- Once the fabric has been heavily brushed, the surface filaments are already broken. You can't un-brush it.
- We tried an anti-pilling finish on retained samples, and pilling only reached grade 2.5–3.0, still below the customer's 3.5. So the whole lot was rejected and the mill bore it. The 18 tonnes of greige that hadn't been brushed yet could be used after finishing with the new process, so that part wasn't wasted.

### 5. "You said Cpk 1.45. What's the process capability for pilling?"
- Pilling is graded data, so we only report the pass rate and grade distribution. We don't calculate a Cpk for it.
- Cpk was only for seam breaking force, which is continuous data. We ran measurement system analysis first, with a %GRR of 9%, and then calculated it over 60 subgroups.

### 6. "$1.44M in losses. How was responsibility split? Was it all the factory's fault?"
- No. The fabric mill bore the fabric loss, because it changed the brushing parameters on its own.
- The finished-goods loss was split 60% fabric cause / 40% stitching cause. The brand shares the stitching part, because its tech pack only gave SPI and didn't specify the looper thread type or seam extension acceptance, so the factory and the brand negotiated that share.
- Product that was sold and not returned isn't counted in the loss.

## 5. Common mistakes

- **Calling grade 3.5, 120% and 40 lbf regulatory requirements**: these are customer requirements, and seam extension uses the customer's method. ASTM D4970 and D3512 are test methods; no regulatory limits are involved in this case.
- **Mixing up the total return rate and the quality return rate**: this case's KPI is the physically verified quality return rate (1.1% → 7.4% → 0.9%). The total return rate (19% → 27% → 19.5%) is reported separately.
- **Blaming the seam cracking on fabric or thread elongation**: the main cause was too little thread reserve in the stitch, and the single-variable trial showed it wasn't the fabric.
- **Presenting the anti-pilling finish as the main fix**: it was only a backup, and it couldn't save the fabric that was already heavily brushed. The main fix was the brushing process window.
- **Calculating Cpk for pilling**: pilling is graded data, so report only the pass rate and grade distribution.
- **Talking only about results and skipping the cost**: 35,000 pcs in stock recycled, 60 tonnes of fabric rejected, COPQ of about $1.44M, the order cut to 180,000 pcs and delivery pushed back 7 weeks. Bring these up yourself.
- **Putting all the blame on the factory**: the brand's tech pack had gaps, so the brand and the factory share responsibility, and that affected the recovery split.

## 6. Debrief: if I did it again

- Brushing parameters should have been in the fabric spec from the start, with a rule that any change gets reported to the customer and pilling gets retested. Then the mill wouldn't have increased brushing on its own for hand feel.
- The tech pack should have specified the looper thread type and seam extension acceptance, and the PP sample shouldn't have been an appearance check only. We could have caught the seam problem before production.
- Thread selection for high-stretch knit activewear shouldn't be left to the factory. We only turned that into SOP-ENG-089 after this.
