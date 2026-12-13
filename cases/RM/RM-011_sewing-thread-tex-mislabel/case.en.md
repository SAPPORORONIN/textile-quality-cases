## 1. Background

- **Trim**: Polyester core-spun sewing thread (polyester filament core, polyester staple wrap), Tex 40, khaki, used on load-bearing seams of work trousers such as the back rise and inseam.
- **Garment**: Men's work trousers, 100% cotton twill (340 GSM); 301 lockstitch on the back rise and 516 safety stitch on the inseam, 10 SPI.
- **Customer**: A US workwear brand. Order 40,000 pcs, FOB $13.5, value $540,000.
- **Source of the requirements**: Customer specification (not a legal requirement): back rise seam breaking force ≥ 50 lbf (customer finished-seam method, referencing ASTM D1683, 5 specimens per lot); thread specification Tex 40, single-end breaking strength ≥ 24 N (ASTM D204).
- **Detection**: The garment factory ran in-line seam tests on every production lot as the customer requires. One lot from line 3 averaged **42 lbf** on the back rise seam, and in all 5 specimens the thread broke first while the fabric stayed intact; lots from other lines in the same period were 62–68 lbf.

---

## 2. 8D process

### D2: Problem quantification

| Item | Method | Requirement | Thread lot used on line 3 | Other thread lots |
| :--- | :--- | :--- | :--- | :--- |
| Back rise seam breaking force | Customer finished-seam method (referencing ASTM D1683) | ≥ 50 lbf | **42 lbf**, thread broke first | 62–68 lbf |
| Thread linear density | ASTM D204 (skein weighing) | Tex 40 | 27.4 tex | 39.6–40.8 tex |
| Single-end breaking strength | ASTM D204 | ≥ 24 N | 17.2 N | 25.1–26.3 N |

### D3: Containment and disposition
1. **Isolate the thread lot**: The warehouse and workshop located all cones of the same lot number, 1,800 cones in total (3,000 m per cone), of which 120 had been used up and 60 partly used on the machines; all 1,620 unused cones were quarantined. The thread used, about 400 km, matches the consumption of 9,600 back rise and inseam seams (about 40 m per piece). 30 cones were sampled for linear density and all were about Tex 27, not matching the label.
2. **Trace the garments**: Machine-level issue records showed this thread lot went only to the 4 machines on line 3 sewing the back rise lockstitch and the inseam safety stitch, and was used for 6 working days; side seams, waistband and other operations used another thread lot, whose linear density sampled normal. From line 3's daily reports and cutting bundle tickets, 9,600 pcs were affected: 7,200 pcs in process (back rise and inseam sewn, not finished) and 2,400 pcs packed awaiting shipment; nothing had shipped, so no goods had reached the customer.
3. **Disposition**:
   - **1,620 unused mislabeled cones and 60 partly used cones**: Returned to the thread mill for replacement.
   - **7,200 pcs in process (rework)**: The 301 and 516 seams sewn with the wrong thread were unpicked and resewn with Tex 40 thread through the original needle holes. In heavy cotton twill the needle holes do not open into holes, and appearance after resewing is acceptable. 5 pcs per lot were tested for back rise seam breaking force before moving to the next operation.
   - **2,400 packed pcs (rework)**: After unpacking, bartacks and waistband-related areas were unpicked first, then the back rise and inseam resewn; resewing cost about $2.6 per piece, less than the goods' value, so they were reworked rather than scrapped. They were repacked after sample testing passed.
   - **Unpicking damage**: Of the 9,600 pcs, 144 (120 in process, 24 packed) had the fabric cut by the seam ripper and could not be repaired, so they were scrapped. The remaining 9,456 pcs (7,080 in process, 2,376 packed) were released after rework.
4. **Delivery**: Rework took about 8 working days; to meet the customer's DC arrival date, 3,000 pcs were switched to air freight.

### D4: Root cause analysis

#### 1. Why was seam strength low
When a seam is pulled, the thread carries most of the load; when the thread breaks first, seam breaking force is roughly proportional to thread strength and stitches per inch. Tex 27 has only about 70% of the single-end strength of Tex 40, and back rise seam breaking force correspondingly fell from 62–68 lbf to 42 lbf, a ratio consistent with the difference in thread strength.

#### 2. Why was the thread size wrong
- The thread mill had two khaki orders on the same day: this order in Tex 40 and another customer's in Tex 27, same shade and same cone tubes, produced one after the other on the same winder.
- Labels were printed by order; at the changeover the leftover Tex 40 labels from the previous order were not cleared, and the operator applied the remaining Tex 40 labels to Tex 27 cones.
- The mill's outgoing inspection checked only shade and cone weight, not linear density against the thread size.

#### 3. Verification
- **Linear density and strength**: 30 of the 1,620 quarantined cones measured 26.9–27.8 tex and 16.8–17.6 N single-end strength, consistent with the mill's retained sample from the other customer's Tex 27 order.
- **Mill records**: Winder production records show the two orders ran consecutively on the same shift, and the label printing log shows 1,800 extra Tex 40 labels printed for this order, matching the number of mislabeled cones. A stock check at the mill found the 1,800 Tex 40 cones short-shipped on this order still in its warehouse; the other customer's Tex 27 order was checked carton by carton for quantity and labels and found correct, and the mill notified that customer in writing.
- **Control trial**: On the same machine on line 3, with the same fabric lot, SPI and needle, 5 specimens sewn with correct Tex 40 thread gave a back rise seam breaking force of 64 lbf, ruling out machine and fabric causes.

#### 4. System cause
- The garment factory's incoming thread inspection checked shade, quantity and label only, with no linear density or strength test;
- Different thread sizes used the same cone tubes, so operators and sewers could not tell them apart by sight;
- The mill's order changeover clearance did not include labels.

### D5: Corrective actions
1. **Thread mill**: Labels are cleared and checked at changeover; before labeling, cones from each lot are sampled for linear density and labeled only when it matches the ordered size; different thread sizes use different colored cone tubes.
2. **Garment factory incoming inspection**: 3 cones per thread lot are tested for linear density and single-end strength per ASTM D204, and thread is issued only after passing.
3. **Workshop**: Each line runs a back rise seam breaking-force test on the first article of every production lot, plus an extra test whenever the thread lot changes.

### D6: Verification
- Reworked lots, 5 pcs per lot: back rise seam breaking force 61–67 lbf;
- After switching back to correct thread, line 3's subsequent lots averaged **64 lbf**, and other lines 62–68 lbf;
- Over the next 3 months, incoming inspection covered 46 thread lots, all passing linear density and strength.

### D7: Standardization
1. The trim specification added "incoming linear density and single-end strength inspection" for sewing thread;
2. The supplier manual requires thread mills to color-code cone tubes by thread size and to include changeover clearance in work instructions;
3. The garment factory PFMEA added "wrong thread specification" as a failure cause, controlled by incoming inspection and first-article seam testing.

### D8: Loss and recovery
- Loss about **$28,504** (actual cost, goods at FOB): unpicking and resewing 7,200 pcs in process $7,920 (including pieces later scrapped); unpacking, unpicking, resewing and repacking 2,400 packed pcs $6,240; 144 pcs scrapped $1,944; testing and tracing about $2,800; air freight for 3,000 pcs $9,600.
- Responsibility: The thread mill mislabeled the cones, so under the trim supply agreement it bore thread replacement, unpick-and-resew labor and scrap; the air freight was split equally between the thread mill and the garment factory; testing and tracing ($2,800) was borne by the garment factory, as part of its own quality confirmation and tracing process. The factory's incoming inspection checked only shade and quantity and did not catch the wrong thread size.

---

## 3. Interview STAR

- **Situation**: "In in-line seam testing of work trousers, one lot from line 3 had a back rise seam breaking force of only 42 lbf against a customer requirement of 50 lbf, and the thread broke first every time."
- **Task**: "I had to find the cause, define the affected scope and disposition, and stop trim specification errors from happening again."
- **Action**:
  1. Linear density testing showed thread labeled Tex 40 was actually Tex 27; this traced back to two same-shade orders run consecutively at the thread mill with labels not cleared;
  2. Thread lot and issue records pinned the scope to 9,600 pcs for unpicking and resewing, of which 144 were cut during unpicking and scrapped and 9,456 released, with the wrong thread returned;
  3. Incoming inspection added linear density and strength tests, and the mill now color-codes cone tubes by thread size.
- **Result**: "Reworked lots sampled at 61–67 lbf back rise seam breaking force, and line 3 lots after switching back to correct thread averaged 64 lbf; no goods reached the customer. The cost was about $28,504 in rework, scrap and air freight, with 144 pcs scrapped; the thread mill bore most of it and the air freight was split equally."
