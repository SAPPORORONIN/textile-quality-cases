## 1. Background and failure

A lot of high-visibility flame-resistant workwear (order 52,000 pcs, FOB $25, goods value $1.3M; fabric is a flame-resistant finished cotton/nylon blend; the contract requires both ANSI/ISEA 107 and ASTM F1506 arc protection) underwent first-article durability verification. After 25 industrial launderings, the edges of the reflective tape on the cuffs and pant legs lifted, and the coefficient of retroreflection measured under ASTM E810 conditions dropped from **420** new to **186 cd/lx/m²** after laundering, below the contract's requirement of **250 cd/lx/m²** after the specified number of launderings. That limit is a project specification; the final determination must also follow the ANSI/ISEA 107 edition, material class and exposure conditions specified in the purchase contract. Peeling concentrated in the stiffest areas of the resin-finished flame-resistant fabric.

> **Why 6,800 pcs had already been taped at first-article verification**: 25-cycle industrial laundering verification takes about a week (about 4 cycles per day). To meet the contract delivery date, QA and the customer agreed in writing to "at-risk production": the heat-press operation ran in parallel with first-article durability verification, with the factory bearing the rework and scrap risk if verification failed. In hindsight this arrangement let WIP exposure grow to 6,800 pcs; it is addressed in the recurrence-prevention measures.

## 2. Containment and investigation

- WIP using the same reflective tape lot, the same flame-resistant fabric finishing lot and the same heat-press equipment was frozen (6,800 pcs with tape applied).
- Samples were stratified by tape supplier, primer type, heat-press platen and garment location, and tested separately for peel force, edge lifting, cracking and retroreflection.
- The customer's industrial laundering temperature, alkali concentration, mechanical action and drying conditions were reproduced; home laundering results were not used as a substitute.

**Stratified results** (peel force by the tape supplier's recommended 180° peel method, N/50 mm; 10 specimens per group):

| Stratified comparison | Peel before laundering | Peel after 25 industrial launderings | Retention after laundering |
| :--- | :---: | :---: | :---: |
| Original primer + flame-resistant finished fabric (platen center) | 22 | 6.6 | 30% |
| Original primer + same-construction greige without FR finish (control, platen center) | 23 | 16.1 | 70% |
| Original primer + flame-resistant finished fabric (10 mm platen edge zone) | 19 | 3.2 | 17% |
| Candidate polyurethane primer + flame-resistant finished fabric (platen center) | 24 | 19.7 | 82% |

- Dyne pens showed fabric surface tension of about 32 mN/m after the FR finish and about 42 mN/m on unfinished greige. The same primer's post-laundering retention differed by more than a factor of two between the two surfaces, showing that the main cause was incompatibility between the primer and the FR-finished surface.
- Temperature-recording film showed about 165 °C at the platen center but only 142–148 °C in the 10 mm zones at both edges, below the tape supplier's required bonding temperature of ≥ 155 °C. About 70% of post-laundering lift locations fell in the platen edge zones.
- By location, lifting concentrated at the ends and corners of the tape on cuffs and pant legs: these two locations accounted for 85% of lifted garments, and the horizontal torso bands only 15%.

## 3. Root Cause Analysis

1. **Primary cause**: surface energy mismatch between the tape primer and the FR finish; initial adhesion passed but hydrolysis resistance was insufficient (see the table: post-laundering retention of the same primer was 30% on the FR-finished surface and 70% on unfinished greige);
2. **Secondary cause**: the heat press displayed normal temperature, but the platen edges were actually at 142–148 °C, below the bonding temperature, and post-laundering retention in the edge zones fell further to 17%;
3. **Amplifying factor (hypothesis, verified by comparison after the corrective actions)**: the bend radius at tape corners was too small, concentrating the mechanical impact of industrial laundering at the edges;
4. Only new-piece retroreflection was tested; optical retention after laundering was not a release condition.

## 4. Corrective Actions and Verification

- A surface energy, hydrolysis resistance and peel DOE on tape primers and the FR fabric selected a compatible primer system.
- Temperature-recording film confirmed full-width platen temperature, and temperature, pressure, dwell time and cooling/fixing were optimized.
- Corners were redesigned with rounded radii (R ≥ 6 mm) and sealed ends, so the reflective film is not creased at sharp corners. With the new primer and heat-press window, 20 pcs each with square and rounded corners were compared: after 25 industrial launderings, corner lifting was 7/20 and 1/20 respectively, confirming the corners as an amplifying factor.
- After completing 25 cycles of the customer's industrial laundering program, representative samples reached a coefficient of retroreflection of **286 cd/lx/m²**, with peel force and appearance meeting the project requirements.
- **Flame resistance and arc performance re-verified**: after the changes to tape, primer and heat-press parameters, the flame-resistant components of the whole garment (the tape must be a flame-resistant type) were retested per the contract, confirming that ASTM F1506 requirements and the arc rating (ATPV) were unaffected, and the label information and third-party test/certification documents required by F1506 were updated (ANSI/ISEA 107 and F1506 are not CPSC rules and are not certified by GCC; if the fabric itself is subject to 16 CFR 1610, it is handled separately under a GCC).
- **WIP Disposition**: the 6,800 taped pcs were sampled by platen and location; tape in zones with insufficient edge temperature could not be reliably re-pressed, and peeling off the tape would damage the FR fabric coating. Engineering change approved by the customer: a line of securing stitches about 1.5 mm from the edge along both long sides and the ends of the tape on cuffs and pant legs.
  - **Reflective width and area**: the tape on this project is 2 in (50 mm) wide. The stitching passes through the tape only and does not cover the reflective surface, so the width, layout and total area of reflective material match the certified sample; a third party re-checked it against the contract's ANSI/ISEA 107 edition and garment class (Type R Class 3 for this project), and it met the requirements.
  - **Thread**: ASTM F1506 requires sewing thread in flame-resistant garments not to melt below 260 °C (500 °F) (determined by ASTM D7138); the rework used Tex 40 meta-aramid thread throughout, matching the original garment thread specification, with the supplier's melting-point test report.
  - **Decision unit**: 25-cycle industrial laundering is a destructive test and cannot be done piece by piece. The 6,800 pcs were split into 17 decision lots by "platen × production day" (about 400 pcs each); after stitching, 3 extra pcs from each lot went through 25 industrial launderings and were tested for peel, lifting and retroreflection; if any of the 3 failed, the whole lot was not released.
  - **Result**: 14 decision lots passed and 5,700 pcs were released; 3 decision lots failed (all from platen No. 2, which had the largest edge temperature difference, 1,058 pcs in total), and together with the 42 destructive-test specimens from the 14 passing lots, 1,100 pcs were scrapped.
  - Loss about $36,500 (actual cost): 1,100 pcs scrapped, about $27,500 at FOB; edge-stitching rework on 5,700 pcs, actual spend about $9,000. Under the written risk-production agreement the customer bears none of it, and the garment factory first absorbs the whole loss; the factory then recovers from the reflective tape supplier by root cause: the supplier's technical data stated that the original primer was suitable for flame-resistant finished fabric, and the main cause was exactly the primer's incompatibility with the flame-resistant finish, so the two agreed that the supplier bears half of the edge-stitching rework, about $4,500. The 1,100 scrapped pcs came from the decision lots of press head No. 2 with insufficient edge temperature and from the factory's own verification specimens, so the factory bears them. In total the garment factory bears about $32,000 (about 88%) and the reflective tape supplier about $4,500 (about 12%).

**Timeline**: week 1, WIP frozen and stratified samples taken; primer DOE and heat-press window confirmation about 3 weeks (including two rounds of 25 industrial launderings, about 6–7 days each); flame resistance and arc retesting by a third party about 2 weeks, in parallel with WIP stitching and decision-lot retesting (about 3 weeks); shipments resumed in week 7.

## 5. Preventing recurrence

1. Any reflective tape change is reviewed together with the primer, fabric finish and heat-press parameters;
2. At-risk production must state a maximum quantity (for this product type, no more than one heat-press shift's output), and may not exceed it before first-article durability verification is complete;
3. First-article and bulk release test both new-piece retroreflection and retention after the specified number of launderings;
4. Actual platen temperature distribution is recorded on the first article of every shift, not just copied from the machine setpoint;
5. Any change to reflective tape, primer or fabric finish is assessed for retroreflection, flame resistance and arc performance together.

## 6. STAR Talking Points

- **Situation**: on high-visibility workwear, reflective tape delaminated after industrial laundering and retroreflection fell below the project requirement.
- **Task**: restore optical visibility while keeping the flame-resistant fabric and production pace intact.
- **Action**: verified primer compatibility, calibrated the heat-press window and improved the corner design, added post-laundering optical tests; after the changes, retested flame resistance and arc performance, and released WIP after an approved securing stitch line was added and retested.
- **Result**: retroreflection after 25 industrial launderings recovered to 286 cd/lx/m², and representative lots passed project acceptance. The cost was 1,100 pcs scrapped and a loss of about $36,500, which the garment factory absorbed first under the risk-production agreement before recovering about 12% from the reflective tape supplier, leaving the factory with about 88%, and resuming shipments took about 7 weeks.
