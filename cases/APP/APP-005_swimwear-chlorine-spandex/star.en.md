---
case: "APP-005"
version: "1.0.2"
updatedAt: "2026-12-12"
---
# STAR Script: APP-005 Training swimwear: chlorine degradation of spandex and seam cracking when wet

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:APP-005).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a time the return rate jumped after launch. How did you find the root cause?" | Root cause analysis, chain of evidence | Document tracing plus an additive comparison confirmed the fabric mill had quietly switched to ordinary spandex |
| "A supplier swapped a material without permission. How did you find out and deal with it?" | Supplier management, change control | Purchase documents and yarn bobbin labels, and an additive comparison against retained samples, backed each other up; the loss was split under the contract terms |
| "How did you handle stock that was already made and couldn't be reworked?" | Disposition decisions, brand risk | 18,400 pcs recycled with labels removed, no recall of units sold, the rest of the order remade in the right material |

## 2. 30-second version

"A training swimsuit had its first 60,000 pcs on sale for a season, and the quality return rate rose from 0.8% for similar styles to 5.2%, mostly from a slack waistband and the crotch cracking. After 20 cycles of the customer's pool cycling, elongation retention was only 62% against a customer requirement of 85%. From purchase documents and a spandex additive comparison, I confirmed the fabric mill had replaced the chlorine-resistant spandex in the spec with ordinary spandex, and that overheated heat-setting and high-temperature tumble drying of the garments sped up the aging. After going back to chlorine-resistant spandex, locking the heat-setting and drying conditions and changing the stitch, retention after cycling reached 91% and the return rate fell to 0.9%. The cost was a loss of about $335,200, 18,400 pcs in stock recycled with labels removed, and the rest of the order delivered about 8 weeks late."

## 3. 2-minute version

### Situation
"This was a women's training swimsuit in 78% nylon / 22% spandex, meant for everyday training and leisure. The order was 150,000 pcs at FOB $14, $2.1M in goods. The first 60,000 pcs were on sale for a season and about 59,600 sold. The physically verified quality return rate, with units sold as the denominator, rose from 0.8% for similar styles to 5.2%, concentrated in slack waistbands, cracked crotch seams and fading dark colors. After the lab ran 20 cycles of the customer's pool cycling conditions, elongation retention was 62% against a customer requirement of at least 85%. When wet fabric was stretched to 1.6 times its original length, the waistband and crotch tore along the needle-hole line, while the customer requires no cracking at 1.8 times. And AATCC 162 chlorinated water colorfastness was grade 2–3 against a customer requirement of grade 4."

### Task
"I had to find the root cause, deal with the stock and the rest of the order, and get the chlorine life back without giving up the close-fitting compression feel."

### Action
1. **Contain first**: we froze the affected colors and the same spandex supply lot, isolated the 18,400 pcs at the factory that hadn't shipped, pulled back the roughly 400 unsold pcs from the first lot at stores and the DC, and paused further production.
2. **Sample by area and record the conditions**: we took samples from the waistband, straps, crotch and body to separate the fabric itself, the thread and structural stress points. The cycling tests recorded free chlorine, pH, temperature, detergent, drying method and number of cycles, rather than using a single soak to stand for real-life wear. At the seams the thread hadn't broken; the fabric had torn along the needle holes, so the focus was on the fabric.
3. **Pin down the main cause**: we pulled the fabric mill's spandex purchase documents and yarn bobbin labels, which showed an ordinary grade. The lab compared spandex taken out of the failed fabric with a retained sample of the spec grade for additives, and the failed sample had none of the chlorine-resistant additive signatures. That confirmed the mill had replaced chlorine-resistant spandex with ordinary spandex without telling the customer.
4. **Find the contributing factors**: heat-setting ran about 10 °C above the window. The same greige heat-set within the window still only had 74% retention after 20 cycles. Garment finishing used high-temperature tumble drying, which departed from the customer's low-temperature tumble dry or line dry. The waistband seam allowance and SPI hadn't been validated against maximum wet elongation. The fading on dark colors came from some acid dyes with poor chlorine resistance.
5. **Correct and verify**: we went back to chlorine-resistant spandex, with every lot carrying its grade, lot number and starting tenacity and elongation data, and sampling at incoming inspection. A small DOE optimized heat-setting temperature, speed and overfeed. We switched to a combination of acid and metal-complex dyes with good chlorine resistance plus a nylon fixing agent, and every color had to pass AATCC 162 first. Low-temperature drying or line drying went into the process card. The waistband and crotch moved to a low-damage ballpoint needle with a 304 zigzag lockstitch or a flatlock, and a wider seam allowance. And we set up a five-factor verification matrix covering free chlorine, pH, temperature, number of cycles and drying conditions.
6. **Deal with the stock and the rest of the order**: chlorine resistance is set by the spandex grade, so the 18,400 pcs and the roughly 400 pulled back couldn't be reworked. They were recycled with labels removed so they wouldn't reach secondary markets under the brand name. Units already sold posed no safety risk, so there was no recall, and returns and exchanges followed the usual policy. About 15 tonnes of knitted and dyed but uncut fabric with ordinary spandex went back to the mill as a whole lot, and the remaining roughly 71,600 pcs were all reknitted, dyed and finished with chlorine-resistant spandex."

### Result
"After 20 pool cycles, representative lots went from 62% to 91% elongation retention, wet seams didn't crack, and color change after chlorinated water reached grade 4. In the season after production restarted, the quality return rate fell to 0.9%. The cost was a loss of about $335,200 in actual cost: about $263,200 for the stock and pulled-back units at FOB, about $43,400 for roughly 3,100 quality returns at FOB, and about $28,600 for return logistics and customer service. Under the contract's quality terms, the fabric mill bore 80% and the garment factory 20%. The 15 tonnes of returned fabric were borne by the mill directly and aren't in that ledger. The remaining 71,600 pcs shipped in two lots, about 8 weeks later than planned. On the system side, spandex grade and supply lot became fabric release conditions, dark and fluorescent colors get a pool cycling recheck every season, and the mill needs written approval to substitute a fiber grade."

## 4. Follow-up questions and answer points

### 1. "How did you prove the spandex was switched, and it wasn't just heat-setting running too hot?"
- Two independent pieces of evidence: the purchase documents and yarn bobbin labels showed an ordinary grade, and the additive comparison between the extracted yarn and the retained spec sample found none of the chlorine-resistant additive signatures in the failed sample.
- A comparison trial also showed which cause came first: the same greige heat-set within the window still only had 74% retention after 20 cycles, below the 85% requirement. Overheating mattered, but fixing temperature alone wasn't enough. The main cause was the spandex grade.

### 2. "With the seams cracking, why not change the thread first?"
- When the wet fabric was stretched to 1.6 times its length, the thread didn't break. The fabric tore along the needle-hole line, so it was fabric strength loss combined with stress concentrating at the needle holes.
- The stitch changes targeted the structure: a low-damage ballpoint needle, a 304 zigzag lockstitch or flatlock, and a wider seam allowance, confirmed by cyclic stretching to 1.8 times the original length on the customer's method.

### 3. "Why not rework the 18,400 pcs or sell them at a discount?"
- Chlorine resistance is set by the spandex grade. Finishing and rework can't change it, so there was no saving this stock.
- Recycling with labels removed kept it from reaching secondary markets under the brand name. Units already sold posed no safety risk, so there was no recall, and customer service handled returns and exchanges under the usual policy.

### 4. "How was the loss calculated, and who paid for it?"
- About $335,200 at actual cost: about $263,200 for the 18,400 pcs in stock and the roughly 400 pulled back at FOB, about $43,400 for roughly 3,100 quality returns of sold units at FOB, and about $28,600 for return logistics and customer service.
- It was split under the contract's quality terms: the fabric mill 80% (unauthorized spandex substitution, overheated heat-setting) and the garment factory 20% (high-temperature drying that departed from the process card). The roughly 15 tonnes of ordinary spandex fabric were a rejection borne by the mill directly, and they're not in that ledger.

### 5. "Was nylon/spandex the wrong choice for this kind of fabric from the start?"
- You can't say that. Competition styles for long pool training often use PBT or polyester-type chlorine-resistant fabrics, but this style is for everyday training and leisure, and chlorine-resistant spandex to spec can meet the customer's requirements.
- After the fix, representative lots had 91% retention after 20 cycles, which shows the problem was that the spec wasn't followed, not the fabric category.

### 6. "Why was the rest of the order about 8 weeks late?"
- Document tracing and the additive comparison took about 2 weeks, chlorine-resistant spandex took about 2 weeks to arrive, reknitting, dyeing and finishing took about 4 weeks, and 20-cycle pool verification on the new fabric took about 2 weeks, about 10 weeks in total. The original schedule had about 2 weeks of slack, so the net delay was about 8 weeks.
- Sewing only restarted after verification was done, and the 71,600 pcs shipped in two lots. That's trading delivery time for reliability, and you should say so yourself.

## 5. Common mistakes

- **Calling customer requirements regulatory limits**: AATCC 162 at grade 4 or better, at least 85% retention after cycling, and no cracking when wet fabric is stretched to 1.8 times its length are all customer requirements and customer methods. No regulations are involved in this case.
- **Getting the main and contributing causes backwards**: the main cause was the mill quietly switching to ordinary spandex. Overheated heat-setting and high-temperature garment drying sped things up, and the structure and the system amplified it and let it through. The 74% comparison result shows exactly why fixing temperature alone wasn't enough.
- **Calling the seam cracking a thread problem**: the thread didn't break; the fabric tore along the needle holes.
- **Getting the return rate denominator wrong**: 5.2% and 0.9% use units sold as the denominator, and they're physically verified quality returns.
- **Counting the 15 tonnes of returned fabric in the loss**: the mill bore it directly, and it isn't in the roughly $335,200 ledger.
- **Talking only about results and skipping the cost**: a loss of about $335,200, 18,400 pcs recycled with labels removed, and the rest of the order about 8 weeks late. Bring these up yourself.

## 6. Debrief: if I did it again

- Fabric release should have included proof of spandex grade and retention after pool cycling from the start. If you only verify starting performance, you can't catch a material swap.
- The contract should have said early on that substituting a fiber grade needs written approval. Supplier changes shouldn't be something you find by tracing back after the fact.
- Waistband and crotch seam allowance and SPI should be validated against maximum wet elongation in development, not left for post-launch returns to expose the structural problem.
- Drying conditions in garment finishing should be part of line patrols. High-temperature tumble drying that departed from the process card could have been caught during production.
