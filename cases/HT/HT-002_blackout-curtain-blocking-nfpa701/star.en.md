---
case: "HT-002"
version: "1.0.2"
updatedAt: "2026-12-12"
---
# STAR Script: HT-002 Full blackout curtains: coating blocking and delamination, and NFPA 701 failure

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:HT-002).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Functional home textiles involve composite materials and project entry requirements. How do you solve failures like this?" | Mechanism analysis, splitting multiple problems | Blocking and delamination and the flame-resistance failure are two root cause lines, told separately |
| "Bulk goods arrived at port and failed. How did you deal with them?" | Disposition decisions, channel and claim management | They couldn't go to the hotel, so they were post-cured, retested and moved to retail, with no flame-resistance claim |
| "A project requirement never made it into the spec. How was responsibility split?" | System gaps, splitting responsibility | Lowering the temperature was the coating mill's unapproved change; not writing flame resistance into the fabric spec was the brand's problem |

## 2. 30-second version

"A lot of full-blackout curtains for a hotel project had three problems once the first 20,000 panels reached port: the coated faces stuck together, the coating delaminated after just 3 washes, and in NFPA 701 Method 1 testing drips had an afterflame of 8.5 seconds against a project requirement of 2.0 seconds or less. There were two root causes: the coating mill had lowered the curing temperature to 135 °C, leaving the coating under-crosslinked, and the jacquard used ordinary polyester, whose molten drips fell still burning. The goods at port were returned and post-cured, and the 17,400 panels that passed retesting moved to retail with no flame-resistance claim. The hotel version was rewoven in inherently flame-resistant polyester. The new process gave 0 seconds afterflame, 18% weight loss and grade 5 anti-blocking, and the hotel project was delivered in two phases before opening. The cost was 2,600 panels scrapped and about $680,000 in actual cost, split between the coating mill and the brand by responsibility."

## 3. 2-minute version

### Situation
"The product was a three-pass foam full-blackout jacquard curtain, 100% polyester yarn-dyed jacquard at 260 GSM plus a 120 GSM coating. The order was 80,000 panels at an average FOB of $30, $2,400,000 in goods value. Of those, 30,000 were for a hotel project whose specification required an NFPA 701 test report accepted by the authority having jurisdiction (AHJ) where the hotel is located. The other 50,000 were retail, where home curtains have no federal flame-resistance requirement, and the retail version makes no flame-resistance claim. The first 20,000 hotel panels reached the Port of Los Angeles, with container temperatures of 55–60 °C, and on opening the coated faces were stuck together and the coating tore when pulled apart. After 3 washes with the customer's program it blistered and powdered, and blackout fell from 100% to 65%. In NFPA 701 Method 1 testing, drips had a mean afterflame of 8.5 seconds and weight loss was 58%, against project requirements of 2.0 seconds or less and 40% or less."

### Task
"I was coordinating the project and had three things to do: deal with the 20,000 panels at port and the work in progress at the factory and in stock; find the root causes of blocking and delamination and of the flame-resistance failure, separately; and deliver compliant product before the hotel opened."

### Action
1. **Containment**: the coating line stopped immediately, with no more production until the curing temperature was restored and verified. I counted the work in progress: 8 coating lots in stock (originally planned for the remaining 10,000 hotel panels) and 12,000 retail panels already sewn and packed, all with the 135 °C coating and none shipped. I confirmed that apart from the first shipment at port, no goods with the 135 °C coating had gone out.
2. **Find the root cause of blocking and delamination**: the self-crosslinking acrylic emulsion needs about 90 seconds at roughly 155–160 °C to crosslink fully, and the coating mill lowered it to 135 °C to run faster. Under-crosslinking left the surface tacky, so under heat and stacking pressure, two coated faces stuck as soon as they touched. Uncrosslinked hydrophilic components swelled with water in washing and the interfaces failed. The base resin's Tg of about −25 °C was chosen on purpose for drape and wasn't the root cause. Packing with coated faces folded together and no separating film was an amplifying factor.
3. **Find the root cause of the flame-resistance failure**: the jacquard used ordinary polyester, with only a small amount of additive ammonium polyphosphate mixed into the coating. Ordinary polyester melts when heated, and the molten drips fall still burning. Additive flame retardants have limited effect on polyester, and some grades dissolve easily in water and wash out. The system cause was that the flame-resistance requirement was only in the project contract and never became part of the fabric spec, and sampling only tested blackout and hand.
4. **Disposition**: the fabric of the goods at port wasn't flame resistant, so it couldn't be used for the hotel. The lab showed that post-curing (155 °C, 2 minutes) brought anti-blocking to grade 4 with no delamination after 5 washes. The goods were returned to the factory (freight about $42,000), and 2,600 panels that had been pulled apart or had pressure marks or uneven gloss were scrapped. The other 17,400 had their packaging removed and were laid flat in a single layer through a mesh-belt hot-air oven to post-cure them, with each 1,000 panels forming a retest lot and 5 panels retested for anti-blocking and laundering. After passing they moved to retail, with hangtags and packaging changed to match. The 12,000 retail panels were post-cured and retested the same way before shipping. The coated fabric in stock was post-cured in rolls at 158 °C for 90 seconds or more, retested roll by roll, and moved to retail fabric after passing.
5. **Correct it**: curing went back to 158 ± 3 °C with a dwell of 90 seconds or more, and line speed and temperature were written into the machine recipe. The outermost topcoat changed to a formula with a Tg of about +10 °C plus an anti-blocking additive, and separating film went between coated faces. The hotel version changed both warp and weft to inherently flame-resistant polyester, and the coating to a compatible halogen-free FR formula, with re-sourcing, weaving, coating and testing taking about 10 weeks. After talking it through, the project agreed to install in two phases.
6. **Standardize**: SOP-QA-HT-035 was issued, making curing temperature and time controlled parameters. A packaged-aging anti-blocking test is done before shipment, and cartons are packed only after a pass. At the start of contract projects, requirements such as NFPA 701 are translated into the fabric spec and test plan, with the first round of testing done before Gate 2."

### Result
"The new process gave grade 5 anti-blocking, 100% blackout after 5 washes with no blistering or delamination, and in NFPA 701 Method 1 a mean drip afterflame of 0 seconds (the drips self-extinguish) and a mean weight loss of 18%, still passing after the standard cleaning procedure. The 30,000 hotel panels were delivered on the new process, the new-process curtains arrived 12 weeks before opening, and the project passed acceptance. After the retail version launched, the verified return rate for all quality reasons was 0.8%, with coating-related returns at 0.5%, counting all 50,000 retail panels: 29,400 were post-cured finished panels and 20,600 were made from post-cured fabric in stock and the new coating process. The cost needs stating clearly too: 2,600 panels scrapped from the port shipment; the hotel project needed reweaving, so it could only install in two phases; and an actual cost of about $680,000. Of that, the $160,000 for return shipping, post-curing, scrap and retesting was borne by the coating mill, which lowered the temperature without approval, and the $520,000 for reweaving and delay compensation on the hotel project was borne by the brand itself, because we hadn't written the flame-resistance requirement into the fabric spec."

## 4. Follow-up questions and answer points

### 1. "The 20,000 panels stopped sticking after post-curing. Why couldn't they still go to the hotel?"
- Post-curing only fixes under-crosslinking, not flame resistance. The fabric is ordinary polyester, and burning drips come from the fiber itself, which a coating process can't change.
- So these goods could only move to retail, with an explicit decision to make no flame-resistance claim of any kind, and hangtags and packaging changed to match, to avoid misleading anyone.

### 2. "Was the blocking caused by a resin Tg that's too low? Wouldn't raising the Tg fix it?"
- The base Tg of about −25 °C was chosen on purpose for drape. It's rubbery at room temperature, and that's fine in itself.
- The real problem was under-crosslinking leaving the surface tacky, so under heat and stacking pressure the polymer chains interdiffused and stuck. Anti-blocking comes from full crosslinking, a topcoat and anti-blocking additives. Only the outermost topcoat used a formula with a Tg of about +10 °C, and the middle foam layer stays soft.

### 3. "How do you post-cure finished panels? Wouldn't it damage the thread and woven labels?"
- This style is a rod-pocket panel with no plastic hooks or grommets, but finished panels can't go on a continuous tenter curing range. So the packaging was removed and the panels laid flat in a single layer on a mesh-belt hot-air oven, with air at 155 °C and a 2-minute dwell.
- Each shift, temperature-indicating paper on both sides and the middle of the belt confirmed a fabric temperature of 150 °C or more. Thread, woven labels and hangtag strings were first trialed on 20 panels, confirming no deformation or discoloration before the full run.
- Each 1,000 panels formed a retest lot, and 5 panels were retested for anti-blocking (70 °C / 48 h, 5 kg load) and after 5 washes. Every lot passed.

### 4. "Why does inherently flame-resistant polyester pass? Don't the drips still happen?"
- The drips still happen, but they self-extinguish: when burning, the molten polymer shrinks away from the flame and the drips no longer keep burning, which is why afterflame fell from 8.5 seconds to 0.
- The coating also changed to a compatible halogen-free FR formula, and we confirmed it doesn't reduce overall flame performance. It still passed after cleaning, which is what supports the statement that it stays flame resistant after cleaning.

### 5. "Why NFPA 701 Method 1 and not Method 2?"
- This product has an acrylic foam coating and an areal density of 700 g/m² or less, so under the standard Method 1 applies.
- A vinyl (PVC)-coated blackout lining, or a lined curtain using such a lining, would need Method 2. The method choice was confirmed with the lab and the AHJ in advance.

### 6. "Why did the brand bear the $520,000 itself, instead of putting it all on the coating mill?"
- The coating mill used ordinary polyester per the spec, and the spec itself had no flame-resistance requirement. That requirement was only in the project contract and never became part of the fabric spec, which was a gap in how we set up the project.
- The coating mill's responsibility was lowering the curing temperature without approval, so it bore the $160,000 for return shipping, post-curing, scrap and retesting. The two amounts are split by responsibility, and you shouldn't lump them together.

### 7. "Did you get NFPA 701 certification?"
- No. What we got was a test report from an ISO/IEC 17025 lab. The project required a test report accepted by the AHJ, not an NFPA "certification".
- RSL and Prop 65 screening followed the customer RSL, and TCEP, TDCPP, DecaBDE and the rest were not detected. After the switch to a halogen-free FR formula, that has to hold too.

## 5. Common mistakes

- **Calling NFPA 701 a legal requirement for all curtains**: in this case it's a hotel project specification, with a test report accepted by the AHJ. Retail home curtains have no federal flame-resistance requirement, and the retail version makes no flame-resistance claim.
- **Calling the test report a certification**: an NFPA 701 report is a test report, not NFPA certification.
- **Blaming the blocking on a low Tg**: the root cause was under-crosslinking from the lowered curing temperature. The low Tg was a deliberate design choice, not the root cause.
- **Saying inherently flame-resistant polyester "doesn't drip"**: the drips still happen, they just self-extinguish.
- **Putting all $680,000 on the coating mill**: the coating mill bore $160,000 and the brand bore $520,000, because the flame-resistance requirement wasn't in the fabric spec.
- **Talking only about the new process results, not the disposition and cost**: 2,600 panels scrapped, the goods at port moved to retail, and the hotel installed in two phases. Bring all of these up yourself.

## 6. Debrief: if I did it again

- Writing the flame-resistance requirement only into the project contract and not the fabric spec was our own system gap, and it cost $520,000. Admit it yourself in the debrief.
- Sampling only tested blackout and hand, and weathering, laundering and flame resistance didn't appear in the first round of testing at all. We now require the first round before Gate 2, and it should have been that way from project start.
- Curing temperature and time weren't controlled parameters then, so nothing stopped the coating mill from lowering the temperature to run faster. If a packaged-aging anti-blocking test before shipment had existed earlier, the problem would have shown up before packing, not after reaching port.
