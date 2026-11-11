## 1. Background and problem

A basic cotton-stretch T-shirt had no concentrated quality incident, but its e-commerce total return rate stood at **16.8%** for 8 consecutive weeks, above the 12–13% of similar basic T-shirts (about 360,000 pcs sold per quarter). Linking orders, returns and reviews showed that size/fit returns were **8.6%** of units sold (more than half of all returns for the style), mostly described as "tight in the chest", "too short" or "didn't fit after buying the recommended size". Measured product dimensions were within tolerance overall, so the problem was closer to fit and incomplete recommendation information.

## 2. End-to-end tracing

- A common key was built across orders, size, color, warehouse, return reason, review text and customer-service compensation records.
- "Wrong size" was split into five categories (tight in the chest, too short, tight at the cuff, prefers a looser fit, chose the wrong size), so one vague code would not hide different causes.
- Data were stratified by size segment, body-type questionnaire, channel and ad landing page, to rule out bias from a single warehouse or promotion.

## 3. Root Cause and improvement

1. Chest increments in the plus-size segment were too small: static measurements passed, but wearing ease was tight;
2. The product page gave only height/weight recommendations, without chest, body length or fit ease;
3. Reason options in the returns portal were too coarse, and the warehouse rewrote them freely at receiving, so the data were mixed for a long time and could not feed back to the pattern room;
4. Review scraping did not distinguish "product size problem" from "consumer prefers a looser fit".

## 4. Continuous improvement Verification

- Local chest and body-length adjustments were made to the plus-size segment of the style, keeping the regular-size fit unchanged.
- The product page added a garment measurement table, model body type, flat-measurement points and a "closer fit / looser fit" note.
- Two rounds of A/B testing on the size recommendation module compared recommendation clicks, add-to-cart, returns and exchange rates, rather than looking at conversion alone.
- After 8 comparable weeks, size-related returns fell from **8.6% to 6.1%** (about 8,900 fewer units per quarter), and the style's total return rate fell to 14.5%; the exchange rate rose while net returns fell, showing some demand moved from returns to exchanges.
- **Observation period and separating the measures**: the 8 weeks started the week the new plus-size goods were floor-set, and the page redesign went live at the same time, so the three measures overlap and the 6.1% cannot be attributed wholly to any one of them. What can be separated:
  - Recommendation module: the second A/B round ran after both the new goods and the new page were live, with about 40,000 orders each in test and control; size-related returns were 5.8% vs 6.5%, so the recommendation module contributed about 0.7 percentage points;
  - Fit: stratified by size segment, the plus-size segment (XL–XXL, about 25% of sales) fell from 13.2% to 8.4%, and the regular-size segment (fit unchanged) from 7.1% to 5.3%. The much larger drop in the plus-size segment supports root cause 1; the regular-size drop came from the page and recommendations.
- **Exchange basis**: return rates in this case exclude exchanges. Exchanges are counted separately and rose from 2.1% to 3.0%; counting exchanges, size-related returns plus exchanges fell from 10.7% to 9.1%.

## 5. Control mechanism

1. A weekly SKU–size–reason Pareto is produced, and a fit review is triggered only above the alert line;
2. Return reason codes are shared by customer service, the warehouse and QA, with audit samples kept;
3. After any change to the size chart, recommendation logic or fit, observe for at least one full promotion cycle.

## 6. STAR Talking Points

- **Situation**: no major incident, but size-related returns on a basic T-shirt stayed high for a long time.
- **Task**: determine whether the returns came from the fit, the page information or the recommendation algorithm.
- **Action**: standardized return reason codes and linked order and review data; adjusted the plus-size fit, redesigned the page, and A/B tested the size recommendation module (fit and page went live together without an A/B test, so their effect was read by size-segment stratification).
- **Result**: size-related returns fell from 8.6% to 6.1% (excluding exchanges; the exchange rate rose from 2.1% to 3.0%), with the recommendation module contributing about 0.7 percentage points as verified by A/B testing and the largest drop in the plus-size segment; the total return rate fell from 16.8% to 14.5%, and a weekly continuous improvement loop was established.
