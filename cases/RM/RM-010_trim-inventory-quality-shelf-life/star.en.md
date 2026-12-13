---
case: "RM-010"
version: "1.0.4"
updatedAt: "2026-12-12"
---
# STAR Script: RM-010 Trim inventory quality management and shelf-life control system

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:RM-010).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "What experience do you have in trim quality management?" | Trim control, system building | Tracing one fusible interlining delamination back to "trims had no concept of shelf life", then building a shelf-life system by trim category |
| "Tell me about a time you turned a single quality event into a system improvement." | From one point to the whole, data analysis | A Pareto of 2 years of trim rejections made the storage-time pattern clear |
| "Incoming inspection passed, but problems showed up in production. What do you make of that?" | Timing of inspection, process control | Passing at intake doesn't mean passing at production, so retesting before expiry is required |

## 2. 30-second version

"A bulk dress shirt order had fusible interlining delamination. Tracing showed this interlining lot had been in stock for 14 months, and peel strength had dropped from 8.2 N/cm at intake to 5.1 N/cm, below the brand's internal minimum of 6.0 N/cm; IQC passed it at intake, but it wasn't retested before production. I ran a Pareto on 2 years of trim rejection records and found the problems concentrated in lots stored a long time, so I set up category-based trim shelf lives, warehouse temperature and humidity control, FIFO issuing and retesting before expiry. After 2 quarters, trim-related 8Ds fell from an average of 6.2 per quarter to 1.1, and expired inventory (by inventory value) fell from 22% to 3%. The cost was clearing about $264,000 of expired trims in the first quarter, with a one-time scrap of about $18,000, and then scrap averaging about $2,500 a quarter."

## 3. 2-minute version

### Situation
"This was a US apparel brand buying about 5 million pieces a year. Trims like fusible interlining, elastic, zippers, sewing thread and buttons were bought centrally from brand-nominated suppliers and distributed to garment factories, with about $1.2M in the trim warehouse and turnover ranging from 3 to 12 months. There was no trim shelf-life management: the warehouse had no temperature or humidity control, reaching 38 °C and 85% RH in summer; materials were issued by 'whatever's easiest to grab', not by intake date; and however long something had been stored, it wasn't retested before production. The trigger was fusible interlining delamination on a bulk dress shirt order. That interlining lot had been in stock for 14 months, and peel strength had dropped from 8.2 to 5.1 N/cm, below the 6.0 N/cm minimum in the brand's internal spec."

### Task
"I had to find the common problem behind this event, set up a trim shelf-life management system, and cut production defects caused by aging trims."

### Action
1. **Confirm the direction with data**: I ran a Pareto on 2 years of trim-related 8Ds and final inspection rejections. Fusible interlining delamination/bubbling was 32% of trim-related rejections, and 78% of the problem lots had been stored more than 9 months; insufficient elastic recovery was 24%, with 65% of problem lots stored more than 6 months; problems with sewing thread, zippers and buttons also lined up with long storage times.
2. **Set shelf lives by category**: recommended shelf lives were set by degradation mechanism, for example fusible interlining 9 months, spandex elastic 6 months, cotton/poly-cotton sewing thread 12 months and polyester sewing thread 24 months. The basis was, respectively, supplier recommendations plus accelerated aging tests, the spandex supplier's technical documents, and ASTM D204 single-strand breaking strength comparison tests on sewing thread. Shelf life runs from the supplier's manufacturing date, not the intake date, and suppliers must mark the manufacturing date on the packaging.
3. **Control storage conditions**: temperature ≤ 30 °C and humidity ≤ 70% RH, with dehumidifiers in the interlining and elastic zones, no direct sunlight, and continuous recording by digital temperature/humidity loggers with daily reports.
4. **Enforce FIFO**: every package gets a label at intake with its manufacturing date, intake date and expiry date; locations are arranged by expiry date, with the earliest-expiring at the picking point; shelf life is entered in the WMS, which recommends the earliest-expiring lot (by manufacturing date) at issue; and every month, trims with ≤ 30 days of shelf life left are reviewed and put on a priority consumption list.
5. **Retest before expiry**: at 80% of shelf life from the manufacturing date, the system alerts and production prioritizes using it up; at 100%, use is suspended and key properties are sampled and retested, for example 180° peel strength for interlining, stretch recovery for elastic and breaking strength for sewing thread. Lots that pass can be extended, for at most 30% of the original shelf life, and are labeled 'extended, retest passed'; lots that fail are scrapped or returned to the supplier."

### Result
"After 2 quarters, trim-related 8Ds fell from an average of 6.2 per quarter to 1.1, and expired trim inventory by inventory value fell from 22% to 3%, meeting the ≤ 5% target; all-category FTR on the audit basis rose from 91.2% to 96.8%, above the 95% target, an improvement mainly attributed to fewer trim-aging problems. The cost was clearing legacy expired trims in the first quarter: about $264,000 of the roughly $1.2M inventory was expired, with about $168,000 retested and extended, about $42,000 returned to suppliers, about $36,000 prioritized for production, and a one-time scrap of about $18,000, mainly interlining over 14 months old and elastic over 9 months old; after that, FIFO and expiry alerts brought scrap down to an average of about $2,500 a quarter. The case records no amount for adding air conditioning or ventilation, dehumidifiers and monitoring equipment to the warehouse."

## 4. Follow-up questions and answer points

### 1. "IQC passed it at intake. Why did it still go wrong?"
- Passing at intake only means it passed at that moment. This interlining lot had peel strength of 8.2 N/cm at intake, and after 14 months in storage it was down to 5.1 N/cm when it went into production.
- The gap was no retest before production, so the system added a step of "suspend use and retest at expiry", rather than tightening incoming inspection.

### 2. "Why a 9-month shelf life for fusible interlining? What's the basis?"
- The basis is the supplier's recommendation verified by accelerated aging tests; in the Pareto, 78% of interlining problem lots had been stored more than 9 months, which points the same way.
- Be clear that each trim type has a different basis. Polyester sewing thread, resin zippers, resin buttons, labels and so on have no specific basis listed in the case, and should get verification later.

### 3. "Why does shelf life run from the supplier's manufacturing date, not the intake date?"
- Before trims reach our warehouse, they may already have sat at the supplier for a while, so counting from intake would understate how long they've actually been stored.
- So suppliers must mark the manufacturing date on the packaging, and the intake label shows the manufacturing date, intake date and expiry date together.

### 4. "Scrapping at expiry sounds wasteful. How did you set the extension rule?"
- It's not scrap at expiry: at 100% it's suspended first and sampled for retest, and lots that pass can be extended, for at most 30% of the original shelf life.
- More important is acting earlier: an alert at 80% with priority in production scheduling, and a monthly review putting trims with ≤ 30 days left on a priority consumption list, so as much as possible is used before expiry.
- The actual first-quarter numbers: of about $264,000 in expired inventory, about $168,000 was retested and extended, about $42,000 returned to suppliers, about $36,000 prioritized for production, and only $18,000 scrapped.

### 5. "FTR went from 91.2% to 96.8%. Was that all down to your system?"
- You can't say that. FTR is an all-category, audit-basis metric, and the case says the improvement is "mainly attributed to" fewer trim-aging problems, not all of it.
- What maps more directly to this case is trim-related 8Ds (an average of 6.2 → 1.1 per quarter) and the expired inventory share (22% → 3%).

### 6. "Could management accept $18,000 of scrap in the first quarter?"
- The $18,000 was only the part finally scrapped out of about $264,000 of expired inventory in the first quarter; the rest was retested and extended, returned to suppliers or prioritized for production.
- It was a one-time cost to clear legacy expired stock, mainly interlining over 14 months old and elastic over 9 months old, and using that material would have been planting risk in bulk production.
- After that, scrap averaged about $2,500 a quarter. Who bore that scrap and how management approved it isn't recorded in the case, so don't fill it in on the spot.

## 5. Common mistakes

- **Calling 6.0 N/cm an industry standard or regulation**: it's the minimum in the brand's internal spec; the shelf lives for each trim type are also the brand's internal recommended values, not regulations or a common industry standard.
- **Treating correlation as proven cause**: the Pareto shows storage time is strongly correlated with problem lots; the real confirmation comes from the measured drop in peel strength on that interlining lot.
- **Crediting all of the FTR improvement to this system**: FTR is all-category on the audit basis, and the case only says it's mainly attributed to fewer trim-aging problems.
- **Leaving out storage conditions as a root cause**: without temperature and humidity control, hot-melt adhesive aging and spandex degradation speed up, so talking about FIFO without temperature and humidity leaves the root cause incomplete.
- **Talking only about results, not the cost**: the one-time scrap of about $18,000 in the first quarter and about $2,500 a quarter after should both be raised; the case doesn't record the equipment investment amount, so don't make one up.

## 6. Debrief: if I did it again

- Trims should have been managed as materials that "expire", the same as fabric, from the start, with intake labels and a WMS shelf-life field in place when the warehouse was set up, rather than waiting for a bulk delamination to find out.
- Some trim shelf lives are still only recommended values with no basis listed, and should get accelerated aging or comparison tests the way interlining did, then be adjusted based on the data.
- Legacy expired stock was cleared in one go; if monthly expiry reviews and priority consumption had started earlier, the first-quarter scrap might have been smaller.
