## 1. Background and pre-production risk

A 15 lb weighted blanket (project scale 35,000 blankets) looked flat at the golden sample stage, but after transit simulation and repeated folding the glass beads gathered in the four corners and some pocket seams split. Weight per unit area in the corners was **31%** higher than in the center, and beads leaked at two quilting intersections. No bulk order had been placed yet, so the problem was classified as a pre-production design verification failure.

## 2. Risk definition

- The fill construction and automatic filling parameters were frozen; samples shaken by hand to even them out were no longer submitted.
- Total blanket weight, net weight per pocket, corner/center distribution and quilting intersection strength were measured separately.
- Cyclic loading from folding, drops in the carton, handling and users turning over was simulated, recording the paths of bead migration.

## 3. Root Cause Analysis

1. The glass bead size distribution was too wide, so small beads could pass through quilting needle holes and gaps between pockets;
2. The square pockets were too large, giving beads a long migration distance under gravity and folding impact;
3. Automatic filling was time-controlled rather than weight-feedback controlled, so net weight varied widely between pockets;
4. Repeated backtacking at intersections concentrated needle holes, so the fabric tore first under bead impact.

## 4. Pre-production correction and Verification

- The glass bead size range was tightened and an anti-migration inner liner added, with material compatibility and dust control confirmed.
- High-risk edge and corner pockets were made smaller, and the quilting path and intersection reinforcement optimized to reduce repeated puncturing.
- Weight feedback and out-of-tolerance alarms were added to the filling equipment, controlling net weight per pocket and total blanket weight separately.
- **Stepwise verification** (not a factorial DOE; the measures were added one at a time in sequence, 5 blankets per step, each put through the same transit, folding and tumbling cycles before measuring corner-to-center weight deviation and leakage):

  | Step | Corner weight deviation (mean of 5) | Intersection leakage |
  | :--- | :---: | :---: |
  | Original design | 31% | 2/5 |
  | + tighter bead size range, anti-migration liner | 24% | 0/5 |
  | + smaller edge/corner pockets, optimized quilting path and intersection reinforcement | 11% | 0/5 |
  | + weight-feedback filling | **7%** | 0/5 |

  Bead size and the liner mainly solved leakage (root causes 1 and 4), pocket size had the largest effect on migration (root cause 2), and weight-feedback filling narrowed pocket-to-pocket variation further (root cause 3). Because the steps were cumulative, each step's reduction depends on the one before, so this only shows direction and rough magnitude.
- **Gate decision**: the customer limit is corner weight deviation ≤ 10% with no bead leakage. The last round of 5 blankets deviated by 5.9–8.2% (mean 7%), with no leakage, so it passed the gate and the bulk order was released. This limit is the customer's method and requirement, not a uniform industry or legal limit.

## 5. Gate standardization

1. The weight specification must define both total blanket weight and the pocket distribution tolerance;
2. Any change to the quilting pattern, bead specification, liner or filling equipment requires repeating the cyclic verification;
3. PP samples may not be shaken by hand before testing to hide migration;
4. **Safety in use**: weighted blankets currently have no dedicated federal mandatory standard, but CPSC has issued warnings about weighted products for infants and young children. The product, packaging and product page must state that it is not for infants or for children who cannot remove the blanket themselves, and advise choosing by body weight; the 15 lb version may not be sold as a children's product.
5. **Labeling**: the fiber content of the shell fabric and the fiber batting in the liner is labeled under the FTC textile fiber identification rule (16 CFR 303); glass beads are not textile fibers and are not subject to fiber content labeling, but are registered and disclosed under the stuffed-article law label requirements of the states of sale. If the product were aimed at children, applicable regulations and third-party testing would have to be reassessed as for a children's product.

## 6. STAR Talking Points

- **Situation**: a weighted blanket pre-production sample got heavier in the corners and had pocket ruptures after transit and folding.
- **Task**: solve fill uniformity and structural loading before bulk production.
- **Action**: optimized bead size, pocket size and weight-controlled filling, and verified migration under cycling one measure at a time (5 blankets per step).
- **Result**: corner weight deviation fell from 31% to 7% (customer limit ≤ 10%), with no leakage in the pre-production samples, passing the gate; the cost was resampling and three rounds of cyclic verification.
