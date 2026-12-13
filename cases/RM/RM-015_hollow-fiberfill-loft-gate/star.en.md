---
case: "RM-015"
version: "1.0.0"
updatedAt: "2026-12-12"
---
# STAR Script: RM-015 Low loft retention of hollow polyester fill fiber from a new supplier, caught before production

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:RM-015).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "You're bringing in a new supplier whose spec sheet matches the old one. What else do you do?" | Supplier introduction, gates | Matching outgoing properties doesn't mean matching performance in use, so the gate tests loft retention by the customer's method |
| "Tell me about a time you found a process root cause. How did you verify it?" | Root cause analysis, experimental design | An on-site audit found a difference in setting temperature, then a single-factor temperature gradient |
| "How do you handle a 'conditional pass'? How do you keep the conditions under control?" | Risk control, locking it in | Process parameters written into the process sheet, a retest of the first lot, and incoming screening plus periodic performance tests |

## 2. 30-second version

"For a down-alternative comforter, we brought in a second hollow polyester fiber supplier, B, whose spec sheet matched current supplier A on denier, length and hollowness. By the customer's method of cyclic compression plus laundering, A's loft retention was 90%, and B's submitted lot only 72%, against a customer requirement of 85%. An on-site audit found B's relaxation heat setting ran at only 130 °C, against A's 170 °C. I had B run a gradient at 130, 150 and 170 °C from the same spinning lot, changing only the setting temperature, and all three measures rose with temperature. 3 trial lots at 170 °C averaged 91%, and the fiber passed the gate conditionally. The cost was B's introduction slipping about 5 weeks, and the saving narrowing from about $0.12 to about $0.07 per kilogram."

## 3. 2-minute version

### Situation
"This was a down-alternative comforter for the home private label of a large US retail chain, about 40,000 comforters at about 1.1 kg of fill each, about 44 t of fiber a year, filled with 7D hollow 3D-crimped polyester staple, 64 mm, silicone finished. Current fiber supplier A was close to full capacity, so Purchasing brought in fiber supplier B as a second source, with cost a secondary consideration; it quoted about $0.12 per kilogram less. Under the customer's rules, a change of fill supplier counts as a new material and has to pass the gate before bulk use. The customer's fill spec (a customer requirement, not a legal one) is loft retention ≥ 85%: the fiber under test is made into a 50 × 50 cm test mini-comforter with 250 g of fill, conditioned per ASTM D1776, its initial center height measured under a 300 g light plate, then compressed for 5,000 cycles at 70%, washed and dried 3 times per the care label procedure, and its height measured again. A's fiber gave 90%, and B's submitted lot only 72%, with the mini-comforters visibly thinner and boardy."

### Task
"I had to decide before comforter bulk whether B could be introduced, and if so, find the process conditions that got it to 85% consistently and keep those conditions under control."

### Action
1. **On-site audit to find the difference**: B's relaxation heat setting was at 130 °C against A's 170 °C, which B did to save energy and raise line speed. Both suppliers apply silicone before heat setting and rely on the setting heat to crosslink it.
2. **Comparative measurements**: crimp count (referencing ASTM D3937, crimps within 25 mm, mean of 20 fibers) was 7.6 for A and 4.8 for B; B's silicone content was 0.32% before washing and 0.12% after 3 washes, against 0.27% after washing for A. That fits the mechanism: with too low a setting temperature, crimp doesn't fully form and set, and the silicone doesn't fully crosslink and washes off.
3. **Single-factor gradient verification**: B used the same spinning lot and the same silicone add-on, changing only the setting temperature, with 3 test mini-comforters per group. 130 °C: crimp 4.8, silicone after washing 0.12%, retention 72%, matching the submitted lot; 150 °C: 6.4, 0.20%, 81%; 170 °C: 7.4, 0.27%, 88%.
4. **Check side effects**: fiber whiteness and single-fiber breaking force after setting at 170 °C were retested by B's outgoing methods, with breaking force also checked by a third-party lab designated by the customer, and showed no clear difference from the 130 °C sample.
5. **Gate decision**: a conditional pass, the condition being setting at 170 °C, written into a process sheet confirmed by both parties. 3 trial lots under this condition gave 89–92% retention, averaging 91%. B's first bulk lot has to pass a retest on arrival before it's used in comforter production, and until then production continues on A's fiber, covering about the first 2 comforter deliveries.
6. **Lock it in**: the purchase spec adds crimp count ≥ 7.0 per 25 mm and silicone content after 3 washes ≥ 0.25% as incoming inspection items on every lot; because these two are only screens, B's fiber also gets a loft retention test on every 5th incoming lot (about 4 t per lot) and at least once a quarter. Introducing a new fill supplier now requires a cyclic compression plus laundering test, and setting temperature, silicone type and add-on are listed as key process parameters whose changes must be notified and retested."

### Result
"B's loft retention went from 72% on the submitted lot to an average of 91% across 3 trial lots, above the customer's 85% requirement, and it passed the gate conditionally; until B's first bulk lot passes its retest, comforter production continues on A's fiber. The cost was trial production and testing delaying B's introduction by about 5 weeks, and B's energy use rising with the higher setting temperature, narrowing its price advantage from about $0.12 to about $0.07 per kilogram. The gain on the system side: fill introduction no longer looks only at outgoing properties like denier and length, it requires a performance-in-use test, and changes to key process parameters must be notified and retested."

## 4. Follow-up questions and answer points

### 1. "Denier, length and hollowness on the spec sheet were all the same. Why still put it through a gate?"
- It's the customer's rule: a change of fill supplier counts as a new material and has to pass the gate.
- This case shows exactly why matching outgoing properties doesn't mean matching performance in use: B's problem was in the relaxation heat setting temperature, which you can't see in the outgoing properties.
- So when locking it in, we required a loft retention test with cyclic compression plus laundering for any new fill supplier.

### 2. "Was it insufficient crimp or silicone washing off? Which was the main cause?"
- This trial can't separate them. Raising the setting temperature affects crimp setting and silicone crosslinking at the same time, and the gradient trial can only establish the temperature window.
- What I can say is that crimp count, silicone content after washing and loft retention rose together with temperature, and the 130 °C group matched the submitted lot.
- Don't force a main cause just to make the story sound good.

### 3. "Why not just drop B and keep using only A?"
- The main reason for bringing in B was that A was close to full capacity, with cost a secondary consideration. Dropping B doesn't solve the capacity problem.
- But until B's first bulk lot passes its retest, comforter production continues on A's fiber, covering about the first 2 deliveries, so that rushing the introduction doesn't carry risk into bulk.

### 4. "What side effects does a higher setting temperature have?"
- On quality: whiteness and single-fiber breaking force showed no clear difference from the 130 °C sample, with breaking force checked by a third-party lab designated by the customer.
- On cost: B's energy use rises, and its price advantage narrows from about $0.12 to about $0.07 per kilogram. Bring this up yourself; don't just say "quality was fine".

### 5. "Incoming inspection only tests crimp count and silicone content. Can that stand in for loft retention?"
- Not completely. The two limits were set by interpolating the gradient table (85% retention corresponds to a crimp count of about 7.0) and from the measured range of the 3 trial lots at 170 °C, and they serve only as screens.
- Because the contributions of crimp and silicone can't be separated, periodic performance tests were added: B's fiber gets a loft retention test on every 5th incoming lot and at least once a quarter.

### 6. "Only 3 test mini-comforters per temperature. Is that enough to draw a conclusion?"
- Enough to judge the trend and temperature window: the three temperatures were clearly apart, and 150 °C was still below 85%.
- But it isn't used as the basis for releasing bulk: the gate condition is 3 trial lots at 170 °C meeting the requirement, and B's first bulk lot still has to pass a retest by the same method on arrival.

## 5. Common mistakes

- **Calling the customer spec a legal requirement**: loft retention ≥ 85% and "a change of supplier counts as a new material" are both customer rules, not regulations.
- **Forcing a main and secondary cause**: the case says explicitly that the contributions of crimp setting and silicone crosslinking can't be separated, and only the temperature window can be established. Don't say "crimp was the main cause and silicone secondary".
- **Calling cost savings the main purpose of the introduction**: B was brought in mainly because A was close to full capacity, with cost a secondary consideration.
- **Turning "conditional pass" into "passed outright"**: the conditions are setting at 170 °C written into the process sheet, plus the first bulk lot passing its retest.
- **Talking only about results, not the cost**: introduction about 5 weeks late and the saving narrowing from about $0.12 to about $0.07/kg. Bring all of these up yourself.

## 6. Debrief: if I did it again

- When introducing a second supplier, key process parameters like setting temperature, silicone type and add-on should have been in the audit and sample requirements from the start, rather than going on site to find differences after loft retention failed.
- If the sample submission had required cyclic compression plus laundering performance data, B might have found the problem itself before submitting, shortening the delay to the introduction.
