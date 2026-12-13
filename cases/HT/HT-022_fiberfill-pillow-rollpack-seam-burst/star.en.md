---
case: "HT-022"
version: "1.0.2"
updatedAt: "2026-12-12"
---
# STAR Script: HT-022 Fiber pillow insert seams tear along the needle line after the switch to roll packing

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:HT-022).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "When the packing or logistics method changes, how do you find its effect on the product itself?" | Change management, thinking across steps | Roll packing brought a new instantaneous load that exposed a sewing weakness flat packing never had |
| "Tell me about using test data to find the best point for a process parameter." | DOE, single-factor gradient | Changed needle and SPI separately to find the balance between fabric damage and stitch load-bearing |
| "You found the same hidden risk in goods already shipped. How do you decide whether to recall or rework?" | Risk assessment, disposition decisions | DC unroll sampling plus a pounding retest; the customer decided to keep selling and track returns separately |

## 2. 30-second version

"To cut e-commerce freight, pillow inserts moved to compressed roll packing, and in the 6 weeks after the roll-packing line started, 1.8% of inserts tore open along the seam's needle-hole line during compression and rolling, with the thread itself intact. Seam breaking force by the customer method was only 168 N, against a new spec requirement of 200 N. A needle and SPI gradient comparison confirmed that Nm 110 set-point needles at a dense 14 SPI had weakened the high-density cotton fabric. Switching to Nm 90 light ball point needles at 11 SPI, and slowing compression from about 3 s to 8 s, raised seam breaking force to 245 N and cut in-line bursts to 0.1%. The cost was about 6% lower roll-packing line output, rework of all inserts that had burst, and the factory bearing the return cost for 'seam open' returns of goods already shipped."

## 3. 2-minute version

### Situation
"The product was a standard 20 × 26 in pillow insert filled with 650 g of hollow polyester fiber, with a shell of 100% cotton high-density twill at 233 threads per square inch, closed all around with a 301 lockstitch in Tex 40 polyester core-spun thread. To cut e-commerce freight, the customer asked to move from flat packing to compressed roll packing: the insert goes in a PE bag, is pressed to about 1/6 of its original thickness, then rolled and boxed, and the factory added a roll-packing line for it. With roll packing, the customer added a new spec: shell seam breaking force ≥ 200 N, which didn't exist in the flat-pack days. In the 6 weeks after the roll-packing line started, 1.8% of inserts burst at the seam during compression and rolling, exposing fiber. Every break tore along the needle-hole line with the thread intact, and seam breaking force measured 168 N. By then 4 lots, 12,400 pcs in total, had already shipped."

### Task
"I had to find the cause and get roll packing running stably, while deciding whether the 12,400 pcs already shipped needed action."

### Action
1. **In-line disposition**: inserts that burst during roll packing were pulled in line and reworked, opened, put into a new shell, refilled and sewn closed.
2. **Assess goods already shipped**: the customer unrolled 200 pcs at the DC, and 2 had needle-line tears no longer than 2 cm at the seam with no fiber escaping. Retested by the customer's pillow pounding test (500 times), the tears didn't grow. After assessment, the customer decided to keep selling, and customer service codes 'seam open' returns separately for tracking, with the cost of those returns borne by the factory.
3. **Read the break**: tearing along the needle-hole line with the thread intact meant it wasn't a lack of thread strength, but the fabric being weakened along the needle-hole line. In high-density twill the yarns are packed tightly, so the needle can't push them aside and easily cuts them; with Nm 110 set-point needles at 14 SPI, a thick needle and dense stitching, many yarns along each seam were cut or bruised. During roll packing the platen reached bottom in about 3 s, the fiber and air had no time to redistribute, the edges were forced outward, and the seam took its peak load in an instant. Flat packing had no such load, which is why the weakness never showed before.
4. **Single-factor gradient verification**: with the same shell fabric lot and the same thread, I first changed the needle at fixed SPI, then changed SPI at a fixed needle, 5 specimens per group by the customer method. Reducing the needle from Nm 110 to Nm 90 added about 24 N, and switching to a light ball point added about 22 N more; lowering SPI reduces fabric damage, but at 8 SPI the thread broke first and strength fell back to 198 N. Nm 90 light ball point at 11 SPI reached 245 N, with breaks mostly thread first.
5. **Verify compression speed**: 500 inserts each on the roll-packing line: original sewing + 3 s compression gave 9 bursts (1.8%), new sewing + 3 s gave 2 (0.4%), and new sewing + 8 s gave 0.
6. **Lock it in**: the new needle and SPI went into the process card, needles are changed every shift, and broken needles are handled under the broken needle control procedure; compression was extended to 8 s in two stages, letting air leave the bag through the vent; and the first article of every shift gets a seam breaking force check, with in-line bursts recorded."

### Result
"In the 8 weeks after the change, 41,600 inserts were roll-packed with 42 in-line bursts (0.1%); weekly seam breaking force checks averaged 245 N, with a lowest single specimen of 231 N. For the 12,400 pcs of old-process goods already shipped, 'seam open' returns confirmed by physical inspection were 4 pcs in the first 8 weeks on sale (5,200 pcs sold in that period) and 3 pcs in the next 8 weeks (6,100 pcs sold), no increase, and the customer continues to track them. The cost: the longer compression cut roll-packing line output by about 6%; every insert that burst in line during the first 6 weeks was opened and reworked with a new shell; and the factory bears the cost of 'seam open' returns from goods already shipped. The customer confirmed the 11 SPI stitch appearance as acceptable. On the system side, the packing change didn't trigger revalidation of the product construction, and sewing parameters were carried over from the flat-pack style. That's the gap to close."

## 4. Follow-up questions and answer points

### 1. "The seam broke. Why not just switch to a thicker, stronger thread?"
- The break tears along the needle-hole line with the thread intact, so what failed was the fabric, not the thread.
- In the gradient data, with both set point, reducing the needle from Nm 110 to Nm 90 alone added about 24 N, which shows the problem is the needle damaging the fabric. The gradient test used the same thread throughout, and a thicker thread wasn't tried.

### 2. "Why not lower SPI as far as possible?"
- The sparser the stitching, the less the fabric is damaged along the needle-hole line, but there are also fewer stitches per inch to carry the load.
- In the gradient data, 8 SPI only gave 198 N, with the thread breaking first; 11 SPI reached 245 N, sitting between fabric damage and stitch load-bearing.

### 3. "How do you prove both needle and SPI matter, and not just one factor?"
- With a single-factor gradient: same fabric lot, same thread, first changing the needle at a fixed 14 SPI, then changing SPI at a fixed needle.
- With both set point, Nm 110 to Nm 90 added about 24 N; switching to a light ball point added about 22 N more; and with Nm 110 set point fixed, going from 14 SPI to 10 SPI also raised it from 168 N to 205 N, so both kinds of parameter matter.

### 4. "The sewing was already fixed. Why slow down compression too?"
- In the roll-packing line trial, new sewing + 3 s compression still had 2 bursts in 500 (0.4%), while new sewing + 8 s had 0.
- Improving the sewing raises the seam's load-bearing capacity, and slowing compression lowers the instantaneous load; doing both is what makes it stable. The cost is about 6% lower output.

### 5. "Why not recall or rework the 12,400 pcs already shipped?"
- The customer unrolled 200 pcs at the DC, and 2 had needle-line tears no longer than 2 cm with no fiber escaping; retested by the customer's pounding test 500 times, the tears didn't grow.
- Continuing to sell was the customer's decision after assessment, not something I released on my own; the accompanying measures were customer service coding 'seam open' returns separately for tracking, with the return cost borne by the factory.

### 6. "Where does the 200 N requirement come from? Is it a regulation?"
- It's a customer spec, not a legal requirement. The test is the customer's seam method, referencing the ASTM D1683 grab method, with 5 specimens.
- The flat-pack spec only covered appearance and dimensions; this requirement was added with roll packing.

### 7. "What was missing on the system side in this case?"
- The packing change didn't trigger revalidation of the product construction; sewing parameters were carried over from the flat-pack style, and needles weren't chosen for a high-density fabric.
- Now the first article of every shift gets a seam breaking force check, and in-line bursts are recorded.

## 5. Common mistakes

- **Calling 200 N a regulatory or ASTM limit**: 200 N is a customer spec; ASTM D1683 is only the test method the customer method references, and it doesn't set a pass line.
- **Describing it as a lack of thread strength**: the break runs along the needle-hole line with the thread intact; the root cause is the needle and stitch density weakening the high-density fabric.
- **Reversing main and contributing causes**: the needle-hole line weakening the fabric is the root cause, the instantaneous load from roll packing is the condition that exposed the weakness, and the packing change not triggering revalidation is the system cause.
- **Saying "bursts have been eliminated"**: in the 8 weeks after the change there were still 42 in-line bursts (0.1%), and 0 bursts at 8 s compression is only a 500-piece trial result.
- **Talking only about results, not the cost**: about 6% lower roll-packing line output, rework of all burst inserts, and the factory bearing 'seam open' returns. Bring all of these up yourself.
- **Presenting continued sales as your own release**: continuing to sell the shipped goods was the customer's decision after assessment, based on the DC unroll sampling and the pounding retest.

## 6. Debrief: if I did it again

- When packing moved to roll packing, it should have been treated as a product change and the shell seams revalidated, instead of finding bursts on the line 6 weeks after start-up.
- Sewing parameters should be chosen for the fabric, not carried over from the flat-pack style; needle size and point shape should be considered when choosing needles for a high-density fabric.
- Once the new spec's seam strength requirement came out, a small-lot trial on the roll-packing line should have come before start-up, which would have reduced both in-line rework and the risk to goods already shipped.
