## 1. Background

- **Company**: U.S. apparel brand, with annual procurement of ~5 million pieces; trims and accessories (fusible interlining, elastic bands, zippers, sewing thread, buttons, etc.) are centrally sourced from brand-nominated suppliers and distributed to garment factories
- **Current State**: The brand's trim warehouse holds ~$1.2M in trim inventory with turnover cycles ranging from 3 to 12 months. However, there is no trim shelf-life management system:
  1. **Overstocked fusible interlining**: Some fusible interlining has been stored in the warehouse for over 12 months; the hot-melt adhesive coating's bond strength may have degraded (especially in high-temperature, high-humidity storage environments), but no one tracks or retests it
  2. **Elastic band aging**: Spandex elastic bands lose elastic recovery after prolonged storage, but the warehouse issues materials on a "first found, first used" basis rather than FIFO
  3. **Sewing thread strength degradation**: Some natural fiber sewing thread (cotton) loses strength in high-humidity environments
- **Triggering Event**: A bulk order of dress shirts exhibited fusible interlining delamination (similar to [RM-005](case:RM-005)). Investigation revealed the interlining had been in storage for 14 months; peel strength had decreased from 8.2 N/cm at intake to 5.1 N/cm (below the brand's internal minimum specification of 6.0 N/cm). The factory's IQC tested and passed it at intake, but no retest was performed 14 months later when it went into production.
- **Improvement Goal**: Establish a trim shelf-life management system to reduce production defects caused by trim aging

---

## 2. Root Cause Analysis

### 2.1 Trim-Related Quality Issue Pareto

A Pareto analysis was conducted on all trim-related 8D cases and final inspection rejections from the past 2 years:

| Trim Type | Issue Type | % of Trim-Related Rejections | Correlation with Storage Duration |
| :--- | :--- | :---: | :--- |
| Fusible interlining | Delamination / bubbling | 32% | Lots stored > 9 months accounted for 78% of problem lots |
| Elastic band | Insufficient recovery / relaxation | 24% | Lots stored > 6 months accounted for 65% of problem lots |
| Sewing thread | Frequent thread breakage | 15% | Cotton thread stored > 12 months |
| Zipper | Color deviation (metal oxidation) | 12% | Metal zippers stored > 6 months |
| Button | Color shift / gloss change | 8% | Resin buttons stored > 12 months |
| Other | — | 9% | — |

The correlation between storage duration and quality issues was highly apparent.

### 2.2 Root Causes

1. **No shelf-life concept**: Trims were treated as materials with "unlimited usable life." Unlike fabric, no one considered that trims could "expire."
2. **Uncontrolled storage conditions**: The trim warehouse had no temperature or humidity control; summer temperatures reached 38 °C with 85% RH — accelerating hot-melt adhesive aging and spandex degradation
3. **No FIFO enforcement**: Warehouse issued materials by convenience of access rather than intake date; newly arrived trims were stacked in front and used first, while older stock was pushed further back
4. **No pre-expiration retesting**: Even when trims had been stored for extended periods, no retesting was performed before they went into production

---

## 3. System Development

### 3.1 Trim Classification Shelf-Life Standards

| Trim Type | Recommended Shelf Life | Key Degradation Mechanism | Basis |
| :--- | :--- | :--- | :--- |
| **Fusible interlining** | **9 months** | Hot-melt adhesive crosslink aging, moisture absorption reduces bond strength | Supplier recommendation + accelerated aging test validation |
| **Elastic band (spandex-containing)** | **6 months** | Spandex UV degradation, thermo-oxidative aging | Spandex supplier technical documentation |
| **Sewing thread (cotton / poly-cotton)** | **12 months** | Cotton fiber strength loss from moisture absorption | ASTM D204 single-strand breaking strength, comparing new and stored thread from the same lot |
| **Sewing thread (polyester)** | **24 months** | Polyester is relatively stable | — |
| **Metal zipper** | **6 months** | Surface oxidation, salt spray corrosion | Reference [RM-002](case:RM-002) |
| **Resin zipper** | **18 months** | Relatively stable | — |
| **Resin button** | **18 months** | UV discoloration, plasticizer migration | — |
| **Metal button / snap fastener** | **12 months** | Surface oxidation | — |
| **Label / hangtag** | **24 months** | Paper discoloration, adhesive label delamination | — |

**Shelf-life start date**: Calculated from the trim supplier's manufacturing date (not the warehouse intake date). Suppliers must indicate the manufacturing date on packaging.

### 3.2 Storage Condition Controls

| Requirement | Standard | Measure |
| :--- | :--- | :--- |
| Temperature | <= 30 °C | Install air conditioning or ventilation system |
| Humidity | <= 70% RH | Dehumidifiers (in fusible interlining and elastic band zones) |
| Light protection | Avoid direct sunlight | Blackout curtains / enclosed warehouse |
| Temperature/humidity monitoring | Continuous recording | Digital temperature/humidity loggers, daily reports |

### 3.3 FIFO Implementation

- **Intake labeling**: Each package of trims receives a label at intake, indicating supplier manufacturing date, intake date, and shelf-life expiration date
- **Location management**: Same trim type arranged by expiry date (counted from the production date); earliest-expiring lots placed at the picking point
- **System control**: Shelf-life information entered into WMS; the system automatically recommends the earliest-expiring lot (by production date) when issuing materials
- **Monthly inventory review**: Monthly review of inventory nearing expiration (remaining shelf life <= 30 days); flagged for priority consumption

### 3.4 Pre-Expiration Retesting

| Condition | Action |
| :--- | :--- |
| **80%** of shelf life reached, counted from the production date | System auto-alert → prioritize for production consumption |
| **100%** of shelf life reached, counted from the production date | **Suspend use** → sample and retest key specifications |
| Retest passes | Extend use (maximum extension = 30% of original shelf life), labeled "extended — retest passed" |
| Retest fails | Scrap or return to supplier |

**Retest Items**:
- Fusible interlining: Peel strength (180° peel)
- Elastic band: Stretch recovery rate
- Sewing thread: Breaking strength
- Metal zipper / button: Visual appearance (oxidation) + pull strength

---

## 4. Verified Results

After 2 quarters of shelf-life management system implementation:

| Metric | Before | After | Target |
| :--- | :---: | :---: | :---: |
| FTR (all categories, audit basis) | **91.2%** | **96.8%** | 95% |
| Trim-related 8D cases | 6.2 per quarter | 1.1 per quarter | — |
| Expired trim inventory proportion | 22% | 3% | <= 5% |
| Trim scrap cost | First quarter: $18,000 (clearing legacy expired inventory) | $2,500 per quarter average | — |

The expired trim inventory proportion is by inventory value. Before improvement, about $264,000 of the roughly $1.2M trim inventory was expired; in the first quarter about $168,000 was retested and extended, about $42,000 returned to suppliers, about $36,000 prioritized for production, and $18,000 scrapped. After improvement, expired inventory was about 3%.

**Note**: FTR is the all-category audit-basis rate (lots passing first final inspection / lots inspected), not trims alone; the improvement over the period is mainly attributed to fewer trim-aging problems. During the first quarter of implementation, $18,000 of legacy expired trims were cleared (primarily fusible interlining over 14 months old and elastic bands over 9 months old) — this was a one-time cost. Subsequently, through FIFO and early-consumption alerts, scrap costs decreased significantly.

---

## 5. Interview STAR Script

> **Interviewer Question**: "What is your experience with trim quality management?"

- **Situation**: "A batch of dress shirts had fusible interlining delamination. Tracing revealed the interlining had been in stock for 14 months, with peel strength dropping from 8.2 at intake to 5.1. Further analysis showed that 78% of interlining quality issues came from lots stored over 9 months — we had no concept of trim shelf life."
- **Task**: "I was responsible for establishing a trim shelf-life management system."
- **Action**:
  1. Established classification-based shelf-life standards for 9 categories of trims (sewing thread split into cotton/poly-cotton and polyester), based on each trim's supplier documents, accelerated aging or comparison tests, some as recommended values (fusible interlining 9 months, elastic band 6 months, etc.);
  2. Implemented storage condition controls (temperature <= 30 °C, humidity <= 70% RH), FIFO location management + WMS system control;
  3. Automatic alert at 80% of shelf life for priority consumption; suspension of use at 100% with retesting; retest-pass allows 30% extension; retest-fail triggers scrapping.
- **Result**: "Trim-related 8D cases dropped from 6.2 to 1.1 per quarter, expired inventory fell from 22% to 3%. A one-time $18K was spent clearing legacy expired stock in the first quarter, after which quarterly scrap dropped to $2.5K. This case made me realize that trim management is an easily overlooked but high-impact element of the quality system."
