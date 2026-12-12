---
case: "HT-021"
version: "1.0.2"
updatedAt: "2026-12-12"
---
# STAR Script: HT-021 Shower curtain grommets substituted with nickel-plated steel fail salt spray

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:HT-021).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "A supplier quietly changed material. How did you find it and trace it?" | Traceability, change management | Magnet + XRF confirmed the material, and grommet lots plus issue records pinned down the affected curtains |
| "How do you decide between reworking and scrapping nonconforming goods?" | Disposition decisions, cost awareness | Trialed 200 pcs first to see the rework damage rate, then compared with scrapping whole pieces |
| "A performance claim on the package was at stake. How do you see the compliance risk?" | Compliance awareness | 24 h salt spray is a customer spec; under FTC Act §5 the "rustproof" claim needs a basis on file |

## 2. 30-second version

"On an order of 36,000 polyester shower curtains, the package was printed with 'rustproof grommets'. The customer spec required set grommets to show no base-metal corrosion after 24 h of salt spray, but on production lot 3, red rust appeared at the flange after 4 h, and the grommets were attracted by a magnet. Using a magnet and XRF, I found grommet lots C and D were nickel-plated steel, substituted without approval by the hardware supplier when it ran short of brass strip, while the COA still said brass. Grommet issue records pinned down the 6,000 pcs fitted with steel grommets, and after a trial we decided to reset brass grommets in the original holes, and the 144,000 sets of unused steel grommets were returned for replacement. The replacement brass grommets only showed a little verdigris after 72 h of salt spray. The cost was a loss of about $10,496, 180 pcs cut and scrapped and short-shipped with the customer's agreement, and the whole order shipped about 2 weeks late."

## 3. 2-minute version

### Situation
"The product was a 72 × 72 in polyester shower curtain with 12 metal grommets each, an order of 36,000 pcs at FOB $4.2, value $151,200. The order specified nickel-plated brass grommets, and the package was printed with 'rustproof grommets'. The customer spec required grommets set in the curtain to show no base-metal corrosion after 24 h of ASTM B117 neutral salt spray. That's a customer requirement, not a legal one, and the 'rustproof' claim rests on it. The customer required every production lot to go to a third-party lab before shipment. Production lots 1 and 2 passed, but on lot 3 red rust appeared at the flange after only 4 h, and when the lab tried a magnet, the grommets were attracted. By then the curtain factory had produced 24,000 pcs, of which 12,000 had shipped."

### Task
"I had to find why the grommets rusted, determine which curtains and grommets were affected and whether shipped goods were at risk, decide how to disposition goods in stock, and stop trim materials from being quietly substituted again."

### Action
1. **Isolate first**: grommet setting was suspended; the remaining 36,000 sets of lot C and 108,000 sets of lot D, 144,000 sets in total, were quarantined and returned to the hardware supplier for replacement.
2. **Confirm material and trace by lot**: the hardware supplier delivered in 4 lots of 108,000 sets each. XRF on 5 from each lot showed lots A and B were about 65/35 copper-zinc alloy and not magnetic, while lots C and D were iron base with about 3 µm nickel plating and magnetic. By grommet issue records, lot C was fitted on 6,000 curtains and lot D was never used; the 12,000 pcs already shipped all came from lots A and B. To rule out mixing at line changeovers, the 6,000 lot A and B curtains in stock were rechecked one by one with a magnet, and no steel grommets were found.
3. **Verify the mechanism**: a salt spray comparison on 5 pieces each showed set lot A brass grommets only got a little verdigris at the flange after 72 h; set lot C steel grommets showed red rust at 4 h; and unset lot C grommets showed red rust at 16 h. So the root cause was the base metal changing to steel, and plating cracks at the flange during setting brought corrosion forward. The hardware supplier's material issue records also showed lots C and D were made from cold-rolled steel strip.
4. **Disposition the 6,000 pcs fitted with steel grommets**: scrapping the whole pieces would lose $25,200 of goods value, while replacing the grommets costs about $0.9 per piece. We trialed 200 pcs first: the flange was cut open with a grommet removal cutter, the steel grommet taken out, and a same-size brass grommet set in the original hole. Pull-out passed, but on 6 pcs (3%) the fabric and interlining at the hole edge were cut. Based on that, we decided to rework: 5,820 pcs were reset, sample-tested, repacked and released, and 180 cut pieces were scrapped and short-shipped with the customer's agreement.
5. **Correction and standardization**: incoming inspection checks 20 grommets per carton with a magnet and 5 per lot by XRF, issuing only when the material matches the order. Material or source changes at the hardware supplier need a written request in advance and customer approval, and the COA carries the material certificate of that lot. After setting, each grommet lot gets a 24 h salt spray first-article test before bulk setting. The trim specification states base metal and plating requirements, the PFMEA added 'wrong grommet material', and products with a 'rustproof' claim file the material and salt spray results with each production lot under FTC Act §5."

### Result
"Reworked lots were sampled lot by lot: grommet pull-out passed, there was no base-metal corrosion after 24 h of salt spray, and extended to 72 h a little verdigris appeared at the flange, the same as lot A. The 3 lots of replacement brass grommets from the hardware supplier all passed magnet and XRF incoming checks, and the remaining 12,000 pcs passed pre-shipment salt spray. The 18,000 pcs from lots A and B, including the 12,000 already shipped, weren't affected. The cost needs to be clear too: a loss of about $10,496 (actual cost, goods at FOB), made up of grommet replacement labor $5,400, 180 pcs scrapped $756, 72,000 sets of replacement brass grommets $1,440, testing and tracing $1,600, and repacking and overtime $1,300. Removal, resetting and retesting took about 2.5 weeks, running in parallel with waiting for the hardware supplier's replacement brass grommets (about 10 days). Once the grommets arrived, the 12,000 pcs took about 2.5 weeks to produce, and with final inspection and booking the whole order shipped about 5 weeks after the problem was found, against an original plan of about 3 weeks, so about 2 weeks late, with 180 pcs short-shipped. The hardware supplier substituted material without approval and issued an untrue COA, so under the trim supply agreement it bears removal and resetting labor, scrap, replacement grommets and repacking overtime; testing and tracing were borne by the curtain factory itself, because its incoming inspection only checked appearance and dimensions."

## 4. Follow-up questions and answer points

### 1. "Replacing grommets damages the fabric. Why not just scrap them?"
- Both options were compared: scrapping whole pieces loses $25,200 of goods value, while replacing grommets costs about $0.9 per piece.
- But replacement carries a damage risk, so we trialed 200 pcs first to see the real damage rate: 6 pcs (3%) were cut at the hole edge, and the rest passed pull-out. The damage rate was acceptable, so we decided to rework.
- In the end 5,820 pcs were reworked and released and 180 scrapped, the same proportion as the trial.

### 2. "The 12,000 pcs already shipped. On what basis do you say they're fine?"
- By grommet issue records, all shipped goods came from lots A and B, which XRF showed are copper-zinc alloy and not magnetic.
- Set lot A grommets only got a little verdigris at the flange after 72 h of salt spray, far beyond the 24 h requirement.
- To rule out mixing at line changeovers, the 6,000 lot A and B curtains in stock were rechecked one by one with a magnet, and no steel grommets were found.

### 3. "How do you know it was the material and not setting crushing the plating?"
- The control groups show it: both set in curtains, brass grommets only got a little verdigris at 72 h while steel grommets showed red rust at 4 h, so the difference comes from the base metal.
- On mechanism, nickel has a higher potential than steel, so where the plating has pores or cracks, the exposed steel becomes the anode and corrodes in a concentrated way into red rust; brass has no iron and doesn't form red rust.
- Setting is an accelerating factor: unset lot C steel grommets showed red rust at 16 h and set ones at 4 h, showing that plating cracks at the flange bring corrosion forward, but only because the base metal was already steel.

### 4. "The COA said brass. Why didn't you catch it?"
- The curtain factory's incoming inspection only checked grommet appearance, dimensions and quantity, not material; nickel-plated steel looks the same as nickel-plated brass, so you can't catch it by appearance.
- That was a system gap in the curtain factory's incoming inspection, which is why testing and tracing costs were borne by the curtain factory. Now 20 per carton are magnet-checked and 5 per lot go to XRF, rather than relying on the COA alone.

### 5. "How does the 'rustproof grommets' claim look from a regulatory angle?"
- No base-metal corrosion after 24 h of salt spray is a customer spec, not a legal requirement; ASTM B117 is the test method.
- At the regulatory level it's FTC Act §5: an objective performance claim needs a reasonable basis in advance. With 'rustproof' printed on the package, the basis for the claim is the material and salt spray results, so these are now required to be filed with each production lot.

### 6. "Why was the problem only found before shipment, with 6,000 pcs already fitted?"
- The customer's salt spray test was only done before shipment. Production lots 1 and 2 used brass grommets and passed, and lot C was only used on production lot 3.
- The corrective actions added a 24 h salt spray first-article test after setting each grommet lot, before bulk setting, so the problem would surface at first article.

### 7. "Whose loss is the $10,496?"
- It's actual cost, with goods at FOB; the 144,000 returned sets of steel grommets were replaced by the hardware supplier and aren't counted as loss.
- Under the trim supply agreement, the hardware supplier bears removal and resetting labor, scrap, replacement grommets and repacking overtime; testing and tracing costs are borne by the curtain factory.

## 5. Common mistakes

- **Calling 24 h salt spray a regulatory requirement**: it's a customer spec; at the regulatory level, FTC Act §5 only requires a reasonable basis for the "rustproof" claim, and ASTM B117 is a test method, not a regulation.
- **Reversing main and contributing causes**: the root cause is the base metal being changed to nickel-plated steel; plating cracks at the flange during setting only brought corrosion forward (16 h unset, 4 h set), and aren't the root cause.
- **Confusing production lots and grommet lots**: production lot 3 is the curtain lot where the problem was found, and the affected scope should be described by grommet lots C and D and the issue records: lot C was fitted on 6,000 pcs, and lot D was never used.
- **Blaming only the hardware supplier**: its unapproved material change and untrue COA are the direct cause, but the curtain factory not checking material at incoming and salt spray only being done before shipment are system causes too, and the curtain factory bore the testing and tracing costs itself.
- **Talking only about results, not the cost**: a loss of about $10,496, 180 pcs scrapped and short-shipped, and the whole order shipping about 2 weeks late. Bring all of these up yourself.

## 6. Debrief: if I did it again

- For a product with a "rustproof" claim, the trim specification should have stated grommet base metal and plating requirements from the start, with a method for checking incoming material, instead of relying only on appearance and the COA.
- Doing salt spray only before shipment effectively left the material risk until after grommets were set; a post-setting first-article salt spray should have started from the first lot.
- Material and source changes at trim suppliers must need customer approval, and that should have been written into the supply agreement from the start, not added after something went wrong.
