---
case: "RM-002"
version: "1.0.0"
updatedAt: "2026-12-12"
---
# STAR Script: RM-002 Metal zipper pulls corroding in salt spray and prong snaps with insufficient holding strength

> Practice script. This is a sample case, and "I" in the script means the Trims QA lead who led the handling in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:RM-002).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about two different problems in the same shipment. How did you handle them separately?" | Root cause analysis, splitting problems | Pull plating and snap setting are two independent root cause chains, verified and dispositioned separately |
| "Nonconforming parts were already sewn onto garments. How did you disposition them?" | Disposition decisions, verification logic | Replaced only the failing pulls and re-set the snaps, verified under the same conditions as the failure, with the customer's written agreement |
| "Trims went on the line before verification reports came out. How do you prevent that at the system level?" | System improvement, release interlocks | The trim green card is interlocked with issuing to the line, and risk production has a written cap |

## 2. 30-second version

"On a batch of 120,000 sailing technical jackets, trim verification ran ASTM B117 salt spray on the zinc-alloy zipper pulls: white corrosion appeared at 12 hours and the pulls jammed at 24 hours, against a customer requirement of no substrate corrosion at 48 hours. On the first garments, prong-snap holding strength after 5 washes was only 8.2 lbf, against a customer requirement of ≥ 17 lbf. One root cause was the pull's nickel layer being only 1.5–2.0 μm and porous; the other was the snap-setting machine running at only 0.35 MPa air pressure, so the prongs weren't fully curled. I changed only the pull plating, adding an electrocoat seal, and added an air-pressure interlock to the setting machines and a reinforcement interlining to the placket. The new pulls had still not failed when salt spray was stopped at 96 hours, and snaps from the new process tested 28.5–32.0 lbf after washing. The cost was rework of the 20,000 assembled pieces and 150,000 zippers in stock, a loss of about $95,000, and the first shipment going out about 10 days late."

## 3. 2-minute version

### Situation
"This was a sailing/outdoor technical jacket, 120,000 pcs at FOB $30, goods value $3,600,000. The center front was a #8 metal zipper with brass teeth and a die-cast zinc-alloy pull, nickel-plated with a gunmetal finish; the placket and hem used prong snaps. Bulk trim verification and first-lot garment testing exposed two problems at once. In ASTM B117 neutral salt spray, the pulls showed heavy white corrosion products at 12 hours and jammed at 24 hours, while the customer requires no substrate corrosion and smooth operation after 48 hours. On the first garments, prong-snap holding strength after 5 washes per ASTM D7142 was only 8.2 lbf against a customer requirement of ≥ 17 lbf, and the snaps pulled out together with the prong ring. By the time the reports came out, the garment factory had already attached zippers and set snaps on 20,000 pcs to meet delivery."

### Task
"I was responsible for Trims QA. I had to find the root cause of each problem separately, disposition the 20,000 assembled pieces and the trims in stock, get later trims to meet spec, and close the system gap of 'trims going on the line before release'."

### Action
1. **Freeze**: 150,000 zippers and 600,000 snap sets in stock at the zipper supplier and garment factory were frozen, and zipper attachment and snap setting were paused.
2. **Root cause of the pull**: metallographic cross-sections showed the pulls had been fast barrel plated with too little copper underlayer and only 1.5–2.0 μm of nickel (the customer hardware spec requires ≥ 8 μm), with many micropores in the plating. Chloride ions reach the zinc-alloy substrate through the micropores, forming a 'small anode (zinc) + large cathode (nickel)' corrosion cell, and the zinc corrosion products expand and block the gap between the pull and the teeth. The brass teeth only darkened with slight verdigris and didn't fail functionally, so **only the pull was addressed, and the teeth weren't given thicker plating**, since thicker plating would change tooth dimensions and affect engagement.
3. **Root cause of the snaps**: the setting machine's air pressure was only 0.35 MPa against a machine specification of 0.55–0.60 MPa, and the lower punch stroke hadn't been adjusted; cross-sections showed the prongs bent only about 45°, not curled into a closed curl of close to 180°. The placket was a single layer of 2.5-layer laminate with no reinforcement interlining. The setting machines had no pressure monitoring, and the first article was only checked for appearance.
4. **Correction**: pulls changed to alkaline copper strike + acid copper + nickel ≥ 8 μm (total plating about 16 μm), then the gunmetal top finish, sealed with an extra clear cathodic electrocoat of about 5 μm; plating thickness is sampled every lot, and porosity is controlled indirectly with a 24 h salt spray screen. Setting machines got air-pressure sensors that lock automatically below 0.55 MPa, matching dies were fitted with a cross-section curl check on the first article, and a reinforcement interlining was added at the placket snap positions. Because the new pulls changed plating system, the first lots were retested for lead and cadmium to the customer RSL.
5. **Disposition of the 20,000 assembled pieces**: for zippers, the zipper supplier's technicians removed the top stop on every piece, fitted a new plated pull and re-crimped it, with an open-close check on every piece. The snap parts themselves passed, and the snap supplier confirmed they could be re-pressed with the original die at the correct air pressure. A 200-piece trial came first: 197 had a passing curl and 3 had cracked prongs. Then every snap was re-pressed with a visual check of each piece; the 118 with cracked prongs or an incomplete curl had the snap removed, a TPU reinforcement patch heat-pressed behind the placket, and the snap reset 3 mm offset. The 20,000 pcs were split into 10 lots, 5 per lot washed 5 times with the customer program and tested to D7142, giving holding strength of 19.6–23.4 lbf. After reviewing the data, the customer agreed in writing to release them as 're-set, not reinforced'.
6. **System**: issued the 'Weather-resistant metal trims and snap setting SOP'. Hardware trims can only be issued to the line after salt spray, holding strength and RSL reports pass and QA issues the trim green card; when delivery is tight, only a written, approved risk production cap (no more than one shift's output) may run ahead."

### Result
"New pulls were first preconditioned with 500 open-close cycles, then run in salt spray to 48 hours, with no substrate corrosion and operating force within spec; the test continued to 96 hours and was stopped with still no white corrosion products, red rust or jamming, recorded as ≥ 96 hours (a censored value). Snaps from the new process tested 28.5–32.0 lbf after 5 washes. 3 consecutive trim lots passed third-party testing. After one season on sale, quality-related returns were 0.9% of sales (1.0% for the same category the previous season), of which zipper jamming and snap detachment accounted for 0.3% (0.4% the previous season); snap-detachment returns were 0.08% for re-set pieces and 0.05% for new production. The cost: pull replacement and snap re-setting came to about $95,000 (actual cost), shared by the zipper supplier (plating) and the garment factory (snap setting); the garment factory's first shipment was about 10 days later than planned; the re-setting trial had 3 cracked prongs, and wash test pieces were also counted in the loss; and re-set pieces have no reinforcement, so their margin is smaller than new production. One season of return data can't prove long-term corrosion resistance, so return tracking was extended to 12 months."

## 4. Follow-up questions and answer points

### 1. "The teeth discolored too. Why not thicken their plating as well?"
- The teeth are brass, and darkening with a little verdigris in salt spray is normal, not a failure; what failed was the zinc-alloy pull.
- Thicker plating on the teeth would change dimensions and affect engagement, and any coating would be worn off by the pull. So the teeth kept the original process with only an anti-tarnish passivation added, and the tech pack notes 'slight discoloration of teeth is acceptable'.

### 2. "The assembled plackets got no reinforcement interlining. On what basis did you release them?"
- Adding reinforcement to an assembled placket would mean opening it, damaging the laminate fabric and seam tape.
- The re-set pieces were verified under the same conditions as the failure: tested to D7142 after the same 5 washes, the minimum was 19.6 lbf, above the 17 lbf requirement, while failed pieces were 8.2 lbf after washing.
- Release wasn't QA's decision alone: the customer agreed in writing after reviewing the data, and snap-detachment returns of re-set pieces are tracked separately (0.08%, against 0.05% for new production).

### 3. "Why record salt spray as ≥ 96 hours rather than '96 hours pass'?"
- The customer requirement is 48 hours. Running to 96 hours was to understand the margin, and when the test stopped at 96 hours the customer-defined failure hadn't occurred, so it's a censored value, not a time to failure.
- The report also records white corrosion, red rust, jamming and changes in operating force, and doesn't present hours as a 'pass rate'.
- Preconditioning with 500 open-close cycles before salt spray simulates wear of the electrocoat inside the pull in use.

### 4. "How did you know the snaps could be re-set rather than all removed and reset?"
- The snap parts themselves passed and the problem was insufficient setting; the snap supplier's technician confirmed the prongs were bent only about 45° with no cracks, and could be re-pressed with the original die at the correct air pressure.
- A 200-piece trial with cross-section checks came first: 197 had a curl close to 180° with no cracked prongs, and 3 had cracked prongs. In bulk re-setting each piece was visually checked, and the 118 that failed had the snap removed and were reset 3 mm offset after adding a TPU reinforcement patch.

### 5. "With this much rework, why was the delay only about 10 days?"
- The zipper supplier's plating partner already had a copper–acid copper–nickel barrel plating line and a cathodic electrocoat line, so only plating thickness and process parameters had to change, with no need to find a new supplier.
- Bulk was released once 48-hour salt spray passed, with the extended 96-hour test and third-party testing running in parallel with bulk; the first 20,000 pulls reached the garment factory on day 6, and replacing pulls and re-setting snaps took about 6 days, in parallel with plating of later batches.

### 6. "Is 100 ppm lead the Prop 65 legal limit?"
- No. This style is an adult product, so CPSIA doesn't apply, and lead and cadmium are controlled by the customer RSL.
- This style sells in California, where lead exposure from accessible metal parts is a common Prop 65 concern. Assessed under the customer's Prop 65 program, lead ≤ 100 ppm in accessible metal parts is a customer requirement. The new pulls tested 18 ppm lead with cadmium not detected, and the teeth spot-tested at 60 ppm lead, all within the limit, so no warning is needed; any further plating or material change requires retesting.

### 7. "If XRF thickness on the pull passes, does that show it resists corrosion?"
- No. XRF only measures thickness, not porosity, and the failure mechanism in this case is exactly the micropores.
- So porosity is controlled indirectly through accelerated corrosion: 10 pulls per lot get a 24 h neutral salt spray screen, and any substrate corrosion spot triggers a full lot review.

## 5. Common mistakes

- **Calling customer requirements regulations**: 48-hour salt spray, ≥ 17 lbf holding strength, nickel ≥ 8 μm and lead ≤ 100 ppm in accessible metal parts are all customer requirements, not legal limits; this style is an adult product, and CPSIA doesn't apply.
- **Getting the test method wrong**: holding strength uses ASTM D7142; ASTM D4846 measures unsnapping force. The original report using D4846 for snap "pull-off force" was wrong.
- **Merging the two root causes**: the pull problem is thin, porous plating, the snap problem is low setting pressure plus no placket reinforcement, and the system root cause is no release interlock for trims. Don't describe it as one cause.
- **Saying the teeth also corroded and failed**: the teeth only discolored normally and didn't fail, so their plating wasn't changed.
- **Describing ≥ 96 hours as a time to failure or a pass rate**: it's a censored value from when the test was stopped.
- **Using one season's return rate to prove long-term corrosion resistance**: corrosion in a marine environment takes longer to show, so tracking was extended to 12 months.
- **Talking only about results, not the cost**: about $95,000 loss, the first shipment about 10 days late, and re-set pieces without reinforcement. Bring all of these up yourself.

## 6. Debrief: if I did it again

- Hardware material and plating system for a sailing product should have been assessed at the DFMEA stage; the tech pack only gave color and size, with no corrosion requirement, which was a gap on the design side.
- Trim release should have been interlocked with issuing from the start: the reports came out about 10 days after cutting started, and by then 20,000 pcs were assembled, leaving only piece-by-piece pull replacement and snap re-setting.
- The setting machines should have had pressure monitoring long before, and the first article should have had a strength test and cross-section check, not just an appearance check.
