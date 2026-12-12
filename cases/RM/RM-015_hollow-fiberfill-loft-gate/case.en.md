## 1. Background and pre-production risk

- **Material**: 7D hollow 3D-crimped polyester staple fiber, 64 mm, silicone finished ("siliconized" fiber), used as fill for down-alternative comforters.
- **Program**: The home private label of a large US retail chain; about 40,000 comforters, each with about 1.1 kg of fill, about 44 t of fiber a year. Fiber from the current supplier A is already in bulk use.
- **Trigger**: With A's capacity close to full, purchasing brought in a new fiber supplier B as a second source, with cost a secondary consideration (it quoted about $0.12 per kilogram less), with the same denier, length and hollowness as A on its specification sheet. Under the customer's rules, a change of fill supplier counts as a new material and must pass the gate before bulk use.
- **Source of the requirements**: Customer fill specification (not a legal requirement): loft retention ≥ 85%. Customer method: the fiber under test is made into a 50 × 50 cm test mini-comforter (same shell fabric, 250 g fill), conditioned per ASTM D1776, and its initial center height measured under a 300 g light plate; it is compressed for 5,000 cycles at 70% compression, washed and dried 3 times per the care label procedure, conditioned and measured again, and the retention calculated.
- **Risk**: A's fiber gives 90%; B's submitted lot gave only **72%**, and the mini-comforters turned visibly thinner and boardy after cyclic compression.

## 2. Root cause analysis

1. **Mechanism**:
   - The 3D crimp of hollow polyester comes from asymmetric quenching in spinning: the two sides of the fiber cross-section differ in orientation and crystallinity, shrink unequally during relaxation heat setting, form a helical crimp and are fixed at the setting temperature. When the setting temperature is too low, the crimp does not fully develop and what forms is not firmly set; under repeated compression it is pulled straight, the fibers no longer hold one another apart, and loft falls.
   - The silicone finish forms a lubricating film on the fiber surface, so that after compression the fibers can slide apart and return to place. The silicone must crosslink at a sufficient temperature to be wash-durable; if crosslinking is incomplete, the silicone washes off, inter-fiber friction rises and recovery worsens.
2. **Process difference**: An on-site audit found that B's relaxation heat setting ran at 130 °C (A at 170 °C) to save energy and raise line speed. Both suppliers apply the silicone before heat setting and rely on the setting heat to crosslink it.
3. **Measurements**: Crimp count (referencing ASTM D3937, crimps within 25 mm, mean of 20 fibers, with pretension and counting rules agreed by both parties and written into the specification) was 7.6 for A and 4.8 for B; silicone content (silicon measured by an agreed XRF method and converted to silicone, counting both crosslinked and uncrosslinked residual silicone) for B was 0.32% before washing and 0.12% after 3 washes, against 0.27% after washing for A.

## 3. Verification (single-factor gradient)

Using the same spinning lot and the same silicone add-on, B changed only the relaxation heat setting temperature and made one small trial lot at each, tested by the method in section 1 with 3 test mini-comforters per group:

| Setting temperature | Crimp count (per 25 mm) | Silicone content after 3 washes | Loft retention |
| :--- | :---: | :---: | :---: |
| 130 °C (submitted condition) | 4.8 | 0.12% | 72% |
| 150 °C | 6.4 | 0.20% | 81% |
| 170 °C | 7.4 | 0.27% | 88% |

- Crimp count, silicone content after washing and loft retention all rose together with setting temperature, and the first row matches the submitted lot.
- **Limitation**: Raising the setting temperature affects both crimp setting and silicone crosslinking, so this trial cannot separate their contributions; it only establishes a temperature window.
- **Side effects**: After setting at 170 °C, fiber whiteness and single-fiber breaking force retested by B's outgoing inspection methods, with breaking force also checked by a third-party lab designated by the customer, showed no clear difference from the 130 °C sample; B's energy use rises, and its price advantage narrows from about $0.12 to about $0.07 per kilogram.

## 4. Gate decision and standardization

- **Gate decision**: B's fiber passed **conditionally**. The condition is relaxation heat setting at 170 °C, written into a process sheet confirmed by both parties. 3 trial lots under this condition gave loft retention of 89-92%, mean **91%** (≥ 85%); these 3 lots had crimp counts of 7.2-7.6 per 25 mm and silicone content after 3 washes of 0.26-0.29%. B's first bulk lot is retested by the same method on arrival and only then used for comforter production; until B's first fiber lot passes that retest, comforter production continues on A's fiber (covering roughly the first 2 comforter deliveries).
- **Cost**: Trial production and testing delayed B's introduction by about 5 weeks; the saving narrowed from about $0.12/kg to about $0.07/kg.
- **Standardization**:
  1. The fill fiber purchase specification adds a minimum crimp count of ≥ 7.0 per 25 mm and silicone content after 3 washes of ≥ 0.25%, as incoming inspection items on every lot. The limits come from interpolating the gradient table (85% retention corresponds to a crimp count of about 7.0) and the measured range of the 3 trial lots at 170 °C; because the contributions of crimp and silicone cannot be separated, these two items serve only as screens, and B's fiber also gets a loft retention test on every 5th incoming lot (about 4 t per lot) and at least once a quarter;
  2. When a new fill supplier is introduced, a loft retention test with cyclic compression plus laundering is required in addition to outgoing properties such as denier and length;
  3. The supplier's setting temperature, silicone type and add-on are key process parameters, and changes must be notified and retested.

## 5. STAR

- **Situation**: The current fiber supplier was near full capacity, so a second supplier was brought in, but its hollow polyester fill fiber had loft retention after cyclic compression plus laundering was only 72% against a customer requirement of 85%.
- **Task**: Decide before comforter bulk whether this supplier could be introduced.
- **Action**: An on-site audit found relaxation heat setting at only 130 °C; gradient trial lots at 130, 150 and 170 °C confirmed that crimp count, silicone content after washing and loft retention all rise with temperature.
- **Result**: 3 trial lots at 170 °C averaged 91%, and the fiber passed the gate conditionally. The cost was a delay of about 5 weeks and a saving narrowed from about $0.12 to about $0.07 per kilogram.
