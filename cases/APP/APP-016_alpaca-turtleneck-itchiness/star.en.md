---
case: "APP-016"
version: "1.0.2"
updatedAt: "2026-12-12"
---
# STAR Script: APP-016 Lightweight baby alpaca turtleneck: reducing prickle

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:APP-016).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a time you found and solved a quality problem from consumer reviews." | Market feedback analysis, stratified thinking | The rating wasn't low but prickle complaints were concentrated; stratified by style and color, the turtleneck was 81% |
| "The average metric passes, but the product still gets complaints. What do you do?" | Data insight, spec design | Average diameter was close to the 23 μm threshold; the problem was CV% and the tail of coarse fibers above 30 μm |
| "An improvement adds cost. How do you judge whether it's worth it and which measure is primary?" | DOE, cost trade-offs | A 2-factor DOE showed dehairing grade was the main effect and enzyme treatment a support, with cost up about 10–12% |

## 2. 30-second version

"A lightweight baby alpaca turtleneck had about 793 reviews and a 4.64 overall rating, but 16 reviews centered on prickle, and the return rate for prickle was about 2.9%. I tested 3 lots of incoming fiber. Average diameter was 22.1–23.4 μm, close to the threshold, but CV% was 27–29%, and fibers coarser than 30 μm were 6.2–7.8%, far above the industry best practice of 3%. After verifying with a 2-factor DOE, we chose 'enhanced secondary sorting + enzyme treatment': coarse fibers fell to 2.1%, CV% to 21%, and over 8 weeks after launch the prickle return rate fell to 1.0%. The cost was raw material and processing up about 10–12%, mainly from sorting losses, with about 8% of the fiber downgraded, plus enzyme treatment labor."

## 3. 2-minute version

### Situation
"This was a lightweight baby alpaca turtleneck with about 793 reviews and an overall rating of 4.64/5.0, and most consumers liked the warmth and feel. But 16 reviews centered on prickle: it scratches the neck as soon as you put it on, it's rougher than the brand's cashmere sweaters, and even a base layer underneath doesn't stop it. Many people returned it straight away. The return rate for prickle and hand-feel reasons was about 2.9%. In the industry, Baby Alpaca usually means alpaca fiber of 23 microns or less, with a hand close to cashmere, so this complaint clashed with the product's positioning."

### Task
"I had to find the root cause of the prickle, bring it down to an acceptable level without changing the 'lightweight baby alpaca' positioning, and lock what worked into the raw material spec and the process."

### Action
1. **Stratify the complaints first**: we put the prickle complaints for the turtleneck and crewneck styles in the same collection together, 21 in total, and split them by style and color. The turtleneck was 81% of them, but only about 35% of the collection's sales, which showed constant contact at the neck was a key trigger. Dark colors were 62% and light colors 38%, which hinted that dyeing might play a role, so we noted that as a hypothesis.
2. **Measure the fiber diameter distribution, not just the average**: we tested 3 lots of incoming fiber per IWTO-47 with an optical fiber diameter analyzer. Average diameters were 22.1, 23.4 and 22.8 μm, close to or right at the 23 μm threshold. But CV% was 27.5, 29.2 and 28.1, and coarse fibers above 30 μm were 6.2%, 7.8% and 6.8%. That coarse fraction, above the skin prickle threshold of about 30 μm, was the direct source of the prickle.
3. **Settle the root cause**: the main cause was the supplier's sorting (dehairing) not being precise enough, so coarse and guard hairs weren't fully removed. High CV% suggested fiber of different grades and sources might have been blended without a second sort. And the finished garment had no softening finish. The turtleneck design amplified exposure to the prickle, and high-temperature dyeing of dark colors might have made the surface rougher.
4. **Verify the measures with a DOE**: we designed a 2-factor DOE, fiber sorting (standard / enhanced secondary sorting) × softening finish (none / enzyme treatment / silicone softener), made 6 groups of sample fabric and cut them into turtleneck collar pieces. The goals were coarse fibers above 30 μm at 3% or less and a subjective prickle score of 2/10 or less. Enhanced sorting + enzyme: 2.1% coarse fibers, 21% CV and a blind collar rating of 1.6/10, all on target. Enhanced sorting with no finish: 2.4% coarse fibers on target, but a score of 2.8/10, missing the goal. Standard sorting + enzyme: 5.5% coarse fibers and 4.2/10, off target.
5. **Standardize and track**: we chose 'enhanced secondary sorting + enzyme treatment' and wrote it into the raw material purchasing spec and the finishing SOP. A Pareto by color and style keeps monitoring prickle complaints, and dark-color lots get a blind softness hand-feel rating before shipping."

### Result
"Over 8 weeks after the new lots launched, the prickle return rate fell from 2.9% to 1.0%. Coarse fibers above 30 μm held at 2.1% (target 3% or less), and CV% went from 28% to 21% (target 22% or less). Among new reviews, only 1 mentioned prickle, 0.3%, down from 2.0%. The DOE also made the priorities clear: sorting was the main effect and enzyme treatment a support. The cost was raw material and processing up about 10–12%, mainly from sorting losses, with about 8% of the fiber downgraded, plus the added enzyme treatment labor."

## 4. Follow-up questions and answer points

### 1. "Average diameter for the incoming fiber was around 23 μm. Why did it still itch?"
- Prickle depends on the tail of coarse fibers, not the average. CV% for the three lots was 27–29%, while typical Baby Alpaca is 24 or less, so the spread was wide.
- Coarse fibers above 30 μm were 6.2–7.8%, over the skin prickle threshold of about 30 μm. Even with a passing average diameter, a small share of coarse fibers is enough to cause clear discomfort.

### 2. "How did you prove sorting was the main cause and finishing only a support?"
- Look at the DOE comparisons: standard sorting + enzyme still had 5.5% coarse fibers and scored 4.2/10, off target. Enhanced sorting with no finish had 2.4% coarse fibers, on target, but scored 2.8/10, missing the goal of 2/10 or less.
- Only doing both hit every target: 2.1% coarse fibers and a score of 1.6/10. So sorting sets the overall direction, and enzyme treatment closes the last gap on a turtleneck that sits against the skin.

### 3. "Dark colors had more complaints. Did you confirm dyeing caused it?"
- No. Dark colors being 62% is a result of stratifying the complaints. High-temperature acid dyeing opening up the cuticle scales is only a possible mechanism, and the case didn't verify it separately.
- So the measures didn't change the dyeing process. Instead, dark-color lots get a blind hand-feel rating before shipping, and we keep running the Pareto by color.

### 4. "Why not just switch to a crewneck, or buy finer fiber?"
- The task assumed we wouldn't change the 'lightweight baby alpaca' positioning, and the turtleneck is part of this product's design.
- The turtleneck was 81% of complaints and about 35% of sales, so neck contact is an amplifier, but the root is the tail of coarse fibers in the raw material, and fixing the raw material helps the other styles too.

### 5. "Cost went up 10–12%. Was it worth it?"
- Explain where the cost comes from: sorting losses, with about 8% of the fiber downgraded, plus the added enzyme treatment labor.
- What it bought was the prickle return rate falling from 2.9% to 1.0%, and prickle feedback in new reviews falling from 2.0% to 0.3%. The case doesn't record who bore this cost, so don't fill that in yourself in an interview.

### 6. "1.0% is 8 weeks of data. How do you make sure it holds?"
- Don't present it as a long-term conclusion. Coarse-fiber share and CV% are now in the purchasing spec as incoming controls, with targets of 3% or less and 22% or less. CV% of 22% or less is an internal target, tighter than the industry's typical 24 or less.
- A Pareto by color and style keeps tracking prickle complaints, and the blind hand-feel rating on dark-color lots before shipping acts as an early warning in the process.

### 7. "16 complaints are only about 2% of reviews. Why was it worth a dedicated project?"
- The complaint pattern was very consistent, all pointing to prickle, and it led directly to returns: a prickle return rate of about 2.9%.
- It clashed with the positioning: baby alpaca's selling point is a hand close to cashmere, so prickle hurts the core selling point.

## 5. Common mistakes

- **Calling 23 μm or 3% a regulation or a customer requirement**: 23 μm or less is the industry's usual definition of Baby Alpaca, 3% or less is an industry best-practice ceiling, and CV% of 22% or less is an internal target. The case has no regulation or customer clause.
- **Only talking about average diameter**: the key in this case is CV% and the tail of coarse fibers above 30 μm. An average that's close to passing is exactly what's easy to overlook.
- **Getting the priorities backwards**: sorting is the main effect, enzyme treatment is a support, and the turtleneck design and dark dyeing are amplifying or possible factors.
- **Calling dark dyeing a confirmed root cause**: the case only says "might" and didn't verify it.
- **Talking only about results and skipping the cost**: cost up about 10–12% and about 8% of fiber downgraded both need to be said, and the results are only 8 weeks of data after launch.

## 6. Debrief: if I did it again

- The raw material spec shouldn't have listed only average diameter from the start. CV% and the share of fibers coarser than 30 μm should both be incoming acceptance items.
- For styles like turtlenecks that sit against the neck all day, a blind collar-piece prickle rating should be done in development, rather than waiting for consumer reviews to expose the problem.
- The effect of dark dyeing never got past a hypothesis. A dark vs. light comparison should be run before deciding whether to change the dyeing process.
