---
case: "HT-003"
version: "1.0.3"
updatedAt: "2026-12-12"
---
# STAR Script: HT-003 Zero-twist bath towels: lint shedding and loss of absorbency

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:HT-003).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a quality problem that only showed up after launch. How did you handle it?" | Post-launch incidents, 8D closure, disposition and cost | Ran a remediation trial before deciding disposition, and state clearly the 90,000 downgraded and the loss of about $1.3M |
| "Two symptoms showed up at once. How did you separate their root causes?" | Root cause analysis, controlled tests | Lint came from short fiber in the raw cotton and the ground weave, loss of absorbency from amino silicone, each proven with a controlled test |
| "A supplier exploited a gap in the spec. How did you find it and prevent it?" | Spec management, incoming control | The spec only named the fiber, with no measurable indicators; added short-fiber content and other indicators plus incoming yarn testing |

## 2. 30-second version

"100,000 650 GSM zero-twist bath towels: 6 weeks after the first 10,000 launched, the quality return rate was 6.8%, against a category norm of about 1%. The lab measured 2.85% lint loss over 3 launderings, against a customer requirement of 0.80% or less, and absorbency time after washing of 15.8 seconds, against 3.0 seconds or less. I first ran an industrial prewash remediation trial on 300 pieces. Absorbency recovered, but after 3 more washes lint loss was still 1.4%, which showed the problem was in the fiber itself, so the 90,000 in stock could only be downgraded. The root causes were the spinning mill blending in ordinary fine cotton and comber noil, taking short-fiber content to 18.5%, plus a low ground pick density, and the finishing mill using excess amino silicone. After correction, the replacement had 0.32% lint loss, absorbency of 1.0–1.5 seconds after 5 washes, and a quality return rate of 0.7%. The cost was about $1.3M in actual cost, the replacement cut to 60,000 pieces, and the last lot reaching port about 14 weeks after the replacement was confirmed."

## 3. 2-minute version

### Situation
"The product was a 650 GSM 100% cotton zero-twist bath towel for the home channel, sold to US department stores and e-commerce. The order was 100,000 pieces at $18 FOB, $1,800,000 in goods value. The zero-twist process plies and twists cotton with water-soluble PVA fiber, then dissolves the PVA in hot water at about 95 °C during dyeing and finishing, which leaves the loops lofty. 6 weeks after the first 10,000 launched, one-star ratings were 14.5% of the style's reviews, and the physically verified quality return rate was 6.8%. Consumers said they were covered in fluff after drying off, the washing machine filter clogged, and the towels stopped absorbing after a few washes. The lab, using the customer method, measured cumulative lint loss of 2.85% over 3 launderings against 0.80% or less; AATCC 79 absorbency time after 3 washes went from 1.2 seconds to 15.8 seconds against 3.0 seconds or less; and loop pull-out force was only 55 cN against 120 cN or more. At that point there were still 90,000 pieces in the US warehouse."

### Task
"I had three questions to answer: could the 90,000 in stock be remediated; what were the separate root causes of the lint and the loss of absorbency; and how should the spec and process change to get the replacement delivered, with the loss landing on whoever was responsible."

### Action
1. **Containment**: the remaining 90,000 pieces in the US warehouse were frozen, and the factory paused weaving and dyeing and finishing.
2. **Try remediation first, then decide disposition**: 300 pieces were given 3 industrial prewashes at a US laundry service (60 °C, strongly alkaline detergent plus nonionic surfactant, double dose, relaxed low-temperature drying) to remove softener and loose fibers. On retest, absorbency recovered to 1.6 seconds, but after 3 more launderings per AATCC 135, lint loss was still 1.4%. Prewashing only removes loose surface fibers, and the short fibers keep shedding in use, so I recommended the customer reject and downgrade rather than release after prewashing.
3. **Root cause of the lint**: the original PO only said "100% combed long-staple cotton", and to cut cost the spinning mill blended in about 30% ordinary fine cotton and comber noil, taking short-fiber content (< 12.7 mm) to 18.5%, where qualified combed long-staple yarn is usually 8% or less. Zero-twist loops have no twist holding them, so once the PVA dissolves, short fibers are barely held. 50 m each was woven on the same loom from two slivers: 18.5% short fiber gave 2.7% lint loss, and 7% short fiber gave 0.6%. On top of that, the ground pick density was 6% below the PP sample, so the loop roots were poorly anchored.
4. **Root cause of the absorbency loss**: to mask a harsh hand, the finishing mill added a high dose of amino silicone, which forms a hydrophobic layer on the loop surface. New towels absorbed normally because wetting agent was still left on the surface. Home laundering washes off the wetting agent, and the heat of tumble drying then progressively exposes the hydrophobic layer. In a separation test with 5 pieces per group, unprewashed samples washed 3 times absorbed in 9.6 s line-dried and 15.8 s tumble-dried, and prewashed samples absorbed in 1.6 s dried at low temperature and 2.9 s tumble-dried. The washing condition was the main factor, and tumble-drying heat an amplifier.
5. **Correct it**: measurable indicators went into the yarn spec: mean length of 33 mm or more, short-fiber content of 8% or less, micronaire 3.5–4.2, with HVI/AFIS data on every lot of incoming yarn, and raw cotton must carry tier-by-tier traceability documents for UFLPA review. Ground pick density went back to the PP sample value, with loop pull-out force of 120 cN or more as a release condition. Two hot-water overflow rinses were added after PVA dissolution, with relaxed drying through a dryer with lint filters to remove loose fibers. The softener changed to a hydrophilic polyether-modified silicone, with an upper dosage limit set by "absorbency 3 s or less after 5 washes". I deliberately didn't use cellulase bio-polishing, because the enzyme weakens zero-twist fibers and generates more debris as it hydrolyzes them.
6. **Standardize**: the "Lint and Absorbency Control SOP for Zero-Twist Towels" was issued, making raw cotton short-fiber content, ground pick density and softener dosage controlled parameters. Pre-production and every lot release test lint loss after washing, absorbency after washing and loop pull-out force. Packaging advises washing separately before first use and not using fabric softener."

### Result
"After correction, lint loss was 0.32%, absorbency after 5 washes was 1.0–1.5 seconds, and loop pull-out force was 138 cN. The 60,000-piece replacement shipped in 4 lots, and 12 weeks after launch, one-star ratings had fallen to 2.1% of reviews, lint-related reviews were 1.2%, and the verified quality return rate was 0.7%. The cost needs stating clearly too: the customer rejected 90,000 pieces, and liquidating them with labels removed recovered only about 25%. The replacement went from 100,000 to 60,000 pieces, and the first lot reached port about 11 weeks after the order was confirmed and the last about 14 weeks. The actual cost loss was about $1.3M (including returns of sold goods; the downgrade and sold-goods returns at FOB, the rest actual spend): $1,215,000 for the US warehouse downgrade after the roughly 25% recovery, $12,240 for about 680 quality returns of sold goods, $6,800 for return handling, $52,960 for quarantine storage, label removal and liquidation logistics, and $13,000 for the prewash remediation trial and third-party testing. Under the contract, the spinning mill, which breached the yarn spec, bore 65%, and the finishing mill, which used silicone beyond the process sheet, bore 35%."

## 4. Follow-up questions and answer points

### 1. "Absorbency recovered after prewashing. Why not release after prewashing?"
- Prewashing only fixed absorbency: it recovered to 1.6 seconds, but after 3 more launderings per AATCC 135, lint loss was still 1.4%, above the 0.80% requirement.
- The lint comes from the fiber itself, and short fibers keep shedding in use, which prewashing can't remove.
- The industrial prewash conditions (60 °C, strong alkali, double dose) also aren't how consumers use the product. All it proves is that the hydrophobicity came from the silicone.

### 2. "How did you prove the lint came from the raw cotton, not weaving or finishing?"
- By controlling variables: 50 m each was woven on the same loom from two slivers, and 18.5% short fiber gave 2.7% lint loss while 7% short fiber gave 0.6%.
- The blending itself was confirmed from the spinning mill's raw cotton purchase records and the AFIS length distribution, not by guessing.
- The 6% low ground pick density was a problem at the same time, so the correction changed both: the raw cotton indicators and the ground pick density.

### 3. "New towels absorbed in 1.2 seconds. Why did it become 15.8 seconds after a few washes?"
- When the goods left the factory, wetting agent left on the loop surface masked the amino silicone's hydrophobicity. Home laundering washes off the wetting agent first, and the heat of tumble drying then exposes the hydrophobic layer.
- In the separation test, unprewashed samples absorbed in 9.6 s line-dried and 15.8 s tumble-dried, and prewashed samples in 1.6 s dried at low temperature and 2.9 s tumble-dried. The washing condition was the main factor and tumble-drying heat an amplifier.
- So testing only initial absorbency before production was a gap, and release now tests absorbency after washing.

### 4. "Why not use cellulase bio-polishing to remove the fluff?"
- The fibers in zero-twist loops already have no twist protecting them, and the enzyme would weaken them further.
- The enzyme also generates more debris as it hydrolyzes, which would make shedding worse.
- What we used instead was physical: two hot-water overflow rinses after PVA dissolution, plus relaxed drying with lint filters.

### 5. "On a $1.3M loss, why would the spinning mill accept 65%?"
- The original PO's yarn spec said "100% combed long-staple cotton", and the spinning mill breached it by blending in about 30% ordinary fine cotton and comber noil, with the raw cotton purchase records and AFIS length distribution as evidence.
- The finishing mill used amino silicone above the process sheet dosage and bore 35%.
- What I report is the actual cost basis, including returns of sold goods, with the downgrade and sold-goods returns at FOB and the rest actual spend. The case doesn't record whether recovery has been received, so don't call it "zero net loss".

### 6. "The lint test is destructive and slow. How do you release the replacement?"
- The 60,000-piece replacement shipped in 4 lots, each tested for absorbency and loop pull-out force. Lint loss is sampled at 3 pieces per lot, not lab testing of every towel.
- Loop pull-out force of 120 cN or more is a release condition because it reflects loop root anchoring fairly quickly.

### 7. "With the replacement on different raw cotton, what compliance issue did you also watch?"
- The long-staple cotton for the replacement was US-grown, and the spinning mill provided tier-by-tier traceability documents per lot, such as raw cotton contracts, gin records and bills of lading, for UFLPA review.
- From now on every raw cotton lot has to carry the same documents, and cotton without them can't go into production.

## 5. Common mistakes

- **Getting the test methods wrong**: lint loss is a customer method (laundered under AATCC 135 conditions and weighed after ASTM D1776 conditioning). Neither ASTM D5433 nor ASTM D1375 is a towel lint or loop pull-out method, so don't cite them.
- **Calling customer requirements standard limits**: 0.80% or less lint, 3.0 seconds or less absorbency and 120 cN or more pull-out force are all customer requirements, and AATCC 79 and AATCC 135 are only methods. UFLPA is the legal requirement, and the category norm of about 1% returns is only a reference.
- **Merging the two root causes into one**: the lint came from short fiber in the raw cotton (2.7% against 0.6% on the same loom), and the 6% low ground pick density was there too, so both changed. The loss of absorbency came from amino silicone, with tumble drying only an amplifier.
- **Treating the prewash as the solution**: the prewash only proved where the absorbency problem came from. Lint still failed, which is why the goods were downgraded.
- **Talking only about results and skipping the cost**: 90,000 downgraded, about $1.3M in losses, the replacement cut to 60,000, and the last lot reaching port about 14 weeks after the replacement was confirmed. Bring all of these up yourself.
- **Overstating the scope**: this style only goes to the home channel, and the hotel channel would need separate verification under industrial laundering.

## 6. Debrief: if I did it again

- The yarn spec named only the fiber, with no measurable indicators like length and short-fiber content, and incoming yarn wasn't tested. That's a system gap, and you can't blame only the spinning mill.
- Softener type and dosage weren't controlled parameters from the start, which is why the finishing mill could add as much as it liked to change the hand.
- Pre-production only tested initial absorbency, not absorbency and lint loss after washing, which is why the problem dragged on until consumers found it after launch. Release on after-wash performance should have been there at PP stage.
