## 1. Background and problem

- **Product**: Standard size (20 × 26 in) pillow insert, filled with 650 g of hollow polyester fiber; the shell is 100% cotton high-density twill (233 threads per square inch), closed all around with a 301 lockstitch seam in Tex 40 polyester core-spun thread.
- **Customer**: The home private label of a large US retail chain, sold mainly online.
- **Change**: To cut e-commerce freight, the customer asked for pillow inserts to move from flat packing to compressed roll packing: the insert is put in a PE bag, pressed by a platen to about 1/6 of its original thickness, then rolled and boxed. The factory added a roll-packing line.
- **Source of the requirements**: Customer specification (not a legal requirement): pillow shell seam breaking force ≥ 200 N (customer seam method, referencing the ASTM D1683 grab method, 5 specimens, taken from the middle of the long side with the seam perpendicular to the load). The flat-pack specification covered only appearance and dimensions with no seam strength requirement; this requirement was added with roll packing.
- **Problem**: In the 6 weeks after the roll-packing line started, **1.8%** of inserts burst at the seam during compression and rolling, exposing fiber; they were pulled in line and reworked (opened, refilled into a new shell and sewn closed). Every break tore along the needle-hole line of the seam while the thread itself stayed intact. Seam breaking force by the customer method was **168 N**, below the new specification.
- **Goods already shipped**: For the 4 lots already shipped, 12,400 pcs in total, the customer unrolled 200 pcs at the DC; 2 had needle-line tears no longer than 2 cm at the seam, with no fiber escaping; retested by the customer's pillow pounding test (500 times), these 2 tears did not grow. After assessment the customer decided to keep selling, and customer service codes "seam open" returns separately for tracking, with the cost of these returns borne by the factory.

## 2. Root cause analysis

1. **Needle-hole line weakening the fabric**: In high-density twill the yarns are packed tightly, so a needle cannot push them aside and easily cuts them. The factory used Nm 110 set-point needles at 14 SPI: a thick needle and dense stitching cut and bruised many yarns along each seam, creating a "tear line" of needle holes in the fabric. Under load the fabric parts along the needle-hole line before the thread breaks.
2. **Roll-packing load**: The platen reaches bottom in about 3 s, so the fiber and the air in the bag have no time to redistribute, the edges of the insert are forced outward, and the seam takes its peak load in an instant. Flat packing had no such load, which is why the needle-line weakness had not shown up before.
3. **System cause**: The packing change did not trigger revalidation of the product construction; sewing parameters were carried over from the flat-pack style, and needles were not chosen for a high-density fabric.

## 3. Verification (single-factor gradient)

1. **Sewing parameters**: With the same shell fabric lot and the same thread, the needle was changed at fixed SPI (needle size and point changed separately) and then the SPI was changed at a fixed needle, tested by the customer method with 5 specimens per group:

   | Needle | SPI | Seam breaking force | Break location |
   | :--- | :---: | :---: | :--- |
   | Nm 110 set point (original process) | 14 | 168 N | Fabric parted along needle-hole line |
   | Nm 110 set point | 10 | 205 N | Fabric parted along needle-hole line |
   | Nm 90 set point | 14 | 192 N | Fabric parted along needle-hole line |
   | Nm 90 light ball point (SES) | 14 | 214 N | Mixed fabric and thread |
   | Nm 90 light ball point (SES) | 11 | **245 N** | Mostly thread broke first |
   | Nm 90 light ball point (SES) | 8 | 198 N | Thread broke first |

   - Reducing the needle from Nm 110 to Nm 90 (both set point) adds about 24 N, and switching to a light ball point adds about 22 N more, so both matter; the sparser the stitching, the less the fabric is damaged along the needle-hole line, but at too low an SPI there are fewer stitches per inch to carry the load, the thread breaks first and strength falls again. Nm 90 light ball point at 11 SPI sits between the two.
   - The first row matches the break pattern of the in-line bursts.
2. **Compression speed**: 500 inserts each on the roll-packing line: original sewing + 3 s compression, 9 bursts (1.8%); new sewing + 3 s compression, 2 bursts (0.4%); new sewing + 8 s compression, 0 bursts.

## 4. Improvement actions

1. Shells sewn with Nm 90 light ball point (SES) needles at 11 SPI, written into the process card; needles changed every shift and broken needles handled under the broken needle control procedure;
2. Roll-pack compression extended from about 3 s to 8 s in two stages, letting air leave the bag through the vent;
3. The roll-packing line runs a seam breaking force check on the first article of every shift and records in-line bursts.

**Side effects and cost**: The longer compression cuts roll-packing line output by about 6%; the customer confirmed the 11 SPI stitch appearance as acceptable, with no fiber leaking at the seam.

## 5. Verification

- In the 8 weeks after the change, 41,600 inserts were roll-packed with 42 in-line bursts (0.1%);
- Weekly seam breaking force checks averaged **245 N**, with a lowest single specimen of 231 N;
- "Seam open" returns of goods already shipped (customer service code, confirmed by physical inspection): counting only the 12,400 pcs of old-process goods already shipped, 4 pcs in the first 8 weeks on sale (5,200 pcs sold in that period) and 3 pcs in the next 8 weeks (6,100 pcs sold), no increase; the customer continues to track them.

## 6. STAR

- **Situation**: After pillow inserts moved to compressed roll packing, 1.8% tore open along the seam needle-hole line during rolling, and seam breaking force was only 168 N against a new specification of 200 N.
- **Task**: Find the cause, get roll packing running stably, and decide whether goods already shipped needed action.
- **Action**: A needle and SPI gradient confirmed that a thick, set-point needle and dense stitching had weakened the high-density fabric; switched to Nm 90 light ball point needles at 11 SPI and slowed compression from 3 s to 8 s.
- **Result**: Seam breaking force rose to 245 N and in-line bursts fell to 0.1%. The cost was about 6% lower roll-packing line output, rework of all inserts that had burst, and the factory bearing "seam open" returns from goods already shipped.
