---
case: "SYS-005"
version: "1.0.1"
updatedAt: "2026-12-12"
---
# STAR Script: SYS-005 Broken traceability across mixed multi-factory lots and mock recalls

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:SYS-005).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "When several factories supply one style and a quality problem hits, how do you scope the impact fast?" | Traceability system, scoping | A unified lot key, parent-child links recorded many-to-many, down to carton numbers and shipping documents |
| "How do you prove a traceability system really works, not just that it can find the order?" | Verification method | Unannounced mock recalls, timed as forward traces, checking physical goods and where sold goods went at the same time |
| "Tell me about a system whose first verification after go-live failed. How did you handle it?" | Continuous improvement, PDCA | Round 1 found missed scans on reworked and repacked cartons; after fixing that, round 2 tested again |

## 2. 30-second version

"The same basic T-shirt was supplied by three garment factories and two dye houses. After one dyeing anomaly, it took us 9 days to trace from the abnormal dye lot to the affected garment lots and carton numbers, because fabric roll numbers, cutting lots, carton marks and shipping documents weren't linked, and reworked goods had been repacked and mixed in with normal goods. I drove a unified cross-factory lot key with many-to-many parent-child links, scanning at cutting, receipt, rework, repacking and shipping, and then verified it with unannounced mock recalls. In round 2, locating 388 cartons and 34 shipping documents from one dye lot took only 6 hours. The cost was about 14 weeks of development and rollout, about $85,000 in systems and equipment, and round 1 exposed missed scans on reworked and repacked cartons."

## 3. 2-minute version

### Situation
"This was a basic T-shirt supplied by three garment factories and two dye houses. After one dyeing anomaly, the team took 9 days to complete a forward trace, meaning going down from the abnormal dye lot to find the affected garment lots and carton numbers. The reason was that fabric roll numbers, cutting lot numbers, carton marks and shipping orders weren't linked consistently, and some reworked goods had been repacked and mixed in with normal goods."

### Task
"I had to build a trace chain that works from raw material down to carton and order level, and prove it works in a way close to a real recall, not just that the system can find an order."

### Action
1. **Contain first, then scope**: we froze all related colors, garment factory stock and warehouse inventory and stopped transfers between warehouses; built a temporary linking table from fabric roll numbers, dye lots, cutting lots, production lines, garment carton numbers and shipping documents; then cross-checked it against physical counts, scan records and warehouse receipt and issue documents to separate quantities sold, in transit, in stock and awaiting rework.
2. **Find the break points**: each supplier defined its own lot numbers and the brand system kept only the purchase order number; the cutting room combined markers by style, so fabric roll numbers weren't carried into the cut bundles; rework and repacking had no mandatory scanning, and paper records were easily left incomplete; earlier mock recalls tested only 'can we find the order', not whether we could locate the cartons and affected lots.
3. **Unify the key, record many-to-many**: we defined the parent-child relationships among fabric rolls, cut bundles, garment cartons and shipping documents. Each fabric roll is recorded by ply range at spreading, because one cut can come from several rolls; one garment carton can link to several cut bundles, and one cut bundle can be packed into several cartons.
4. **Add scanning nodes, with blocking rules that don't push people to bypass them**: scanning at cutting, garment receipt, rework, repacking and shipping. The system blocks only 'no parent record at all' and 'duplicate carton numbers' and doesn't require a single parent, so the floor doesn't skip scanning just to get through the system. We also set up an isolation area for abnormal lots and a rework and repack list that records operator, time and reason.
5. **Roll out in waves**: system development took about 6 weeks, and the 5 factories went live in two waves over about 8 weeks.
6. **Verify with unannounced mock recalls**: timed as forward traces. Round 1, in week 4 after all factories went live, traced one dye lot of about 1,800 kg of fabric to 11 cutting lots at 3 garment factories, 412 cartons and 37 shipping documents, taking 14 hours, and found missed scans of reworked and repacked cartons at 2 factories. After fixing that, round 2 in week 10 used a different dye lot of similar scope, while also checking physical inventory and where sold goods went."

### Result
"Round 2 located 3 garment factories, 9 cutting lots, 388 cartons and 34 shipping documents from the dye lot in 6 hours, against 9 days in the real event; rework and mixed-carton risk was brought under control. A backward trace, from a customer order back to carton number, garment lot and dye lot, was tested separately in round 2 at about 2 hours and recorded separately. The cost was about 14 weeks of development and rollout and about $85,000 in systems and scanning equipment; round 1 found missed scans on reworked and repacked cartons at 2 factories, and we ran another round after fixing them. The case doesn't record the quantity affected or the loss from this dyeing anomaly itself. As a system, new suppliers must pass an end-to-end trace drill at onboarding, and every quarter one cross-factory style is put through a mock recall with location errors recorded."

## 4. Follow-up questions and answer points

### 1. "9 days to 6 hours. Can you compare those two numbers directly?"
- Be clear about the basis: 9 days is the real event and 6 hours is the round 2 unannounced drill, both forward traces going down from the abnormal dye lot to garment lots, carton numbers and shipping documents.
- State the scope of both drills too: round 2 was 3 garment factories, 9 cutting lots, 388 cartons and 34 shipping documents, similar to round 1.
- The backward trace of about 2 hours is a different basis, recorded separately and not compared with the 9 days.

### 2. "Why not require each carton to have only one parent? Wouldn't that make the data cleaner?"
- The floor really is many-to-many: one cut can come from several fabric rolls, one carton can hold several cut bundles, and one cut bundle can be packed into several cartons.
- If you force a single parent, the floor will bypass scanning to get through the system, and the data becomes less trustworthy. So the system blocks only 'no parent record at all' and 'duplicate carton numbers'.

### 3. "Round 1 took 14 hours and found missed scans. Does that count as a failure?"
- The purpose of the drill is to find break points. Round 1 found missed scans on reworked and repacked cartons at 2 factories, which is exactly where the original mixing happened.
- We fixed rework and repack scanning and tested again in week 10, which is how we got the 6-hour result. Raise round 1 proactively; don't report only the best round.

### 4. "How did you confirm the system's results matched the physical goods?"
- Round 2 didn't just look at system query speed; it also checked physical inventory and where sold goods went.
- The containment stage of the real event was the same: physical counts, scan records and warehouse receipt and issue documents cross-checked, then quantities separated into sold, in transit, in stock and awaiting rework.

### 5. "How much did this cost? Was it worth it?"
- System development took about 6 weeks and the two-wave rollout across 5 factories about 8 weeks, about 14 weeks in total; system development and scanning equipment cost about $85,000.
- The case doesn't record the loss from that dyeing anomaly, so I won't calculate an ROI; I'll only say trace time fell from 9 days to 6 hours and rework and mixed-carton risk was brought under control.

### 6. "You'd done mock recalls before. Why did the chain still break?"
- Earlier drills only tested 'can we find the order', not whether we could locate the cartons and affected lots.
- Now the drill is timed as a forward trace, the targets are garment lots, carton numbers and shipping documents, and it's unannounced.

### 7. "How do you make sure it doesn't slip back?"
- New suppliers must pass an end-to-end trace drill at onboarding.
- Every quarter one cross-factory style is put through a mock recall, with location errors recorded.
- Any repacking, rework, or carton splitting or merging must keep the link between the original lot and the new packaging, never overwriting the original records.

## 5. Common mistakes

- **Mixing the real event and the drill into one basis**: 9 days is the real event and 6 hours is the round 2 drill, so point that out when you tell it.
- **Comparing the 2-hour backward trace with the 9 days**: the backward trace is a different basis and is recorded separately in the case.
- **Calling it "a single parent, one-to-one"**: this case's key design is precisely the many-to-many relationship, and the system blocks only records with no parent and duplicate carton numbers.
- **Reporting only 6 hours, not round 1**: round 1's 14 hours and the missed scans it found are the basis for the improvement.
- **Talking only about results, not costs**: about 14 weeks and about $85,000 should be raised proactively; the case doesn't record the event's loss, so don't fill in a number yourself.
- **Calling it a regulatory requirement**: this case cites no regulation or customer clause; the traceability system is an internal quality management measure, so don't present it as a legal obligation.

## 6. Debrief: if I did it again

- Mock recalls should have been designed from the start to "locate the cartons and affected lots" rather than only finding the order, so the break points might have shown up before the event.
- Rework and repacking were set as scanning nodes from the start, but these irregular operations are the easiest to miss, so floor execution checks should have run alongside go-live rather than waiting for the drill to find them.
- Requiring an end-to-end trace drill at new supplier onboarding costs less than retrofitting everyone afterwards.
