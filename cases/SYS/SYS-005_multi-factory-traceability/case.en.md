## 1. Background and problem

The same basic T-shirt is supplied by three garment factories and two dye houses. After one dyeing anomaly, the team took **9 days** to trace down from the abnormal dye lot to the affected garment lots and carton numbers (a forward trace), because fabric roll numbers, cutting lot numbers, carton marks and shipping orders were not linked consistently, and some reworked goods had been repacked and mixed in with normal goods.

## 2. Containment and scoping

- All related colors, garment factory stock and warehouse inventory were frozen, and transfers between warehouses stopped.
- A temporary linking table was built from fabric roll numbers, dye lots, cutting lots, production lines, garment carton numbers and shipping documents.
- Physical counts, scan records and warehouse receipt/issue documents were cross-checked to separate quantities sold, in transit, in stock and awaiting rework.

## 3. Root Cause Analysis

1. Each supplier defined its own lot numbers, and the brand system kept only the purchase order number;
2. The cutting room combined markers by style, and fabric roll numbers were not carried into the cut bundles;
3. Rework and repacking had no mandatory scanning, and paper records were easily left incomplete;
4. Mock recalls tested only "can we find the order", not "can we locate the cartons and affected lots".

## 4. Corrective actions and Verification

- A unified cross-factory lot key was set up, defining the parent-child relationships among fabric rolls, cut bundles, garment cartons and shipping documents. Relationships are recorded many-to-many: each fabric roll is recorded by ply range at spreading (one cut can come from several rolls), one garment carton can link to several cut bundles, and one cut bundle can be packed into several cartons.
- Scanning was added at cutting, garment receipt, rework, repacking and shipping; the system blocks records with "no parent at all" or "duplicate carton numbers", but does not require a single parent, so the floor has no reason to bypass scanning just to get through the system.
- An isolation area for abnormal lots and a rework/repack list were set up, recording operator, time and reason.
- **Implementation timeline**: system development for the unified key and scanning nodes took about 6 weeks; the 5 factories (3 garment factories, 2 dye houses) went live in two waves over about 8 weeks; system development and scanning equipment cost about $85,000.
- **Unannounced mock recalls** (timed as forward traces, consistent with the metric definition: from a designated abnormal dye lot to the affected garment lots, carton numbers and shipping documents):
  - Round 1 (week 4 after all factories went live): one dye lot (about 1,800 kg of fabric) → 11 cutting lots at 3 garment factories → 412 cartons → 37 shipping documents, taking 14 hours, and revealing missed scans of reworked and repacked cartons at 2 factories;
  - Round 2 (week 10, after rework/repack scanning was completed): a different dye lot of similar scope (3 garment factories, 9 cutting lots, 388 cartons, 34 shipping documents), located in **6 hours**, while also checking physical inventory and where sold goods went, so the drill did not just test system query speed.
  - A backward trace (from a customer order back to carton number, garment lot and dye lot) was tested separately in round 2, taking about 2 hours; it is recorded separately and not compared with the 9 days.

## 5. Preventing recurrence

1. New suppliers must pass an end-to-end trace drill at onboarding;
2. Every quarter one cross-factory style is put through a mock recall, with location errors recorded;
3. Any repacking, rework, or carton splitting/merging must keep the link between the original lot and the new packaging, never overwriting the original records.

## 6. STAR Talking Points

- **Situation**: mixed multi-factory shipments meant one dyeing anomaly could not be traced to the affected inventory quickly.
- **Task**: build an executable trace chain from raw material down to carton and order level.
- **Action**: unified the lot key, added the missing scanning nodes, and verified with mock recalls that physical goods and the system matched.
- **Result**: the forward trace down from an abnormal dye lot fell from 9 days (the real event) to 6 hours (round 2 unannounced drill, 3 factories, 388 cartons), with rework and mixed-carton risk brought under control; the investment was about 14 weeks of development and rollout and about $85,000 for systems and equipment.
