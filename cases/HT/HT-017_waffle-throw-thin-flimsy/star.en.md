---
case: "HT-017"
version: "1.1.2"
updatedAt: "2026-12-12"
---
# STAR Script: HT-017 Waffle throw that feels too thin: improving fabric weight and waffle cell structure

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:HT-017).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "How do you balance product cost optimization and quality?" | Trading off cost and quality | The last cost-down round went too far; restoring the spec costs more, and data shows why it's worth it |
| "Consumers say it's 'too thin'. How do you handle a complaint that subjective?" | Quantifying subjective complaints and finding root cause | A review Pareto and 5-Why broke "thin" down into three measurable indicators: GSM, yarn spec and cell height |
| "How do you stop future spec changes from causing the same problem?" | Change management, locking in the process | A spec change review gate: it must include a subjective hand blind test, cell structure measurement and a post-wash stability test |

## 2. 30-second version

"After launch, a cotton waffle throw had a thinness complaint rate of 2.4%. Consumers said 'so thin it's like a piece of gauze', and returning customers said 'much thinner than before'. I traced it to the previous cost optimization: fabric GSM went from 340 to 280, the yarn changed from 16S/2 two-ply to 21S single, and cell height dropped from 2.0 mm to 1.2 mm, while the review back then only looked at GSM and tensile strength. We restored the yarn to 16S/2, raised the weight to 350, adjusted the looms to bring the cells back to 2.0 mm or more, and set up a spec change review gate. Over a 16-week comparable period the thinness complaint rate fell to 0.5%, and the perceived heft score went from 2.1 to 4.0 (different panels and methods before and after, so it shows direction only). The cost was about $5–7 more FOB per piece, about 16–22%, and the cost-down 280 GSM spec was discontinued."

## 3. 2-minute version

### Situation
"The product was a 100% cotton waffle throw positioned as a 'luxury waffle throw', retailing at $89–119, so consumers expected a lot of heft. After launch, thinness complaints clustered in e-commerce reviews: 'way too thin, not like a blanket at all', 'thin and limp, like a piece of gauze', 'has no weight at all in your hands', and returning customers said outright 'much thinner than the version I bought before'. The thinness complaint rate was 2.4%, high for the cotton throw category. Feedback like 'thinner than before' suggested the fabric weight had been cut in some iteration."

### Task
"I had to find the measurable causes behind 'thin' and bring the product's texture back to a level consumers accept, while setting up a mechanism to stop future cost optimization from going too far again."

### Action
1. **Quantify the complaints**: a keyword Pareto of thinness complaints gave too thin 18 (40%), flimsy 12 (27%), no weight 8 (18%) and thinner than before 7 (16%, totaling 101% after rounding). The complaints pointed squarely at a lack of heft.
2. **5-Why back to the cost-down**: the previous cost optimization cut fabric GSM from 340 to 280 g/m², an 18% reduction, and changed the yarn from 16S/2 two-ply to 21S single. The single yarn is fine and soft, so cell height was only 1.2 mm, against 2.0 mm on the old version. These changes went unnoticed back then because the cost optimization review only looked at GSM and tensile strength, not cell height or perceived heft.
3. **Comparison testing to locate the gap**: GSM to ASTM D3776 was 280 for the current version, 340 for the old version, 360 for competitor A and 320 for competitor B; perceived heft scores (n=20) were 2.1, 3.8, 4.2 and 3.5 respectively. The estimated root cause contributions were the GSM cut about 40%, shallow cells from single yarn about 35%, and the review missing hand and cell structure about 25%.
4. **Restore the spec**: yarn back to 16S/2 two-ply; a weight target of 350 g/m², slightly above the old 340, to offset weight loss after washing; and on the dobby looms, higher weft density and adjusted warp tension, targeting cell height ≥ 2.0 mm. A 500-meter small trial weave came first.
5. **Verify**: the new version measured 348–355 g/m² GSM, cell height 2.1 mm, GSM retention of 92% after 5 home launderings, about 320–327 g/m² after washing, a perceived heft blind test score (n=30) of 4.0, and tear strength up from 12 N to 18 N.
6. **Lock it in**: the new spec (16S/2 + 350 GSM + cell height ≥ 2.0 mm) went into the fabric purchase specification, and the 280 GSM spec was discontinued. GSM became a mandatory incoming inspection item, with anything below 340 g/m² not released; cell height is sampled every lot, with anything below 2.0 mm not released. Any change affecting weight, yarn or weaving parameters must pass the spec change review gate, with a subjective hand blind test, cell structure measurement and post-wash stability test. 'Thin' keywords in reviews are monitored monthly with alert thresholds. The product page also added a 'thick waffle weave' description and a photo comparing actual thickness.

### Result
"In the 16 weeks after the improved version launched, against the same 16 weeks before, the thinness complaint rate fell from 2.4% to 0.5%, better than the 0.8% target; GSM went from 280 to 350 against a ≥ 340 target; cell height from 1.2 to 2.1 mm against ≥ 2.0; and the perceived heft score from 2.1 to 4.0 against ≥ 3.5 (different panels and methods before and after, so it shows direction only). The cost needs saying too: restoring the yarn and weight raised FOB by about $5–7 per piece, about 16–22%, which effectively gave back the last round's savings, and the 280 GSM spec was discontinued. The case doesn't count return amounts, so the benefit can only be shown through the complaint rate and the score; it doesn't record how old-version stock sold before the improvement was handled, or the loss, either."

## 4. Follow-up questions and answer points

### 1. "FOB went up $5–7 per piece. How did you convince merchandising and procurement?"
- With data: the complaint rate and perceived heft score before and after, and the comparison with the old version and competitors, showing 280 GSM was already below what consumers expect from a 'luxury' throw.
- The case uses the thinness complaint rate and heft score to show it was necessary, and more importantly it protects the brand's luxury positioning; the original FOB was about $32 per piece. But the case doesn't quantify return amounts, so in an interview don't add a return on investment yourself.

### 2. "If the old version was 340, why not just go back to 340 instead of 350?"
- 350 is slightly above the old 340 to offset weight loss after washing.
- The verification supports that choice: GSM retention after 5 washes was 92%, about 320–327 g/m², above the old version's about 306–313 g/m² after 5 washes under the same conditions.
- The incoming release line is 340 g/m² and 350 is the production target, so the gap between them is the margin.

### 3. "Isn't restoring GSM enough? Why manage cell height too?"
- There were two root causes: the GSM cut (estimated about 40%) and shallow cells from single yarn (estimated about 35%). Restoring weight alone doesn't necessarily bring the 3D texture back.
- A waffle throw's heft comes largely from the raised cells: 1.2 mm and 2.0 mm are just numbers on a spec sheet, but consumers notice the moment they touch it. So the yarn went back to 16S/2, weft density went up and warp tension was adjusted, and cell height got its own ≥ 2.0 mm release line.

### 4. "Is the perceived heft score reliable? The sample sizes differ before and after."
- It's a subjective 5-point score. The 2.1 before comes from an n=20 comparison test and the 4.0 after from an n=30 blind test, with different panels and methods, so it can only be compared for direction, and you need to say so.
- That's why it doesn't rest on the subjective score alone: GSM is measured to ASTM D3776, cell height is measured, and after launch the thinness complaint rate and review keywords are tracked, and these lines of evidence all point the same way.

### 5. "Why did the original cost-down pass review? Whose fault was it?"
- The cost optimization review only looked at GSM and tensile strength, not cell height or perceived heft. That's a process gap (estimated root cause contribution about 25%), not one person's fault.
- So what changed was the rule: any change affecting weight, yarn or weaving parameters must come with a subjective hand blind test report, cell structure measurement and post-wash stability test to pass review.

### 6. "Were there side effects from making it thicker?"
- What the case records is positive: tear strength went from 12 N to 18 N, improving durability too.
- The main cost is money: FOB up about $5–7 per piece. The case doesn't record other side effects, so don't speculate.

### 7. "The complaint rate went down. How do you confirm it was the spec change?"
- A comparable observation of 16 weeks after the improvement against the same 16 weeks before.
- Lab indicators (GSM, cell height, heft score) and the market indicator (thinness complaint rate) improved together.
- The limitation is that, in Act, the page also added a 'thick waffle weave' description and a thickness comparison photo. The case doesn't say when that went live, or split the page's and the spec's separate contributions, so I only say the combined measures worked.

## 5. Common mistakes

- **Calling 340 g/m² a regulation or industry standard**: ASTM D3776 is the test method for fabric weight; 340 g/m² and 2.0 mm are internal release lines written into the fabric purchase specification and incoming inspection, not legal requirements.
- **Talking only about restoring the spec, not the cost**: FOB up about $5–7 per piece (about 16–22%), which gave up the last round's savings. Bring it up yourself.
- **Adding return figures yourself**: the case has no return amounts and doesn't record how old-version stock was handled or the loss, so don't make them up.
- **Treating contributions as measured results**: 40%, 35% and 25% are estimates, not from a breakdown experiment.
- **Comparing heft scores before and after without explaining the basis**: the 2.1 before comes from an n=20 comparison test and the 4.0 after from an n=30 blind test, with different panels and methods, so they can only be compared for direction.
- **Saying "waffle throws are just thin"**: it isn't a category trait; one cost-down cut GSM, yarn spec and cell depth all at once.

## 6. Debrief: if I did it again

- The cost optimization review only looked at GSM and tensile strength, and the problem was found in reviews after launch. Cell height, a subjective hand blind test and post-wash stability should be mandatory checks when reviewing a cost-down proposal.
- 'Thinner than before' complaints show returning customers track the product, and that feedback could have given an earlier warning. Review keyword monitoring should start as soon as a spec change goes live, not wait for complaints to pile up.
- The page also added a description and thickness comparison photo, and the case doesn't say when that went live or split its contribution from the spec restoration. If I did it again, I'd design the observation up front to tell the two apart, and track return data alongside, so amounts support the extra FOB.
