/* JOW Senior School notes pack – Grade 12 – loaded only when needed */
window.JOW_SENIOR=(window.JOW_SENIOR||[]).concat([
/* ===================== MATHEMATICS GRADE 12 ===================== */
{s:"mathematics",g:"12",key:"g12-mat-integration",d:{strand:"4.0 Calculus",substrand:"Integration and Area under a Curve",order:1,
notes:`## Integration – the reverse of differentiation
If dy/dx = f(x), then y = ∫f(x) dx (the **anti-derivative**).
**Rule:** **∫axⁿ dx = axⁿ⁺¹/(n + 1) + c** (n ≠ −1); **c** is the **constant of integration**.
- ∫x² dx = x³/3 + c
- ∫6x dx = 3x² + c
- ∫5 dx = 5x + c
- ∫(3x² − 4x + 2) dx = **x³ − 2x² + 2x + c**
## Finding c
Given dy/dx = 2x + 3 and the curve passes through (1, 6): y = x² + 3x + c → 6 = 1 + 3 + c → c = 2 → **y = x² + 3x + 2**.
## Definite integrals
**∫ₐᵇ f(x) dx = [F(x)]ₐᵇ = F(b) − F(a)** (no c needed).
∫₁³ 2x dx = [x²]₁³ = 9 − 1 = **8**.
## Area under a curve
The area between y = f(x), the **x-axis** and x = a to x = b is **∫ₐᵇ f(x) dx**.
Example: area under y = x² from x = 0 to x = 3: [x³/3]₀³ = 9 square units.
Areas **below** the x-axis give a **negative** value – take the **absolute value** and find parts separately.
## Approximate methods
- **Trapezium rule:** Area ≈ ½h[y₀ + yₙ + 2(y₁ + y₂ + … + yₙ₋₁)], h = strip width
- **Mid-ordinate rule:** Area ≈ h(sum of mid-ordinates)
Using more strips gives a more accurate answer.
## Kinematics
- **Velocity v = ∫a dt**; **displacement s = ∫v dt**
- **Distance travelled** = area under a velocity–time graph
Example: v = 3t² + 2 (m/s); distance in the first 2 s = [t³ + 2t]₀² = 8 + 4 = **12 m**.`,
questions:[mcq("∫x² dx =",["x³/3 + c","2x + c","x³ + c","3x² + c"],"A"),
mcq("∫6x dx =",["x⁶ + c","3x² + c","6x² + c","6 + c"],"B"),
mcq("∫(3x² − 4x + 2) dx =",["3x³ − 4x² + 2x + c","x³ − 4x² + 2 + c","x³ − 2x² + 2x + c","6x − 4 + c"],"C"),
mcq("∫₁³ 2x dx =",["9","10","4","8"],"D"),
mcq("The area under y = x² from x = 0 to x = 3 is:",["9 square units","27 square units","3 square units","6 square units"],"A"),
mcq("The letter c in indefinite integration is the:",["Area","Constant of integration","Gradient","Coefficient"],"B"),
mcq("If v = 3t² + 2, the distance covered in the first 2 seconds is:",["8 m","10 m","12 m","14 m"],"C"),
mcq("An area below the x-axis gives an integral that is:",["Always zero","Always larger","Undefined","Negative"],"D")]}},

{s:"mathematics",g:"12",key:"g12-mat-vectors",d:{strand:"3.0 Geometry and Measurement",substrand:"Vectors II",order:2,
notes:`## Vectors in three dimensions
A vector in 3D: **r = xi + yj + zk** or column form (x, y, z), where **i, j, k** are **unit vectors** along the x, y and z axes.
**Magnitude:** |r| = **√(x² + y² + z²)**. |2i + 3j + 6k| = √(4 + 9 + 36) = √49 = **7**.
**Unit vector** in the direction of r = r ÷ |r|.
## Position vectors
The position vector of A is **OA = a**. Then **AB = b − a**.
A(1, 2, 3), B(4, 6, 3): AB = (3, 4, 0); |AB| = **5**.
## Midpoint and ratio theorem
- Midpoint M of AB: **m = ½(a + b)**
- Point P dividing AB **internally** in the ratio m : n: **p = (na + mb)/(m + n)**
- Point dividing AB **externally** in the ratio m : n: **p = (−na + mb)/(m − n)**
Example: P divides AB internally in the ratio 2 : 1 → p = (a + 2b)/3.
## Collinearity
Points A, B and C are **collinear** if **AB = kBC** (or AB = kAC) for some scalar k and they share a point.
A(1, 1), B(3, 5), C(4, 7): AB = (2, 4), BC = (1, 2) → AB = 2BC → collinear.
## Vector geometry proofs
Express vectors in terms of two base vectors (e.g. **a** and **b**), write the same vector in two ways and **equate coefficients** to find unknown scalars (used to find where lines intersect).
## Applications
Displacement, velocity and forces in physics and engineering; navigation (resultant of a boat's velocity and a current); computer graphics.`,
questions:[mcq("The magnitude of 2i + 3j + 6k is:",["7","11","49","√11"],"A"),
mcq("If OA = a and OB = b, then AB =",["½(a + b)","b − a","a − b","a + b"],"B"),
mcq("A(1, 2, 3) and B(4, 6, 3). The length of AB is:",["25","√7","5","7"],"C"),
mcq("The position vector of the midpoint of AB is:",["a − b","2(a + b)","b − a","½(a + b)"],"D"),
mcq("P divides AB internally in the ratio 2 : 1. Then p =",["(a + 2b)/3","(2a + b)/3","(a + b)/2","(2a − b)/3"],"A"),
mcq("Points are collinear if:",["They form a triangle","AB = kBC and they share a point","AB is perpendicular to BC","AB = 0 only"],"B"),
mcq("A unit vector has a magnitude of:",["Any value","10","1","0"],"C"),
mcq("The unit vectors along the x, y and z axes are:",["a, b, c","x, y, z","p, q, r","i, j, k"],"D")]}},

{s:"mathematics",g:"12",key:"g12-mat-statistics",d:{strand:"5.0 Statistics and Probability",substrand:"Statistics II: Measures of Dispersion",order:3,
notes:`## Measures of dispersion (spread)
Show how **spread out** data is around the average.
- **Range** = highest − lowest value
- **Quartiles:** Q₁ (lower, 25%), Q₂ (**median**, 50%), Q₃ (upper, 75%)
- **Interquartile range = Q₃ − Q₁**; **semi-interquartile range = ½(Q₃ − Q₁)**
- **Percentiles/deciles** – divide data into 100/10 parts
## Cumulative frequency curve (ogive)
Plot **cumulative frequency** against the **upper class boundaries**; read the median at n/2, Q₁ at n/4 and Q₃ at 3n/4.
## Variance and standard deviation
- **Mean x̄ = Σx/n** (or Σfx/Σf)
- **Variance σ² = Σ(x − x̄)²/n = Σx²/n − x̄²**
- **Standard deviation σ = √variance**
Example: 2, 4, 6, 8: x̄ = 5; deviations² = 9, 1, 1, 9 → Σ = 20 → variance = 5 → **σ = √5 ≈ 2.24**.
**Grouped data:** use **mid-points** and frequencies: σ² = Σf(x − x̄)²/Σf.
**Assumed mean method:** d = x − A; x̄ = A + Σfd/Σf; σ² = Σfd²/Σf − (Σfd/Σf)².
## Effects of changes
- Adding a constant to all values **changes the mean** but **not the standard deviation**
- Multiplying all values by k multiplies **both mean and σ by k**
## Interpretation
A **small standard deviation** means values are **close to the mean** (consistent); a large one means they are widely spread. Example: two classes with the same mean of 60%: the class with σ = 5 performed more consistently than the class with σ = 15.`,
questions:[mcq("The interquartile range is:",["Q₃ − Q₁","Q₂ − Q₁","Highest − lowest","½(Q₃ + Q₁)"],"A"),
mcq("The median is the same as the:",["Range","Second quartile (Q₂)","First quartile","Third quartile"],"B"),
mcq("The variance of 2, 4, 6, 8 is:",["4","2.24","5","20"],"C"),
mcq("Standard deviation is the:",["Square of the variance","Mean of the data","Range ÷ 2","Square root of the variance"],"D"),
mcq("On an ogive, cumulative frequency is plotted against:",["Upper class boundaries","Mid-points","Lower class limits","Frequencies"],"A"),
mcq("Adding 10 to every value in a data set changes the:",["Neither","Mean but not the standard deviation","Standard deviation only","Both mean and standard deviation"],"B"),
mcq("A smaller standard deviation shows that data is:",["Always larger","Incorrect","More consistent (closer to the mean)","More spread out"],"C"),
mcq("For grouped data, the values used to calculate the mean are the:",["Class widths","Upper limits","Cumulative frequencies","Class mid-points"],"D")]}},

{s:"mathematics",g:"12",key:"g12-mat-linprog",d:{strand:"1.0 Numbers and Algebra",substrand:"Linear Programming",order:4,
notes:`## What is linear programming?
A method of finding the **best (optimal)** solution – **maximum profit** or **minimum cost** – subject to **constraints** (limits) expressed as **linear inequalities**.
## Steps
1. **Define variables** – e.g. x = number of tables, y = number of chairs
2. **Write the constraints** as inequalities (including **x ≥ 0, y ≥ 0**)
3. **Draw the lines** and shade the **unwanted regions** – the unshaded area is the **feasible region**
4. **Write the objective function** – e.g. Profit P = 400x + 300y
5. **Find the optimum** using the **vertices (corners)** of the feasible region or a **search line** (a line parallel to the objective function moved across the region)
## Drawing inequalities
- **≤ or ≥** – solid line (points on the line are included)
- **< or >** – broken (dashed) line
- Test a point such as (0, 0) to decide which side to shade
## Worked example
A carpenter makes tables (x) and chairs (y).
- Wood: 2x + y ≤ 10
- Time: x + 2y ≤ 8
- x ≥ 0, y ≥ 0
Profit **P = 400x + 300y**.
**Vertices:** (0, 0), (5, 0), (0, 4) and the intersection of 2x + y = 10 and x + 2y = 8 → **(4, 2)**.
- P(5, 0) = 2 000; P(0, 4) = 1 200; **P(4, 2) = 1 600 + 600 = 2 200** ← maximum
So make **4 tables and 2 chairs** for a maximum profit of **KSh 2 200**.
## Integer solutions
When items must be whole numbers, choose the best point with **whole-number coordinates** inside the feasible region.
## Applications
Business production planning, farming (crop mix), diet planning (minimum cost meeting nutrient needs), transport and scheduling.`,
questions:[mcq("The region that satisfies all constraints is the:",["Feasible region","Objective region","Shaded region always","Search line"],"A"),
mcq("The function to be maximised or minimised is the:",["Vertex","Objective function","Constraint","Inequality"],"B"),
mcq("An inequality with ≤ is drawn using a:",["Curve","Dotted circle","Solid line","Broken line"],"C"),
mcq("The lines 2x + y = 10 and x + 2y = 8 intersect at:",["(2, 4)","(5, 0)","(0, 4)","(4, 2)"],"D"),
mcq("Using P = 400x + 300y, the profit at (4, 2) is:",["2 200","2 000","1 200","1 400"],"A"),
mcq("The optimum value is usually found at a:",["Midpoint of a line","Vertex of the feasible region","Point outside the region","The origin always"],"B"),
mcq("Non-negativity constraints are:",["x = y","x + y = 0","x ≥ 0, y ≥ 0","x ≤ 0, y ≤ 0"],"C"),
mcq("A line moved parallel to the objective function to find the optimum is a:",["Constraint","Boundary","Axis","Search line"],"D")]}},

{s:"mathematics",g:"12",key:"g12-mat-finance",d:{strand:"1.0 Numbers and Algebra",substrand:"Financial Mathematics: Compound Interest, Depreciation, Hire Purchase and Income Tax",order:5,
notes:`## Simple and compound interest
- **Simple interest I = PRT/100**
- **Compound interest** – interest is added to the principal each period: **A = P(1 + r/100)ⁿ**; **compound interest = A − P**
Example: KSh 50 000 at 10% p.a. compounded annually for 2 years: A = 50 000 × 1.1² = **60 500** → interest **10 500**.
**More frequent compounding:** half-yearly → rate r/2 and 2n periods; quarterly → r/4 and 4n periods.
## Appreciation and depreciation
- **Appreciation** (value increases, e.g. land): A = P(1 + r/100)ⁿ
- **Depreciation** (value falls, e.g. vehicles, machines): **A = P(1 − r/100)ⁿ**
Example: a motorbike bought at KSh 200 000 depreciates at 20% p.a.: after 2 years 200 000 × 0.8² = **128 000**.
## Hire purchase
Buying goods by paying a **deposit** and **instalments** over a period.
- **Hire purchase price = deposit + (number of instalments × instalment)**
- **Carrying charge (extra paid) = HP price − cash price**
Example: cash price 30 000; deposit 6 000 plus 12 instalments of 2 500 → HP price = 36 000; extra = **6 000**.
**Interest rate** on hire purchase can be found using the compound interest formula on the balance.
## Income tax (PAYE)
**Pay As You Earn** – tax deducted from salaries by employers and paid to **KRA**.
- **Taxable income** = basic salary + taxable allowances (− allowable deductions such as pension contributions)
- Tax is charged in **bands** at increasing rates; **personal relief** is deducted from the tax charged
- Other deductions: **SHIF** (health), **NSSF** (pension), **Housing Levy**
- **Net pay = gross pay − all deductions**
(Tax bands and rates change – always use the current KRA table given.)
## Commission and discount
Commission = % of sales; **discount** = reduction on marked price; **profit % = profit ÷ cost price × 100**.`,
questions:[mcq("The compound interest formula for the amount is:",["A = P(1 + r/100)ⁿ","A = PRT/100","A = P(1 − r/100)ⁿ","A = P + r"],"A"),
mcq("KSh 50 000 at 10% p.a. compounded annually for 2 years amounts to:",["KSh 61 000","KSh 60 500","KSh 60 000","KSh 55 000"],"B"),
mcq("The formula for depreciation is:",["A = PRT","A = P/r","A = P(1 − r/100)ⁿ","A = P(1 + r/100)ⁿ"],"C"),
mcq("A KSh 200 000 motorbike depreciating at 20% p.a. is worth after 2 years:",["KSh 120 000","KSh 160 000","KSh 140 000","KSh 128 000"],"D"),
mcq("Cash price 30 000; deposit 6 000 plus 12 × 2 500. The extra paid on hire purchase is:",["KSh 6 000","KSh 30 000","KSh 36 000","KSh 2 500"],"A"),
mcq("For half-yearly compounding over n years, the number of periods is:",["4n","2n","n","n/2"],"B"),
mcq("PAYE tax is collected by:",["NSSF","IEBC","KRA","KEBS"],"C"),
mcq("Net pay equals:",["Basic salary plus allowances","Tax plus relief","Gross pay plus tax","Gross pay minus all deductions"],"D")]}},

{s:"mathematics",g:"12",key:"g12-mat-binomial",d:{strand:"1.0 Numbers and Algebra",substrand:"Binomial Expansion and Probability Distributions",order:6,
notes:`## Binomial expansion
Expanding **(a + b)ⁿ**. **Pascal's triangle** gives the coefficients:
- n = 0: 1
- n = 1: 1 1
- n = 2: 1 2 1
- n = 3: 1 3 3 1
- n = 4: 1 4 6 4 1
- n = 5: 1 5 10 10 5 1
Each number is the **sum of the two above it**.
**(a + b)³ = a³ + 3a²b + 3ab² + b³**
Powers of **a decrease** from n to 0 while powers of **b increase** from 0 to n; there are **n + 1 terms**.
Example: (1 + 2x)⁴ = 1 + 4(2x) + 6(2x)² + 4(2x)³ + (2x)⁴ = **1 + 8x + 24x² + 32x³ + 16x⁴**.
## Approximations
Use the first few terms to estimate values: (1.02)⁵ = (1 + 0.02)⁵ ≈ 1 + 5(0.02) + 10(0.02)² = 1 + 0.1 + 0.004 = **1.104**.
## Combinations (nCr)
**ⁿCᵣ = n! ÷ [r!(n − r)!]** – the r-th coefficient in the expansion. ⁵C₂ = 10.
## Binomial probability
For **n independent trials**, each with probability **p** of success and **q = 1 − p** of failure:
**P(r successes) = ⁿCᵣ pʳ qⁿ⁻ʳ** – the terms of **(q + p)ⁿ**.
Example: a fair coin tossed 3 times; P(exactly 2 heads) = ³C₂ × (½)² × (½) = 3/8.
## Probability distributions
A table listing all outcomes and their probabilities; the probabilities **add up to 1**.
- **Expected value (mean) E(X) = Σx·P(x)**
- For a binomial distribution: **mean = np**, **variance = npq**
Example: 20 seeds each with germination probability 0.8 → expected number germinating = **16**.`,
questions:[mcq("The coefficients of (a + b)⁴ are:",["1 4 6 4 1","1 3 3 1","1 5 10 10 5 1","1 2 1"],"A"),
mcq("The number of terms in the expansion of (a + b)ⁿ is:",["2n","n + 1","n","n − 1"],"B"),
mcq("The coefficient of x² in (1 + 2x)⁴ is:",["12","16","24","6"],"C"),
mcq("Using the first three terms, (1.02)⁵ is approximately:",["1.100","1.02","1.010","1.104"],"D"),
mcq("⁵C₂ equals:",["10","5","20","25"],"A"),
mcq("A fair coin is tossed 3 times. P(exactly 2 heads) is:",["2/3","3/8","1/8","1/2"],"B"),
mcq("The mean of a binomial distribution is:",["n/p","p/n","np","npq"],"C"),
mcq("20 seeds each with germination probability 0.8. The expected number germinating is:",["8","20","4","16"],"D")]}},

{s:"mathematics",g:"12",key:"g12-mat-transformations",d:{strand:"3.0 Geometry and Measurement",substrand:"Matrices and Transformations",order:7,
notes:`## Transformations using matrices
A 2 × 2 matrix **M** maps a point (x, y) to M × (x, y).
**Finding the image:** write the object's coordinates as columns and multiply.
## Common transformation matrices
- **Reflection in the x-axis:** (1 0 / 0 −1)
- **Reflection in the y-axis:** (−1 0 / 0 1)
- **Reflection in y = x:** (0 1 / 1 0)
- **Reflection in y = −x:** (0 −1 / −1 0)
- **Rotation 90° anticlockwise about O:** (0 −1 / 1 0)
- **Rotation 180° about O:** (−1 0 / 0 −1)
- **Rotation 90° clockwise (270° anticlockwise):** (0 1 / −1 0)
- **Enlargement scale factor k about O:** (k 0 / 0 k)
- **Identity (no change):** (1 0 / 0 1)
(Matrices are written row by row: (a b / c d).)
**Rotation through θ anticlockwise:** (cos θ −sin θ / sin θ cos θ).
**Tip:** the images of the **unit points (1, 0) and (0, 1)** give the **columns** of the matrix.
## Stretches and shears
- **Stretch** parallel to the x-axis with factor k (y-axis invariant): (k 0 / 0 1)
- **Shear** with the x-axis invariant: (1 k / 0 1) – areas are **unchanged**
## Successive transformations
Transformation **A followed by B** is given by the matrix **BA** (apply the right-hand matrix first).
## Inverse transformations
The inverse matrix **M⁻¹** maps the image back to the object.
## Area and the determinant
**Area of image = |det M| × area of object**, where det (a b / c d) = **ad − bc**.
Example: M = (3 1 / 2 2): det = 6 − 2 = 4 → an object of area 5 cm² has an image of area **20 cm²**.
A negative determinant shows the orientation is **reversed** (as in a reflection).`,
questions:[mcq("The matrix for reflection in the x-axis is:",["(1 0 / 0 −1)","(−1 0 / 0 1)","(0 1 / 1 0)","(−1 0 / 0 −1)"],"A"),
mcq("The matrix (0 −1 / 1 0) represents:",["Rotation 180°","Rotation 90° anticlockwise about O","Reflection in y = x","Enlargement factor 2"],"B"),
mcq("The matrix (−1 0 / 0 −1) represents:",["Identity","Shear","Rotation of 180° about O","Reflection in the y-axis"],"C"),
mcq("An enlargement with scale factor 3 about O has matrix:",["(1 3 / 0 1)","(3 1 / 1 3)","(0 3 / 3 0)","(3 0 / 0 3)"],"D"),
mcq("The determinant of (3 1 / 2 2) is:",["4","8","6","2"],"A"),
mcq("An object of area 5 cm² is mapped by a matrix with determinant 4. The image area is:",["1.25 cm²","20 cm²","9 cm²","5 cm²"],"B"),
mcq("Transformation A followed by B is represented by:",["A + B","A − B","BA","AB"],"C"),
mcq("Under a shear, the area of a shape:",["Doubles","Becomes zero","Halves","Stays the same"],"D")]}},

{s:"mathematics",g:"12",key:"g12-mat-earth",d:{strand:"3.0 Geometry and Measurement",substrand:"Longitudes and Latitudes (The Earth as a Sphere)",order:8,
notes:`## The Earth as a sphere
- **Great circle** – a circle whose centre is the **centre of the Earth** (e.g. the **equator**, all longitudes)
- **Small circle** – centre not at the Earth's centre (e.g. **latitudes** other than the equator)
- Radius of the Earth R ≈ **6 370 km**
## Latitude and longitude
- **Latitude** – angle **north or south of the equator** (0° to 90°); Nairobi ≈ 1°S
- **Longitude (meridian)** – angle **east or west of the Greenwich (prime) meridian** (0° to 180°); Nairobi ≈ 37°E
- A position is written as (latitude, longitude), e.g. **(1°S, 37°E)**
## Distances along great circles
**1 nautical mile (nm)** = the length of an arc subtending **1 minute (1′)** at the centre of the Earth. So **1° = 60 nm**.
- Distance along a **meridian** = difference in latitude (in minutes) in nm: from (10°N, 30°E) to (20°S, 30°E): 30° × 60 = **1 800 nm**
- Along the **equator**: difference in longitude × 60 nm
## Distances along a parallel of latitude
The radius of the latitude circle is **R cos θ**.
**Distance = difference in longitude (minutes) × cos θ (in nm)**, or in km: (Δλ/360) × 2πR cos θ.
Example: from (60°N, 10°E) to (60°N, 40°E): 30 × 60 × cos 60° = 1 800 × 0.5 = **900 nm**.
**Shortest distance** between two points is along the **great circle** through them.
## Speed
**Knot** = 1 nautical mile per hour. A plane flying 900 nm at 300 knots takes **3 hours**.
## Longitude and time
The Earth rotates **360° in 24 hours**, so **15° = 1 hour** (1° = 4 minutes).
Places **east** of Greenwich are **ahead** in time; places west are behind.
Example: when it is 12:00 noon at Greenwich (0°), at 45°E it is 45 × 4 min = 3 hours ahead → **3:00 p.m.** (Kenya uses **EAT = GMT + 3**.)`,
questions:[mcq("A circle whose centre is the centre of the Earth is a:",["Great circle","Small circle","Latitude circle","Tangent"],"A"),
mcq("One degree of arc on a great circle equals:",["15 nautical miles","60 nautical miles","1 nautical mile","100 km"],"B"),
mcq("The distance from (10°N, 30°E) to (20°S, 30°E) is:",["1 200 nm","3 000 nm","1 800 nm","600 nm"],"C"),
mcq("The radius of a latitude circle at angle θ is:",["R sin θ","R tan θ","R/θ","R cos θ"],"D"),
mcq("The distance from (60°N, 10°E) to (60°N, 40°E) is:",["900 nm","1 800 nm","1 559 nm","450 nm"],"A"),
mcq("Places 15° apart in longitude differ in time by:",["30 minutes","1 hour","15 minutes","4 hours"],"B"),
mcq("When it is noon at Greenwich, the local time at 45°E is:",["12:45 p.m.","6:00 p.m.","3:00 p.m.","9:00 a.m."],"C"),
mcq("One knot is a speed of:",["1 km per hour","60 nm per hour","1 mile per minute","1 nautical mile per hour"],"D")]}},

/* ===================== ENGLISH GRADE 12 ===================== */
{s:"english",g:"12",key:"g12-eng-speaking",d:{strand:"1.0 Listening and Speaking",substrand:"Interviews, Public Speaking, Debates and Negotiation",order:1,
notes:`## Job and college interviews
**Before:** research the organisation, prepare answers to common questions ("Tell us about yourself", "Why should we hire you?", "What are your strengths and weaknesses?"), prepare documents, plan your route and dress smartly.
**During:** greet politely, sit when invited, maintain **eye contact**, listen carefully, give **clear, honest and specific** answers with examples, avoid slang, keep good posture, ask a sensible question at the end.
**After:** thank the panel; follow up if appropriate.
**The STAR method** for answering: **S**ituation, **T**ask, **A**ction, **R**esult.
## Public speaking
- **Know your purpose** (inform, persuade, entertain, inspire) and **audience**
- **Structure:** a strong **opening** (question, story, quotation), clear **body** points, memorable **conclusion**
- **Delivery:** voice projection, varied **pace and pitch**, pauses for effect, gestures, eye contact, controlling nervousness (preparation, breathing)
- **Visual aids** should support, not replace, the speech
## Debating
- **Motion** – the topic (e.g. "Social media does more harm than good")
- **Proposers** support the motion; **opposers** argue against
- Speakers give **arguments with evidence**, **rebut** (respond to) the other side, and keep time
- The **chairperson** maintains order; **points of order** and **points of information**
- Respect opponents – attack **arguments**, not people
## Negotiation and persuasion
Aim for a **win–win** outcome: listen actively, understand the other side's interests, stay calm, use facts, suggest options and compromise.
**Persuasive techniques:** **ethos** (credibility), **pathos** (emotion), **logos** (logic/evidence), rhetorical questions, repetition, the **rule of three**.
## Telephone and online etiquette
Identify yourself, speak clearly, be brief, take messages accurately; in online meetings mute when not speaking and use a suitable background.`,
questions:[mcq("In the STAR method, 'A' stands for:",["Action","Answer","Attitude","Ability"],"A"),
mcq("A good interview answer should be:",["Memorised word for word","Clear, honest and specific","Very long and vague","Full of slang"],"B"),
mcq("In a debate, those who support the motion are the:",["Chairpersons","Timekeepers","Proposers","Opposers"],"C"),
mcq("Responding to the other side's arguments in a debate is:",["Motion","Point of order","Summary","Rebuttal"],"D"),
mcq("Appealing to the audience's emotions is called:",["Pathos","Ethos","Logos","Rebuttal"],"A"),
mcq("A negotiation in which both sides benefit is:",["Deadlock","Win–win","Win–lose","Lose–lose"],"B")]}},

{s:"english",g:"12",key:"g12-eng-reading",d:{strand:"2.0 Reading",substrand:"Critical Reading, Summary Writing and Note-Making",order:2,
notes:`## Critical reading
Reading **actively** to evaluate a text, not just to understand it.
- Identify the **writer's purpose** (inform, persuade, entertain, instruct) and **audience**
- Distinguish **fact** (can be proved) from **opinion** (belief/judgement)
- Detect **bias** – one-sided presentation, loaded words, missing evidence
- Recognise **tone** (serious, humorous, sarcastic, critical, optimistic) and **attitude**
- Evaluate **evidence** and the **reliability** of sources (author, date, publisher)
- Recognise **propaganda** and **fake news** – check other trusted sources
## Inferential reading
Reading "between the lines" – drawing conclusions from clues the writer gives without stating them directly.
## Summary writing
A summary gives the **main points** of a passage **briefly** in **your own words**.
**Steps:**
1. Read the passage and the **question** carefully (what aspect is asked for?)
2. **Identify the relevant points**
3. Make **rough notes**
4. Write a **fair copy** in **continuous prose** (or points if asked), within the **word limit**
**Rules:** no examples, illustrations, repetitions or your own opinions; use your own words; keep the original meaning.
## Note-making
Recording information in a **brief, organised** form for study.
- **Headings and sub-headings**, **numbering**, **abbreviations** (e.g., i.e., govt, approx.) and **symbols** (→, =, &)
- **Methods:** linear (outline) notes, **mind maps**, tables, the **Cornell method** (cue column, notes, summary)
## Reading for study (SQ3R)
**S**urvey, **Q**uestion, **R**ead, **R**ecite, **R**eview.
## Reading speed
Skimming (gist), scanning (specific detail), intensive reading (study), extensive reading (pleasure). Read widely – newspapers, novels, journals – to build vocabulary.`,
questions:[mcq("A statement that can be proved is a:",["Bias","Tone","Fact","Opinion"],"C"),
mcq("Drawing conclusions from clues not directly stated is:",["Skimming","Scanning","Note-making","Inferential reading"],"D"),
mcq("A summary should NOT include:",["Examples and personal opinions","Main points","Your own words","The original meaning"],"A"),
mcq("Presenting only one side using loaded words shows:",["Inference","Bias","Objectivity","Summary"],"B"),
mcq("In SQ3R, the first step is:",["Read","Review","Survey","Question"],"C"),
mcq("A note-making method using a central idea with branches is a:",["Linear outline","Summary","Table of contents","Mind map"],"D")]}},

{s:"english",g:"12",key:"g12-eng-grammar",d:{strand:"3.0 Grammar in Use",substrand:"Conditionals, Reported Speech, Clauses and Common Errors",order:3,
notes:`## Conditional sentences
- **Zero conditional** (general truths): If you **heat** ice, it **melts**.
- **First conditional** (real future possibility): If it **rains**, we **will stay** indoors.
- **Second conditional** (unreal/unlikely present or future): If I **were** the principal, I **would build** a library.
- **Third conditional** (unreal past – regret): If she **had studied**, she **would have passed**.
- **Mixed:** If I **had saved** money, I **would be** rich now.
**Unless** = if not: *Unless you hurry, you will miss the bus.*
## Reported (indirect) speech
**Tense backshift:** present → past; past → past perfect; will → would; can → could.
- "I **am** tired," she said. → She said that she **was** tired.
- "We **will come** tomorrow," they said. → They said that they **would come** the **next day**.
**Changes:** pronouns, and time/place words: now → then; today → that day; here → there; yesterday → the previous day.
**Questions:** "Where do you live?" he asked. → He asked me **where I lived**. (statement word order, no question mark)
**Commands:** "Close the door," she told me. → She told me **to close** the door.
## Clauses
- **Independent (main) clause** – can stand alone
- **Dependent (subordinate) clause** – cannot stand alone:
  - **Noun clause:** *What she said* surprised us.
  - **Adjective (relative) clause:** The boy *who won the race* is my cousin. (who, which, that, whose, whom)
  - **Adverb clause:** *Although it was raining*, we played.
**Sentence types:** simple, **compound** (joined by and, but, or), **complex** (main + subordinate clause), compound-complex.
## Common errors
- **Subject–verb agreement:** *Each of the students **has** a book.* *Neither Ali nor his friends **were** there.*
- **Its / it's**, **their / there / they're**, **lose / loose**, **affect / effect**
- "**Discuss about**" ✗ → **discuss** ✓; "**Return back**" ✗ → **return** ✓
- *I look forward to **hearing** from you.* (not "to hear")`,
questions:[mcq("'If I were the principal, I would build a library' is a:",["Second conditional","First conditional","Third conditional","Zero conditional"],"A"),
mcq("Complete the third conditional: If she had studied, she ___",["passes","would have passed","will pass","would pass"],"B"),
mcq("'I am tired,' she said. In reported speech:",["She says she is tired.","She said that she is tiring.","She said that she was tired.","She said that I am tired."],"C"),
mcq("In reported speech, 'tomorrow' changes to:",["Yesterday","Today","That day before","The next day"],"D"),
mcq("In 'The boy who won the race is my cousin', 'who won the race' is:",["An adjective (relative) clause","A noun clause","An adverb clause","A main clause"],"A"),
mcq("Choose the correct sentence:",["Each of students have books.","Each of the students has a book.","Each of the students have a book.","Each of the students having a book."],"B")]}},

{s:"english",g:"12",key:"g12-eng-writing",d:{strand:"4.0 Writing",substrand:"Functional Writing: CVs, Application Letters, Reports, Minutes and Argumentative Essays",order:4,
notes:`## Curriculum Vitae (CV)
A summary of your **qualifications, skills and experience** for jobs or college.
**Sections:** personal details (name, phone, email – not religion or ID number), **personal profile** (2–3 lines), **education** (most recent first), **skills**, **work experience/attachments**, achievements, hobbies (brief), **referees** (2–3, with permission).
Keep it **1–2 pages**, clear headings, no errors.
## Application (cover) letter – formal letter format
- Writer's address and date (top right or left according to style)
- Recipient's title and address
- **Salutation:** Dear Sir/Madam (or Dear Ms Wanjiku)
- **Heading:** RE: APPLICATION FOR THE POST OF …
- Body: where you saw the advert; why you are suitable (skills, qualifications); availability for interview
- **Closing:** Yours faithfully (if you started with Dear Sir/Madam) / **Yours sincerely** (if you used the name); signature and full name
## Reports
Presents findings on an investigation or event.
**Format:** **title**, **terms of reference** (who asked and why), **procedure/method**, **findings**, **conclusions**, **recommendations**, name, signature, date. Use formal language, often the **passive voice** and numbered points.
## Minutes of a meeting
The official record of a meeting.
**Format:** heading (name of group, date, venue, time), **members present**, **absent with apology**, **in attendance**, **agenda**, **minute numbers** (e.g. MIN 1/2026), preliminaries, **confirmation of previous minutes**, **matters arising**, **AOB** (any other business), adjournment time, signatures of chairperson and secretary.
Written in the **past tense** and **reported speech**.
## Argumentative essays
- **Introduction** – state your **stand (thesis)** clearly
- **Body** – one main argument per paragraph with evidence and examples; address **counter-arguments**
- **Conclusion** – restate your position strongly
Use linking words: **furthermore, moreover, however, on the other hand, consequently, in conclusion**.
## Emails
Clear **subject line**, polite greeting, brief body, sign-off, attachments mentioned; formal tone for official emails.`,
questions:[mcq("In a CV, education is usually listed:",["Alphabetically","Not at all","Most recent first","Oldest first"],"C"),
mcq("A letter beginning 'Dear Sir/Madam' should end with:",["Yours sincerely","Your friend","Best wishes always","Yours faithfully"],"D"),
mcq("The section of a report stating who requested it and why is the:",["Terms of reference","Findings","Recommendations","Procedure"],"A"),
mcq("Minutes of a meeting are written in the:",["Present continuous","Past tense and reported speech","Future tense","Direct speech only"],"B"),
mcq("'AOB' in minutes stands for:",["Agenda of business","Absent on business","Any other business","All other boards"],"C"),
mcq("In an argumentative essay, the writer's stand is stated in the:",["Signature","Appendix","Bibliography","Introduction"],"D")]}},

/* ===================== KISWAHILI GRADE 12 ===================== */
{s:"kiswahili",g:"12",key:"g12-kis-kuzungumza",d:{strand:"1.0 Kusikiliza na Kuzungumza",substrand:"Mahojiano, Mjadala, Hotuba na Maamkizi Rasmi",order:1,
notes:`## Mahojiano
Mazungumzo kati ya **mhoji** (anayeuliza maswali) na **mhojiwa** (anayejibu) kwa lengo maalum, k.m. mahojiano ya **kazi**, ya **redio/televisheni** au ya **utafiti**.
**Mambo ya kuzingatia:**
- Kujiandaa mapema na kuvaa **nadhifu**
- **Kusalimia** kwa adabu na kuketi baada ya kukaribishwa
- Kusikiliza swali kwa makini na kujibu kwa **ufasaha**, **ukweli** na kwa ufupi
- Kudumisha **mtazamo wa macho** na lugha ya mwili inayofaa
- Kushukuru mwishoni
## Mjadala
Majibizano kuhusu **hoja** fulani kati ya pande mbili: **wanaounga mkono** na **wanaopinga**.
- **Mwenyekiti** huongoza mjadala na kudumisha nidhamu
- **Katibu** huandika yanayojadiliwa
- **Mtunza muda** hudhibiti muda
- Wazungumzaji hutoa **hoja zenye ushahidi** na **kujibu hoja** za upande mwingine kwa heshima
## Hotuba
Maelezo rasmi yanayotolewa mbele ya **hadhira**.
**Muundo:** **utangulizi** (salamu kwa kufuata **itifaki** – k.m. "Mgeni rasmi, mwalimu mkuu, walimu, wazazi na wanafunzi…"), **mwili** (hoja kuu), **hitimisho** (shukrani na wito).
**Sifa za mzungumzaji bora:** sauti inayosikika, **matamshi bora**, kubadilisha **kiimbo**, ishara za mwili, kujiamini, kutumia **methali** na mifano.
## Lugha ya adabu na maamkizi
- **Shikamoo** – **Marahaba** (kwa wakubwa)
- **Hujambo?** – **Sijambo**; **Hamjambo?** – **Hatujambo**
- Maneno ya adabu: **tafadhali**, **samahani**, **asante**, **pole**, **karibu**
## Kusikiliza kwa makini
Kuwa makini, kutokatiza msemaji, kuandika **dondoo** muhimu, kuuliza maswali baadaye.`,
questions:[mcq("Anayeuliza maswali katika mahojiano huitwa:",["Mhoji","Mhojiwa","Mwenyekiti","Katibu"],"A"),
mcq("Anayeongoza mjadala na kudumisha nidhamu ni:",["Mhojiwa","Mwenyekiti","Katibu","Mtunza muda"],"B"),
mcq("Kusalimia watu kwa kufuata vyeo vyao katika hotuba ni kuzingatia:",["Dondoo","Mjadala","Itifaki","Kiimbo"],"C"),
mcq("Jibu la 'Shikamoo' ni:",["Sijambo","Hatujambo","Asante","Marahaba"],"D"),
mcq("Jibu la 'Hamjambo?' ni:",["Hatujambo","Sijambo","Marahaba","Karibu"],"A"),
mcq("Katika mjadala, wanaopinga hoja hujibu hoja za wenzao kwa:",["Kukaa kimya","Heshima na ushahidi","Matusi","Kelele"],"B")]}},

{s:"kiswahili",g:"12",key:"g12-kis-kusoma",d:{strand:"2.0 Kusoma",substrand:"Ufahamu, Ufupisho na Usomaji wa Kina",order:2,
notes:`## Ufahamu
Kusoma kifungu na kujibu maswali kwa kuonyesha **kuelewa** kilichosomwa.
**Hatua:**
1. Soma kifungu chote kwa makini ili kupata **wazo kuu**
2. Soma maswali yote
3. Soma tena ukitafuta majibu
4. Jibu kwa **sentensi kamili** na kwa **maneno yako** pale inapohitajika
**Aina za maswali:** ya kutafuta habari moja kwa moja, ya **kufikiri/kukisia**, ya **msamiati** (maana ya maneno kama yalivyotumika kifunguni) na ya **kichwa** kinachofaa.
## Ufupisho
Kuandika **hoja kuu** za kifungu kwa **ufupi** na kwa **maneno yako mwenyewe**.
**Hatua:**
1. Soma swali ili ujue **kipengele** kinachohitajika
2. Soma kifungu na kutambua **hoja muhimu**
3. Andika **rasimu**
4. Andika **nakala safi** bila kuzidi **idadi ya maneno** uliyopewa
**Usijumuishe:** mifano, marudio, maelezo ya ziada wala maoni yako.
## Usomaji wa kina
Kusoma kwa makini kazi ya fasihi au makala ili kuchanganua **maudhui**, **wahusika**, **mtindo** na **ujumbe**.
**Usomaji wa kujifurahisha (wa kina na mapana)** – kusoma vitabu, magazeti na majarida ya Kiswahili kama **Taifa Leo** ili kuongeza **msamiati** na ujuzi.
## Mbinu za kusoma
- **Kusoma kwa kurukaruka (skimming)** – kupata wazo la jumla
- **Kusoma kwa kutafuta habari mahususi (scanning)**
- **Kusoma kwa kina** – kwa madhumuni ya kujifunza
## Kutumia kamusi
Maneno hupangwa **kialfabeti**; kamusi huonyesha **maana**, **aina ya neno**, **wingi** na mifano. Tumia **Kamusi ya Kiswahili Sanifu** (TUKI/BAKITA).`,
questions:[mcq("Katika ufupisho, unapaswa kuandika:",["Maoni yako","Marudio ya hoja","Hoja kuu kwa maneno yako","Mifano yote"],"C"),
mcq("Hatua ya kwanza ya ufahamu ni:",["Kujibu maswali moja kwa moja","Kuandika nakala safi","Kutafuta kamusi","Kusoma kifungu chote kupata wazo kuu"],"D"),
mcq("Nakala ya kwanza ya ufupisho kabla ya nakala safi ni:",["Rasimu","Muhtasari","Kifungu","Kichwa"],"A"),
mcq("Kusoma ili kupata wazo la jumla haraka ni kusoma kwa:",["Sauti","Kurukaruka","Kina","Kutafuta habari mahususi"],"B"),
mcq("Maneno katika kamusi hupangwa:",["Kwa ngeli","Kwa idadi ya silabi","Kialfabeti","Kwa urefu"],"C"),
mcq("Maswali ya msamiati katika ufahamu hutaka maana ya maneno:",["Katika lugha nyingine","Kama yalivyo kamusini tu","Bila muktadha","Kama yalivyotumika kifunguni"],"D")]}},

{s:"kiswahili",g:"12",key:"g12-kis-sarufi",d:{strand:"3.0 Sarufi",substrand:"Aina za Sentensi, Uchanganuzi wa Sentensi na Usemi Halisi na Taarifa",order:3,
notes:`## Aina za sentensi
- **Sentensi sahili** – ina **kitenzi kimoja** na wazo moja: *Mtoto analala.*
- **Sentensi ambatano** – sentensi mbili sahili zilizounganishwa kwa **viunganishi** (na, lakini, ila, au): *Juma alisoma lakini hakufaulu.*
- **Sentensi changamano** – ina **kishazi huru** na **kishazi tegemezi**: *Kitabu **ulichonunua** ni kizuri.*
## Vishazi
- **Kishazi huru** – kinajitosheleza kimaana: *ni kizuri*
- **Kishazi tegemezi** – hakijitoshelezi: *ulichonunua*, *alipofika*, *ingawa alichelewa*
## Uchanganuzi wa sentensi
Sentensi = **Kiima (KN)** + **Kiarifu (KT)**
- **KN (Kirai Nomino)** – kiima: *Mwalimu mzuri*
- **KT (Kirai Kitenzi)** – kiarifu: *anafundisha hisabati*
**Mfano wa uchanganuzi kwa jedwali/mshale:**
S → KN + KT
KN → N + V (Mwalimu + mzuri)
KT → T + N (anafundisha + hisabati)
**Vifupisho:** N – nomino, V – kivumishi, T – kitenzi, E – kielezi, W – kiwakilishi, H – kihusishi, U – kiunganishi.
## Usemi halisi na usemi wa taarifa
**Usemi halisi** – maneno halisi ya msemaji ndani ya **alama za kunukuu**:
*"Nitakuja kesho," Amina alisema.*
**Usemi wa taarifa** – kueleza yaliyosemwa bila alama za kunukuu:
*Amina alisema kwamba **angekuja siku iliyofuata**.*
**Mabadiliko:**
- **nitakuja → angekuja**; **ninasoma → alikuwa anasoma**
- **leo → siku hiyo**; **kesho → siku iliyofuata/kesho yake**; **jana → siku iliyotangulia**
- **hapa → pale**; **mimi → yeye**
- Viunganishi: **kwamba**, **kuwa**
## Matumizi ya "amba-" na "-o-" rejeshi
- *Kitabu **ambacho** ulinunua* = *Kitabu **ulichonunua***
- *Mtu **ambaye** alikuja* = *Mtu **aliyekuja***`,
questions:[mcq("Sentensi yenye kitenzi kimoja na wazo moja ni:",["Sentensi sahili","Sentensi ambatano","Sentensi changamano","Kishazi tegemezi"],"A"),
mcq("'Juma alisoma lakini hakufaulu' ni sentensi:",["Tegemezi","Ambatano","Sahili","Changamano"],"B"),
mcq("Katika 'Kitabu ulichonunua ni kizuri', 'ulichonunua' ni:",["Kiima","Kielezi","Kishazi tegemezi","Kishazi huru"],"C"),
mcq("Katika uchanganuzi, kiima hujengwa na:",["Kirai Kitenzi (KT)","Kihusishi pekee","Kiunganishi","Kirai Nomino (KN)"],"D"),
mcq("Katika usemi wa taarifa, 'kesho' hubadilika kuwa:",["Siku iliyofuata","Jana","Leo","Siku iliyotangulia"],"A"),
mcq("'Mtu ambaye alikuja' ni sawa na:",["Mtu alikuja","Mtu aliyekuja","Mtu atakayekuja","Mtu anayekuja"],"B")]}},

{s:"kiswahili",g:"12",key:"g12-kis-kuandika",d:{strand:"4.0 Kuandika",substrand:"Insha za Kiuamilifu: Barua Rasmi, Kumbukumbu, Ripoti na Tawasifu",order:4,
notes:`## Barua rasmi
Huandikiwa ofisi au mtu kwa shughuli rasmi (kuomba kazi, kulalamika, kuagiza bidhaa).
**Muundo:**
- **Anwani ya mwandishi** na **tarehe**
- **Anwani ya mwandikiwa**
- **Mtajo:** *Kwa Bwana/Bi* au *Mpendwa Bwana/Bi*
- **Kichwa (Kumb.):** *KUMB: OMBI LA KAZI YA UKARANI*
- **Mwili** – utangulizi, hoja, hitimisho
- **Hitimisho:** *Wako mwaminifu*, sahihi na **jina kamili**
## Kumbukumbu (za mkutano)
Rekodi rasmi ya yaliyojadiliwa na kuamuliwa katika mkutano.
**Muundo:**
- **Kichwa** – jina la chama/kamati, mahali, tarehe na saa
- **Waliohudhuria**, **waliotuma udhuru**, **wasiohudhuria**, **waalikwa**
- **Ajenda**
- **Kumbukumbu** zilizopewa nambari, k.m. **KUMB. 1/2026: Kufungua mkutano**
- **Kusoma na kuthibitisha kumbukumbu** za mkutano uliopita
- **Yaliyotokana na kumbukumbu**
- **Shughuli nyinginezo**
- **Kufunga mkutano** (saa), sahihi za **mwenyekiti** na **katibu**
Huandikwa katika **wakati uliopita** na **usemi wa taarifa**.
## Ripoti
Maelezo rasmi kuhusu uchunguzi au tukio.
**Muundo:** **kichwa**, **utangulizi/madhumuni**, **mbinu za uchunguzi**, **matokeo**, **hitimisho**, **mapendekezo**, jina, sahihi na tarehe.
## Tawasifu
**Tawasifu** ni maelezo ya maisha ya mtu **yaliyoandikwa na yeye mwenyewe** (nafsi ya kwanza). **Wasifu** ni maelezo ya maisha ya mtu **yaliyoandikwa na mtu mwingine**.
Huelezea kuzaliwa, familia, elimu, changamoto, mafanikio na matarajio.
## Wasifu-kazi (CV)
Maelezo mafupi ya **elimu, ujuzi, uzoefu** na **warejelewa** ya mtu anayetafuta kazi.
## Insha za kubuni
Hadithi zinazoanza au kumalizia kwa **methali** au maneno uliyopewa – tumia **msamiati teule**, **methali**, **nahau** na **tashbihi** kuifanya iwe ya kuvutia.`,
questions:[mcq("Barua rasmi huhitimishwa kwa:",["Kwaheri rafiki","Ndimi mpenzi wako","Wako mwaminifu","Wako akupendaye"],"C"),
mcq("'KUMB: OMBI LA KAZI' katika barua rasmi ni:",["Anwani","Hitimisho","Tarehe","Kichwa cha barua"],"D"),
mcq("Kumbukumbu za mkutano huandikwa katika:",["Wakati uliopita na usemi wa taarifa","Wakati ujao","Usemi halisi","Wakati uliopo pekee"],"A"),
mcq("Maelezo ya maisha ya mtu yaliyoandikwa na yeye mwenyewe ni:",["Kumbukumbu","Tawasifu","Wasifu","Ripoti"],"B"),
mcq("Sehemu ya ripoti inayotoa ushauri wa hatua za kuchukua ni:",["Mbinu za uchunguzi","Kichwa","Mapendekezo","Utangulizi"],"C"),
mcq("Kumbukumbu za mkutano husainiwa na:",["Wageni wote","Mwandishi wa barua","Waliotuma udhuru","Mwenyekiti na katibu"],"D")]}},

/* ===================== CSL GRADE 12 ===================== */
{s:"csl",g:"12",key:"g12-csl-project",d:{strand:"1.0 Community Service Learning Project",substrand:"Implementing, Monitoring and Evaluating a Community Project",order:1,
notes:`## The CSL project cycle
1. **Identify** a community need (needs assessment)
2. **Plan** – objectives, activities, resources, budget, timeline
3. **Implement** – carry out the activities
4. **Monitor** – track progress during the project
5. **Evaluate** – judge the results at the end
6. **Reflect and report** – share what was learnt
## Implementation
- Assign **roles and responsibilities** in the group (leader, secretary, treasurer, publicity)
- Follow the **work plan** and timeline
- Involve **community members and stakeholders** (chief, village elders, health workers, local organisations)
- Mobilise resources: time, skills, donations, local materials
- Keep **records**: attendance, minutes, receipts, photos (with **consent**)
- Observe **safety** and respect community culture
## Monitoring
Continuous checking whether activities are on track: **progress reports**, checklists, meetings, comparing actual against planned activities, solving problems early.
## Evaluation
Measuring whether **objectives were achieved**.
- **Indicators** – measurable signs of success, e.g. "number of households with handwashing stations increased from 10 to 40"
- **Tools:** questionnaires, interviews, observation, before-and-after photos, focus group discussions
- **Types:** **formative** (during the project, to improve it) and **summative** (at the end)
## SMART objectives
**S**pecific, **M**easurable, **A**chievable, **R**elevant, **T**ime-bound.
*Example:* "Plant 200 trees at the local primary school by 30 June."
## Sustainability
Ensure the project continues after learners leave: train community members, hand over to a local group, use low-cost local materials.
## Reflection
Think about **what went well**, **challenges**, **lessons learnt** and **personal growth** (teamwork, leadership, empathy, problem-solving). Keep a **reflective journal**.
## Project report
Title, introduction (need identified), objectives, activities, results, challenges, recommendations, conclusion, appendices (photos, budget).`,
questions:[mcq("The first stage of the CSL project cycle is:",["Identifying a community need","Evaluation","Reporting","Implementation"],"A"),
mcq("Checking progress continuously during a project is:",["Reflection","Monitoring","Evaluation","Planning"],"B"),
mcq("Measurable signs that show success in a project are:",["Budgets","Minutes","Indicators","Stakeholders"],"C"),
mcq("Evaluation done at the end of a project is:",["Formative evaluation","Needs assessment","Monitoring","Summative evaluation"],"D"),
mcq("In SMART objectives, 'T' stands for:",["Time-bound","Teamwork","Targeted","Tested"],"A"),
mcq("Training community members to continue a project ensures:",["Evaluation","Sustainability","Monitoring","Implementation only"],"B")]}},

{s:"csl",g:"12",key:"g12-csl-enterprise",d:{strand:"2.0 Entrepreneurship and Financial Literacy",substrand:"Social Entrepreneurship, Personal Finance and Business Planning",order:2,
notes:`## Social entrepreneurship
Using business ideas to **solve social or environmental problems** while earning income. Profits are reinvested for community benefit.
**Kenyan examples:** recycling plastics into building materials, solar lighting for rural homes, affordable sanitary pads, youth groups running clean water kiosks.
## Generating business ideas
Look for **problems** in your community, your **skills and hobbies**, available **resources**, and gaps in the market. Test the idea with potential customers.
## The business plan
- **Executive summary**
- **Business description** – product/service, location, legal form
- **Market analysis** – customers, competitors, prices
- **Marketing plan** – the 4 Ps (product, price, place, promotion)
- **Operations** – equipment, suppliers, staff
- **Financial plan** – start-up costs, expected sales, **break-even**, sources of funds
## Sources of capital for youth
Personal savings, family, **chamas**, **SACCOs**, microfinance, bank loans, the **Hustler Fund**, **Youth Enterprise Development Fund**, **Uwezo Fund**, grants and competitions.
**AGPO** (Access to Government Procurement Opportunities) reserves **30%** of government tenders for youth, women and persons with disabilities.
## Personal finance
- **Budget** – plan income and expenses; **needs** before **wants**
- **50/30/20 rule** – 50% needs, 30% wants, **20% savings**
- **Saving** – bank or mobile savings (e.g. M-Shwari), SACCOs, chamas
- **Debt** – borrow only for productive purposes; understand **interest** and repayment; avoid **mobile loan traps**
- **Financial fraud** – never share your **PIN**; beware of "get rich quick" schemes and **pyramid schemes**
## Break-even
**Break-even point (units) = fixed costs ÷ (selling price − variable cost per unit)**.
Fixed costs KSh 6 000; price KSh 50; variable cost KSh 20 → **200 units**.
## Business registration
Register through **eCitizen (Business Registration Service)**; get a **KRA PIN**; county business permit.`,
questions:[mcq("A business that solves social problems while earning income is a:",["Charity only","Government agency","Social enterprise","Pyramid scheme"],"C"),
mcq("Under the 50/30/20 rule, savings should be:",["50%","30%","10%","20%"],"D"),
mcq("Fixed costs KSh 6 000, price KSh 50, variable cost KSh 20. The break-even point is:",["200 units","120 units","300 units","86 units"],"A"),
mcq("AGPO reserves what share of government tenders for youth, women and persons with disabilities?",["70%","30%","10%","50%"],"B"),
mcq("To protect yourself from financial fraud you should:",["Join pyramid schemes","Borrow from many apps","Never share your PIN","Share your PIN with agents"],"C"),
mcq("Businesses in Kenya are registered online through:",["KEBS","NTSA","KNEC","eCitizen (Business Registration Service)"],"D")]}},

{s:"csl",g:"12",key:"g12-csl-governance",d:{strand:"3.0 Citizenship and Governance",substrand:"Public Participation, Rights and Responsibilities, and Ethical Leadership",order:3,
notes:`## Public participation
The involvement of citizens in **decision-making** on matters that affect them. It is a **national value and principle of governance** (**Article 10** of the Constitution).
**Avenues:** county **budget hearings**, **town hall meetings**, submitting **memoranda** to Parliament and county assemblies, petitions, **referendums**, elections, community barazas, social media engagement with leaders, ward development committees.
**Importance:** leaders account to citizens, projects meet real needs, transparency, reduced corruption.
## Rights and responsibilities
**Bill of Rights (Chapter 4)** – rights such as life, equality, freedom of expression, education, health, a clean environment, access to information.
**Limits:** rights can be limited by law where reasonable; **hate speech** and **incitement to violence** are not protected.
**Responsibilities of a citizen:** obey the law, **pay taxes**, **vote**, protect the environment, respect others' rights, promote **national unity**, report crime and corruption.
## Voting and elections
Register as a voter at **18** with the **IEBC** (using your national ID); vote in general elections held every **5 years** (on the second Tuesday of August). Avoid **voter bribery** and election violence.
## Ethical leadership
**Chapter 6 of the Constitution – Leadership and Integrity:** leaders must be **honest**, **accountable**, **selfless**, objective and avoid **conflict of interest**.
**Qualities of a good leader:** integrity, vision, good communication, fairness, humility, decision-making, service.
**Leadership styles:** **democratic** (involves members), **autocratic** (leader decides alone), **laissez-faire** (little control), **servant leadership**.
## Fighting corruption
Corruption includes **bribery**, embezzlement, nepotism, fraud and abuse of office.
**Effects:** poor services, loss of public funds, unemployment, injustice.
**Report to:** the **Ethics and Anti-Corruption Commission (EACC)** (e.g. via its hotline or website), the police or the Office of the **Ombudsman (Commission on Administrative Justice)**.
## Volunteering and patriotism
Volunteer in clean-ups, tree planting, blood donation and mentorship; respect national symbols (flag, anthem, coat of arms).`,
questions:[mcq("Public participation is a national value under Article ___ of the Constitution:",["10","43","1","260"],"A"),
mcq("Citizens can give views on a county budget through:",["Hate speech","Budget hearings","Avoiding meetings","Bribery"],"B"),
mcq("The minimum age for registering as a voter in Kenya is:",["21 years","25 years","18 years","16 years"],"C"),
mcq("Chapter 6 of the Constitution deals with:",["The Bill of Rights","Devolution","Land","Leadership and integrity"],"D"),
mcq("A leader who involves members in decision-making uses a ___ style:",["Democratic","Autocratic","Laissez-faire","Dictatorial"],"A"),
mcq("Corruption cases in Kenya can be reported to the:",["NTSA","EACC","KEBS","KCAA"],"B")]}},

{s:"csl",g:"12",key:"g12-csl-transition",d:{strand:"4.0 Career Development and Transition",substrand:"Career Planning, Pathways after Senior School and Life Skills for Transition",order:4,
notes:`## Career planning
1. **Self-assessment** – your interests, abilities, values and personality
2. **Explore careers** – job descriptions, required qualifications, work environment, demand
3. **Set goals** – short-term and long-term
4. **Make a plan** – courses, institutions, entry requirements
5. **Take action** and review regularly
## Pathways after Senior School
- **Universities** – degree programmes; application through **KUCCPS** (Kenya Universities and Colleges Central Placement Service)
- **TVET institutions** – technical training, national polytechnics, vocational training centres (diplomas, certificates, artisan courses); also through KUCCPS
- **Teacher training colleges**, medical training colleges (**KMTC**)
- **Apprenticeships** and **internships**
- **Self-employment** and entrepreneurship
- Disciplined services (KDF, police, KWS), **National Youth Service (NYS)**
**Funding:** **HELB** loans and bursaries, scholarships, county bursaries, the government **university funding model** (scholarships and loans based on need).
## Skills for the world of work
- **Hard skills** – technical abilities (e.g. coding, welding, accounting)
- **Soft skills** – communication, teamwork, problem-solving, **time management**, adaptability, **critical thinking**, emotional intelligence
- **Digital skills** – essential in almost all jobs; online work (**Ajira Digital**)
## Life skills for transition
- **Decision-making** – consider options and consequences
- **Managing money** – budgeting, saving, avoiding debt
- **Healthy relationships** and **assertiveness** – saying no to peer pressure, drugs and risky behaviour
- **Stress management** – rest, exercise, talking to trusted people, counselling
- **Personal safety** – online safety, avoiding scams and fake job offers (never pay to get a job)
- **Mentorship** – seek mentors and role models
## Documents to prepare
National ID (at 18), **KRA PIN**, certificates, CV, **certificate of good conduct** (where needed), bank account, eCitizen account.`,
questions:[mcq("The body that places students in universities and colleges in Kenya is:",["KEBS","EACC","KUCCPS","KRA"],"C"),
mcq("The first step in career planning is:",["Applying for jobs","Taking a loan","Choosing a university","Self-assessment"],"D"),
mcq("Loans for university and college students are given by:",["HELB","NSSF","KRA","IEBC"],"A"),
mcq("Communication and teamwork are examples of:",["Pathways","Soft skills","Hard skills","Certificates"],"B"),
mcq("A sign of a fake job offer is being asked to:",["Submit a CV","Show certificates","Pay money to get the job","Attend an interview"],"C"),
mcq("Technical and vocational training is offered in:",["Supreme Court","County assemblies","Banks","TVET institutions"],"D")]}},
/* ===================== BIOLOGY GRADE 12 ===================== */
{s:"biology",g:"12",key:"g12-bio-genetics",d:{strand:"1.0 Genetics and Evolution",substrand:"Genetics: Inheritance and Variation",order:1,
notes:`## Key terms
- **Gene** – a section of **DNA** that controls a characteristic; found on **chromosomes**
- **Allele** – alternative form of a gene (e.g. T for tall, t for short)
- **Dominant** allele – expressed whenever present (capital letter); **recessive** – expressed only when two copies are present (small letter)
- **Genotype** – the alleles an organism has (TT, Tt, tt); **phenotype** – the observable trait (tall, short)
- **Homozygous** (TT or tt) and **heterozygous** (Tt)
## Variation
- **Continuous variation** – a range of values (height, weight) – influenced by many genes and the environment
- **Discontinuous variation** – distinct groups (blood group, ability to roll the tongue)
**Causes:** meiosis (crossing over, independent assortment), random fertilisation, **mutations**, environment.
## Mendel's first law – monohybrid inheritance
**Gregor Mendel** worked with **garden peas**. Cross: pure tall (TT) × pure short (tt) → F1 all **Tt (tall)**.
F1 × F1 (Tt × Tt) → TT : Tt : tt = **1 : 2 : 1 genotype**; **3 tall : 1 short phenotype**.
**Test cross** – cross an organism showing the dominant trait with a homozygous recessive to find its genotype.
## Other patterns
- **Incomplete dominance / co-dominance** – neither allele fully dominant, e.g. red × white flowers → pink; blood group **AB** (A and B co-dominant)
- **ABO blood groups** – alleles Iᴬ, Iᴮ (co-dominant) and i (recessive)
- **Sex determination** – females **XX**, males **XY**; the father's sperm decides the sex; 50% chance of a boy or girl
- **Sex-linked traits** – genes on the **X chromosome**, e.g. **haemophilia** and **red-green colour blindness** – more common in **males**
## Mutations
Sudden changes in genes or chromosomes.
- **Gene mutations:** **sickle cell anaemia** (carriers resist malaria), albinism
- **Chromosomal:** **Down syndrome** (an extra chromosome 21 – trisomy 21)
**Causes (mutagens):** radiation (X-rays, UV), some chemicals.
## Applications of genetics
Plant and animal **breeding**, **genetic counselling**, DNA fingerprinting (paternity, crime), **genetic engineering** (e.g. insulin made by bacteria; Bt cotton).`,
questions:[mcq("A section of DNA that controls a characteristic is a:",["Gene","Chromosome","Nucleus","Ribosome"],"A"),
mcq("The observable trait of an organism is its:",["Mutation","Phenotype","Genotype","Allele"],"B"),
mcq("Crossing Tt × Tt gives a phenotypic ratio of:",["1 : 1","All tall","3 : 1","1 : 2 : 1"],"C"),
mcq("An organism with alleles Tt is:",["Homozygous dominant","Homozygous recessive","Haploid","Heterozygous"],"D"),
mcq("Human males have the sex chromosomes:",["XY","XX","YY","XO"],"A"),
mcq("Haemophilia is more common in males because it is:",["On the Y chromosome only","Sex-linked (on the X chromosome)","Dominant","Caused by bacteria"],"B"),
mcq("Down syndrome is caused by:",["A virus","Poor diet","An extra chromosome 21","A missing X chromosome"],"C"),
mcq("Height in humans is an example of:",["Discontinuous variation","Mutation","Sex linkage","Continuous variation"],"D")]}},

{s:"biology",g:"12",key:"g12-bio-evolution",d:{strand:"1.0 Genetics and Evolution",substrand:"Evolution",order:2,
notes:`## Origin of life
- **Special creation** – life created by a supernatural being (religious view)
- **Spontaneous generation** – life from non-living things (disproved by **Louis Pasteur**)
- **Chemical (organic) evolution** – simple molecules in the early atmosphere formed organic compounds and eventually the first cells (**Miller–Urey experiment** showed amino acids can form from simple gases and electricity)
## Evidence for evolution
1. **Fossil records** – preserved remains in rocks show gradual change (e.g. the horse; human ancestors found in Kenya at **Koobi Fora** and the **Turkana Boy** near Lake Turkana)
2. **Comparative anatomy:**
   - **Homologous structures** – same basic structure, different functions → **divergent evolution** (the **pentadactyl limb** in humans, bats, whales)
   - **Analogous structures** – different structures, same function → **convergent evolution** (wings of a bird and an insect)
   - **Vestigial structures** – reduced and no longer useful (human **appendix**, coccyx)
3. **Comparative embryology** – early embryos of vertebrates look similar
4. **Cell biology and biochemistry** – similar DNA, proteins and blood proteins among related organisms
5. **Geographical distribution** – unique species on isolated islands (e.g. Darwin's finches)
## Theories of evolution
- **Lamarck** – **use and disuse** and the **inheritance of acquired characteristics** (e.g. giraffes stretching their necks). Rejected because acquired traits are **not inherited**.
- **Charles Darwin** – **natural selection**:
  1. Organisms produce **more offspring** than can survive
  2. There is **variation** among individuals
  3. There is a **struggle for existence** (competition)
  4. Those with favourable traits **survive and reproduce** ("**survival of the fittest**")
  5. Favourable traits are passed on, and over time **new species** form
## Natural selection in action
- **Industrial melanism** – dark peppered moths increased in soot-polluted areas of England
- **Antibiotic resistance** in bacteria (e.g. drug-resistant TB) – misuse of antibiotics selects resistant strains
- **Insecticide resistance** in mosquitoes; resistance of malaria parasites to drugs
## Speciation
Formation of a new species, often after populations are **isolated** (geographically or reproductively) and change separately.`,
questions:[mcq("Spontaneous generation was disproved by:",["Louis Pasteur","Charles Darwin","Gregor Mendel","Lamarck"],"A"),
mcq("Preserved remains of organisms in rocks are:",["Mutations","Fossils","Embryos","Vestigial organs"],"B"),
mcq("The pentadactyl limb is an example of:",["Vestigial structures","Fossils","Homologous structures","Analogous structures"],"C"),
mcq("The human appendix is a:",["Homologous structure","Analogous structure","Fossil","Vestigial structure"],"D"),
mcq("The theory of natural selection was proposed by:",["Charles Darwin","Lamarck","Louis Pasteur","Robert Hooke"],"A"),
mcq("Lamarck's theory was based on:",["Special creation","Inheritance of acquired characteristics","Natural selection","Mutation"],"B"),
mcq("Bacteria becoming resistant to antibiotics is an example of:",["Spontaneous generation","Vestigial change","Natural selection","Special creation"],"C"),
mcq("The Turkana Boy fossil was found in:",["Ethiopia","South Africa","Egypt","Kenya"],"D")]}},

{s:"biology",g:"12",key:"g12-bio-response",d:{strand:"2.0 Plant Anatomy and Physiology",substrand:"Response in Plants and Support in Plants",order:3,
notes:`## Irritability (sensitivity)
The ability of organisms to **detect and respond** to changes (**stimuli**) in the environment.
## Tropisms – growth responses of plant parts to a directional stimulus
- **Phototropism** – light (shoots: **positively** phototropic)
- **Geotropism (gravitropism)** – gravity (roots: positively; shoots: negatively geotropic)
- **Hydrotropism** – water (roots positive)
- **Thigmotropism (haptotropism)** – touch (**tendrils** of climbing plants like passion fruit)
- **Chemotropism** – chemicals (the **pollen tube** growing to the ovule)
## Role of auxins
**Auxins (IAA)** are made at the shoot and root tips and cause **cell elongation**.
- In **unilateral light**, auxins move to the **shaded side** → cells there elongate more → shoot **bends towards light**
- In roots, high auxin concentration **inhibits** growth, so roots bend downwards on the lower side
**Experiments:** removing the coleoptile tip stops bending; using a **klinostat** (rotating) removes the effect of one-sided gravity/light.
## Taxis and nastic responses
- **Taxis** – movement of a **whole organism** towards or away from a stimulus (e.g. *Euglena* moving to light – phototaxis; sperm to the ovum – chemotaxis)
- **Nastic movements** – non-directional responses: **sleep movements** of leaves (nyctinasty), **touch-me-not** (*Mimosa pudica*) folding its leaves (**thigmonasty**), flowers opening in daylight
## Uses of plant hormones in agriculture
Rooting powders (auxins) for cuttings, **selective weedkillers** (synthetic auxins like **2,4-D**), seedless fruits, **ethylene** for ripening, gibberellins to increase stem length/fruit size.
## Support in plants
**Why plants need support:** hold leaves to light, flowers for pollination, resist wind.
- **Turgidity** – water pressure in cells supports **herbaceous** (non-woody) plants; loss leads to **wilting**
- **Collenchyma** – thickened cellulose corners (young stems)
- **Sclerenchyma** – lignified fibres
- **Xylem** – lignified vessels and tracheids (main support in woody plants)
- **Tendrils** and **climbing** stems
**Arrangement:** in stems, vascular bundles are near the **edge** (resist bending); in roots, xylem is **central** (resists pulling).`,
questions:[mcq("Growth of a plant part in response to gravity is:",["Geotropism","Phototropism","Hydrotropism","Chemotropism"],"A"),
mcq("Tendrils coiling around a support show:",["Chemotropism","Thigmotropism","Phototropism","Geotropism"],"B"),
mcq("In unilateral light, auxins move to the:",["Root tip only","Leaves","Shaded side","Lit side"],"C"),
mcq("Movement of a whole organism towards light is:",["Phototropism","Nastic movement","Geotropism","Phototaxis"],"D"),
mcq("The folding of Mimosa leaves when touched is a:",["Nastic movement","Tropism","Taxis","Geotropism"],"A"),
mcq("A klinostat is used in experiments to:",["Kill plants","Remove the effect of one-sided stimuli","Measure light intensity","Collect pollen"],"B"),
mcq("Herbaceous plants are mainly supported by:",["Bark","Thorns","Turgidity","Wood"],"C"),
mcq("Lignified tissue that gives main support in woody plants is:",["Phloem","Epidermis","Cortex","Xylem"],"D")]}},

{s:"biology",g:"12",key:"g12-bio-movement",d:{strand:"3.0 Animal Anatomy and Physiology",substrand:"Support and Movement in Animals",order:4,
notes:`## Types of skeletons
- **Hydrostatic skeleton** – fluid under pressure (earthworm)
- **Exoskeleton** – outside the body, made of **chitin** (insects, crustaceans); limits growth, so animals **moult**
- **Endoskeleton** – inside the body, made of **bone and cartilage** (vertebrates); grows with the body
## The human skeleton
- **Axial skeleton** – skull, **vertebral column**, ribs, sternum
- **Appendicular skeleton** – **limbs** and **girdles** (pectoral/shoulder and pelvic/hip)
**Functions:** support, **protection** (skull protects brain; ribs protect heart and lungs), **movement**, **making blood cells** (bone marrow), storing minerals (calcium, phosphorus).
## The vertebral column
33 vertebrae: **cervical** (neck – 7; the **atlas** allows nodding and the **axis** allows turning the head), **thoracic** (chest – 12; attach ribs), **lumbar** (lower back – 5; large, strong), **sacral** (fused – sacrum), **caudal/coccygeal** (coccyx).
## Joints
- **Immovable (fixed)** – sutures of the skull
- **Slightly movable** – between vertebrae (cartilage discs)
- **Freely movable (synovial)**:
  - **Ball and socket** – shoulder, hip (movement in all directions)
  - **Hinge** – elbow, knee (movement in one plane)
  - **Pivot** – atlas and axis
  - **Gliding** – wrist, ankle bones
**Synovial joint parts:** **cartilage** (reduces friction, absorbs shock), **synovial fluid** (lubricates), **synovial membrane** (secretes fluid), **ligaments** (join **bone to bone**).
**Tendons** join **muscle to bone** (inelastic).
## Muscles
- **Skeletal (voluntary/striated)** – move bones; tire quickly
- **Smooth (involuntary)** – gut, blood vessels
- **Cardiac** – heart; never tires
**Antagonistic muscles** work in pairs: to **bend (flex)** the arm, the **biceps contracts** and the **triceps relaxes**; to **straighten (extend)**, the triceps contracts and the biceps relaxes.
## Movement in fish
**Streamlined** body, **myotomes** (muscle blocks), **fins** for stability and steering (dorsal and anal fins prevent rolling and yawing; pectoral and pelvic fins for braking and steering; **caudal fin** for propulsion), **swim bladder** for buoyancy.
## Disorders
Arthritis, fractures, rickets, **osteoporosis**, sprains. Exercise, good posture and a diet rich in calcium and vitamin D keep bones healthy.`,
questions:[mcq("Insects have a skeleton made of chitin called an:",["Exoskeleton","Endoskeleton","Hydrostatic skeleton","Cartilage skeleton"],"A"),
mcq("The skull and vertebral column are part of the:",["Exoskeleton","Axial skeleton","Appendicular skeleton","Pelvic girdle"],"B"),
mcq("The vertebrae that attach to ribs are the:",["Lumbar vertebrae","Sacral vertebrae","Thoracic vertebrae","Cervical vertebrae"],"C"),
mcq("The shoulder joint is a:",["Hinge joint","Pivot joint","Fixed joint","Ball and socket joint"],"D"),
mcq("Ligaments join:",["Bone to bone","Muscle to bone","Muscle to muscle","Nerve to muscle"],"A"),
mcq("When the arm bends, the biceps:",["Stays the same","Contracts","Relaxes","Breaks"],"B"),
mcq("The fluid that lubricates synovial joints is:",["Lymph","Bile","Synovial fluid","Blood plasma"],"C"),
mcq("In fish, the fin that mainly provides propulsion is the:",["Dorsal fin","Pectoral fin","Pelvic fin","Caudal fin"],"D")]}},

{s:"biology",g:"12",key:"g12-bio-immunity",d:{strand:"3.0 Animal Anatomy and Physiology / 4.0 Applied Biology",substrand:"Disease, Immunity and Biotechnology",order:5,
notes:`## Pathogens and diseases
- **Bacteria** – cholera, typhoid, **tuberculosis (TB)**, pneumonia
- **Viruses** – **HIV/AIDS**, measles, influenza, polio, COVID-19
- **Protozoa** – **malaria** (*Plasmodium*, spread by female *Anopheles* mosquito), amoebic dysentery
- **Fungi** – ringworm, athlete's foot
- **Worms** – tapeworm, hookworm, bilharzia
**Transmission:** contaminated food and water, air (droplets), body fluids, **vectors** (mosquitoes, tsetse flies), direct contact.
## Body defences
**First line (non-specific):** **skin**, mucus and **cilia** in airways, stomach acid, tears (lysozyme), blood clotting.
**Second line:** **phagocytes** engulf pathogens; **inflammation**; fever.
**Third line (specific immunity):** **lymphocytes** recognise **antigens** (foreign markers) and produce **antibodies**; **memory cells** give long-lasting protection.
## Types of immunity
- **Natural active** – after suffering from a disease
- **Artificial active** – **vaccination** (weakened/killed pathogens or parts stimulate antibody production)
- **Natural passive** – antibodies from mother through the **placenta** and **colostrum**
- **Artificial passive** – injected ready-made antibodies (e.g. anti-venom, anti-tetanus serum) – short-term
**Vaccines** protect individuals and the community (**herd immunity**).
## Allergies and immune disorders
**Allergy** – an over-reaction of the immune system to harmless substances (pollen, dust, some foods). **HIV** destroys **helper T-lymphocytes**, weakening immunity; managed with **ARVs**.
## Biotechnology
Using living organisms or their parts to make useful products.
- **Traditional:** yeast in **bread** and **brewing**, bacteria in **yoghurt** and **mala**
- **Modern:**
  - **Genetic engineering** – transferring genes, e.g. **human insulin** produced by bacteria; **Bt crops** resistant to pests
  - **Tissue culture** – disease-free banana plantlets
  - **Biogas** from animal waste; **biofuels**
  - **DNA fingerprinting** in forensics and paternity tests
  - Vaccines and antibiotics production (e.g. penicillin from the fungus *Penicillium*)
**Concerns:** safety, ethics, environmental effects; GMOs regulated in Kenya by the **National Biosafety Authority (NBA)**.`,
questions:[mcq("Malaria is caused by a:",["Protozoan (Plasmodium)","Virus","Bacterium","Fungus"],"A"),
mcq("Tuberculosis is caused by a:",["Worm","Bacterium","Virus","Protozoan"],"B"),
mcq("Foreign markers on pathogens that trigger an immune response are:",["Platelets","Hormones","Antigens","Antibodies"],"C"),
mcq("Immunity gained through vaccination is:",["Natural passive immunity","Artificial passive immunity","Natural active immunity","Artificial active immunity"],"D"),
mcq("Antibodies passed from mother to baby through colostrum give:",["Natural passive immunity","Artificial active immunity","No immunity","Allergy"],"A"),
mcq("HIV mainly destroys:",["Phagocytes only","Helper T-lymphocytes","Red blood cells","Platelets"],"B"),
mcq("Human insulin produced by bacteria is an example of:",["Tissue culture","Vaccination","Genetic engineering","Fermentation of bread"],"C"),
mcq("Penicillin is obtained from a:",["Virus","Bacterium","Plant root","Fungus"],"D")]}},

/* ===================== CHEMISTRY GRADE 12 ===================== */
{s:"chemistry",g:"12",key:"g12-che-organic2",d:{strand:"Organic Chemistry",substrand:"Alkanols, Alkanoic Acids, Esters, Detergents and Polymers",order:1,
notes:`## Alkanols (alcohols) – CₙH₂ₙ₊₁OH
Functional group **–OH (hydroxyl)**. Methanol CH₃OH, **ethanol C₂H₅OH**, propanol C₃H₇OH.
**Preparation of ethanol:**
- **Fermentation** of sugars by **yeast** (enzyme **zymase**), at about 30 °C without oxygen: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂
- Hydration of ethene with steam (phosphoric acid catalyst)
**Reactions:** burns with a clean blue flame; reacts with sodium releasing **hydrogen**; **oxidised** by acidified potassium dichromate/manganate(VII) to ethanoic acid (**orange → green**); reacts with acids to form **esters**.
**Uses:** fuel (gasohol), solvent, antiseptic, alcoholic drinks. **Methanol is poisonous** – causes blindness and death (illicit brews).
## Alkanoic (carboxylic) acids – CₙH₂ₙ₊₁COOH
Functional group **–COOH (carboxyl)**. Methanoic acid HCOOH, **ethanoic acid CH₃COOH** (in **vinegar**).
**Properties:** weak acids; turn blue litmus red; react with carbonates releasing **CO₂**; react with metals releasing hydrogen; neutralise bases.
## Esters
Formed by **esterification**: **alkanol + alkanoic acid ⇌ ester + water** (concentrated H₂SO₄ catalyst).
Ethanol + ethanoic acid → **ethyl ethanoate** + water.
Esters have **sweet, fruity smells** – used in flavourings and perfumes.
## Soaps and detergents
- **Soap** – made by **saponification**: boiling fats/oils with **sodium hydroxide** → soap + **glycerol**
- **Soapless detergents** – made from petroleum products
**How they clean:** each molecule has a **hydrophilic (water-loving) head** and a **hydrophobic (water-hating) tail** that dissolves in grease; grease is lifted off as tiny droplets.
- Soap forms **scum** with **hard water** (Ca²⁺, Mg²⁺); soapless detergents **do not**
- Some detergents are **non-biodegradable** and cause foam pollution; phosphates cause **eutrophication**
## Polymers
Large molecules made of repeating units (**monomers**).
- **Addition polymers:** polythene (ethene), **PVC** (chloroethene), polypropene, polystyrene
- **Condensation polymers:** **nylon**, **terylene (polyester)** – a small molecule (e.g. water) is lost
- **Natural polymers:** starch, cellulose, proteins, rubber
**Thermoplastics** soften on heating (polythene); **thermosets** do not (bakelite).
**Problems:** plastics are **non-biodegradable**; burning gives toxic fumes – Kenya banned single-use plastic carrier bags in **2017**.`,
questions:[mcq("The functional group of alkanols is:",["–OH","–COOH","C=C","–COO–"],"A"),
mcq("Ethanol is made from sugar by yeast through:",["Polymerisation","Fermentation","Cracking","Saponification"],"B"),
mcq("The alkanol that causes blindness when consumed is:",["Propanol","Butanol","Methanol","Ethanol"],"C"),
mcq("Vinegar contains:",["Methanoic acid","Ethanol","Ethyl ethanoate","Ethanoic acid"],"D"),
mcq("An alkanol reacting with an alkanoic acid forms an:",["Ester","Alkene","Alkane","Polymer"],"A"),
mcq("Boiling fats with sodium hydroxide to make soap is:",["Hydration","Saponification","Esterification","Fermentation"],"B"),
mcq("Which forms scum with hard water?",["Ethanol","Ester","Soap","Soapless detergent"],"C"),
mcq("Nylon is an example of a:",["Addition polymer","Monomer","Natural polymer","Condensation polymer"],"D")]}},

{s:"chemistry",g:"12",key:"g12-che-redox",d:{strand:"Physical Chemistry",substrand:"Redox Reactions and Electrochemical Cells",order:2,
notes:`## Oxidation and reduction (redox)
- **Oxidation** – **loss of electrons**, gain of oxygen, loss of hydrogen, **increase** in oxidation number
- **Reduction** – **gain of electrons**, loss of oxygen, gain of hydrogen, **decrease** in oxidation number
Memory aid: **OIL RIG** – **O**xidation **I**s **L**oss, **R**eduction **I**s **G**ain (of electrons).
- **Oxidising agent** – accepts electrons (is itself reduced), e.g. Cl₂, O₂, KMnO₄
- **Reducing agent** – donates electrons (is itself oxidised), e.g. metals, H₂, CO
Example: Zn + Cu²⁺ → Zn²⁺ + Cu: **zinc is oxidised**, **copper ions are reduced**.
## Oxidation numbers
- Elements = 0; O usually −2; H usually +1; group 1 metals +1; group 2 +2
- In a compound the sum = 0; in an ion the sum = charge
Example: Mn in KMnO₄: +1 + Mn + 4(−2) = 0 → **Mn = +7**.
## The reactivity (electrochemical) series
K > Na > Ca > Mg > Al > Zn > Fe > Pb > (H) > Cu > Ag > Au
A **more reactive metal displaces** a less reactive one from its salt solution (iron nail in copper(II) sulphate becomes coated with copper).
## Electrochemical (voltaic) cells
Convert **chemical energy → electrical energy**.
- Two different metals (**electrodes**) in electrolytes, joined by a **salt bridge** (completes the circuit, allows ion movement)
- The **more reactive** metal is the **negative electrode (anode – oxidation)**; electrons flow through the wire to the less reactive metal (**cathode – reduction**)
- **Daniell cell:** Zn | Zn²⁺ || Cu²⁺ | Cu
## Standard electrode potentials (E°)
Measured against the **standard hydrogen electrode** (E° = 0.00 V). More negative E° → stronger reducing agent.
**e.m.f. of a cell = E°(cathode) − E°(anode)**. Zn (−0.76 V) and Cu (+0.34 V): e.m.f. = 0.34 − (−0.76) = **1.10 V**.
## Practical cells
- **Primary cells** (not rechargeable) – dry (Leclanché) cell, 1.5 V
- **Secondary cells** (rechargeable) – **lead–acid** (car batteries), **lithium-ion** (phones)
- **Fuel cells** – hydrogen and oxygen produce electricity and water
## Corrosion (rusting)
Iron + **water + oxygen** → rust (hydrated iron(III) oxide). Prevented by painting, oiling, **galvanising**, **sacrificial protection** (zinc or magnesium blocks on ships and pipes), alloying (stainless steel).`,
questions:[mcq("Oxidation is the:",["Loss of electrons","Gain of electrons","Gain of hydrogen","Decrease in oxidation number"],"A"),
mcq("In Zn + Cu²⁺ → Zn²⁺ + Cu, the substance oxidised is:",["Zinc ions","Zinc","Copper ions","Copper metal"],"B"),
mcq("The oxidation number of Mn in KMnO₄ is:",["+4","−1","+7","+2"],"C"),
mcq("An oxidising agent:",["Donates electrons","Is always a metal","Is oxidised","Accepts electrons"],"D"),
mcq("The function of a salt bridge is to:",["Complete the circuit and allow ion movement","Store electrons","Act as an electrode","Stop the reaction"],"A"),
mcq("Zn (−0.76 V) and Cu (+0.34 V) form a cell with e.m.f.:",["0.34 V","1.10 V","0.42 V","−1.10 V"],"B"),
mcq("A rechargeable cell is a:",["Dry cell only","Daniell cell","Secondary cell","Primary cell"],"C"),
mcq("Attaching zinc blocks to protect iron ships is:",["Electroplating","Painting","Alloying","Sacrificial protection"],"D")]}},

{s:"chemistry",g:"12",key:"g12-che-electrolysis",d:{strand:"Physical Chemistry",substrand:"Electrolysis",order:3,
notes:`## Electrolysis
The **decomposition of an electrolyte by an electric current** (electrical energy → chemical energy).
- **Electrolyte** – a compound that conducts electricity when **molten or in solution** because it has **free ions** (e.g. NaCl(aq), molten PbBr₂)
- **Non-electrolytes** – sugar, ethanol (no ions)
- **Electrodes:** **anode (+)** and **cathode (−)**; **inert** electrodes (carbon/graphite, platinum) or **active** electrodes (copper)
- **Anions (−)** move to the **anode** and are **oxidised**; **cations (+)** move to the **cathode** and are **reduced**
## Molten electrolytes
Molten lead(II) bromide: cathode – **lead** (Pb²⁺ + 2e⁻ → Pb); anode – **brown bromine vapour** (2Br⁻ → Br₂ + 2e⁻).
## Aqueous solutions – preferential discharge
Factors: position in the **electrochemical series**, **concentration**, and the **type of electrode**.
- **Dilute sulphuric acid** (inert electrodes): **H₂ at the cathode, O₂ at the anode** in the ratio **2 : 1** (electrolysis of water)
- **Concentrated sodium chloride (brine):** H₂ at the cathode, **Cl₂ at the anode**; NaOH left in solution
- **Copper(II) sulphate with inert electrodes:** **copper** deposited at the cathode; **oxygen** at the anode; blue colour fades
- **Copper(II) sulphate with copper electrodes:** copper anode **dissolves**, copper deposited at the cathode; **colour stays the same** (used to **purify copper**)
## Faraday's laws
- **Quantity of electricity Q = It** (coulombs = amperes × seconds)
- **1 Faraday = 96 500 C** = the charge of **1 mole of electrons**
- Cu²⁺ + 2e⁻ → Cu: 2 F (193 000 C) deposit 1 mole (64 g) of copper
Example: 2 A for 965 s → Q = 1 930 C = 0.02 F → copper deposited = 0.01 mol = **0.64 g**.
## Applications
- **Extraction** of reactive metals: sodium, **aluminium** (from bauxite – Hall–Héroult process), magnesium
- **Purification** of copper
- **Electroplating** – coating objects with chromium, nickel, silver or gold (object is the **cathode**)
- **Manufacture** of chlorine, sodium hydroxide and hydrogen (**chlor-alkali industry**)
- **Anodising** aluminium`,
questions:[mcq("Electrolytes conduct electricity because they have:",["Free ions","Free atoms only","Neutrons","Covalent bonds only"],"A"),
mcq("During electrolysis, cations move to the:",["Electrolyte surface","Cathode","Anode","Salt bridge"],"B"),
mcq("Electrolysis of molten lead(II) bromide produces at the anode:",["Hydrogen","Oxygen","Bromine","Lead"],"C"),
mcq("Electrolysis of dilute sulphuric acid gives hydrogen and oxygen in the volume ratio:",["1 : 2","1 : 1","3 : 1","2 : 1"],"D"),
mcq("When copper(II) sulphate is electrolysed using copper electrodes, the blue colour:",["Stays the same","Fades completely","Turns green","Turns colourless immediately"],"A"),
mcq("One Faraday is equal to:",["9 650 C","96 500 C","1 C","6.02 × 10²³ C"],"B"),
mcq("A current of 2 A for 965 s deposits how much copper (Cu = 64)?",["0.32 g","6.4 g","0.64 g","1.28 g"],"C"),
mcq("In electroplating, the object to be plated is the:",["Anode","Electrolyte","Salt bridge","Cathode"],"D")]}},

{s:"chemistry",g:"12",key:"g12-che-energy",d:{strand:"Physical Chemistry",substrand:"Energy Changes in Chemical and Physical Processes",order:4,
notes:`## Exothermic and endothermic reactions
- **Exothermic** – **releases heat** to the surroundings; temperature **rises**; **ΔH is negative**. Examples: combustion, respiration, neutralisation, dissolving NaOH in water
- **Endothermic** – **absorbs heat**; temperature **falls**; **ΔH is positive**. Examples: photosynthesis, dissolving ammonium nitrate, thermal decomposition, melting
## Bond energies
**Breaking bonds absorbs energy** (endothermic); **forming bonds releases energy** (exothermic).
**ΔH = energy to break bonds − energy released forming bonds**. If more energy is released forming bonds, the reaction is exothermic.
## Energy level diagrams
Exothermic: products are **lower** than reactants. Endothermic: products are **higher**. **Activation energy** is the "hill" between them; a catalyst lowers it.
## Standard enthalpy changes (measured at 25 °C, 1 atm)
- **Enthalpy of combustion** – heat when 1 mole of a substance burns completely in oxygen
- **Enthalpy of neutralisation** – heat when acid and alkali form **1 mole of water** (about **−57.3 kJ/mol** for strong acid + strong base)
- **Enthalpy of solution** – heat when 1 mole dissolves in water
- **Enthalpy of formation** – 1 mole of a compound formed from its elements
## Calculating heat changes
**Heat change = mcΔT** (m = mass of water/solution in kg or g, c = **4.2 J/g/°C** or 4.2 kJ/kg/K, ΔT = temperature change).
Example: burning 0.46 g of ethanol (M = 46) raised 200 g of water by 15 °C:
heat = 200 × 4.2 × 15 = 12 600 J = 12.6 kJ; moles = 0.01 → **ΔHc = −1 260 kJ/mol** (lower than the true value due to heat loss).
## Hess's law
The total enthalpy change of a reaction is the **same whatever route** is taken (energy cycles). Used to find enthalpy changes that cannot be measured directly.
## Fuels
**Qualities of a good fuel:** high **heat value**, easily available, cheap, easy to store and transport, burns without harmful products, low ignition temperature but safe.
**Examples:** wood, charcoal, kerosene, LPG, petrol, biogas, hydrogen.
**Environmental effects:** CO₂ (global warming), CO (poisonous), soot, SO₂ (acid rain) – use efficient jikos, LPG, biogas and renewable energy.`,
questions:[mcq("An exothermic reaction has a ΔH that is:",["Negative","Positive","Zero","Undefined"],"A"),
mcq("Dissolving ammonium nitrate in water is:",["Explosive","Endothermic","Exothermic","Neither"],"B"),
mcq("Breaking chemical bonds:",["Has no energy change","Produces light only","Absorbs energy","Releases energy"],"C"),
mcq("The enthalpy of neutralisation of a strong acid and strong base is about:",["+57.3 kJ/mol","−890 kJ/mol","0 kJ/mol","−57.3 kJ/mol"],"D"),
mcq("The formula for heat change is:",["mcΔT","PV = nRT","Q = It","F = ma"],"A"),
mcq("200 g of water warmed by 15 °C (c = 4.2 J/g/°C) absorbs:",["1 260 J","12 600 J","3 000 J","840 J"],"B"),
mcq("The law stating that the enthalpy change is the same whatever route is taken is:",["Graham's law","Faraday's law","Hess's law","Boyle's law"],"C"),
mcq("A good fuel should have a:",["High pollution level","Very high cost","Difficult storage","High heat value"],"D")]}},

{s:"chemistry",g:"12",key:"g12-che-metals",d:{strand:"Inorganic Chemistry",substrand:"Metals: Extraction, Properties and Uses",order:5,
notes:`## Occurrence of metals
Very unreactive metals (gold, platinum) occur **free (native)**; most occur as **ores** – oxides, sulphides, carbonates.
**Kenyan minerals:** **soda ash** (Magadi), **titanium** (Kwale – ilmenite and rutile), **gold** (Kakamega, Migori), **fluorspar** (Kerio Valley), limestone, gemstones.
## Steps in extraction
1. **Mining** and **concentration** of the ore (e.g. **froth flotation** for sulphide ores)
2. **Roasting** of sulphides in air to form oxides (2ZnS + 3O₂ → 2ZnO + 2SO₂)
3. **Reduction** to the metal
4. **Purification (refining)**
**Method depends on reactivity:**
- **Very reactive** (K, Na, Ca, Mg, **Al**) – **electrolysis** of molten compounds
- **Moderately reactive** (Zn, Fe, Pb) – **reduction with carbon/carbon monoxide**
- **Less reactive** (Cu) – roasting and reduction; purified by electrolysis
## Extraction of iron – the blast furnace
**Raw materials:** iron ore (**haematite Fe₂O₃**), **coke** (carbon), **limestone**, hot air.
- Coke burns: C + O₂ → CO₂; then CO₂ + C → **2CO**
- **Reduction:** Fe₂O₃ + 3CO → 2Fe + 3CO₂
- Limestone removes impurities: CaCO₃ → CaO + CO₂; CaO + SiO₂ → **CaSiO₃ (slag)**
Products: molten **pig/cast iron** and slag (used in road making and cement).
**Steel** – iron with controlled carbon (and other elements); stainless steel contains chromium and nickel.
## Extraction of aluminium
From **bauxite (Al₂O₃·2H₂O)**: purified to alumina, dissolved in molten **cryolite** (lowers the melting point), and **electrolysed** with **carbon electrodes**; aluminium forms at the cathode; oxygen at the anode burns the carbon anodes (they need replacing).
## Extraction of copper
From **copper pyrites (CuFeS₂)**: concentration by froth flotation, roasting, reduction; **purified by electrolysis** using impure copper as the **anode**.
## Properties and uses
- **Aluminium** – light, resists corrosion (oxide layer), good conductor: cooking pots, aircraft, overhead cables, window frames
- **Iron/steel** – strong: construction, vehicles, tools
- **Copper** – excellent conductor: electrical wires; alloys **brass** (Cu + Zn) and **bronze** (Cu + Sn)
- **Zinc** – galvanising; **lead** – batteries, radiation shielding
## Environmental effects of mining
Land degradation, **water pollution** (e.g. mercury from artisanal gold mining), **SO₂** air pollution, dust, displacement of people. Restore mined land and treat waste.`,
questions:[mcq("Very reactive metals such as aluminium are extracted by:",["Electrolysis","Reduction with carbon","Heating alone","Filtering"],"A"),
mcq("The main iron ore used in the blast furnace is:",["Galena","Haematite","Bauxite","Cryolite"],"B"),
mcq("In the blast furnace, iron(III) oxide is mainly reduced by:",["Limestone","Slag","Carbon monoxide","Oxygen"],"C"),
mcq("Limestone in the blast furnace is used to:",["Reduce the ore","Provide heat only","Make steel directly","Remove impurities as slag"],"D"),
mcq("Cryolite is used in aluminium extraction to:",["Lower the melting point of alumina","Increase pollution","Act as the cathode","Reduce iron"],"A"),
mcq("Brass is an alloy of copper and:",["Lead","Zinc","Tin","Iron"],"B"),
mcq("Titanium minerals in Kenya are mined in:",["Kerio Valley","Kakamega","Kwale","Magadi"],"C"),
mcq("Sulphide ores are concentrated by:",["Electrolysis","Galvanising","Distillation","Froth flotation"],"D")]}},

/* ===================== PHYSICS GRADE 12 ===================== */
{s:"physics",g:"12",key:"g12-phy-induction",d:{strand:"3.0 Electricity and Magnetism",substrand:"Electromagnetic Induction",order:1,
notes:`## Electromagnetic induction
An **e.m.f. (voltage)** is induced in a conductor when there is a **change in magnetic flux** linking it – e.g. moving a magnet into a coil, or a wire cutting magnetic field lines (discovered by **Michael Faraday**).
## Faraday's law
The **magnitude** of the induced e.m.f. is **proportional to the rate of change of magnetic flux**. It increases with:
- **faster** movement
- a **stronger** magnet
- **more turns** in the coil
## Lenz's law
The **direction** of the induced current is such that it **opposes the change** that produces it. (When a magnet's N pole approaches a coil, the near end of the coil becomes an N pole to repel it.) This follows from the **conservation of energy**.
## Fleming's right-hand rule (generators)
**Thumb** – Motion, **First finger** – Field, **Second finger** – induced Current.
## Induced e.m.f. in a straight conductor
**E = BLv** (B – flux density, L – length, v – speed). B = 0.5 T, L = 0.2 m, v = 4 m/s → **E = 0.4 V**.
## Generators
- **A.C. generator (alternator):** a coil rotates in a magnetic field; **slip rings** keep contact – output is **alternating**
- **D.C. generator (dynamo):** uses a **split-ring commutator** – output is direct (one direction)
Bicycle dynamos, car alternators and power-station generators work on this principle. Hydro (Seven Forks, Turkwel), geothermal (Olkaria) and wind (Lake Turkana) stations in Kenya all drive generators.
## Mutual and self-induction
- **Mutual induction** – a changing current in one coil induces an e.m.f. in a nearby coil (the basis of **transformers** and induction cooking)
- **Self-induction** – a changing current in a coil induces an e.m.f. in the **same coil** opposing the change (back e.m.f.)
## Transformers (review)
**Vs/Vp = Ns/Np**; efficiency = output/input × 100%; losses reduced by **laminated cores**, thick copper wires and soft iron.
## Applications
Generators, transformers, **induction cookers**, metal detectors, **moving-coil microphones**, wireless phone charging, electric guitars, card readers.`,
questions:[mcq("An e.m.f. is induced in a coil when:",["The magnetic flux linking it changes","The magnetic flux is constant","It is heated","It is painted"],"A"),
mcq("Electromagnetic induction was discovered by:",["Galileo","Michael Faraday","Isaac Newton","Albert Einstein"],"B"),
mcq("The law stating that the induced current opposes the change producing it is:",["Ohm's law","Snell's law","Lenz's law","Faraday's law"],"C"),
mcq("Which increases the induced e.m.f.?",["Fewer turns","A weaker magnet","Slower motion","More turns in the coil"],"D"),
mcq("B = 0.5 T, L = 0.2 m, v = 4 m/s. The induced e.m.f. is:",["0.4 V","4 V","1 V","0.1 V"],"A"),
mcq("An a.c. generator uses:",["A capacitor only","Slip rings","A split-ring commutator","A diode"],"B"),
mcq("The rule used to find the direction of induced current in a generator is Fleming's:",["Grip rule","Corkscrew rule","Right-hand rule","Left-hand rule"],"C"),
mcq("Transformers work by:",["Self-induction only","Thermionic emission","Photoelectric effect","Mutual induction"],"D")]}},

{s:"physics",g:"12",key:"g12-phy-quantum",d:{strand:"2.0 Waves and Modern Physics",substrand:"Photoelectric Effect, X-Rays and Nuclear Energy",order:2,
notes:`## The photoelectric effect
**Emission of electrons from a metal surface when light of high enough frequency falls on it** (e.g. UV on zinc).
**Observations:**
- Emission occurs only if the light frequency is **above the threshold frequency (f₀)** – no matter how bright the light below it
- Emission is **instant**
- **Brighter light** (higher intensity) gives **more electrons**, not faster ones
- **Higher frequency** gives electrons **greater kinetic energy**
These could not be explained by wave theory; **Einstein** explained them using **photons** (packets of light energy).
## Photon energy
**E = hf** (h = Planck's constant = **6.63 × 10⁻³⁴ Js**; f = frequency). Also f = c/λ.
**Einstein's equation:** **hf = W + ½mv²** (or hf = hf₀ + KE), where **W (work function)** is the minimum energy needed to remove an electron.
Example: photon energy 5.0 eV on a metal of work function 3.0 eV → maximum KE = **2.0 eV**. (1 eV = 1.6 × 10⁻¹⁹ J)
**Applications:** **solar (photovoltaic) cells**, light-dependent sensors, automatic doors and street lights, burglar alarms, light meters, digital cameras.
## X-rays
Produced when **high-speed electrons** (from thermionic emission, accelerated by a **high voltage**) hit a **heavy metal target** (e.g. **tungsten**) in an X-ray tube. Most energy (about **99%**) becomes **heat** – the anode is cooled (oil, rotating anode, copper block).
- **Soft X-rays** – low penetration (lower voltage)
- **Hard X-rays** – high penetration (higher voltage)
- Higher **filament current** → more electrons → **more intense** X-rays
**Properties:** travel in straight lines at the speed of light, not deflected by fields, **penetrate matter**, ionise gases, affect photographic film.
**Uses:** medical imaging (bones), **CT scans**, radiotherapy, airport security, detecting cracks in metals, crystallography.
**Dangers:** damage cells and cause cancer – limit exposure; use **lead** shields and aprons.
## Nuclear energy
- **Nuclear fission** – a heavy nucleus (e.g. **uranium-235**) splits into smaller nuclei after absorbing a neutron, releasing **energy** and more neutrons → a **chain reaction** (nuclear power stations, controlled by **control rods**)
- **Nuclear fusion** – light nuclei (hydrogen) **join** to form heavier ones (helium), releasing huge energy – powers the **Sun**
- **Mass–energy equation:** **E = mc²** – a small loss in mass gives a large amount of energy
Kenya's **Nuclear Power and Energy Agency (NuPEA)** is planning for nuclear power generation. Concerns: radioactive waste, accidents and cost.`,
questions:[mcq("The emission of electrons from a metal by light is the:",["Photoelectric effect","Thermionic emission","Radioactivity","Electrolysis"],"A"),
mcq("Electrons are emitted only if the light frequency is above the:",["Half-life","Threshold frequency","Critical angle","Work rate"],"B"),
mcq("Increasing light intensity above the threshold frequency increases the:",["Threshold frequency","Work function","Number of electrons emitted","Kinetic energy of each electron"],"C"),
mcq("The energy of a photon is given by:",["E = mc","E = ½mv","E = IR","E = hf"],"D"),
mcq("Photon energy 5.0 eV, work function 3.0 eV. The maximum KE of electrons is:",["2.0 eV","8.0 eV","15 eV","1.7 eV"],"A"),
mcq("X-rays are produced when fast electrons hit a:",["Plastic sheet","Heavy metal target","Glass screen","Water surface"],"B"),
mcq("To get more penetrating (hard) X-rays you increase the:",["Cooling oil","Tube size","Accelerating voltage","Filament current only"],"C"),
mcq("Splitting of a heavy nucleus such as uranium-235 is:",["Nuclear fusion","Photoemission","Ionisation","Nuclear fission"],"D")]}},

{s:"physics",g:"12",key:"g12-phy-mirrors",d:{strand:"2.0 Waves and Optics",substrand:"Curved Mirrors and Optical Instruments",order:3,
notes:`## Curved (spherical) mirrors
- **Concave (converging) mirror** – reflecting surface curves **inwards**
- **Convex (diverging) mirror** – reflecting surface curves **outwards**
**Terms:** **pole (P)**, **centre of curvature (C)**, **radius of curvature (r)**, **principal focus (F)**, **focal length f = r/2**.
## Rays for drawing images (concave)
1. A ray **parallel** to the principal axis reflects **through F**
2. A ray through **F** reflects **parallel** to the axis
3. A ray through **C** reflects back along itself
## Images in a concave mirror
- Object **beyond C** → real, inverted, **diminished**, between F and C
- Object **at C** → real, inverted, **same size**, at C
- Object **between C and F** → real, inverted, **magnified**, beyond C
- Object **at F** → image at **infinity**
- Object **between F and P** → **virtual, upright, magnified**, behind the mirror (**shaving/make-up mirror**, dentist's mirror)
**Convex mirror** always gives **virtual, upright, diminished** images with a **wide field of view** – used as **driving (rear-view) mirrors** and security mirrors in shops.
## Mirror formula
**1/f = 1/u + 1/v**; **magnification m = v/u** (real-is-positive convention; virtual distances negative; f is negative for convex mirrors).
Example: concave mirror f = 10 cm, object at u = 15 cm: 1/v = 1/10 − 1/15 = 1/30 → v = **30 cm**; m = 2.
## Uses of concave mirrors
Shaving mirrors, **car headlamps and torches** (bulb at F gives a parallel beam), **solar cookers** and furnaces (sunlight focused at F), satellite dishes (reflect waves to the receiver at F), reflecting telescopes.
**Parabolic mirrors** focus all parallel rays to one point (no spherical aberration).
## Optical instruments
- **Simple microscope (magnifying glass)** – one convex lens; object within f
- **Compound microscope** – **objective lens** (short f) forms a real magnified image; **eyepiece** (longer f) magnifies it further; total magnification = **m(objective) × m(eyepiece)**
- **Astronomical telescope** – objective of **long** focal length, eyepiece of short focal length; magnification = f(objective) ÷ f(eyepiece)
- **Camera** – convex lens forms a real, inverted, diminished image on the sensor/film
- **The human eye** – focusing by changing the lens shape (**accommodation**); defects: short sight (concave lens), long sight (convex lens)
- **Periscope** – uses plane mirrors or prisms (total internal reflection)`,
questions:[mcq("The focal length of a curved mirror is:",["Half the radius of curvature","Twice the radius","Equal to the radius","Zero"],"A"),
mcq("A convex mirror always forms images that are:",["Same size and real","Virtual, upright and diminished","Real and inverted","Magnified and real"],"B"),
mcq("Rear-view mirrors in vehicles are convex because they give:",["Real images","Inverted images","A wide field of view","Magnified images"],"C"),
mcq("A shaving mirror is concave with the face placed:",["Beyond C","At C","At F","Between F and the pole"],"D"),
mcq("A concave mirror with f = 10 cm and u = 15 cm forms an image at:",["30 cm","6 cm","25 cm","5 cm"],"A"),
mcq("In car headlamps, the bulb is placed at the:",["Infinity","Principal focus","Centre of curvature","Pole"],"B"),
mcq("Total magnification of a compound microscope is:",["f(objective) ÷ f(eyepiece)","Always 10","m(objective) × m(eyepiece)","m(objective) + m(eyepiece)"],"C"),
mcq("An astronomical telescope has an objective lens of:",["Short focal length","Zero focal length","Concave shape","Long focal length"],"D")]}},

{s:"physics",g:"12",key:"g12-phy-waves2",d:{strand:"2.0 Waves and Optics",substrand:"Waves II: Sound, Interference, Diffraction and Stationary Waves",order:4,
notes:`## Sound waves
- **Longitudinal** mechanical waves – particles vibrate **parallel** to the direction of travel (compressions and rarefactions)
- Need a **medium** – sound **cannot travel through a vacuum** (bell-jar experiment)
- Speed in air ≈ **330–340 m/s**; faster in liquids (~1 500 m/s in water) and solids (~5 000 m/s in steel)
- **Echo:** distance = speed × time ÷ 2. An echo heard 2 s after a shout from a cliff (v = 340 m/s) → cliff is **340 m** away
- **Human hearing range:** about **20 Hz – 20 000 Hz**; above is **ultrasound** (medical scans, sonar, cleaning), below is **infrasound**
## Characteristics of sound
- **Pitch** depends on **frequency**
- **Loudness** depends on **amplitude**
- **Quality (timbre)** depends on **overtones/harmonics** – why a guitar and a piano playing the same note sound different
## Interference
When two **coherent** waves (same frequency, constant phase difference) overlap:
- **Constructive interference** – crests meet crests → **larger amplitude** (loud sound/bright fringes)
- **Destructive interference** – crests meet troughs → cancellation (quiet/dark)
**Young's double slit:** bright and dark fringes show that **light is a wave**. Fringe separation increases with wavelength and screen distance and decreases with slit separation.
Two loudspeakers connected to the same signal give alternate **loud and soft** regions.
## Diffraction
**Spreading of waves** through a gap or around an obstacle – greatest when the **gap is about the same size as the wavelength**. Explains why we hear sound around corners and why long-wave radio signals reach valleys.
## Stationary (standing) waves
Formed when **two identical waves travelling in opposite directions** superpose (e.g. a wave reflected on a stretched string).
- **Nodes** – points of **zero** displacement; **antinodes** – maximum displacement
- Distance between two adjacent nodes = **λ/2**
- **Strings (guitar, nyatiti):** fundamental frequency f = v/2L; tighter string or shorter length → **higher pitch**
- **Pipes:** open pipes and closed pipes (flutes, organ pipes) – resonance
## Resonance
When a system is made to vibrate at its **natural frequency**, it vibrates with **maximum amplitude** (e.g. tuning radios, swings, breaking glass with sound, bridges in strong wind).
## Doppler effect
The **change in observed frequency** when a source moves relative to the observer – an ambulance siren sounds **higher** when approaching and **lower** when moving away. Used in speed guns and weather radar.`,
questions:[mcq("Sound waves are:",["Longitudinal","Transverse","Electromagnetic","Stationary only"],"A"),
mcq("Sound cannot travel through a:",["Gas","Vacuum","Solid","Liquid"],"B"),
mcq("An echo from a cliff is heard 2 s after a shout (v = 340 m/s). The cliff is:",["170 m away","1 360 m away","340 m away","680 m away"],"C"),
mcq("The pitch of a sound depends on its:",["Amplitude","Speed","Quality","Frequency"],"D"),
mcq("Crests meeting crests give:",["Constructive interference","Destructive interference","Diffraction","Refraction"],"A"),
mcq("Diffraction is greatest when the gap is:",["Infinite","About the same size as the wavelength","Much larger than the wavelength","Closed"],"B"),
mcq("The distance between two adjacent nodes in a stationary wave is:",["2λ","λ/4","λ/2","λ"],"C"),
mcq("An ambulance siren sounds higher as it approaches due to the:",["Photoelectric effect","Resonance","Interference","Doppler effect"],"D")]}},

{s:"physics",g:"12",key:"g12-phy-gravitation",d:{strand:"1.0 Mechanics and Thermal Physics / 4.0 Space Physics",substrand:"Gravitation, Satellites and Simple Harmonic Motion",order:5,
notes:`## Newton's law of universal gravitation
Every particle attracts every other particle with a force **proportional to the product of their masses** and **inversely proportional to the square of the distance** between them:
**F = Gm₁m₂/r²** (G = **6.67 × 10⁻¹¹ N m² kg⁻²**).
Doubling the distance makes the force **one quarter** as large (inverse square law).
## Gravitational field strength
**g = F/m = GM/r²**. On the Earth's surface g ≈ **9.8 N/kg**. g decreases with height above the Earth.
On the Moon, g ≈ 1.6 N/kg (about **one sixth** of the Earth's) – your **mass stays the same**, but your **weight** is less.
## Satellites and orbits
For a satellite in a circular orbit, **gravity provides the centripetal force**: GMm/r² = mv²/r → **v = √(GM/r)**.
- **Period T = 2πr/v**
- **Geostationary satellites** – orbit above the **equator**, period **24 hours**, appear fixed above one point; height about **36 000 km** – used for **communication** and TV broadcasting
- **Low Earth orbit satellites** – about 160–2 000 km; Earth observation (e.g. Kenya's **Taifa-1**), weather, the International Space Station
- **Polar orbits** – pass over the poles; scan the whole Earth (mapping, weather)
**Weightlessness** in orbit – astronauts are in **free fall** along with the spacecraft.
## Kepler's laws (planetary motion)
1. Planets move in **ellipses** with the Sun at one focus
2. A line from the Sun to a planet sweeps equal areas in equal times
3. **T² ∝ r³**
## Simple harmonic motion (SHM)
A motion in which the **acceleration is proportional to the displacement** from a fixed point and **directed towards that point**: **a = −ω²x**.
**Examples:** a **simple pendulum** (small swings), a mass on a spring, vibrating strings and tuning forks.
**Terms:** **amplitude** (maximum displacement), **period T** (time for one complete oscillation), **frequency f = 1/T**.
- **Simple pendulum:** **T = 2π√(l/g)** – depends on **length** and **g**, not on mass. l = 1 m, g = 9.8 → T ≈ **2.0 s**
- **Mass–spring system:** **T = 2π√(m/k)**
**Energy in SHM:** kinetic energy is maximum at the centre; potential energy is maximum at the extremes; total energy stays constant (ignoring damping).
**Damping** – reduction of amplitude due to friction/air resistance (car shock absorbers).`,
questions:[mcq("Newton's law of gravitation is F =",["Gm₁m₂/r²","ma","kx","mv²"],"A"),
mcq("If the distance between two masses doubles, the gravitational force becomes:",["Four times","One quarter","Half","Double"],"B"),
mcq("On the Moon, a person's mass:",["Becomes one sixth","Doubles","Stays the same","Becomes zero"],"C"),
mcq("A geostationary satellite has a period of:",["1 hour","12 hours","365 days","24 hours"],"D"),
mcq("Geostationary satellites are mainly used for:",["Communication and TV broadcasting","Mining","Farming only","Fishing"],"A"),
mcq("In simple harmonic motion, acceleration is proportional to:",["Time","Displacement and directed towards the centre","Velocity","Mass"],"B"),
mcq("The period of a simple pendulum depends on its:",["Colour","Amplitude only","Length and g","Mass"],"C"),
mcq("The period of a 1 m pendulum (g = 9.8 m/s²) is about:",["1.0 s","9.8 s","0.5 s","2.0 s"],"D")]}},

{s:"physics",g:"12",key:"g12-phy-domestic",d:{strand:"3.0 Electricity and Magnetism",substrand:"Domestic Electricity, Power Transmission and Energy Resources",order:6,
notes:`## Electricity supply to homes
Power is generated at about **11 kV**, **stepped up** (e.g. 132 kV or 220 kV) for transmission by **Kenya Electricity Transmission Company (KETRACO)**, then **stepped down** in substations and by pole transformers to **240 V** for homes; distribution and billing by **Kenya Power (KPLC)**.
High-voltage transmission reduces current and therefore **power loss (P = I²R)** in the cables.
## The domestic circuit
- **Live (brown)** – at 240 V; **neutral (blue)** – near 0 V; **earth (green/yellow)** – safety
- **Consumer unit** – main switch and **MCBs/fuses** for each circuit
- **Lighting circuits** (thinner cables, e.g. 1.5 mm²) and **ring main** for sockets (2.5 mm²)
- Switches and fuses are placed in the **live wire**
- Appliances are connected in **parallel** (each gets 240 V and can be switched independently)
- **Earthing** – metal casings connected to earth so a fault blows the fuse instead of electrocuting a user
- **Residual current device (RCD)** – trips if current leaks to earth
## Fuse rating
**I = P/V**. A 1 200 W kettle on 240 V draws **5 A** → choose the nearest fuse **above** this (e.g. 13 A plug fuse or a 5–10 A fuse where available).
## Paying for electricity
**Energy (kWh) = power (kW) × time (hours)**.
Example: a 100 W bulb for 10 hours = 1 kWh; four such bulbs daily for 30 days = **120 kWh**; at KSh 25 per unit (kWh) the cost is **KSh 3 000**.
Prepaid meters ("**tokens**") and postpaid meters.
## Saving energy
Use **LED bulbs** (much more efficient than filament bulbs), switch off unused appliances, use **solar water heaters**, buy energy-efficient appliances (energy labels).
## Energy resources
- **Renewable:** **hydro** (Tana River dams), **geothermal** (**Olkaria** – Kenya is a world leader), **wind** (**Lake Turkana Wind Power**, Ngong), **solar** (Garissa solar plant), biomass, biogas
- **Non-renewable:** fossil fuels (diesel thermal plants, coal, natural gas), nuclear
Kenya gets **most of its electricity from renewable sources**, especially geothermal and hydro.
## Electrical safety
Never touch switches with wet hands, don't overload sockets, replace damaged cables, keep children away from sockets, switch off at the mains before repairs, and use a qualified electrician.`,
questions:[mcq("Electricity is transmitted at high voltage to:",["Reduce power loss in cables","Increase current","Make it cheaper to generate","Change frequency"],"A"),
mcq("The colour of the neutral wire is:",["Red","Blue","Brown","Green/yellow"],"B"),
mcq("Domestic appliances are connected in:",["A single loop","Reverse","Parallel","Series"],"C"),
mcq("A 1 200 W kettle on 240 V draws a current of:",["2 A","12 A","0.2 A","5 A"],"D"),
mcq("A 100 W bulb used for 10 hours consumes:",["1 kWh","10 kWh","100 kWh","0.1 kWh"],"A"),
mcq("Switches and fuses are connected in the:",["Any wire","Live wire","Neutral wire","Earth wire"],"B"),
mcq("Kenya's geothermal power is produced mainly at:",["Garissa","Ngong","Olkaria","Turkwel"],"C"),
mcq("The most energy-efficient type of bulb is the:",["Filament bulb","Halogen bulb","Candle","LED bulb"],"D")]}},
/* ===================== GENERAL SCIENCE GRADE 12 ===================== */
{s:"general_science",g:"12",key:"g12-gsc-genetics",d:{strand:"1.0 Biology",substrand:"Genetics, Evolution and Immunity",order:1,
notes:`## Genetics
- **Gene** – part of DNA on a chromosome controlling a trait; **alleles** – alternative forms (T, t)
- **Dominant** (shown when present) and **recessive** (shown only as tt)
- **Genotype** (TT, Tt, tt) and **phenotype** (tall, short)
- **Monohybrid cross** Tt × Tt → **3 : 1** phenotype ratio; **1 : 2 : 1** genotype ratio
- **Sex determination:** XX female, XY male – the father determines the sex
- **Sex-linked disorders** (haemophilia, colour blindness) are more common in males
- **Mutations** – sudden genetic changes (sickle cell anaemia, albinism, Down syndrome)
## Evolution
- **Evidence:** fossils (e.g. **Turkana Boy** found near Lake Turkana), homologous structures (pentadactyl limb), vestigial organs (appendix), embryology, similar DNA
- **Lamarck** – use and disuse, inheritance of acquired traits (rejected)
- **Darwin** – **natural selection**: variation, overproduction, struggle for existence, **survival of the fittest**, inheritance of useful traits
- **Examples today:** antibiotic-resistant bacteria, insecticide-resistant mosquitoes
## Immunity
- **First line of defence:** skin, mucus, cilia, stomach acid
- **White blood cells:** **phagocytes** engulf germs; **lymphocytes** make **antibodies** against **antigens**
- **Active immunity** (own antibodies – after disease or **vaccination**) is long-lasting; **passive immunity** (ready-made antibodies – from mother or injection) is short-term
- **Vaccination** in Kenya protects children against TB (BCG), polio, measles, pneumonia and more
- **HIV** attacks white blood cells; prevented by abstinence, faithfulness and safe practices; managed with **ARVs**
## Applications
Plant and animal breeding, genetic counselling, DNA testing, vaccine development, responsible use of antibiotics (complete the dose).`,
questions:[mcq("Crossing Tt × Tt gives a phenotypic ratio of:",["3 : 1","1 : 1","1 : 2 : 1","All short"],"A"),
mcq("The sex of a human baby is determined by the:",["Diet","Father's sperm","Mother's egg","Environment"],"B"),
mcq("The theory of natural selection was proposed by:",["Mendel","Pasteur","Charles Darwin","Lamarck"],"C"),
mcq("Antibodies are produced by:",["Red blood cells","Platelets","Phagocytes only","Lymphocytes"],"D"),
mcq("Immunity gained through vaccination is:",["Active immunity","Passive immunity","Temporary only","Not immunity"],"A"),
mcq("Completing a full dose of antibiotics helps to prevent:",["Evolution of plants","Antibiotic resistance","Vaccination","Mutation of humans"],"B")]}},

{s:"general_science",g:"12",key:"g12-gsc-ecology",d:{strand:"1.0 Biology",substrand:"Ecology, Human Health and the Environment",order:2,
notes:`## Ecosystems
- **Biotic factors** (living) and **abiotic factors** (light, temperature, water, soil)
- **Food chains and webs:** producers → herbivores → carnivores; **decomposers** recycle nutrients
- Only about **10%** of energy passes to the next trophic level
- **Relationships:** predation, competition, **parasitism**, **mutualism** (e.g. Rhizobium in legumes), commensalism
- **Carbon and nitrogen cycles** keep nutrients circulating
## Population estimation
- **Quadrats** for plants
- **Capture–recapture:** N = (first catch × second catch) ÷ marked recaptured
## Pollution
- **Air pollution** – smoke, vehicle fumes, burning plastics, dust → respiratory diseases, acid rain, global warming
- **Water pollution** – sewage, industrial waste, fertilisers (**eutrophication**), plastics, oil
- **Soil pollution** – plastics, pesticides, e-waste
- **Noise pollution** – hearing loss, stress
## Climate change
Caused mainly by **greenhouse gases** (CO₂, methane) from burning fossil fuels, deforestation and livestock. **Effects:** droughts, floods, rising temperatures, crop failure, spread of malaria to highlands. **Responses:** tree planting, renewable energy, climate-smart farming.
## Human health and the environment
- **Water-borne diseases:** cholera, typhoid – prevented by **safe water** (boiling, treatment), proper sanitation and **handwashing**
- **Vector-borne diseases:** malaria (Anopheles mosquito) – treated nets, draining stagnant water
- **Non-communicable diseases:** diabetes, hypertension, cancer – linked to diet, inactivity, smoking and alcohol
- **Waste management:** the **3Rs – Reduce, Reuse, Recycle**; composting; safe disposal of medical and e-waste
## Conservation
National parks and reserves, forest protection, laws (**NEMA** – National Environment Management Authority; **KWS**), community conservancies, **wetland** protection.`,
questions:[mcq("Light and temperature are examples of:",["Producers","Decomposers","Abiotic factors","Biotic factors"],"C"),
mcq("Organisms that recycle nutrients by breaking down dead matter are:",["Producers","Herbivores","Carnivores","Decomposers"],"D"),
mcq("Excess fertilisers in lakes cause:",["Eutrophication","Acid rain","Ozone depletion","Desertification"],"A"),
mcq("Cholera is mainly spread through:",["Touching soil","Contaminated water","Mosquito bites","Air only"],"B"),
mcq("The 3Rs of waste management are:",["Run, Rest, Read","Rain, River, Road","Reduce, Reuse, Recycle","Remove, Replace, Repair"],"C"),
mcq("The authority that manages environmental matters in Kenya is:",["KEBS","KRA","NTSA","NEMA"],"D")]}},

{s:"general_science",g:"12",key:"g12-gsc-chemistry",d:{strand:"2.0 Chemistry",substrand:"Energy Changes, Electrolysis and Alkanols and Acids",order:3,
notes:`## Energy changes
- **Exothermic** reactions **release heat** (ΔH negative) – combustion, respiration, neutralisation
- **Endothermic** reactions **absorb heat** (ΔH positive) – photosynthesis, dissolving ammonium nitrate, thermal decomposition
- **Heat change = mcΔT** (c of water = 4.2 J/g/°C)
- **Breaking bonds absorbs energy; forming bonds releases energy**
- **Fuels:** a good fuel has a high heat value, is cheap, available, easy to store and burns cleanly
## Electrolysis
Decomposition of a compound by **electricity** when molten or dissolved.
- **Cations (+)** go to the **cathode (−)** and gain electrons (reduction)
- **Anions (−)** go to the **anode (+)** and lose electrons (oxidation)
- Molten lead(II) bromide → lead at the cathode, bromine at the anode
- Acidified water → **hydrogen (cathode)** and **oxygen (anode)** in the ratio **2 : 1**
**Uses:** electroplating, purifying copper, extracting aluminium and sodium, making chlorine and sodium hydroxide.
## Redox and cells
- **Oxidation is loss** of electrons; **reduction is gain** (OIL RIG)
- **Electrochemical cells** change chemical energy to electrical energy (dry cells, car batteries, phone batteries)
- **Rusting** needs water and oxygen; prevented by painting, galvanising and sacrificial protection
## Alkanols and alkanoic acids
- **Alkanols** (–OH group): **ethanol** made by **fermentation** of sugar with yeast; used as fuel, solvent and antiseptic; **methanol is poisonous** (blindness and death from illicit brews)
- **Alkanoic acids** (–COOH group): **ethanoic acid** in vinegar; weak acids that react with carbonates to give CO₂
- **Esters** – alkanol + acid; sweet, fruity smells
- **Soap** made by boiling fats with sodium hydroxide (**saponification**); forms scum with hard water
- **Polymers** – polythene, PVC, nylon; plastics pollute because they are non-biodegradable`,
questions:[mcq("A reaction that releases heat is:",["Exothermic","Endothermic","Neutral","Reversible only"],"A"),
mcq("Photosynthesis is:",["A combustion","Endothermic","Exothermic","Neither"],"B"),
mcq("During electrolysis, cations move to the:",["Wire","Battery","Cathode","Anode"],"C"),
mcq("Electrolysis of acidified water gives hydrogen and oxygen in the ratio:",["1 : 2","1 : 1","4 : 1","2 : 1"],"D"),
mcq("Ethanol is produced from sugar by:",["Fermentation","Saponification","Polymerisation","Electrolysis"],"A"),
mcq("Soap is made by a process called:",["Fermentation","Saponification","Esterification","Cracking"],"B")]}},

{s:"general_science",g:"12",key:"g12-gsc-physics",d:{strand:"3.0 Physics",substrand:"Radioactivity, Electromagnetic Spectrum and Energy Resources",order:4,
notes:`## Radioactivity
Unstable nuclei emit radiation to become stable.
- **Alpha (α)** – helium nuclei; **least penetrating** (stopped by paper); most ionising
- **Beta (β)** – fast electrons; stopped by a few mm of aluminium
- **Gamma (γ)** – electromagnetic waves; **most penetrating** (reduced by thick lead or concrete)
**Half-life** – time for **half** of the radioactive nuclei to decay. 80 g of a substance with half-life 5 days leaves **20 g** after 10 days.
**Uses:** cancer treatment (radiotherapy), sterilising medical equipment, tracers in medicine and industry, **carbon-14 dating**, thickness gauges, smoke detectors.
**Dangers:** cell damage, cancer, genetic mutations. **Safety:** use tongs, lead shielding, limit exposure time, wear film badges.
## Nuclear energy
- **Fission** – splitting heavy nuclei (uranium) → energy in nuclear power stations
- **Fusion** – joining light nuclei → energy of the **Sun**
## The electromagnetic spectrum
Transverse waves travelling at **3 × 10⁸ m/s** in a vacuum; **v = fλ**.
**Radio → microwaves → infrared → visible light → ultraviolet → X-rays → gamma rays** (increasing frequency, decreasing wavelength).
- Radio (broadcasting), microwaves (phones, cooking), infrared (remote controls), UV (sterilising; causes sunburn), X-rays (bone imaging), gamma (killing cancer cells)
## Electromagnetic induction
Moving a magnet in a coil induces a current (Faraday). Used in **generators** (convert mechanical energy to electrical) and **transformers** (step voltage up or down).
## Energy resources
- **Renewable:** solar, wind (**Lake Turkana Wind Power**), **geothermal (Olkaria)**, hydro (Tana dams), biomass, biogas
- **Non-renewable:** oil, coal, natural gas, nuclear fuels
**Energy conservation at home:** LED bulbs, switching off appliances, solar water heaters, energy-saving jikos.
**Electricity cost:** energy (kWh) = power (kW) × time (h); a 2 kW heater for 3 h uses 6 kWh.`,
questions:[mcq("The least penetrating radiation is:",["Gamma","X-rays","Alpha","Beta"],"C"),
mcq("Gamma radiation is best stopped by:",["Paper","Cloth","Thin plastic","Thick lead or concrete"],"D"),
mcq("80 g of a substance with a half-life of 5 days leaves after 10 days:",["20 g","40 g","10 g","0 g"],"A"),
mcq("Energy from the Sun is produced by:",["Electrolysis","Nuclear fusion","Nuclear fission","Burning coal"],"B"),
mcq("Remote controls use:",["Gamma rays","Ultraviolet","Infrared waves","X-rays"],"C"),
mcq("Which is a renewable energy source in Kenya?",["Coal","Diesel","Natural gas","Geothermal at Olkaria"],"D")]}},

/* ===================== AGRICULTURE GRADE 12 ===================== */
{s:"s_agriculture",g:"12",key:"g12-agr-conservation",d:{strand:"1.0 Crop Production",substrand:"Agroforestry, Soil and Water Conservation and Climate-Smart Agriculture",order:1,
notes:`## Soil erosion
Removal of topsoil by **water** or **wind**.
**Types of water erosion:** **splash** (raindrops), **sheet** (thin uniform layer), **rill** (small channels), **gully** (deep channels), **riverbank** erosion, **landslides**.
**Causes:** removing vegetation, overgrazing, cultivating steep slopes, poor farming methods, heavy rainfall.
## Soil and water conservation measures
- **Biological:** cover crops, **mulching**, grass strips, **contour farming**, crop rotation, **afforestation and reforestation**
- **Physical/structural:** **terraces** (bench terraces, **fanya juu** – soil thrown uphill, **fanya chini** – soil thrown downhill), **cut-off drains**, **gabions** and check dams in gullies, **stone lines**, **zai pits**
- **Water harvesting:** roof catchment, water pans, dams, ponds, **tied ridges**
## Agroforestry
Growing **trees together with crops and/or livestock** on the same land.
**Systems:**
- **Alley cropping** – crops between rows of trees/shrubs (e.g. Leucaena, Calliandra)
- **Boundary planting** and **live fences**
- **Woodlots**
- **Silvopasture** – trees with pasture and livestock
- **Windbreaks and shelterbelts**
**Suitable trees:** Grevillea, Calliandra, Sesbania, Leucaena, fruit trees (mango, avocado), *Croton*, *Markhamia*.
**Benefits:** fuelwood, timber, **fodder**, fruits, medicine, **nitrogen fixation** (legume trees), shade, windbreaks, soil conservation, **carbon storage**, income.
**Tree nursery and planting:** raise seedlings in sleeves, plant at the start of rains, protect from animals, weed and water.
## Climate-smart agriculture (CSA)
Farming that **increases productivity**, helps farmers **adapt to climate change** and **reduces greenhouse gas emissions**.
**Practices:**
- **Drought-tolerant crops and varieties** (sorghum, millet, cassava, early-maturing maize)
- **Conservation agriculture** – minimum tillage, permanent soil cover, crop rotation
- Efficient **irrigation** (drip) and water harvesting
- Improved livestock breeds and **fodder conservation**
- **Weather information** and early warning; **crop/livestock insurance**
- Biogas from manure; agroforestry`,
questions:[mcq("Erosion that forms deep channels in the land is:",["Gully erosion","Sheet erosion","Splash erosion","Rill erosion only"],"A"),
mcq("In fanya juu terraces, soil is thrown:",["Away from the farm","Uphill","Downhill","Into the river"],"B"),
mcq("Growing trees together with crops and/or livestock is:",["Zero grazing","Hydroponics","Agroforestry","Monocropping"],"C"),
mcq("Growing crops between rows of trees is:",["Woodlot","Boundary planting","Silvopasture","Alley cropping"],"D"),
mcq("Legume trees like Calliandra improve soil by:",["Fixing nitrogen","Removing all nutrients","Increasing erosion","Making soil acidic"],"A"),
mcq("Minimum tillage and permanent soil cover are features of:",["Bush burning","Conservation agriculture","Shifting cultivation","Overgrazing"],"B")]}},

{s:"s_agriculture",g:"12",key:"g12-agr-diseases",d:{strand:"2.0 Animal Production",substrand:"Livestock Diseases and Parasites",order:2,
notes:`## Signs of ill health
Dull eyes, rough coat, loss of appetite, isolation, abnormal temperature (cattle normal about **38.5 °C**), diarrhoea, coughing, drop in milk or eggs, abnormal posture or discharge.
## Major livestock diseases
**Bacterial:**
- **Mastitis** – inflammation of the **udder**; clots/blood in milk; control: milking hygiene, complete milking, antibiotics, dry cow therapy
- **Anthrax** – sudden death, **blood from body openings** without clotting; **never open the carcass** (burn or bury deeply); vaccinate; can infect humans
- **Black quarter** – swollen muscles that crackle; vaccinate
- **Brucellosis** – abortions; spreads to humans through raw milk
**Viral:**
- **Foot and mouth disease** – blisters on the mouth and feet, salivation, lameness; **quarantine** and vaccination
- **Newcastle disease** – poultry: twisted neck, greenish diarrhoea, high deaths; **vaccinate**
- **Rift Valley fever**, **African swine fever** (pigs; no vaccine – strict hygiene)
**Protozoan (tick-borne):**
- **East Coast Fever (ECF)** – spread by the **brown ear tick**; swollen lymph nodes, fever, difficulty breathing; control ticks, ITM vaccination
- **Anaplasmosis (gall sickness)** and **redwater (babesiosis)**
- **Coccidiosis** – poultry: bloody droppings; coccidiostats, dry litter
- **Trypanosomiasis (nagana)** – spread by **tsetse flies**
## Parasites
- **External:** **ticks**, mites, lice, fleas, tsetse flies – cause irritation, blood loss and spread diseases. Control: **dipping**, **spraying**, hand-dressing, pour-ons, rotational grazing
- **Internal:** **roundworms**, **tapeworms**, **liver flukes** (need water snails) – cause weight loss, pot belly, anaemia. Control: regular **deworming (drenching)**, rotational grazing, draining swampy areas
## Disease control
**Vaccination**, quarantine, **culling** sick animals, proper feeding, clean housing, hygiene, treating sick animals, tick and vector control, buying healthy stock, proper disposal of carcasses, report notifiable diseases to the **veterinary officer**.
**Zoonoses** – diseases spread from animals to humans (rabies, anthrax, brucellosis, TB) – boil milk and cook meat well.`,
questions:[mcq("Inflammation of the udder is:",["Coccidiosis","Nagana","Mastitis","Anthrax"],"C"),
mcq("A carcass of an animal that died of anthrax should be:",["Skinned for leather","Eaten after cooking","Fed to dogs","Burnt or buried deeply without opening"],"D"),
mcq("East Coast Fever is spread by the:",["Brown ear tick","Tsetse fly","Mosquito","Housefly"],"A"),
mcq("Newcastle disease mainly affects:",["Rabbits","Poultry","Pigs","Goats"],"B"),
mcq("Liver flukes need which intermediate host?",["Tsetse flies","Earthworms","Water snails","Ticks"],"C"),
mcq("Diseases that spread from animals to humans are:",["Mutations","Allergies","Deficiencies","Zoonoses"],"D")]}},

{s:"s_agriculture",g:"12",key:"g12-agr-enterprises",d:{strand:"2.0 Animal Production",substrand:"Dairy, Poultry and Fish Farming Enterprises",order:3,
notes:`## Dairy farming
**Breeds:** **Friesian** (highest milk yield), **Ayrshire**, **Jersey** (high butterfat), **Guernsey**; crosses with local zebu for hardiness.
**Zero grazing** – cows kept in a unit and fed cut fodder; suits small farms.
**Milking:**
- Clean hands and udder (warm water, dry with a clean towel), use **strip cup** to check for mastitis
- Milk **quickly, completely** and gently (let-down lasts about 5–8 minutes; hormone **oxytocin**)
- **Teat dip** after milking; clean equipment; cool milk
**Clean milk production:** healthy cows, clean milkers, clean utensils (stainless steel/aluminium – not plastic), cooling.
**Records:** milk yield per cow, breeding dates, health.
## Poultry farming
**Types:** **layers** (eggs), **broilers** (meat – ready in about **6 weeks**), **kienyeji/improved indigenous** chicken (KARI/KALRO improved), dual-purpose.
**Systems:** free range, semi-intensive, **deep litter**, **battery cages**.
**Management:** brooding chicks (heat, light, water, chick mash), vaccination (**Newcastle, Gumboro, fowl pox**), feeding (chick mash → growers mash → layers mash), collecting eggs at least twice a day, culling poor layers, biosecurity (foot baths, limiting visitors).
**Egg production:** layers start laying at about **18–20 weeks**.
## Fish farming (aquaculture)
**Common species:** **Tilapia** and **African catfish**; also trout in cold highland waters.
**Pond management:** right site (clay soil, water supply), liming, **fertilising** (manure) to grow plankton, stocking fingerlings at the correct density, feeding, controlling predators, monitoring water quality, harvesting by seining or draining.
## Enterprise budgeting
Choose an enterprise based on market, capital, skills, land and climate.
- **Gross margin = gross output (income) − variable costs**
Example: 500 broilers sold at KSh 600 = 300 000; variable costs (chicks, feed, drugs) 210 000 → **gross margin 90 000**.
- **Partial budget** – used to assess the effect of a **small change** on the farm (extra income + reduced costs vs extra costs + income forgone)
## Marketing farm produce
Cooperatives (e.g. dairy cooperatives), **contract farming**, direct sales, online platforms; **value addition** (yoghurt, mala, eggs packaging, smoked fish) increases income.`,
questions:[mcq("The dairy breed with the highest milk yield is the:",["Friesian","Jersey","Guernsey","Boran"],"A"),
mcq("The hormone responsible for milk let-down is:",["Thyroxine","Oxytocin","Insulin","Adrenaline"],"B"),
mcq("A strip cup is used to check for:",["Worms","Pregnancy","Mastitis","Ticks"],"C"),
mcq("Broilers are usually ready for market in about:",["6 months","2 weeks","1 year","6 weeks"],"D"),
mcq("Layers start laying eggs at about:",["18–20 weeks","6 weeks","1 year","3 weeks"],"A"),
mcq("Income KSh 300 000 and variable costs KSh 210 000 give a gross margin of:",["KSh 300 000","KSh 90 000","KSh 510 000","KSh 210 000"],"B")]}},

{s:"s_agriculture",g:"12",key:"g12-agr-agribusiness",d:{strand:"3.0 Agricultural Technologies and Entrepreneurship",substrand:"Agribusiness, Farm Planning, Cooperatives and Agricultural Technology",order:4,
notes:`## Agribusiness
All activities from **producing inputs** to **farming, processing, marketing and selling** agricultural products – the **value chain**.
**Value chain example (dairy):** input suppliers (feeds, AI) → farmer → collection centre/cooperative → processor (milk, yoghurt) → distributor → retailer → consumer.
## Farm planning
Deciding what to produce, how, and how much, to achieve the farmer's goals.
**Factors:** climate, soil, market, capital, labour, farmer's skills, government policy, risks.
**Farm plan** – a map and schedule of enterprises; **farm budget** – estimates income and expenditure.
- **Whole-farm budget** – the entire farm
- **Partial budget** – a small change
## Farm records
Inventory, production, **feeding**, **breeding**, health, labour, **financial records** (cash book, receipts, invoices).
**Importance:** measure performance, plan, obtain **credit**, settle disputes, tax assessment.
## Agricultural credit
Sources: banks (e.g. **Agricultural Finance Corporation – AFC**), SACCOs, cooperatives, microfinance, government funds, mobile credit.
**Proper use:** borrow for productive purposes, keep records, repay on time.
## Cooperatives
Voluntary associations of farmers who **pool resources** for common benefit.
**Benefits:** bulk buying of inputs (cheaper), collective **marketing**, better prices, credit services, processing facilities, training/extension.
**Principles:** voluntary and open membership, democratic control (**one member one vote**), member economic participation, education, concern for the community.
**Challenges:** mismanagement, corruption, delayed payments, low member participation.
## Agricultural technology (agritech)
- **Mobile apps** for market prices, weather and extension advice
- **Mobile money** for payments and **digital credit**
- **Drones** and sensors for monitoring crops
- **Greenhouse farming** and **hydroponics** (growing plants in nutrient solution without soil)
- Improved seeds, **tissue culture**, artificial insemination
- **Solar-powered irrigation** and cold storage
## Agricultural policies and institutions
Ministry of Agriculture, county agriculture departments, **KALRO** (research), **KEPHIS** (plant health and seed certification), **AFA** (Agriculture and Food Authority), extension services.`,
questions:[mcq("All stages from inputs to the consumer form the:",["Supply of labour","Farm budget","Value chain","Food chain"],"C"),
mcq("A budget used to assess a small change on the farm is a:",["Whole-farm budget","Cash book","Inventory","Partial budget"],"D"),
mcq("A key principle of cooperatives is:",["One member one vote","One share many votes","Closed membership","Profit for one person"],"A"),
mcq("Growing plants in nutrient solution without soil is:",["Mulching","Hydroponics","Agroforestry","Zero grazing"],"B"),
mcq("The institution that certifies seeds and plant health in Kenya is:",["NTSA","KRA","KEPHIS","KEBS"],"C"),
mcq("A benefit of cooperatives to farmers is:",["Higher input costs","Less market access","No training","Bulk buying of inputs at lower prices"],"D")]}},

/* ===================== COMPUTER STUDIES GRADE 12 ===================== */
{s:"computer_studies",g:"12",key:"g12-cmp-oop",d:{strand:"3.0 Software Development",substrand:"Object-Oriented Programming",order:1,
notes:`## What is OOP?
**Object-Oriented Programming** organises a program around **objects** – things that combine **data (attributes)** and **behaviour (methods)**.
- **Class** – a **blueprint** for creating objects (e.g. Learner)
- **Object (instance)** – a specific item made from the class (e.g. a learner called Amina)
\`\`\`
class Learner:
    def __init__(self, name, grade):
        self.name = name        # attribute
        self.grade = grade
        self.marks = []

    def add_mark(self, mark):   # method
        self.marks.append(mark)

    def average(self):
        return sum(self.marks) / len(self.marks)

a = Learner("Amina", 12)
a.add_mark(78)
a.add_mark(84)
print(a.name, a.average())   # Amina 81.0
\`\`\`
- **__init__** is the **constructor** – runs when an object is created
- **self** refers to the current object
## The four pillars of OOP
1. **Encapsulation** – bundling data and methods together and **hiding** internal details (private attributes such as \`self.__pin\`)
2. **Abstraction** – showing only essential features and hiding complexity (you use a phone without knowing its circuits)
3. **Inheritance** – a **child class** gets attributes and methods from a **parent class**, avoiding repeated code
4. **Polymorphism** – the same method name behaves differently in different classes
\`\`\`
class Animal:
    def sound(self):
        return "..."

class Cow(Animal):          # inheritance
    def sound(self):
        return "Moo"

class Goat(Animal):
    def sound(self):
        return "Meh"

for x in [Cow(), Goat()]:
    print(x.sound())        # polymorphism
\`\`\`
## Advantages of OOP
Code **reuse** (inheritance), easier maintenance, models real-world things, teamwork on large programs, security through encapsulation.
## Other paradigms
**Procedural** (step-by-step functions – C), **functional**, **event-driven** (GUI and mobile apps). Python, Java, C++ and C# support OOP.`,
questions:[mcq("A blueprint for creating objects is a:",["Class","Method","Variable","Loop"],"A"),
mcq("The Python method that runs when an object is created is:",["self","__init__","__main__","print"],"B"),
mcq("Hiding internal details of an object is:",["Polymorphism","Iteration","Encapsulation","Inheritance"],"C"),
mcq("A child class receiving attributes from a parent class is:",["Encapsulation","Abstraction","Compilation","Inheritance"],"D"),
mcq("The same method name behaving differently in different classes is:",["Polymorphism","Inheritance","Encapsulation","Recursion"],"A"),
mcq("In a class, functions that define behaviour are called:",["Modules","Methods","Attributes","Objects"],"B")]}},

{s:"computer_studies",g:"12",key:"g12-cmp-sdlc",d:{strand:"3.0 Software Development",substrand:"System Development Life Cycle and the Computer Project",order:2,
notes:`## Information systems
A system that collects, processes, stores and distributes information (e.g. a school fees system, M-Pesa, hospital records).
## The System Development Life Cycle (SDLC)
1. **Problem identification / recognition** – what is wrong with the current system?
2. **Feasibility study** – is the new system possible?
   - **Technical** (hardware, software, skills), **economic** (cost–benefit), **operational** (will users accept it?), **schedule** (time), **legal**
3. **Requirements analysis / fact finding** – methods: **interviews**, **questionnaires**, **observation**, **studying documents**
4. **System design** – inputs, outputs, **database/file design**, interfaces, processes; tools: **flowcharts**, **data flow diagrams (DFDs)**, **ERDs**, pseudocode
5. **Development (coding)** – writing the program
6. **Testing** – with **normal, boundary (extreme) and erroneous** data; unit, integration and user acceptance testing
7. **Implementation (changeover)**
8. **Documentation** and **maintenance/review**
## Changeover methods
- **Direct (straight)** – old system stopped and new started at once (risky, cheap)
- **Parallel** – old and new run together for a while (safe, expensive)
- **Phased** – introduced part by part
- **Pilot** – tried in one department/branch first
## Documentation
- **User manual** – how to use the system
- **Technical documentation** – program code, design, for programmers/maintenance
## Maintenance types
**Corrective** (fix errors), **adaptive** (new requirements/environment), **perfective** (improve performance).
## Development models
**Waterfall** (one stage after another) and **Agile** (short iterations with constant user feedback).
## The computer project
Learners develop a solution to a real problem (e.g. a library, attendance or shop sales system) and write a report: **title page, introduction, problem statement, objectives, analysis, design, implementation (code), testing, user manual, conclusion and references**.`,
questions:[mcq("Checking whether a proposed system is possible is a:",["Maintenance","Documentation","Feasibility study","Changeover"],"C"),
mcq("A fact-finding method where users answer written questions is a:",["Interview","Observation","Pilot","Questionnaire"],"D"),
mcq("Running the old and new systems together for a while is:",["Parallel changeover","Direct changeover","Phased changeover","Pilot changeover"],"A"),
mcq("Introducing a system in one branch first is:",["Agile","Pilot changeover","Direct changeover","Parallel changeover"],"B"),
mcq("A guide showing how to use a system is a:",["Data flow diagram","Feasibility report","User manual","Technical manual"],"C"),
mcq("Maintenance done to fix errors is:",["Adaptive maintenance","Perfective maintenance","Preventive design","Corrective maintenance"],"D")]}},

{s:"computer_studies",g:"12",key:"g12-cmp-internet",d:{strand:"2.0 Computer Networking",substrand:"The Internet, Protocols, IP Addressing and Cloud Services",order:3,
notes:`## The Internet
A **global network of networks** using common rules (**protocols**). Accessed through an **ISP** (Internet Service Provider) – e.g. via mobile data, fibre or satellite.
**Services:** World Wide Web, **email**, file transfer, video calls, **e-commerce**, e-learning, e-government (**eCitizen**), social media, cloud computing.
## Protocols
- **TCP/IP** – the basic suite of rules for internet communication; data is split into **packets**
- **HTTP/HTTPS** – web pages (**S = secure/encrypted**)
- **FTP** – file transfer
- **SMTP** (sending email), **POP3/IMAP** (receiving email)
- **DNS** – Domain Name System: converts **domain names** (e.g. www.example.ke) into **IP addresses**
- **DHCP** – automatically assigns IP addresses to devices
## IP addressing
Every device on a network has an **IP address**.
- **IPv4** – 32 bits written as four numbers (0–255) separated by dots, e.g. **192.168.1.10** (about 4.3 billion addresses)
- **IPv6** – 128 bits, hexadecimal, e.g. 2001:db8::1 – many more addresses
- **Private** addresses (inside a home/school network, e.g. 192.168.x.x) and **public** addresses
- **MAC address** – a fixed hardware address of a network card
## Network devices (review)
**Router** (connects networks and directs packets), **switch** (connects devices in a LAN), **modem**, **access point** (Wi-Fi), **firewall**.
## Cloud computing
Using **computing resources over the internet** instead of on a local computer.
- **SaaS** – Software as a Service (Gmail, Google Docs, Microsoft 365)
- **PaaS** – Platform as a Service (tools for developers to build apps, e.g. Firebase)
- **IaaS** – Infrastructure as a Service (renting servers and storage)
**Advantages:** access anywhere, automatic backups, low upfront cost, easy collaboration, scalability.
**Disadvantages:** needs internet, privacy and security concerns, ongoing costs.
## Bandwidth and speed
**Bandwidth** – the amount of data transmitted per second (**bits per second**: Kbps, Mbps, Gbps).
Example: a 50 MB file over a 10 Mbps link: 50 × 8 = 400 Mb ÷ 10 = **40 seconds**.`,
questions:[mcq("The protocol that converts domain names into IP addresses is:",["DNS","FTP","SMTP","DHCP"],"A"),
mcq("The protocol used to send email is:",["DNS","SMTP","HTTP","FTP"],"B"),
mcq("Which is a valid IPv4 address?",["192.168.1","ABC.1.2.3","192.168.1.10","192.168.300.1"],"C"),
mcq("Automatic assignment of IP addresses is done by:",["DNS","HTTP","POP3","DHCP"],"D"),
mcq("Using Google Docs over the internet is an example of:",["SaaS","IaaS","PaaS","Hardware"],"A"),
mcq("A 50 MB file over a 10 Mbps connection takes about:",["4 seconds","40 seconds","5 seconds","500 seconds"],"B")]}},

{s:"computer_studies",g:"12",key:"g12-cmp-numbers",d:{strand:"1.0 Foundation of Computer Science",substrand:"Data Representation and Logic Gates",order:4,
notes:`## Why binary?
Computers use **two states** (on/off, 1/0), so data is stored in **binary (base 2)**.
- **Bit** – a single 0 or 1; **nibble** – 4 bits; **byte** – 8 bits
- 1 KB = 1 024 bytes; 1 MB = 1 024 KB; 1 GB = 1 024 MB
## Number systems
- **Binary** (base 2): digits 0, 1
- **Octal** (base 8): 0–7
- **Decimal** (base 10): 0–9
- **Hexadecimal** (base 16): 0–9 and **A–F** (A = 10 … F = 15)
## Conversions
- **Decimal → binary:** divide by 2 repeatedly and read remainders **upwards**. 13 → **1101**
- **Binary → decimal:** use place values 8 4 2 1: 1101 = 8 + 4 + 0 + 1 = **13**
- **Binary → hexadecimal:** group in fours from the right: 1010 1111 = **AF**
- **Hex → decimal:** 2F = 2 × 16 + 15 = **47**
## Binary arithmetic
- 0 + 0 = 0; 0 + 1 = 1; 1 + 1 = **10** (0 carry 1); 1 + 1 + 1 = 11
- 0101 + 0011 = **1000** (5 + 3 = 8)
## Negative numbers
- **Sign and magnitude** – leftmost bit is the sign (0 positive, 1 negative)
- **Two's complement** – invert all bits and add 1. −5 in 8 bits: 00000101 → 11111010 → **11111011**
## Character codes
**ASCII** (7/8-bit; 'A' = 65) and **Unicode** (supports all world scripts, including Arabic and Chinese, and emoji).
## Logic gates
- **AND** – output 1 only if **all inputs are 1**
- **OR** – output 1 if **at least one input is 1**
- **NOT** – **inverts** the input
- **NAND** (NOT AND), **NOR** (NOT OR), **XOR** (1 if inputs are **different**)
**Truth table for AND:** 0 0 → 0; 0 1 → 0; 1 0 → 0; 1 1 → 1.
Logic gates are combined to make circuits in processors (e.g. **half adders** use XOR for the sum and AND for the carry).`,
questions:[mcq("One byte is made up of:",["16 bits","1 024 bits","8 bits","4 bits"],"C"),
mcq("The decimal number 13 in binary is:",["1011","1110","1001","1101"],"D"),
mcq("The binary number 1010 1111 in hexadecimal is:",["AF","FA","A9","10 15"],"A"),
mcq("Hexadecimal 2F in decimal is:",["31","47","32","215"],"B"),
mcq("An AND gate gives an output of 1 only when:",["All inputs are 0","Inputs are different","All inputs are 1","Any input is 1"],"C"),
mcq("A gate that outputs 1 when its inputs are different is:",["AND","NOR","NOT","XOR"],"D")]}},

/* ===================== HOME SCIENCE GRADE 12 ===================== */
{s:"home_science",g:"12",key:"g12-hsc-catering",d:{strand:"1.0 Foods and Nutrition",substrand:"Meal Service, Table Setting, Entertaining and Food Business",order:1,
notes:`## Methods of meal service
- **Family service** – food placed on the table in serving dishes; family members help themselves
- **Plated (American) service** – food is served onto plates in the kitchen
- **Buffet service** – food arranged on a table; guests serve themselves (suits large gatherings)
- **Cafeteria service** – guests pick food along a counter and pay
- **Tray service** – for the **sick** or people in bed: clean tray cloth, small attractive portions, covered hot food
## Table setting
- **Cutlery** placed in the order of use from the **outside inwards**
- **Knives on the right** (blade facing the plate), **forks on the left**, dessert spoon/fork above the plate
- **Glass** above the knife; **side plate** on the left
- Clean table cloth, napkins, centrepiece (low, not blocking views), salt and pepper
## Table manners and serving
Serve from the **left**, clear from the **right**; wait until everyone is served; chew with the mouth closed; don't talk with food in the mouth; use serving spoons.
## Entertaining guests
**Planning:** number of guests, occasion (birthday, wedding, graduation), budget, menu (variety in colour, texture, flavour; consider special diets), venue, time, seating, decoration.
**Menu writing:** courses in order (starter, main course, dessert, beverage); names written clearly.
**Packed meals:** balanced, foods that keep well, hygienic containers, include fruit and water.
## Food business
Opportunities: **catering for events**, baking (cakes, bread), **snacks** (samosas, mandazi), fresh juices, food kiosks.
**Requirements:**
- **Food handler's medical certificate** and a **county business permit/health licence**
- Kitchen hygiene and **food safety** (clean premises, safe water, proper storage temperatures)
- **Costing:** cost of ingredients + fuel + packaging + labour → add profit to set the **selling price**
Example: ingredients for 50 mandazi cost KSh 400, other costs KSh 100 → cost per piece KSh 10; selling at KSh 15 gives KSh **5 profit** per piece.
- Packaging and labelling (name, ingredients, date, weight)
- Customer care and marketing (social media, word of mouth)`,
questions:[mcq("Food arranged on a table for guests to serve themselves is:",["Buffet service","Plated service","Tray service","Family service"],"A"),
mcq("Tray service is mostly used for:",["Picnics","Sick people in bed","Large weddings","Restaurants only"],"B"),
mcq("In table setting, knives are placed:",["Above the plate only","On the side plate","On the right with the blade facing the plate","On the left"],"C"),
mcq("Cutlery is arranged in order of use from the:",["Inside outwards","Top to bottom","Left only","Outside inwards"],"D"),
mcq("Food handlers in a food business must have a:",["Medical certificate","Driving licence","Passport","Degree"],"A"),
mcq("A mandazi costs KSh 10 to make and sells at KSh 15. The profit per piece is:",["KSh 10","KSh 5","KSh 25","KSh 15"],"B")]}},

{s:"home_science",g:"12",key:"g12-hsc-interior",d:{strand:"2.0 Home Management",substrand:"Interior Decoration, Household Equipment and Resource Management",order:2,
notes:`## Interior decoration
Making the home **attractive, comfortable and functional**.
**Elements of design:** **line**, **shape/form**, **colour**, **texture**, **space**, **light**.
**Principles of design:**
- **Balance** – formal (symmetrical) or informal (asymmetrical)
- **Proportion** – parts in good size relationship
- **Emphasis** – a focal point (e.g. a painting)
- **Rhythm** – repetition leading the eye
- **Harmony** – all parts working together
## Colour
- **Primary colours:** red, yellow, blue; **secondary:** orange, green, purple
- **Warm colours** (red, orange, yellow) – cosy, make rooms look **smaller**
- **Cool colours** (blue, green) – calm, make rooms look **larger**
- **Colour schemes:** monochromatic (shades of one colour), analogous (neighbouring colours), complementary (opposite colours)
## Furnishing and accessories
Curtains, cushions, rugs, pictures, **flower arrangements** (fresh or dry; keep water clean), plants, lighting.
Choose furniture by function, space, comfort, cost, durability and ease of cleaning.
## Household equipment
- **Large equipment:** cooker, fridge, washing machine
- **Small equipment:** kettle, iron, blender, jiko
**Choosing:** need, cost, quality, safety marks (**KEBS**), energy efficiency, **warranty**, after-sales service, available space.
**Care:** follow the manufacturer's instructions, clean after use, defrost and clean fridges, avoid overloading, unplug electrical items when cleaning, service regularly.
**Energy-saving cooking:** **fireless cooker**, energy-saving jikos, LPG, covering pans, cutting food into small pieces.
## Resource management
**Family resources:** **human** (time, energy, skills, knowledge) and **material** (money, land, equipment, community facilities).
**Management process:** **plan → organise → implement → evaluate**.
**Time management:** daily/weekly schedules, sharing household tasks among family members, doing similar tasks together.
**Family budget:** list income and expenses, **needs before wants**, save part of income, avoid impulse buying and unnecessary debt.`,
questions:[mcq("Using shades of one colour in a room is a ___ colour scheme:",["Analogous","Primary","Monochromatic","Complementary"],"C"),
mcq("Cool colours such as blue make a room look:",["Smaller","Darker always","Hotter","Larger"],"D"),
mcq("A focal point in a room shows the principle of:",["Emphasis","Rhythm","Proportion","Balance only"],"A"),
mcq("Which is a primary colour?",["Purple","Yellow","Green","Orange"],"B"),
mcq("Before buying an electrical appliance, check for a:",["Lowest price only","Heavy weight","KEBS safety mark and warranty","Bright colour only"],"C"),
mcq("The correct order in the management process is:",["Evaluate, plan, organise, implement","Implement, plan, evaluate, organise","Organise, evaluate, plan, implement","Plan, organise, implement, evaluate"],"D")]}},

{s:"home_science",g:"12",key:"g12-hsc-textiles",d:{strand:"3.0 Clothing and Textiles",substrand:"Fabric Care, Wardrobe Planning, Fashion and Textile Enterprise",order:3,
notes:`## Care labels
Symbols on garments show how to care for them:
- **Washtub** – washing (number = maximum temperature °C; a hand = hand wash; a cross = do not wash)
- **Triangle** – bleaching (crossed = do not bleach)
- **Iron** – ironing (dots = heat level: one dot cool, three dots hot)
- **Square** – drying (a circle inside = tumble dry)
- **Circle** – dry cleaning
## Laundering different fabrics
- **Cotton and linen** – strong; hot water, can be boiled (white cotton), iron hot while damp
- **Wool** – warm (not hot) water, gentle squeezing (**no rubbing** – it **felts** and shrinks), dry flat in the shade
- **Silk** – lukewarm water, gentle, iron on low heat
- **Synthetics** (nylon, polyester) – warm water, drip-dry, cool iron
- **Coloured items** – test for colour-fastness; wash separately
## Stain removal
Remove stains **while fresh**; identify the stain; use the **mildest method first**:
- **Blood** – cold salty water (hot water sets the stain)
- **Grease** – warm soapy water or a grease solvent
- **Ink** – methylated spirit or lemon juice
- **Tea/coffee** – borax solution or warm water
- **Mildew** – bleach (on whites) or lemon and salt with sunlight
## Wardrobe planning
Taking stock of clothes, deciding what is needed, budgeting, **mix-and-match** pieces, considering occasion, climate, lifestyle, body shape and personal colouring.
**Choosing clothes:** fit, comfort, quality of fabric and workmanship (check seams, hems, fastenings), care requirements, price.
## Fashion
- **Style** – distinct design; **fashion** – a style popular at a particular time; **fad** – short-lived fashion; **classic** – long-lasting style
- **Kenyan fashion:** kitenge, kikoy, **Maasai shuka** and beadwork in modern designs
## Textile enterprises
Dressmaking and tailoring, **alterations and repairs**, school uniform production, tie and dye and batik, knitting and crocheting, **upcycling** second-hand clothes (mitumba), interior décor items (cushion covers, curtains).
**Requirements:** skills, sewing machine and tools, business permit, costing (fabric + notions + labour + overheads + profit), quality workmanship, customer care, marketing.`,
questions:[mcq("On a care label, a washtub with a cross means:",["Do not wash","Hand wash","Wash at 30 °C","Dry clean"],"A"),
mcq("Woollen garments shrink and felt if they are:",["Squeezed gently","Rubbed and washed in hot water","Dried flat in the shade","Washed in warm water gently"],"B"),
mcq("Blood stains should be removed using:",["Boiling","Ironing","Cold salty water","Hot water"],"C"),
mcq("On a care label, a triangle refers to:",["Ironing","Drying","Dry cleaning","Bleaching"],"D"),
mcq("A short-lived fashion is called a:",["Fad","Classic","Style","Trend that lasts forever"],"A"),
mcq("Turning second-hand clothes into new items is:",["Pressing","Upcycling","Laundering","Bleaching"],"B")]}},
/* ===================== TECHNICAL SUBJECTS GRADE 12 ===================== */
{s:"aviation",g:"12",key:"g12-avn-operations",d:{strand:"4.0 Airport and Airline Operations",substrand:"Airline Operations, Aviation Security, Regulation and Maintenance",order:1,
notes:`## Airline operations
- **Scheduled** airlines (fixed timetables) and **charter** flights (hired)
- **Passenger handling:** booking/reservation, **check-in** (online or counter), baggage drop, **boarding pass**, security screening, boarding gate
- **Ground handling:** baggage loading, refuelling, catering, cleaning, **pushback**, de-icing (cold countries)
- **Air cargo:** Kenya exports **cut flowers**, fresh vegetables and fruits by air from **JKIA**; documents include the **air waybill**; perishables need **cold chain**
- **Load and balance** – aircraft must not exceed the maximum take-off weight and the **centre of gravity** must be within limits
## Aviation security
Prevents **unlawful interference** (hijacking, sabotage, terrorism).
- **Screening** of passengers and baggage (X-ray machines, walk-through metal detectors, body scanners)
- **Prohibited items:** weapons, explosives, flammables; liquids limited in cabin bags
- **Access control** to restricted areas (airside) using permits
- **Cargo screening**, CCTV, security personnel
## Regulation of aviation
- **ICAO** (International Civil Aviation Organization) – a UN agency setting international standards (**Chicago Convention, 1944**)
- **IATA** – the trade association of airlines (airline codes, e.g. **KQ** for Kenya Airways; airport codes, e.g. **NBO** for JKIA, **MBA** for Mombasa)
- **KCAA (Kenya Civil Aviation Authority)** – licenses pilots and engineers, certifies aircraft, provides air navigation services
- **KAA (Kenya Airports Authority)** – manages airports
- **Accident investigation** to find causes and prevent recurrence (not to blame)
## Aircraft maintenance
- **Line maintenance** – daily checks between flights (walk-around inspection, tyres, fluids)
- **Base/heavy maintenance** – scheduled checks (**A, B, C, D checks**); D checks involve taking the aircraft almost completely apart
- **Non-destructive testing (NDT)** – finding cracks without damage (dye penetrant, ultrasound, eddy current, X-ray)
- Everything is recorded in the **aircraft technical logbook**; only licensed engineers certify work (**certificate of release to service**)
## Careers and the industry
Pilots, engineers, air traffic controllers, cabin crew, ground handlers, cargo agents, aviation security officers, airport managers. Aviation supports **tourism**, horticulture exports and jobs in Kenya.`,
questions:[mcq("The UN agency that sets international aviation standards is:",["ICAO","IATA","KCAA","KAA"],"A"),
mcq("Airports in Kenya are managed by the:",["KEBS","Kenya Airports Authority (KAA)","KCAA","IATA"],"B"),
mcq("The IATA code for Jomo Kenyatta International Airport is:",["MBA","KEN","NBO","JKI"],"C"),
mcq("Kenya's main air cargo export is:",["Cement","Crude oil","Timber","Cut flowers"],"D"),
mcq("Daily checks of an aircraft between flights are:",["Line maintenance","Heavy maintenance","D checks","Overhaul"],"A"),
mcq("Finding cracks in parts without damaging them is:",["Ground handling","Non-destructive testing","Destructive testing","Load balancing"],"B"),
mcq("The main aim of accident investigation is to:",["Close airlines","Fine passengers","Prevent future accidents","Blame pilots"],"C"),
mcq("Passengers and bags are checked for prohibited items during:",["Pushback","Refuelling","Catering","Security screening"],"D")]}},

{s:"building_construction",g:"12",key:"g12-bld-stairs",d:{strand:"3.0 Building Construction Processes",substrand:"Upper Floors, Stairs, Joinery and Estimation of Materials",order:1,
notes:`## Upper floors
- **Suspended timber floors** – timber joists covered with floor boards
- **Reinforced concrete slabs** – cast on **formwork (shuttering)** with steel reinforcement; strong, fire-resistant, sound-proof
- **Precast** floors (beams and blocks, hollow-core slabs) – faster
**Formwork** must be strong, rigid, leak-proof and easy to remove; props are removed only after the concrete has gained strength.
## Stairs
A series of **steps** giving access from one floor to another.
**Terms:**
- **Tread** – the horizontal part you step on; **riser** – the vertical part
- **Going** – horizontal distance of a tread; **rise** – vertical height of a step
- **Flight** – a continuous series of steps; **landing** – flat platform between flights
- **Nosing** – front edge of a tread; **stringer** – side member supporting steps; **balustrade** and **handrail**; **headroom** (minimum about **2 m**)
**Types:** **straight flight**, **dog-leg** (half-turn), **quarter-turn**, **spiral**, open-well.
**Materials:** reinforced concrete, timber, steel.
**Design rule:** **2 × rise + going ≈ 550–700 mm**. With a rise of 175 mm and a going of 250 mm: 2(175) + 250 = **600 mm** ✔.
Number of risers = floor-to-floor height ÷ rise: 2 800 mm ÷ 175 mm = **16 risers**.
## Joinery: doors and windows
- **Doors:** **flush** (plywood/hardboard faces), **panelled**, **ledged and braced** (simple, for stores), glazed, steel doors
- **Door frame** vs **door lining**; ironmongery – hinges, locks, handles
- **Windows:** casement (hinged), sliding, louvre, fixed; frames of timber, steel or aluminium; **glazing** with putty or beads
## Estimation of materials (quantities)
**Concrete:** volume = length × width × thickness. A slab 5 m × 4 m × 0.15 m = **3 m³**.
For a **1 : 2 : 4** mix (cement : sand : ballast), total parts = 7; dry volume is about **1.5 ×** wet volume because of voids.
**Blocks/bricks:** wall area ÷ area of one block (including mortar joint), minus openings, plus about **5% for wastage**.
Example: wall 10 m × 3 m = 30 m²; a 400 mm × 200 mm block with joints ≈ 0.08 m² → **375 blocks** + 5% ≈ **394 blocks**.
**Bill of quantities (BQ)** – lists all items, quantities, rates and costs; prepared by a **quantity surveyor**.
## Building professionals
Architect (design), structural engineer, **quantity surveyor** (costs), contractor, foreman, artisans; approval by county planning departments and registration of contractors with the **NCA**.`,
questions:[mcq("The horizontal part of a step that you step on is the:",["Tread","Riser","Stringer","Nosing"],"A"),
mcq("A continuous series of steps is a:",["Going","Flight","Landing","Balustrade"],"B"),
mcq("A stair with a rise of 175 mm and a going of 250 mm gives 2R + G equal to:",["350 mm","700 mm","600 mm","425 mm"],"C"),
mcq("A floor-to-floor height of 2 800 mm with 175 mm risers needs:",["14 risers","18 risers","20 risers","16 risers"],"D"),
mcq("The temporary mould that supports wet concrete is:",["Formwork","Gabion","Lintel","Screed"],"A"),
mcq("A concrete slab 5 m × 4 m × 0.15 m has a volume of:",["0.3 m³","3 m³","20 m³","30 m³"],"B"),
mcq("The professional who prepares the bill of quantities is the:",["Plumber","Painter","Quantity surveyor","Architect"],"C"),
mcq("A door made with plywood faces on a frame is a:",["Panelled door","Ledged and braced door","Louvre door","Flush door"],"D")]}},

{s:"electricity",g:"12",key:"g12-elc-solar",d:{strand:"3.0 Electrical Installation / 4.0 Electronics",substrand:"Solar PV Systems, Power Supplies and Amplifiers",order:1,
notes:`## Solar photovoltaic (PV) systems
Solar panels convert **sunlight directly into electricity** (photovoltaic effect). Kenya has high solar potential because it lies on the **equator**.
**Components of a stand-alone (off-grid) system:**
- **Solar panels (modules)** – produce **d.c.**; rated in **watts peak (Wp)**
- **Charge controller** – prevents **overcharging and deep discharge** of the battery
- **Battery bank** – stores energy (deep-cycle lead-acid or **lithium**); capacity in **ampere-hours (Ah)**
- **Inverter** – converts **d.c. to a.c.** (240 V) for normal appliances
- Cables, fuses/breakers, **earthing** and mounting structure
## Sizing a simple system
1. **Daily energy need:** e.g. 4 LED bulbs × 10 W × 5 h = 200 Wh; TV 50 W × 4 h = 200 Wh; phone charging 20 Wh → total **420 Wh/day**
2. **Panel size** = daily energy ÷ peak sun hours (Kenya ≈ **5 hours**) → 420 ÷ 5 = 84 W; add about 30% for losses → about **110 Wp**
3. **Battery size (12 V):** 420 Wh ÷ 12 V = 35 Ah; allowing only 50% depth of discharge → **70 Ah**
## Installation
Face panels **towards the equator** at a slight tilt (about **10–15°** in Kenya, for self-cleaning by rain); avoid shading; keep batteries ventilated; use correct cable sizes; observe **polarity**; licensed solar technicians are registered by **EPRA**.
**Maintenance:** clean panels, check connections and battery terminals.
## D.C. power supply units
Mains a.c. → **transformer** (step down) → **rectifier** (diodes; half-wave or **full-wave bridge**) → **smoothing capacitor** → **voltage regulator** (e.g. Zener diode or IC 7805 for 5 V) → steady d.c. (phone chargers, radios).
## Transistors as switches and amplifiers
- **Bipolar junction transistor (BJT)** – NPN or PNP; terminals **base, collector, emitter**
- A **small base current** controls a **large collector current**: **current gain β = Ic ÷ Ib**. Ib = 0.02 mA, Ic = 2 mA → **β = 100**
- **As a switch:** automatic street lights and alarms using **LDRs** (light-dependent resistors) and **thermistors**
- **As an amplifier:** radios, public address systems, microphones
## Integrated circuits (ICs)
Many components on one silicon chip – **op-amps**, **555 timer**, microcontrollers (e.g. Arduino) used in automation and IoT projects.`,
questions:[mcq("A solar panel produces:",["Direct current (d.c.)","Alternating current","Heat only","Sound"],"A"),
mcq("The device that prevents overcharging of a solar battery is the:",["Transformer","Charge controller","Inverter","Panel"],"B"),
mcq("The inverter in a solar system converts:",["Light to heat","Heat to light","d.c. to a.c.","a.c. to d.c."],"C"),
mcq("Four 10 W LED bulbs used for 5 hours use:",["50 Wh","20 Wh","400 Wh","200 Wh"],"D"),
mcq("Battery capacity is measured in:",["Ampere-hours (Ah)","Watts peak (Wp)","Volts only","Hertz"],"A"),
mcq("In a power supply, the smoothing capacitor:",["Stores light","Reduces ripples in the d.c. output","Steps down voltage","Converts d.c. to a.c."],"B"),
mcq("A transistor with Ib = 0.02 mA and Ic = 2 mA has a current gain of:",["0.01","2","100","50"],"C"),
mcq("An LDR changes its resistance with:",["Temperature","Sound","Pressure","Light"],"D")]}},

{s:"metalwork",g:"12",key:"g12-mtw-forming",d:{strand:"4.0 Metal Processes",substrand:"Forging, Casting, Fabrication and Modern Manufacturing",order:1,
notes:`## Forging
Shaping **hot metal** by **hammering or pressing**.
**Equipment:** **forge/hearth** (coal or gas), **anvil** (horn for curves, face for flat work, hardy hole for cutting tools), **tongs**, hammers (ball pein, sledge), swages, fullers, flatters.
**Processes:**
- **Drawing down** – making metal longer and thinner
- **Upsetting** – making it shorter and thicker
- **Bending**, **twisting**, **punching**, **cutting**, **forge welding**
**Advantages:** improves grain flow and **strength** (e.g. forged spanners, crankshafts); Kenyan blacksmiths (**jua kali**) forge pangas, jembes and tools.
**Safety:** leather apron, gloves, goggles; hold work firmly with suitable tongs; never quench hands.
## Casting
Pouring **molten metal into a mould** and letting it solidify.
**Sand casting steps:**
1. Make a **pattern** (slightly larger to allow for **shrinkage**)
2. Ram moulding sand around the pattern in a **moulding box (flask)** – **cope** (top) and **drag** (bottom)
3. Remove the pattern; cut **runner**, **riser** and **sprue**
4. Melt metal in a **crucible/furnace** (aluminium melts at about 660 °C) and pour steadily
5. Cool, break the mould (**fettling**), remove runners and clean
**Other methods:** **die casting** (metal moulds – mass production), **investment (lost-wax) casting** (jewellery), centrifugal casting.
**Defects:** blow holes (trapped gas), cold shuts, shrinkage cavities.
**Recycling scrap aluminium** into cooking pots is a common jua kali business.
## Fabrication
Making structures from metal sections and sheets: **gates, window grills, trailers, water tanks, furniture**.
Steps: design and drawing → **cutting list** → marking out → cutting (hacksaw, angle grinder, guillotine) → joining (welding, bolting, riveting) → finishing (grinding, painting).
**Steel sections:** angle iron, flat bar, round/square tubes, channels, I-beams.
## Modern manufacturing
- **CNC (Computer Numerical Control)** machines – lathes, milling machines and plasma cutters controlled by programs; very accurate and repeatable
- **CAD/CAM** – computer-aided design and manufacture
- **3D printing (additive manufacturing)** of metal and plastic parts
- **Robots** in welding and assembly lines
- **Quality control** – inspection, measurement with micrometers and **vernier calipers**, standards (KEBS)
## Entrepreneurship
Metalwork businesses: fabrication workshops, repairs, tool making, welding services. Costing = materials + labour + overheads + profit.`,
questions:[mcq("Shaping hot metal by hammering is:",["Forging","Casting","Machining","Soldering"],"A"),
mcq("Making metal shorter and thicker by forging is:",["Twisting","Upsetting","Drawing down","Punching"],"B"),
mcq("The top part of a sand-casting moulding box is the:",["Riser","Sprue","Cope","Drag"],"C"),
mcq("Patterns are made slightly larger to allow for:",["Rust","Painting","Expansion of sand","Shrinkage"],"D"),
mcq("Trapped gas in a casting causes:",["Blow holes","Cold shuts","Strong grain","Smooth surfaces"],"A"),
mcq("Lost-wax casting is mainly used for:",["Bridges","Jewellery","Railway lines","Roofing sheets"],"B"),
mcq("Machines controlled by computer programs are:",["Forges","Hand files","CNC machines","Anvils"],"C"),
mcq("A precise measuring tool used in quality control is the:",["Ball pein hammer","Anvil","Tongs","Vernier caliper"],"D")]}},

{s:"power_mechanics",g:"12",key:"g12-pwm-servicing",d:{strand:"5.0 Vehicle Maintenance",substrand:"Vehicle Servicing, Fault Diagnosis, Tractors and Road Safety",order:1,
notes:`## Routine vehicle servicing
**Daily checks (before driving) – remember "FLOWER":** **F**uel, **L**ights, **O**il, **W**ater (coolant), **E**lectrics (battery, horn, indicators), **R**ubber (tyres – pressure and tread depth, wipers).
**Periodic service** (e.g. every 5 000–10 000 km, as in the manual):
- Change **engine oil and oil filter**
- Replace **air filter** and **fuel filter**
- Check/replace **spark plugs** (petrol) – gap set with a **feeler gauge**
- Check **brake pads**, brake fluid and **clutch**
- Check **fan belt** tension and condition
- Check steering, suspension and **wheel alignment**; rotate tyres
- Grease moving parts; check battery
- Record the service in the **service book**
## Fault diagnosis
A logical process: **listen** to the customer, **observe** symptoms, **test**, find the **cause**, repair, test again.
**Common faults:**
- **Engine won't crank** – flat battery, loose/corroded terminals, faulty starter motor or solenoid
- **Engine cranks but won't start** – no fuel, no spark (petrol), blocked fuel filter, air in diesel lines
- **Overheating** – low coolant, faulty thermostat, broken fan belt, blocked radiator, faulty water pump
- **Blue exhaust smoke** – burning oil (worn piston rings/valve guides)
- **Black smoke** – too much fuel (rich mixture, blocked air filter)
- **White smoke** – water/coolant in the cylinders (e.g. blown head gasket) or cold start condensation
- **Brakes pulling to one side** – uneven wear, oil on linings, wrong tyre pressure
- **Spongy brake pedal** – **air in brake lines** (bleed the system)
**Diagnostic tools:** multimeter, compression tester, **OBD scanner** (on-board diagnostics in modern vehicles), timing light.
## Tractors
**Uses:** ploughing, harrowing, planting, spraying, transport (trailers), powering machines via the **PTO (power take-off)**.
**Main parts:** diesel engine, **three-point linkage/hydraulic system** (attaches and lifts implements), PTO shaft, large rear wheels, **differential lock** (in slippery conditions).
**Daily maintenance:** check oil, coolant, fuel, tyres, grease nipples, air cleaner.
## Road safety
**Causes of accidents:** speeding, drunk driving, overloading, unroadworthy vehicles, careless overtaking, using phones, fatigue, poor roads, careless pedestrians.
**Prevention:** obey traffic rules (**NTSA – National Transport and Safety Authority**), use **seat belts** and helmets, regular **inspection**, defensive driving, never drink and drive.
**Driving licence** classes are issued by NTSA after training and testing.`,
questions:[mcq("In the FLOWER check, 'W' stands for:",["Water (coolant)","Wheels","Wipers","Windows"],"A"),
mcq("The spark plug gap is set using a:",["Multimeter","Feeler gauge","Torque wrench","Hammer"],"B"),
mcq("Blue exhaust smoke usually shows:",["Water in cylinders","Good engine","Burning oil","Too much fuel"],"C"),
mcq("A spongy brake pedal is usually caused by:",["Too much fuel","A flat tyre","A full fuel tank","Air in the brake lines"],"D"),
mcq("An engine overheating may be caused by a:",["Broken fan belt","New spark plug","Full fuel tank","Clean air filter"],"A"),
mcq("The tractor part used to drive machines like threshers is the:",["Steering wheel","PTO (power take-off)","Gearbox only","Radiator"],"B"),
mcq("Implements are attached to a tractor using the:",["Fuel tank","Headlamp","Three-point linkage","Exhaust pipe"],"C"),
mcq("Road transport safety in Kenya is regulated by:",["KEBS","KCAA","EPRA","NTSA"],"D")]}},

{s:"woodwork",g:"12",key:"g12-wdw-furniture",d:{strand:"3.0 Wood Processes and Products",substrand:"Carcase and Furniture Construction, Upholstery and Project Costing",order:1,
notes:`## Types of furniture construction
- **Frame construction** – a frame of rails and legs (tables, chairs, beds) joined with **mortise and tenon**, dowel or bridle joints
- **Carcase (box) construction** – panels forming a box (cupboards, wardrobes, bookshelves, drawers) joined with **housing**, **dovetail**, **lap** and **dowel** joints or knock-down fittings
- **Stool/slab construction**
## Carcase parts
Top, bottom, **sides (ends)**, **back panel** (often hardboard set in a **rebate**), **shelves** (fixed in housings or adjustable on shelf pins), **plinth** (base), doors, **drawers**.
## Drawers
- **Drawer front**, **sides**, **back** and **bottom** (plywood/hardboard in a groove)
- Joints: **lap dovetail** at the front (hidden from the front), **through dovetail** at the back
- Run on **runners** (wooden or metal drawer slides) with **kickers** to stop tipping
## Table construction
Legs and **rails** joined with mortise and tenon joints; the top fixed with **buttons** or metal plates that allow **wood movement** (expansion and shrinkage with humidity).
## Upholstery
Padding and covering furniture for comfort.
**Materials:** **webbing** (jute or rubber), **springs**, **foam** of suitable density, wadding, **covering fabric**, tacks/staples, **adhesives**.
**Steps (simple seat):** fix webbing in an interlaced pattern → add foam cut slightly oversize → cover with wadding → stretch fabric and fix from the centre outwards → finish corners neatly.
**Tools:** upholstery hammer, **staple gun**, webbing stretcher, scissors, needles.
## Wood carving and turning
Carving tools (gouges, chisels, mallet); Kenyan wood carving (Wakamba carvers using mahogany, jacaranda, olive and **ebony**) – avoid endangered species; use sustainable timber.
## Project planning and costing
1. **Design** – sketches, working drawings
2. **Cutting list** – each part: number, length × width × thickness, material
3. **Calculating timber:** volume in m³ or running metres
   Example: 4 legs of 50 mm × 50 mm × 750 mm = 4 × 0.05 × 0.05 × 0.75 = **0.0075 m³**
4. **Cost** = timber + boards + fittings + adhesives + finishes + **labour** + **overheads** + **profit**
Example: materials KSh 6 000, labour KSh 3 000, overheads KSh 1 000 → cost 10 000; with 20% profit → selling price **KSh 12 000**.
5. **Evaluation** – compare the finished product with the design specification.`,
questions:[mcq("Cupboards and wardrobes are mainly made using:",["Carcase (box) construction","Frame construction only","Upholstery","Turning"],"A"),
mcq("Drawer fronts are usually joined to sides using a:",["Halving joint","Lap dovetail joint","Butt joint","Bridle joint"],"B"),
mcq("Table tops are fixed with buttons to allow for:",["Polishing","Carving","Wood movement","Painting"],"C"),
mcq("The strips interlaced to support a seat in upholstery are:",["Kickers","Plinths","Rebates","Webbing"],"D"),
mcq("Four legs of 50 mm × 50 mm × 750 mm have a total volume of:",["0.0075 m³","0.075 m³","0.75 m³","7.5 m³"],"A"),
mcq("Cost KSh 10 000 plus 20% profit gives a selling price of:",["KSh 20 000","KSh 12 000","KSh 10 200","KSh 8 000"],"B")]}},

{s:"media_technology",g:"12",key:"g12-mdt-radio",d:{strand:"2.0 Media Components",substrand:"Radio and Podcast Production, Animation and the Media Project",order:1,
notes:`## Radio production
Radio reaches more Kenyans than any other medium – many stations broadcast in **local languages**.
**Formats:** news bulletins, talk shows, call-in shows, magazine programmes, drama, **public service announcements (PSAs)**, adverts, music shows.
**Production steps:** idea and research → **script/rundown** (running order with timings) → recording (studio or field) → **editing** → mixing → broadcast.
**Studio equipment:** microphones (**dynamic** – robust; **condenser** – sensitive), **mixing console**, headphones, audio interface, computer with editing software (Audacity, Adobe Audition).
**Good audio practice:** quiet room, microphone about a fist away, avoid **popping** (use a pop filter), monitor levels (avoid **clipping/distortion**), record room tone.
**Radio writing:** short sentences, conversational, write for the **ear**, repeat key information, use sound effects (**SFX**) and music to paint pictures.
## Podcasting
On-demand audio series distributed online (Spotify, YouTube, Apple Podcasts).
Plan the theme and audience, record episodes, edit, add intro/outro music (**royalty-free** or licensed), publish regularly with titles and descriptions, promote on social media.
## Animation
Creating the illusion of movement from a sequence of images.
- **Frame rate** – frames per second (**fps**); film uses **24 fps**
- **Types:** **2D animation** (drawn/vector), **3D animation** (computer models – Blender), **stop-motion** (photographing objects moved slightly between frames, e.g. clay animation), motion graphics
- **Principles:** keyframes and in-betweens, **squash and stretch**, anticipation, timing, follow-through
- **Steps:** concept → script → **storyboard** → **animatic** → design and animation → sound → render/export
Kenyan animation studios create cartoons and educational content (e.g. children's shows).
## The media project
Produce a short **documentary**, radio programme, podcast episode, animation or campaign on a community issue (e.g. climate change, mental health, drug abuse).
**Assessment:** planning documents (proposal, script, storyboard), production quality, creativity, message, ethics and a **reflection report**.
**Ethics:** obtain **consent** (release forms) from people recorded, protect children's identity, credit music and footage, avoid misinformation.
## Media careers
Radio presenter, producer, sound engineer, animator, video editor, content creator, journalist, graphic designer, social media manager.`,
questions:[mcq("A running order of a radio programme with timings is a:",["Animatic","Podcast","Rundown","Storyboard"],"C"),
mcq("A microphone that is robust and less sensitive is a:",["Condenser microphone","Speaker","Mixer","Dynamic microphone"],"D"),
mcq("Distortion caused by recording levels that are too high is:",["Clipping","Popping","Fading","Panning"],"A"),
mcq("Film animation commonly uses a frame rate of:",["1 fps","24 fps","5 fps","100 fps"],"B"),
mcq("Photographing objects moved slightly between frames is:",["Live broadcast","Podcasting","Stop-motion animation","3D animation"],"C"),
mcq("Before recording people for a project you should get:",["Their bank details","Their ID numbers","Nothing","Their consent (release forms)"],"D")]}},

{s:"marine_fisheries",g:"12",key:"g12-mrn-health",d:{strand:"2.0 Aquaculture / 4.0 Fisheries Enterprise",substrand:"Fish Health, Water Quality and Aquaculture Enterprise",order:1,
notes:`## Water quality in fish farming
- **Dissolved oxygen (DO)** – most important; low DO causes fish to **gasp at the surface**, especially early in the morning. Improve by aeration, adding fresh water, reducing feeding and stocking density
- **Temperature** – tilapia grows best at about **25–30 °C**
- **pH** – ideal about **6.5–9**; correct acidic water with **agricultural lime**
- **Ammonia** – toxic; from fish waste and uneaten feed – avoid overfeeding
- **Turbidity/transparency** – measured with a **Secchi disc**; green water from plankton is good in moderation
## Fish diseases and parasites
**Signs of sick fish:** loss of appetite, abnormal swimming, gasping, lesions/sores, fin rot, cloudy eyes, swollen belly, white spots, sudden deaths.
**Causes:**
- **Bacterial** – e.g. fin rot, ulcers (often from poor water quality and stress)
- **Fungal** – cotton-wool growths (*Saprolegnia*) on injured fish
- **Parasites** – **white spot (Ich)**, flukes, fish lice, leeches
- **Environmental** – low oxygen, pollution, toxins
**Prevention and control:** good water quality, correct **stocking density**, proper feeding, **quarantine** new fish, buy **certified fingerlings**, remove dead fish quickly, disinfect equipment, salt baths (for some parasites, under advice), consult fisheries/veterinary officers.
## Aquaculture as a business
**Steps:**
1. Market survey (demand, prices, buyers – hotels, schools, markets)
2. Site selection and pond/cage construction (or **recirculating aquaculture systems – RAS**, **aquaponics**)
3. Buy quality **fingerlings** from certified hatcheries
4. Feeding programme (**feed conversion ratio, FCR** – kg of feed per kg of fish produced)
5. Record keeping (stocking, feeding, mortalities, sales)
6. Harvesting and marketing (fresh, smoked, filleted)
**FCR example:** 1 500 kg feed producing 1 000 kg fish → **FCR = 1.5** (lower is better).
**Profitability:** income from fish sold − costs (fingerlings, feed, labour, pond construction depreciation). 1 000 kg at KSh 400/kg = **KSh 400 000** income.
## Value addition and marketing
Fish fillets, smoked/dried fish, fish sausages, **fish meal** from by-products, fish skin leather; cold chain; selling through cooperatives, **Beach Management Units**, online platforms.
## Support and regulation
**Kenya Fisheries Service**, county fisheries departments, **KMFRI**, **Aquaculture Business Development Programme**; licences for fish farms and traders.`,
questions:[mcq("Fish gasping at the water surface usually shows a lack of:",["Dissolved oxygen","Light","Salt","Fingerlings"],"A"),
mcq("Water transparency in ponds is measured using a:",["Barometer","Secchi disc","Thermometer","Hydrometer"],"B"),
mcq("Acidic pond water is corrected using:",["Sugar","Fertiliser only","Agricultural lime","Salt"],"C"),
mcq("Cotton-wool-like growths on fish are caused by:",["Bacteria only","Viruses","Lack of feed","Fungi"],"D"),
mcq("1 500 kg of feed producing 1 000 kg of fish gives an FCR of:",["1.5","0.67","2.5","1.0"],"A"),
mcq("New fish should be kept separately for a while to prevent disease spread. This is:",["Liming","Quarantine","Stocking","Harvesting"],"B")]}},
/* ===================== SOCIAL SCIENCES GRADE 12 ===================== */
{s:"history_citizenship",g:"12",key:"g12-his-government",d:{strand:"1.0 Themes in Kenyan History and Citizenship",substrand:"The Government of Kenya, Devolution and Foreign Relations",order:1,
notes:`## The three arms of government
**1. The Legislature (Parliament)** – **makes laws**, approves budgets, oversees the Executive
- **National Assembly** – members elected from **290 constituencies**, **47 county Women Representatives**, nominated members and the Speaker
- **Senate** – one senator per county (**47**), nominated members and the Speaker; **protects the interests of counties**
**2. The Executive** – **implements laws** and runs government
- **President** (Head of State and Government, Commander-in-Chief), **Deputy President**, **Cabinet Secretaries** (not MPs), Attorney General, Principal Secretaries, civil service
- President elected for a **5-year term**, maximum **two terms**; must win **more than 50%** of votes and at least **25% in at least 24 counties**
**3. The Judiciary** – **interprets laws** and administers justice
- **Supreme Court** (highest; headed by the **Chief Justice**; hears presidential election petitions), **Court of Appeal**, **High Court**, **Employment and Labour Relations Court**, **Environment and Land Court**, magistrates' courts, **Kadhi courts**, tribunals
- Judges appointed through the **Judicial Service Commission (JSC)**
**Separation of powers** and **checks and balances** prevent abuse of power.
## Devolution
Sharing power and resources between the **national government** and **47 county governments** (Chapter 11).
**County government:** **Governor** and Deputy Governor, **County Executive Committee**, **County Assembly** (MCAs elected from wards).
**Devolved functions (Fourth Schedule):** county **health** services, **agriculture**, **early childhood education (ECDE)** and village polytechnics, county roads, trade licensing, water and sanitation, county planning.
**Revenue:** at least **15%** of national revenue is shared to counties (on the advice of the **Commission on Revenue Allocation**), plus local revenue.
**Benefits:** services closer to people, public participation, equitable development. **Challenges:** corruption, wage bill, delays in funds, conflicts between levels of government.
## Kenya's foreign relations
**Principles:** peaceful co-existence, respect for sovereignty, non-interference, good neighbourliness, regional integration.
**Membership:** **UN** (UNEP and UN-Habitat headquarters are in **Nairobi**), **AU**, **EAC** (headquarters in Arusha), **IGAD**, **COMESA**, the Commonwealth.
**Roles:** peacekeeping, mediation (e.g. Sudan and Somalia peace talks), hosting refugees (Kakuma, Dadaab), trade agreements.`,
questions:[mcq("The arm of government that makes laws is the:",["Legislature","Executive","Judiciary","Civil service"],"A"),
mcq("The Senate mainly protects the interests of:",["The President","Counties","Political parties","Foreign countries"],"B"),
mcq("The highest court in Kenya is the:",["Court of Appeal","Magistrates' court","Supreme Court","High Court"],"C"),
mcq("A presidential candidate must get at least 25% of votes in at least:",["47 counties","10 counties","12 counties","24 counties"],"D"),
mcq("Which is a devolved function of county governments?",["County health services","Foreign affairs","National defence","Immigration"],"A"),
mcq("The UN agency for the environment (UNEP) is headquartered in:",["Kampala","Nairobi","Arusha","Addis Ababa"],"B")]}},

{s:"history_citizenship",g:"12",key:"g12-his-panafrica",d:{strand:"2.0 African and International Themes",substrand:"Pan-Africanism, Regional Integration and Globalisation",order:2,
notes:`## Pan-Africanism
A movement for the **unity, dignity and liberation** of African peoples in Africa and the **diaspora**.
**Early leaders:** **W. E. B. Du Bois**, **Marcus Garvey** ("Africa for the Africans"), Henry Sylvester Williams.
**Pan-African Congresses:** the **1945 Manchester Congress** was the most important – attended by **Kwame Nkrumah**, **Jomo Kenyatta** and others; demanded **independence** for African colonies.
**Achievements:** encouraged nationalism and independence, formed the **OAU**, promoted African culture and identity.
## The Organisation of African Unity (OAU) – 1963
Formed on **25 May 1963** in **Addis Ababa** (Africa Day). Aims: unity, ending colonialism and **apartheid**, defending sovereignty.
**Weaknesses:** non-interference principle, lack of funds, no army, failed to stop civil wars and dictatorships.
## The African Union (AU) – 2002
Replaced the OAU (launched in Durban, 2002). Headquarters in **Addis Ababa**.
**Organs:** Assembly of Heads of State, AU Commission, **Pan-African Parliament**, **Peace and Security Council**, African Court on Human and Peoples' Rights.
**Agenda 2063** – vision for an integrated, prosperous and peaceful Africa; the **African Continental Free Trade Area (AfCFTA)**.
**Peace missions:** e.g. in Somalia (AMISOM/ATMIS) – Kenya contributed troops.
## The East African Community (EAC)
- First EAC **1967–1977** (Kenya, Uganda, Tanzania) – collapsed due to ideological differences, unequal benefits and personal conflicts among leaders
- **Revived in 2000**; now includes **Kenya, Uganda, Tanzania, Rwanda, Burundi, South Sudan, DR Congo and Somalia**; headquarters in **Arusha**
- Stages: customs union, **common market**, monetary union, political federation
- **Benefits:** wider market, free movement of people and goods, joint infrastructure; **challenges:** non-tariff barriers, political differences, insecurity
## Globalisation
The growing **interconnection** of the world through trade, technology, travel, communication and culture.
**Benefits:** access to markets, technology, investment, jobs, information.
**Challenges:** cultural erosion, unequal trade, brain drain, spread of diseases, cybercrime, dependence on foreign goods.
## Neo-colonialism
Continued economic or political control of independent states by former colonial or powerful countries (through **debt**, aid conditions, unfair trade and multinational corporations).`,
questions:[mcq("The Pan-African Congress attended by Nkrumah and Kenyatta was held in 1945 in:",["Accra","Addis Ababa","Manchester","Paris"],"C"),
mcq("The OAU was formed on:",["12 December 1963","9 July 2002","1 June 1963","25 May 1963"],"D"),
mcq("The headquarters of the African Union is in:",["Addis Ababa","Nairobi","Arusha","Durban"],"A"),
mcq("The AU's long-term development vision is:",["Millennium Goals","Agenda 2063","Vision 2030","Big Four Agenda"],"B"),
mcq("The headquarters of the East African Community is in:",["Kampala","Kigali","Arusha","Nairobi"],"C"),
mcq("Continued economic control of independent states by powerful countries is:",["Pan-Africanism","Devolution","Globalisation only","Neo-colonialism"],"D")]}},

{s:"geography",g:"12",key:"g12-geo-coasts",d:{strand:"2.0 Natural Systems and Processes",substrand:"Oceans, Coasts and Coastal Landforms",order:1,
notes:`## Ocean water movements
- **Waves** – caused mainly by **wind**; **constructive waves** (weak backwash, build beaches) and **destructive waves** (strong backwash, erode)
- **Tides** – rise and fall of sea level caused by the **gravitational pull of the Moon** (and Sun); **spring tides** (highest range, Sun and Moon aligned) and **neap tides**
- **Ocean currents** – warm (e.g. the **Mozambique current**) and cold (e.g. the **Benguela current**); affect climate and fishing
## Coastal erosion
Processes: **hydraulic action**, **abrasion (corrasion)**, attrition, solution.
**Erosional features:**
- **Cliffs** and **wave-cut platforms**
- **Caves → arches → stacks → stumps** (from erosion of headlands)
- **Headlands and bays** (hard and soft rocks)
- **Blowholes (geos)**
## Coastal transport and deposition
**Longshore drift** – movement of sand along the coast by waves approaching at an angle (swash up the beach at an angle, backwash straight down).
**Depositional features:**
- **Beaches**
- **Spits** – ridges of sand attached to land at one end, extending into the sea
- **Bars** – ridges across a bay; a **lagoon** may form behind them
- **Tombolos** – sand bars joining an island to the mainland
- **Mudflats** and **salt marshes**; **deltas**
## Coral coasts
**Coral reefs** form from skeletons of tiny **coral polyps** in **warm (above about 20 °C), clear, shallow, salty** and unpolluted water.
**Types:** **fringing reefs** (close to the shore – common along the **Kenyan coast**), **barrier reefs** (separated by a lagoon – e.g. the Great Barrier Reef), **atolls** (ring-shaped around a lagoon).
## Types of coasts
**Submerged coasts** (sea level rise/land sinking) – **rias** (drowned river valleys, e.g. **Mombasa and Kilindini harbours**), fiords; **emerged coasts** – raised beaches.
## Significance of the coast to Kenya
**Tourism** (beaches, coral reefs, marine parks), **ports** (Mombasa, Lamu), fishing, **salt** production (Malindi area), mangroves, settlement.
**Problems:** coastal erosion, pollution, **coral bleaching**, sea-level rise. **Management:** sea walls, groynes, mangrove planting, marine protected areas.`,
questions:[mcq("Tides are mainly caused by the gravitational pull of the:",["Moon","Wind","Earth's core","Ocean currents"],"A"),
mcq("Erosion of a headland can form features in the order:",["Stump → stack → arch → cave","Cave → arch → stack → stump","Stack → cave → arch → stump","Arch → stump → cave → stack"],"B"),
mcq("Movement of sand along a coast by waves at an angle is:",["Upwelling","Tide","Longshore drift","Backwash only"],"C"),
mcq("A sand ridge joining an island to the mainland is a:",["Spit","Bar","Stack","Tombolo"],"D"),
mcq("Coral reefs close to the shore along the Kenyan coast are:",["Fringing reefs","Atolls","Barrier reefs","Lagoons"],"A"),
mcq("Kilindini harbour is an example of a:",["Tombolo","Ria (drowned river valley)","Fiord","Delta"],"B")]}},

{s:"geography",g:"12",key:"g12-geo-arid",d:{strand:"2.0 Natural Systems and Processes",substrand:"Action of Wind in Arid Areas and Glaciation",order:2,
notes:`## Wind action in arid areas
Deserts receive very little rain (under about **250 mm** a year), have high temperature ranges and little vegetation – wind is an important agent.
**Wind erosion processes:**
- **Deflation** – wind **blows away loose fine material**, forming **depressions** (e.g. the Qattara Depression in Egypt)
- **Abrasion** – wind-blown sand **sandblasts** rocks
- **Attrition** – particles knock against each other and become smaller and rounder
**Wind erosion features:** **rock pedestals (mushroom rocks)**, **zeugens** (tabular ridges), **yardangs** (ridges parallel to wind), deflation hollows, **inselbergs** (residual hills), desert pavement (**reg**).
**Wind deposition features:**
- **Barchans** – **crescent-shaped** dunes with horns pointing **downwind**
- **Seifs** – long, narrow **linear** dunes parallel to the wind
- **Loess** – fine wind-blown dust deposits forming fertile soils
**Water in deserts:** occasional heavy storms form **wadis** (dry valleys), **playas** (temporary lakes), **alluvial fans** and **pediments**. Kenya's **Chalbi Desert** is in Marsabit County.
**Significance:** tourism, minerals, nomadic pastoralism; problems include **desertification** – controlled by tree planting, controlled grazing and water harvesting.
## Glaciation
A **glacier** is a large mass of ice moving slowly downhill. In Kenya, glaciers are found only on **Mount Kenya** (e.g. **Lewis Glacier**) and are **shrinking fast** due to climate change; Kilimanjaro and Ruwenzori also have glaciers.
**Glacial erosion (plucking and abrasion) features:**
- **Cirque (corrie)** – armchair-shaped hollow; may hold a **tarn** (small lake)
- **Arête** – sharp ridge between two cirques; **pyramidal peak (horn)** – e.g. the peaks of Mt Kenya (Batian, Nelion)
- **U-shaped valley**, **hanging valleys** (with waterfalls), truncated spurs
- **Roche moutonnée** and **crag and tail**
**Glacial deposition features:**
- **Moraines** (lateral, medial, terminal, ground) – unsorted debris (**till**)
- **Drumlins** – egg-shaped hills
- **Eskers**, **kames** and **outwash plains** (from meltwater)
**Significance:** tourism and mountaineering, rivers fed by meltwater (e.g. rivers from Mt Kenya), hydro-electric power, fertile outwash soils.`,
questions:[mcq("Removal of loose fine material by wind is:",["Attrition","Plucking","Deflation","Abrasion"],"C"),
mcq("A crescent-shaped sand dune is a:",["Seif","Yardang","Zeugen","Barchan"],"D"),
mcq("A dry valley in a desert is a:",["Wadi","Tarn","Cirque","Esker"],"A"),
mcq("Kenya's Chalbi Desert is in:",["Kisumu County","Marsabit County","Kwale County","Nakuru County"],"B"),
mcq("An armchair-shaped hollow formed by glaciers is a:",["Moraine","Esker","Cirque (corrie)","Drumlin"],"C"),
mcq("Glaciers in Kenya are found on:",["Mount Elgon","Ngong Hills","Mount Longonot","Mount Kenya"],"D")]}},

{s:"geography",g:"12",key:"g12-geo-soils",d:{strand:"2.0 Natural Systems / 3.0 Human and Economic Activities",substrand:"Soils, Vegetation and Forestry",order:3,
notes:`## Soil formation
**Soil** is the loose top layer of the Earth's crust made of **mineral particles, organic matter (humus), water, air and living organisms**.
**Factors (CLORPT):** **climate**, living organisms, relief (topography), **parent rock**, time.
**Soil profile (horizons):** **O** (organic litter), **A** (topsoil – humus, dark), **B** (subsoil – accumulation of leached minerals), **C** (weathered parent material), **R/D** (bedrock).
**Soil processes:** **leaching** (minerals washed down in wet areas), **laterisation** (iron and aluminium oxides – red tropical soils), **calcification** (calcium accumulates in dry areas), **salinisation**, podzolisation.
**Kenyan soils:** **red volcanic soils** in the central highlands (fertile – tea, coffee), **black cotton soils** (crack when dry, sticky when wet), **alluvial soils** along rivers (e.g. Tana), sandy coastal soils.
**Soil degradation:** erosion, leaching, salinisation, pollution; conserve through terracing, cover crops, agroforestry, manure.
## Vegetation
**Factors influencing vegetation:** climate (rainfall, temperature), altitude, soils, relief, human activities, animals.
**Vegetation zones of Kenya:**
- **Tropical rainforest** – **Kakamega Forest** (tall trees, dense canopy)
- **Montane forests** – Mt Kenya, Aberdares, Mau; **bamboo** zone; **heath and moorland**; alpine zone with giant lobelias and groundsels near the summit
- **Savanna grassland** – Maasai Mara (grass with scattered trees such as acacia)
- **Semi-desert and desert** – thorny shrubs, succulents (north and north-east)
- **Mangroves** – coastal swamps
## Forestry
**Types of forests:** natural (**indigenous**) and planted (**exotic** – cypress, pine, eucalyptus).
**Importance:** timber and fuel, **water catchment** (the **"water towers"** – **Mau**, Mt Kenya, Aberdares, Cherangani, Mt Elgon), habitat for wildlife, climate regulation and **carbon storage**, tourism, medicine, soil protection.
**Problems:** **deforestation** (charcoal burning, farming, settlement, illegal logging), forest fires, pests, encroachment.
**Management:** **afforestation** and **reforestation**, the **Kenya Forest Service (KFS)**, community forest associations, agroforestry, laws and bans on logging, energy alternatives (LPG, energy-saving jikos), national tree-growing campaigns.
**Comparison:** Kenya vs Canada – Canada has vast **softwood (coniferous)** forests in a cold climate; logs are transported by rivers and frozen roads; Kenya depends more on plantation softwoods and has limited forest cover.`,
questions:[mcq("The dark top layer of soil rich in humus is the:",["A horizon (topsoil)","B horizon","C horizon","Bedrock"],"A"),
mcq("Washing down of minerals in wet areas is:",["Weathering","Leaching","Calcification","Salinisation"],"B"),
mcq("Soils that crack when dry and become sticky when wet are:",["Sandy soils","Alluvial soils","Black cotton soils","Red volcanic soils"],"C"),
mcq("Kenya's tropical rainforest is mainly found at:",["Maasai Mara","Chalbi","Lamu","Kakamega Forest"],"D"),
mcq("Kenya's forests that are important water catchment areas are called:",["Water towers","Woodlots","Mangroves only","Savannas"],"A"),
mcq("The body that manages state forests in Kenya is:",["KEBS","Kenya Forest Service (KFS)","KWS only","NTSA"],"B")]}},

{s:"business_studies",g:"12",key:"g12-bst-economy",d:{strand:"3.0 Government and Global Influence in Business",substrand:"National Income, Inflation and Economic Development",order:1,
notes:`## National income
The **total value of goods and services** produced in a country in a year.
- **GDP (Gross Domestic Product)** – value produced **within** the country
- **GNP (Gross National Product)** = GDP + **net income from abroad**
- **Per capita income** = national income ÷ population (a rough measure of living standards)
**Methods of measurement:**
1. **Output (product) method** – adding the value of output from all sectors (avoid **double counting** by using value added)
2. **Income method** – adding incomes (wages, rent, interest, profit)
3. **Expenditure method** – C + I + G + (X − M) (consumption + investment + government spending + net exports)
**Uses:** compare living standards, plan development, measure economic growth.
**Limitations:** subsistence output not recorded, informal sector, inaccurate data, does not show income distribution.
## Inflation
A **persistent rise in the general price level** (or fall in the value of money). Measured by the **Consumer Price Index (CPI)** – reported by the **Kenya National Bureau of Statistics (KNBS)**.
**Types/causes:**
- **Demand-pull** – too much money chasing too few goods
- **Cost-push** – rising production costs (fuel, wages, taxes)
- **Imported inflation** – rising prices of imports (e.g. oil); weak shilling
**Effects:** reduces purchasing power, hurts fixed-income earners, discourages saving, makes exports expensive; borrowers may gain.
**Control:** **monetary policy** by the **Central Bank of Kenya** (raising the **Central Bank Rate**, open market operations), **fiscal policy** (reducing government spending, raising taxes), increasing production, price controls.
## Economic growth and development
- **Economic growth** – increase in national output (GDP)
- **Economic development** – growth **plus** improved living standards: education, health, reduced poverty and inequality
**Indicators of development:** per capita income, **life expectancy**, literacy rates, infant mortality, access to clean water and electricity, **Human Development Index (HDI)**.
**Obstacles:** poor infrastructure, corruption, low savings, rapid population growth, unemployment, debt, political instability.
**Kenya's development plans:** **Vision 2030** (economic, social and political pillars); Medium-Term Plans.
## Unemployment
Types: **structural**, **frictional**, **seasonal**, **cyclical**, disguised. Solutions: skills training (TVET), entrepreneurship, attracting investment, labour-intensive projects.`,
questions:[mcq("The total value of goods and services produced within a country in a year is:",["Per capita income","Inflation","GDP","GNP"],"C"),
mcq("GNP equals GDP plus:",["Taxes","Imports","Population","Net income from abroad"],"D"),
mcq("Inflation caused by rising production costs is:",["Cost-push inflation","Demand-pull inflation","Imported inflation only","Deflation"],"A"),
mcq("Inflation in Kenya is measured using the:",["Per capita income","Consumer Price Index","Human Development Index","Balance of trade"],"B"),
mcq("Monetary policy in Kenya is carried out by the:",["KNBS","Treasury only","Central Bank of Kenya","KRA"],"C"),
mcq("Growth plus improved living standards is:",["Inflation","Unemployment","Neo-colonialism","Economic development"],"D")]}},

{s:"business_studies",g:"12",key:"g12-bst-finance",d:{strand:"1.0 Business and Money Management",substrand:"Financial Institutions, the Capital Market and Investment",order:2,
notes:`## Financial institutions in Kenya
- **Central Bank of Kenya (CBK)** – the government's bank and **bankers' bank**; issues currency, controls **money supply**, regulates commercial banks, manages foreign exchange reserves, lender of last resort
- **Commercial banks** – accept deposits, give loans, money transfer
- **Microfinance banks** – small loans to small businesses and low-income earners
- **SACCOs** – savings and credit cooperatives (regulated by **SASRA**)
- **Insurance companies** and **pension schemes** (e.g. **NSSF**)
- **Development finance institutions** (e.g. AFC, KDB)
- **Mobile money** platforms (M-Pesa) and digital lenders
## The capital market
A market for **long-term finance** (shares and bonds).
- **Nairobi Securities Exchange (NSE)** – where **shares** of listed companies and **bonds** are bought and sold
- **Capital Markets Authority (CMA)** – regulates the capital market and protects investors
- **Stockbrokers** and **investment banks** – buy and sell on behalf of investors
- **Central Depository and Settlement Corporation (CDSC)** – keeps electronic records of shares (CDS account)
**Primary market** – new securities issued (e.g. an **IPO – initial public offer**); **secondary market** – trading existing securities.
## Investment options
- **Shares (equity)** – part ownership of a company; returns as **dividends** and capital gains; higher risk
- **Bonds** – loans to government (**Treasury bonds**) or companies; fixed interest (**coupon**); lower risk
- **Treasury bills** – short-term government securities (91, 182, 364 days)
- **Unit trusts / money market funds** – pooled investments managed by professionals
- **Real estate**, fixed deposits, **SACCO shares**, business
**Factors to consider:** **risk**, **return**, **liquidity** (ease of converting to cash), time, amount of capital.
**Example:** 1 000 shares bought at KSh 20 and sold at KSh 26 → capital gain **KSh 6 000** (before fees); dividend of KSh 1.50 per share → **KSh 1 500**.
## Avoiding fraud
Invest through **licensed** institutions (check CBK, CMA, SASRA); beware of **pyramid and Ponzi schemes** promising very high quick returns.`,
questions:[mcq("The bankers' bank in Kenya is the:",["Central Bank of Kenya","Equity Bank","NSE","SASRA"],"A"),
mcq("Shares of listed companies are traded at the:",["KEBS","Nairobi Securities Exchange","Central Bank","KRA"],"B"),
mcq("The body that regulates the capital market in Kenya is the:",["KNBS","EACC","Capital Markets Authority","SASRA"],"C"),
mcq("Returns paid to shareholders from profits are:",["Coupons","Premiums","Taxes","Dividends"],"D"),
mcq("1 000 shares bought at KSh 20 and sold at KSh 26 give a capital gain of:",["KSh 6 000","KSh 26 000","KSh 20 000","KSh 600"],"A"),
mcq("The ease of converting an investment into cash is:",["Dividend","Liquidity","Risk","Return"],"B")]}},

{s:"business_studies",g:"12",key:"g12-bst-hr",d:{strand:"2.0 Business and Its Environment",substrand:"Human Resource Management, Business Communication and Business Plans",order:3,
notes:`## Human resource management
Managing people in an organisation to achieve its goals.
**Functions:**
- **Recruitment** (attracting applicants – adverts, online portals, referrals) and **selection** (shortlisting, interviews, tests, reference checks)
- **Induction/orientation** of new employees
- **Training and development** (on-the-job and off-the-job)
- **Remuneration** – salaries, wages, allowances, benefits
- **Performance appraisal**
- **Motivation** – financial (pay, bonuses) and non-financial (recognition, promotion, good working conditions)
- **Discipline**, health and safety, employee welfare
- **Termination** – resignation, retirement, dismissal, redundancy
**Labour laws:** the **Employment Act**, minimum wage, contracts, leave entitlements; **trade unions** (e.g. KNUT, COTU) negotiate through **collective bargaining agreements (CBAs)**.
## Business communication
**Process:** sender → message → channel → receiver → **feedback**.
**Methods:**
- **Oral** – meetings, telephone, video calls
- **Written** – letters, memos, emails, reports, notices, circulars
- **Visual** – charts, graphs, posters
- **Electronic** – email, SMS, social media, intranet
**Choosing a method:** urgency, cost, confidentiality, distance, need for a record, audience.
**Barriers:** noise, language differences, poor listening, wrong channel, information overload, emotions.
**Office documents:** **memo** (internal), **circular**, **minutes**, **agenda**, **notice**.
## Writing a business plan
A document describing a business idea and how it will be run.
1. **Executive summary**
2. **Business description** – name, location, legal form, vision and mission
3. **Market analysis** – target customers, competitors, demand
4. **Marketing plan** – product, price, place, promotion
5. **Operations plan** – premises, equipment, suppliers, staff
6. **Management and organisation**
7. **Financial plan** – start-up capital, sources of funds, projected income statement, **cash flow**, **break-even analysis**
8. **Risk analysis** and appendices
**Uses:** guide the entrepreneur, attract investors and lenders, measure progress.`,
questions:[mcq("Introducing a new employee to the organisation is:",["Appraisal","Termination","Induction","Recruitment"],"C"),
mcq("Evaluating an employee's work performance is:",["Remuneration","Selection","Induction","Performance appraisal"],"D"),
mcq("Agreements negotiated between unions and employers are:",["Collective bargaining agreements","Memos","Circulars","Business plans"],"A"),
mcq("A written message for communication within an organisation is a:",["Cheque","Memo","Invoice","Receipt"],"B"),
mcq("The response from the receiver in communication is:",["Channel","Encoding","Feedback","Noise"],"C"),
mcq("The section of a business plan showing start-up capital and cash flow is the:",["Marketing plan","Executive summary","Operations plan","Financial plan"],"D")]}},

{s:"cre",g:"12",key:"g12-cre-church",d:{strand:"3.0 Church in Action",substrand:"The Spread of Christianity in Kenya and the Church Today",order:1,
notes:`## Early Christianity on the East African coast
The **Portuguese** brought Christianity to the coast in the **15th–16th centuries** (Augustinian missionaries in Mombasa), but it did not last – due to hostility of the Arabs and Muslims, Portuguese cruelty and their eventual expulsion (**Fort Jesus** captured in 1698).
## Modern missionary work
- **Johann Ludwig Krapf** of the **Church Missionary Society (CMS)** arrived in Mombasa in **1844** and set up a mission at **Rabai** (1846) with **Johannes Rebmann**; translated parts of the Bible into **Kiswahili**
- Other missions: United Methodist Free Church (Ribe), Holy Ghost Fathers (Catholic, Bagamoyo/Mombasa), Church of Scotland Mission (Kikuyu), Africa Inland Mission, Mill Hill Fathers, Consolata Fathers, Friends (Quaker) Mission in Kaimosi
- **Freed slave settlements** – e.g. **Frere Town** (1875) near Mombasa
- Completion of the **Uganda Railway** (1901) helped missionaries move inland
## Methods used by missionaries
Building **schools** (reading the Bible), **hospitals** and dispensaries, translating the Bible into local languages, training African **catechists** and evangelists, agricultural and technical training, mission stations as centres of settlement.
## Response of Africans
Some accepted Christianity (education, health, freedom for slaves); others resisted (conflict with culture such as polygamy and circumcision, association with colonialism).
## African Instituted (Independent) Churches
Churches started by Africans, e.g. **Nomiya Luo Church** (1914, Johana Owalo), **Akurinu** churches, **African Israel Church Nineveh**, **Legio Maria**.
**Reasons:** desire to blend Christianity with African culture, rejection of missionary domination and racism, leadership ambitions, disputes over cultural practices (e.g. female circumcision crisis 1929), the Bible available in local languages.
## Roles of the church in Kenya today
- **Spiritual:** worship, preaching, sacraments, counselling
- **Social:** schools, universities, hospitals, children's homes, relief during disasters
- **Economic:** SACCOs, vocational training, income projects
- **Political:** advocacy for justice, human rights, peace and reconciliation, civic education (e.g. National Council of Churches of Kenya – NCCK, Kenya Conference of Catholic Bishops)
## Challenges facing the church
Divisions (denominationalism), false prophets and exploitation, materialism, leadership wrangles, secularism, inadequate funds, insecurity.
## Ecumenism
Efforts to bring churches together, e.g. **NCCK**, the **World Council of Churches** and interfaith dialogue.`,
questions:[mcq("The CMS missionary who arrived in Mombasa in 1844 was:",["Johann Ludwig Krapf","David Livingstone","Johannes Rebmann only","Vasco da Gama"],"A"),
mcq("Krapf and Rebmann established a mission station at:",["Ribe","Rabai","Kaimosi","Kikuyu"],"B"),
mcq("Frere Town was established as a settlement for:",["Arab traders","Settlers","Freed slaves","Portuguese soldiers"],"C"),
mcq("Churches started by Africans are called:",["Mission churches","Orthodox churches only","Cathedrals","African Instituted Churches"],"D"),
mcq("Efforts to bring different churches together are called:",["Ecumenism","Evangelism","Baptism","Denominationalism"],"A"),
mcq("The Nomiya Luo Church was founded by:",["Kenyatta","Johana Owalo","Krapf","Rebmann"],"B")]}},

{s:"cre",g:"12",key:"g12-cre-issues",d:{strand:"4.0 Christian Living Today",substrand:"Christian Approaches to Drug Abuse, the Environment, Family Challenges and Peace",order:2,
notes:`## Drug and substance abuse
Using drugs in a way that harms the body and mind – alcohol, tobacco, bhang (cannabis), miraa (khat) abuse, cocaine, heroin, glue sniffing, misuse of prescription drugs.
**Causes:** peer pressure, curiosity, stress, idleness, easy availability, family problems, advertising.
**Effects:** health problems (liver, lungs, mental illness), addiction, crime, school dropout, accidents, family breakdown, HIV infection through needle sharing.
**Christian teaching:** the body is the **temple of the Holy Spirit** (1 Corinthians 6:19–20); avoid drunkenness (Ephesians 5:18); self-control is a fruit of the Spirit.
**Christian response:** prayer, guidance and **counselling**, **rehabilitation** centres, educating young people, setting a good example, supporting **NACADA** (National Authority for the Campaign Against Alcohol and Drug Abuse) programmes.
## Christian approaches to the environment
God created the world and saw it was **good**; humans are **stewards** (Genesis 1:28; 2:15).
**Environmental problems:** deforestation, pollution, soil erosion, climate change, wildlife destruction.
**Christian response:** tree planting, proper waste disposal, conserving water and energy, advocacy against destruction, teaching stewardship.
## Challenges facing the family today
**Problems:** domestic violence, separation and divorce, single parenthood, neglect of children, financial pressure, **misuse of technology**, materialism, generation gap.
**Christian teaching:** love, respect and faithfulness in marriage (Ephesians 5:21–33); children to **honour parents** (Exodus 20:12); parents not to provoke children (Ephesians 6:4).
**Christian response:** pre-marital and family counselling, family prayer and devotion, open communication, forgiveness, church support groups, reporting abuse to authorities and children's officers.
## Peace and reconciliation
**Causes of conflict:** tribalism, competition for resources (land, water, pasture), political differences, injustice, poverty.
**Christian teaching:** "Blessed are the **peacemakers**" (Matthew 5:9); love your enemies; forgiveness (seventy times seven).
**Christian role:** preaching peace, mediation, reconciliation meetings, helping victims, condemning hate speech, promoting **national cohesion** (working with the **National Cohesion and Integration Commission – NCIC**).`,
questions:[mcq("Christians teach that the body is the:",["Temple of Solomon","Altar of sacrifice","Temple of the Holy Spirit","Property of the state"],"C"),
mcq("The authority that campaigns against alcohol and drug abuse in Kenya is:",["NCIC","KEBS","NEMA","NACADA"],"D"),
mcq("Christians care for the environment because God made humans:",["Stewards of creation","Owners to destroy it","Separate from nature","Rulers who need not care"],"A"),
mcq("'Honour your father and your mother' is found in:",["Romans 13:1","Exodus 20:12","Genesis 1:1","Matthew 5:9"],"B"),
mcq("'Blessed are the peacemakers' is taught in:",["Ephesians 5:18","Genesis 2:15","Matthew 5:9","Exodus 20:12"],"C"),
mcq("The commission that promotes national cohesion in Kenya is:",["EACC","NACADA","IEBC","NCIC"],"D")]}},

{s:"ire",g:"12",key:"g12-ire-luqman",d:{strand:"1.0 Study of the Qur'an and Hadith",substrand:"Surah Luqman (31:12–19): Luqman's Advice to His Son",order:1,
notes:`## Surah Luqman (Chapter 31)
A **Makkan** surah named after **Luqman**, a wise man whom Allah gave **wisdom (hikmah)**. Verses 12–19 record his advice to his son – a model of **parenting and moral education**.
## Luqman's advice (verses 12–19)
- **Gratitude to Allah** – whoever is grateful benefits his own soul (v. 12)
- **Do not associate partners with Allah (shirk)** – it is a **great injustice** (v. 13)
- **Be kind and grateful to parents** – especially the mother, who carried the child with hardship and weaned it in **two years**; but **do not obey them if they command shirk**, while still treating them kindly in this world (vv. 14–15)
- **Allah knows everything** – even a deed the weight of a **mustard seed**, hidden in a rock, the heavens or the earth, Allah will bring it forth (v. 16)
- **Establish prayer (salah)**, **enjoin what is right and forbid what is wrong**, and be **patient** in what befalls you (v. 17)
- **Do not turn your cheek away from people in arrogance**, nor walk on the earth **proudly** – Allah does not love the arrogant and boastful (v. 18)
- **Be moderate in your walk** and **lower your voice** – the harshest of voices is the **braying of the donkey** (v. 19)
## Lessons for Muslims today
- **Tawhid** (the oneness of Allah) is the foundation of faith
- Parents should **teach children** faith and good manners with wisdom and love
- Respect and care for parents, even when they are of a different faith
- Awareness that Allah sees all actions (**taqwa**)
- Regular prayer, **community responsibility** (amr bil ma'ruf wa nahy anil munkar) and patience
- **Humility**, good manners and respectful speech
## Related Hadith
- "Paradise lies at the feet of mothers." (Nasa'i)
- When asked who deserves the best companionship, the Prophet ﷺ said: "**Your mother**" (three times), then "your father." (Bukhari and Muslim)
- "Whoever has an atom's weight of **pride** in his heart will not enter Paradise." (Muslim)`,
questions:[mcq("Surah Luqman was revealed in:",["Makkah","Madinah","Ta'if","Jerusalem"],"A"),
mcq("Luqman described associating partners with Allah (shirk) as:",["Good manners","A great injustice","A small sin","Acceptable"],"B"),
mcq("According to Surah Luqman, a child is weaned in:",["Six months","Three years","Two years","One year"],"C"),
mcq("Luqman told his son that Allah will bring forth even a deed the weight of a:",["Mountain","Camel","Date palm","Mustard seed"],"D"),
mcq("The harshest of voices is likened to the:",["Braying of the donkey","Roaring of a lion","Barking of a dog","Crowing of a cock"],"A"),
mcq("Luqman advised his son to walk:",["Only at night","Moderately and humbly","Proudly","Very fast"],"B")]}},

{s:"ire",g:"12",key:"g12-ire-eastafrica",d:{strand:"4.0 Islamic History / 2.0 Muamalat",substrand:"Islam in Kenya and Islamic Institutions (Waqf and Kadhi Courts)",order:2,
notes:`## Coming of Islam to the Kenyan coast
- Arab and Persian traders visited the East African coast long before Islam, using the **monsoon winds**
- Islam spread from about the **8th–9th centuries** through **trade**, intermarriage, settlement and Muslim scholars
- Coastal city-states such as **Lamu, Malindi, Mombasa, Pate and Gedi** became centres of Islam and **Swahili culture**; mosques (e.g. at Gedi and Takwa ruins) and Islamic schools (**madrasa**)
- The **Swahili language** absorbed many Arabic words
## Spread to the interior
Through long-distance **caravan trade** (19th century), Muslim traders, colonial-era soldiers and workers, intermarriage and later through scholars and organisations. Islam spread to areas such as **Mumias**, north-eastern Kenya (Somali communities) and urban centres.
## Factors that helped the spread
Trade, intermarriage, simplicity of Islamic teachings, use of Kiswahili, Muslim settlements, scholars and **da'wah**, madrasa education.
## Challenges
Portuguese hostility (16th–17th centuries), colonial policies that favoured mission schools, limited secular education among some Muslims, poverty, misunderstanding of Islam.
## Islamic institutions
**Waqf (endowment)** – property (land, buildings, wells) given permanently for religious or charitable purposes; the income supports **mosques, madrasas, schools, hospitals and the poor**. The property cannot be sold or inherited. In Kenya, waqf property is managed by the **Waqf Commissioners**.
**Kadhi courts** – recognised in the **Constitution of Kenya (Article 170)**; headed by the **Chief Kadhi**. They handle matters of **personal status, marriage, divorce and inheritance** where **all parties profess Islam** and submit to the court's jurisdiction.
**Other institutions:** mosques, madrasas, Islamic universities, **Supreme Council of Kenya Muslims (SUPKEM)**, **Islamic banking** (interest-free – avoiding **riba**), zakat and sadaqah organisations.
## Contributions of Muslims to Kenya
Swahili language and culture, architecture (Lamu Old Town – a UNESCO World Heritage Site), trade, education, health facilities, charity, leadership and national development.`,
questions:[mcq("Early Arab traders reached the East African coast using the:",["Caravans only","Aeroplanes","Monsoon winds","Railway"],"C"),
mcq("Which was an important coastal Islamic city-state?",["Nakuru","Eldoret","Kisumu","Lamu"],"D"),
mcq("Property given permanently for charitable and religious purposes is:",["Waqf","Zakat","Riba","Hajj"],"A"),
mcq("Kadhi courts are recognised in the Constitution under Article:",["1","170","10","43"],"B"),
mcq("Kadhi courts handle matters such as:",["Land disputes for all","Traffic offences","Marriage, divorce and inheritance among Muslims","Criminal cases"],"C"),
mcq("Islamic banking avoids charging:",["Fees","Zakat","Rent","Interest (riba)"],"D")]}},

{s:"hre",g:"12",key:"g12-hre-gita",d:{strand:"2.0 Scriptures",substrand:"The Bhagavad Gita and the Ramayana: Teachings and Values",order:1,
notes:`## The Bhagavad Gita
Part of the epic **Mahabharata** – a dialogue between **Lord Krishna** and the warrior prince **Arjuna** on the battlefield of **Kurukshetra**, just before the war between the **Pandavas** and the **Kauravas**. It has **18 chapters** and about **700 verses**.
**Arjuna's dilemma:** he did not want to fight his relatives and teachers; Krishna guided him on **duty (dharma)**.
**Key teachings:**
- **Do your duty (svadharma)** without attachment to the results – **nishkama karma**
- The **atman (soul) is eternal** – it is not born and does not die; the body is like clothing that is changed
- **Three paths (yogas)** to God: **karma yoga** (selfless action), **jnana yoga** (knowledge), **bhakti yoga** (devotion)
- **Self-control** of the mind and senses; equanimity in success and failure
- God is present in all beings; whenever **dharma declines**, God manifests to restore it
## The Ramayana
An epic attributed to the sage **Valmiki** about **Lord Rama**, prince of **Ayodhya**.
**Story outline:** Rama is exiled to the forest for **14 years** to keep his father's promise; his wife **Sita** and brother **Lakshmana** go with him; the demon king **Ravana** of **Lanka** kidnaps Sita; with the help of **Hanuman** and the monkey army, Rama defeats Ravana and rescues Sita; they return to Ayodhya (celebrated at **Diwali**).
**Values:**
- **Rama** – the ideal son, king and person; obedience, truthfulness, duty
- **Sita** – loyalty, purity and courage
- **Lakshmana** – brotherly love and service
- **Hanuman** – **devotion (bhakti)**, courage and selfless service
- **Victory of good over evil**; the dangers of pride and lust (Ravana)
## Scriptures of other Dharmic traditions (review)
- **Sikhism:** **Guru Granth Sahib** – the living Guru; contains hymns of the Sikh Gurus and saints
- **Jainism:** **Agamas** – teachings of Mahavira
- **Buddhism:** **Tripitaka** (Pali Canon) – "three baskets" of teachings
## Application today
Doing one's duties at school and work honestly, respecting parents and elders, loyalty in relationships, devotion, courage in facing challenges, and choosing right over wrong.`,
questions:[mcq("The Bhagavad Gita is a dialogue between Krishna and:",["Arjuna","Rama","Hanuman","Ravana"],"A"),
mcq("The Bhagavad Gita is part of the epic:",["Tripitaka","Mahabharata","Ramayana","Vedas"],"B"),
mcq("Doing one's duty without attachment to results is:",["Samsara","Moksha","Nishkama karma","Bhakti"],"C"),
mcq("The Ramayana is attributed to the sage:",["Vyasa","Mahavira","Guru Nanak","Valmiki"],"D"),
mcq("Sita was kidnapped by:",["Ravana","Hanuman","Lakshmana","Arjuna"],"A"),
mcq("Hanuman is a symbol of:",["Laziness","Devotion and selfless service","Pride","Greed"],"B")]}},

{s:"hre",g:"12",key:"g12-hre-kenya",d:{strand:"4.0 Cultural Practices / Dharma in Society",substrand:"Dharmic Communities in Kenya, Places of Worship and Contemporary Issues",order:2,
notes:`## Dharmic communities in Kenya
Hindu, Sikh, Jain and Buddhist communities grew in Kenya mainly from the late **19th century**, when many people from India came as traders and as workers on the **Uganda Railway**. Communities are found in **Nairobi, Mombasa, Kisumu, Nakuru, Eldoret** and other towns.
## Places of worship
- **Hindu – Mandir (temple):** houses **murtis** (sacred images); worship (**puja**, **aarti** with lamps), **prasad** (blessed food); e.g. the **Swaminarayan Mandirs** in Nairobi and Mombasa
- **Sikh – Gurdwara:** houses the **Guru Granth Sahib**; the **langar** (free community kitchen) serves everyone regardless of background; e.g. the **Makindu Sikh Temple** on the Mombasa road, known for welcoming travellers
- **Jain – Derasar:** e.g. the Jain temple in **Mombasa**
- **Buddhist – Vihara/temple**
**Etiquette:** removing shoes, covering the head (in gurdwaras), modest dress, respect and silence.
## Contributions to Kenyan society
- **Education:** schools and colleges
- **Health:** hospitals and free medical camps
- **Charity:** feeding programmes, disaster relief, **blood donation** and support for the needy
- **Business and industry:** trade and employment
- **Culture:** festivals (Diwali, Holi, Vaisakhi), music, food
- **Interfaith harmony:** participation in interfaith councils
## Dharmic responses to contemporary issues
- **Environment:** respect for all life (**ahimsa**), seeing nature as sacred, vegetarianism, tree planting, avoiding waste
- **Drug and alcohol abuse:** discouraged as harmful to body and mind; self-discipline through **yoga and meditation**
- **Gender equality:** Sikh teaching on equality of men and women; women's participation in worship and leadership
- **Social justice and caste:** modern Dharmic teachers emphasise equality of all people; **Guru Nanak** rejected caste discrimination
- **Technology and media:** use for spreading knowledge and good values; avoid harmful content
- **Peace:** non-violence, tolerance, dialogue
## Values for national life
**Seva** (service), honesty in business, respect for elders, family unity, tolerance, hard work and generosity – these support **national cohesion**.`,
questions:[mcq("Many Asian communities came to Kenya in the late 19th century linked to the building of the:",["Thika road","SGR","Uganda Railway","Lamu port"],"C"),
mcq("A Hindu place of worship is a:",["Gurdwara","Derasar","Vihara","Mandir"],"D"),
mcq("The Sikh holy book is the:",["Guru Granth Sahib","Bhagavad Gita","Tripitaka","Agamas"],"A"),
mcq("The free community kitchen in a gurdwara is the:",["Puja","Langar","Aarti","Prasad"],"B"),
mcq("The principle of non-violence towards all living beings is:",["Karma","Moksha","Ahimsa","Seva"],"C"),
mcq("The Sikh Guru who rejected caste discrimination was:",["Mahavira","Valmiki","Krishna","Guru Nanak"],"D")]}},
/* ===================== ARTS, SPORTS AND LANGUAGES GRADE 12 ===================== */
{s:"sports_recreation",g:"12",key:"g12-spr-psychology",d:{strand:"1.0 Health and Fitness / 4.0 Sports and Society",substrand:"Sports Psychology, First Aid for Sports Injuries and Sports in Society",order:1,
notes:`## Sports psychology
The study of how the **mind** affects performance.
- **Motivation** – **intrinsic** (enjoyment, personal satisfaction) and **extrinsic** (medals, money, praise)
- **Arousal and anxiety** – a moderate level of arousal gives the best performance (the "inverted U"); too much causes anxiety and mistakes
- **Goal setting (SMART)** – Specific, Measurable, Achievable, Realistic, Time-bound
- **Mental skills:** **visualisation (imagery)**, positive self-talk, concentration, relaxation and breathing, pre-performance routines
- **Team cohesion** – trust, communication, shared goals, good leadership
## First aid for sports injuries
- **Soft tissue injuries** (sprains – ligaments; strains – muscles; bruises): use **RICE** – **R**est, **I**ce, **C**ompression, **E**levation (for the first 48–72 hours)
- **Fractures** – immobilise with a splint; do not move the person unnecessarily; get medical help
- **Dislocations** – support in a comfortable position; do not try to push the bone back
- **Cuts and bleeding** – apply direct pressure with a clean cloth
- **Heat exhaustion** – move to shade, cool the body, give water
- **Head injuries/concussion** – stop playing immediately and seek medical assessment
- **Unconscious casualty** – check **DRABC** (Danger, Response, Airway, Breathing, Circulation); place in the **recovery position** if breathing; call for help
**Prevention:** warm-up and cool-down, proper equipment and footwear, correct technique, rest, hydration, following rules.
## Sports in society
- **Benefits:** health, discipline, teamwork, careers, national unity and identity, tourism, income
- **Kenya's achievements:** world-class **middle and long-distance runners**; Olympic champions such as **Kipchoge Keino**, **David Rudisha** (800 m world record), **Eliud Kipchoge** (first person to run a marathon in under 2 hours – in a special event in 2019), **Faith Kipyegon**; rugby sevens, volleyball (Malkia Strikers)
- **Major events:** **Olympic Games** (every 4 years), **Commonwealth Games**, World Athletics Championships, **Paralympics**, African Games
- **Challenges:** doping, corruption, poor facilities, exploitation of athletes by agents, lack of funding
- **Inclusion:** sport for persons with disabilities, girls and women in sport
## Careers in sport
Athlete, coach, referee, physiotherapist, sports journalist, sports manager, fitness trainer, PE teacher.`,
questions:[mcq("Motivation from enjoying the activity itself is:",["Intrinsic motivation","Extrinsic motivation","Anxiety","Arousal"],"A"),
mcq("In first aid for a sprain, RICE stands for Rest, Ice, Compression and:",["Energy","Elevation","Exercise","Examination"],"B"),
mcq("A player with a suspected head injury should:",["Drink alcohol","Run faster","Stop playing and get medical assessment","Continue playing"],"C"),
mcq("An unconscious person who is breathing should be placed in the:",["Standing position","Sitting position","Face-down without support","Recovery position"],"D"),
mcq("The Olympic Games are held every:",["4 years","2 years","1 year","10 years"],"A"),
mcq("The Kenyan athlete who holds the 800 m world record is:",["Faith Kipyegon","David Rudisha","Eliud Kipchoge","Kipchoge Keino"],"B")]}},

{s:"music_dance",g:"12",key:"g12-mus-modern",d:{strand:"3.0 Critical Appreciation / 4.0 Music Industry",substrand:"Romantic and 20th-Century Music, Kenyan Popular Music and the Music Business",order:1,
notes:`## The Romantic period (about 1820–1900)
**Features:** expression of **emotion**, larger orchestras, wide dynamics, rich harmony, **programme music** (music that tells a story), nationalism, virtuoso performers.
**Forms:** symphony, **art song (Lied)**, symphonic poem, opera, piano character pieces.
**Composers:** **Ludwig van Beethoven** (bridge from Classical), **Franz Schubert** (art songs), **Frédéric Chopin** (piano), **Pyotr Tchaikovsky** (*Swan Lake*, *The Nutcracker*), **Giuseppe Verdi** (operas).
## 20th-century and contemporary music
New styles: **Impressionism** (Debussy), atonality, minimalism, **jazz**, blues, rock, pop, hip-hop and electronic music; use of technology (synthesisers, digital recording).
## Kenyan popular music
- **Benga** – fast guitar style from the Luo community (e.g. **D.O. Misiani**), spread to many communities
- **Taarab** – Swahili coastal music with Arabic and Indian influences (e.g. **Zuhura Swaleh**)
- **Rumba/Lingala** influences from Congo
- **Kapuka**, **genge** and **gengetone** – urban Nairobi styles mixing Sheng and hip-hop
- **Gospel music** – a large industry
- **Afro-fusion** and contemporary artists who mix traditional instruments with modern beats
The **Kenya Music Festival** promotes folk, choral and instrumental music in schools and colleges.
## The music business
- **Copyright** – the creator's legal right over their music; protected under the **Copyright Act**; registered/administered with the **Kenya Copyright Board (KECOBO)**
- **Collective management organisations** collect **royalties** for musicians when their music is played on radio, TV and in public places (e.g. **MCSK – Music Copyright Society of Kenya**)
- **Income streams:** live performances, digital **streaming** (Spotify, YouTube, Boomplay, Mdundo), royalties, sponsorships, music teaching, **ringback tunes**
- **Roles:** artist, songwriter, **producer**, sound engineer, **manager**, promoter, distributor
- **Piracy** (illegal copying) denies artists income
## Music technology
**DAWs** (digital audio workstations, e.g. FL Studio, GarageBand), MIDI keyboards, microphones, audio interfaces; home studios have made recording affordable.`,
questions:[mcq("Music that tells a story or describes a scene is:",["Plainchant","Counterpoint","Programme music","Absolute music"],"C"),
mcq("The composer of Swan Lake is:",["Bach","Haydn","Vivaldi","Tchaikovsky"],"D"),
mcq("Benga music is mainly associated with the:",["Luo community","Coastal Arabs","Maasai only","Congolese"],"A"),
mcq("Swahili coastal music with Arabic and Indian influences is:",["Kapuka","Taarab","Benga","Gengetone"],"B"),
mcq("Payments to musicians when their music is played publicly are:",["Tithes","Fines","Royalties","Taxes"],"C"),
mcq("Illegal copying and selling of music is:",["Streaming","Copyright","Licensing","Piracy"],"D")]}},

{s:"theatre_film",g:"12",key:"g12-thf-history",d:{strand:"3.0 Theatre, Film and Society",substrand:"Theatre History, African Theatre and Theatre for Development",order:1,
notes:`## Origins of theatre
- **Ancient Greek theatre** (about 5th century BC) – grew from festivals honouring the god **Dionysus**; open-air amphitheatres; **tragedy** (Sophocles' *Oedipus Rex*) and **comedy** (Aristophanes); a **chorus** commented on the action; actors wore **masks**
- **Roman theatre** – adapted Greek forms
- **Medieval theatre** – religious **mystery and morality plays**
- **Elizabethan theatre** – **William Shakespeare** (*Romeo and Juliet*, *Macbeth*, *Julius Caesar*) at the **Globe Theatre**
- **Modern theatre** – realism (Ibsen), absurd theatre (Beckett), musicals
## African theatre
**Traditional performance:** storytelling, rituals, dances, initiation ceremonies, praise poetry – with music, costume, audience participation and community setting.
**Modern African drama:**
- **Wole Soyinka** (Nigeria – first African Nobel Prize in Literature, 1986): *The Lion and the Jewel*
- **Ngũgĩ wa Thiong'o** and **Micere Mugo**: *The Trial of Dedan Kimathi*
- **Francis Imbuga** (Kenya): *Betrayal in the City*, *Aminata*
- **Ebrahim Hussein** (Tanzania, in Kiswahili): *Kinjeketile*
## Theatre in Kenya
- **Kenya National Theatre** in Nairobi
- **Kenya National Drama and Film Festival** – schools and colleges compete in plays, cultural creative dances, narratives, spoken word and film
- Community theatre groups, comedy shows, television drama
## Theatre for Development (TfD)
Using theatre to **educate and mobilise communities** on issues such as health (HIV, malaria), gender-based violence, environment, peace and voting.
**Process:** research the community issue → create the play **with** community members → perform → **post-performance discussion** → action.
**Example:** the **Kamĩrĩĩthũ Community Educational and Cultural Centre** (1977), where Ngũgĩ wa Thiong'o and Ngũgĩ wa Mĩriĩ worked with villagers on the Gĩkũyũ play *Ngaahika Ndeenda* (I Will Marry When I Want) – the government stopped the play.
**Forum theatre** (Augusto Boal) – audience members ("spect-actors") stop the play and suggest solutions.
## Careers
Actor, director, playwright, stage manager, set/costume/lighting designer, drama teacher, theatre critic, arts administrator.`,
questions:[mcq("Ancient Greek theatre began in festivals honouring the god:",["Dionysus","Zeus","Apollo","Poseidon"],"A"),
mcq("Shakespeare's plays were performed at the:",["Kamĩrĩĩthũ Centre","Globe Theatre","Kenya National Theatre","Colosseum"],"B"),
mcq("The first African to win the Nobel Prize in Literature was:",["Chinua Achebe","Francis Imbuga","Wole Soyinka","Ngũgĩ wa Thiong'o"],"C"),
mcq("Betrayal in the City was written by:",["Wole Soyinka","Ebrahim Hussein","Micere Mugo","Francis Imbuga"],"D"),
mcq("Using theatre to educate and mobilise communities is:",["Theatre for Development","Absurd theatre","Greek tragedy","Opera"],"A"),
mcq("The play Ngaahika Ndeenda was performed at the:",["Broadway","Kamĩrĩĩthũ Centre","Globe Theatre","Kenya National Theatre only"],"B")]}},

{s:"fine_arts",g:"12",key:"g12-fna-portfolio",d:{strand:"2.0 Multimedia Arts / 4.0 Art and Society",substrand:"Photography, Digital Art, Exhibitions and the Art Business",order:1,
notes:`## Photography as art
**Camera basics:**
- **Aperture** (f-number) – controls light and **depth of field** (f/2.8 – blurred background; f/16 – everything sharp)
- **Shutter speed** – controls motion (1/1000 s freezes action; 1/15 s blurs movement)
- **ISO** – sensitivity to light (higher ISO – more noise/grain)
**Composition:** **rule of thirds**, leading lines, framing, symmetry, filling the frame, viewpoint (high/low angle), negative space.
**Lighting:** natural light (golden hour – early morning, late afternoon), side light for texture, backlight for silhouettes.
**Genres:** portrait, landscape, documentary, wildlife, still life, street photography.
## Digital art
Creating art using digital tools: **digital painting** (Krita, Procreate), **vector illustration** (Inkscape, Illustrator), photo manipulation, **3D modelling** (Blender), **animation**, **NFTs**.
**Advantages:** undo, layers, easy sharing and editing; **disadvantages:** cost of devices, screen time, copying of work online.
## Preparing an art exhibition
1. Choose a **theme** and select works
2. **Mount, frame** and label works (title, artist, medium, size, price)
3. Plan the **layout** – eye level hanging, spacing, lighting, flow of movement
4. **Publicity** – posters, invitations, social media
5. **Opening event** and guest book; safety and security of works
6. **Evaluate** – feedback and sales
## The artist's portfolio
A collection of an artist's **best work** showing skills and range – physical folder or **online portfolio** (website, Instagram, Behance). Include an **artist statement** (what you make and why), CV and contact details.
## The art business
- **Income:** selling artworks and prints, commissions (portraits, murals, logos), teaching, illustration, signwriting, craft markets (e.g. **Maasai Market**), online sales
- **Pricing** – cost of materials + time + skill + overheads + market demand
- **Copyright** protects artists' original works – credit sources and do not copy others' work; register with KECOBO
- **Galleries and art centres in Kenya:** Nairobi National Museum, **Nairobi Gallery**, GoDown Arts Centre, Circle Art Gallery, Kuona Artists Collective`,
questions:[mcq("In photography, the aperture controls light and:",["Colour of the sky","Lens weight","Depth of field","Battery life"],"C"),
mcq("A fast shutter speed such as 1/1000 s is used to:",["Blur movement","Darken the sky","Zoom in","Freeze action"],"D"),
mcq("Placing the subject along imaginary lines dividing the frame into thirds is the:",["Rule of thirds","Golden hour","Depth of field","ISO"],"A"),
mcq("A collection of an artist's best work is a:",["Studio","Portfolio","Gallery","Exhibition hall"],"B"),
mcq("A short written explanation of what an artist makes and why is an:",["Inventory","Caption only","Artist statement","Invoice"],"C"),
mcq("The legal right protecting an artist's original work is:",["Commission","Royalty only","Pricing","Copyright"],"D")]}},

{s:"literature_english",g:"12",key:"g12-lit-shortstory",d:{strand:"Prose / Literary Criticism",substrand:"The Short Story, Comparative Essays and Literary Appreciation",order:1,
notes:`## The short story
A brief work of prose fiction that can usually be read at one sitting, focusing on **one main incident**, **few characters** and a **single effect**.
**Features:**
- Limited setting and time span
- Quick **exposition**, a central **conflict**, a **climax** and a brief resolution (sometimes an **open** or **twist ending**)
- Economy of words – every detail matters
- Strong **theme**, symbolism and imagery
**Famous short story writers:** **Grace Ogot** (Kenya), **Ngũgĩ wa Thiong'o** (*Secret Lives*), **Chimamanda Ngozi Adichie** (Nigeria), **Edgar Allan Poe**, **Guy de Maupassant**, O. Henry (twist endings). Kenyan anthologies are set for study in schools.
## Analysing a short story
- **Title** – what does it suggest?
- **Narrator** and point of view
- **Characters** – traits and how they change
- **Setting** – time, place and social context
- **Conflict** and **plot structure**
- **Themes** – e.g. betrayal, identity, corruption, gender, tradition vs modernity, hope
- **Stylistic devices** – irony, symbolism, flashback, dialogue, imagery, humour
- **Relevance** to society today
## Comparative essays
Compare **two texts** (or two characters/themes) to show **similarities and differences**.
**Structure:**
1. **Introduction** – name both texts and authors; state your thesis
2. **Body** – either **point-by-point** (each paragraph discusses one point in both texts) or **text-by-text**; use **evidence and examples** from both
3. **Conclusion** – summarise the comparison and its significance
**Linking words:** similarly, likewise, in the same way (similarities); whereas, on the other hand, in contrast, however (differences).
## Literary appreciation (unseen texts)
For an unseen poem or passage: identify the **subject**, **tone/mood**, **persona/narrator**, **themes**, **structure**, **language and devices** (with examples and their effects) and your **personal response**.
## Writing your own creative work
Short stories, poems and plays – plan the plot, create believable characters, **show rather than tell**, use dialogue and sensory details, revise and edit. Share work in school magazines and writing competitions.`,
questions:[mcq("A short story usually focuses on:",["One main incident and few characters","Many plots over centuries","Only poetry","Non-fiction facts"],"A"),
mcq("An unexpected ending in a story is a:",["Chorus","Twist ending","Prologue","Exposition"],"B"),
mcq("Grace Ogot was a writer from:",["Ghana","Tanzania","Kenya","Nigeria"],"C"),
mcq("Discussing one point in both texts per paragraph is the ___ method:",["Text-by-text","Summary","Chronological","Point-by-point"],"D"),
mcq("A linking word that shows difference is:",["Whereas","Similarly","Likewise","In the same way"],"A"),
mcq("'Show, don't tell' is advice for:",["Filling forms","Creative writing","Summary writing","Note-making"],"B")]}},

{s:"fasihi",g:"12",key:"g12-fas-hadithifupi",d:{strand:"3.0 Bunilizi / 4.0 Uhakiki",substrand:"Hadithi Fupi, Uhakiki wa Kazi za Fasihi na Utunzi wa Kibunifu",order:1,
notes:`## Hadithi fupi
**Hadithi fupi** ni kazi ya kubuni ya **nathari** iliyo **fupi**, yenye **tukio moja kuu**, **wahusika wachache** na **mandhari finyu**. Inaweza kusomwa kwa kikao kimoja.
**Sifa za hadithi fupi:**
- Huwa na **dhamira moja kuu**
- Wahusika wachache
- Msuko sahili
- Lugha teule na ya kuvutia
- Huweza kuishia kwa **taharuki** au mwisho usiotarajiwa
**Diwani** – mkusanyiko wa hadithi fupi au mashairi katika kitabu kimoja.
## Uhakiki wa kazi ya fasihi
**Uhakiki** ni kuchambua na kutathmini kazi ya fasihi kwa kuangalia **fani** na **maudhui**.
**Fani (jinsi kazi ilivyoandikwa):**
- **Muundo** – mpangilio wa sehemu za kazi
- **Mtindo** – matumizi ya lugha
- **Wahusika** – sifa na nafasi zao
- **Mandhari**
- **Mbinu za lugha** – tashbihi, sitiari, tashihisi, kinaya, methali, taharuki, mbinu rejeshi, ishara
**Maudhui (kinachozungumziwa):**
- **Dhamira** – lengo la mwandishi
- **Dhamira ndogondogo** – kama ufisadi, uongozi, elimu, nafasi ya mwanamke, mapenzi, umaskini, mabadiliko ya kijamii
- **Ujumbe** – funzo
- **Msimamo** wa mwandishi
**Hatua za uhakiki:** soma kazi kwa makini → andika muhtasari → chambua fani → chambua maudhui → toa **maoni** yako yenye ushahidi.
## Nadharia za uhakiki (kwa ufupi)
- **Uhalisia** – kazi huonyesha maisha halisi ya jamii
- **Ufeministi** – huangazia nafasi na haki za mwanamke
- **Umaksi** – huangazia matabaka na unyonyaji
## Utunzi wa kibunifu
Kutunga **hadithi**, **mashairi** na **michezo ya kuigiza**:
- Chagua **dhamira**
- Panga **msuko** – mwanzo, mgogoro, kilele, mwisho
- Buni **wahusika** wanaoaminika
- Tumia **lugha ya kuvutia**: methali, nahau, tashbihi na mazungumzo
- **Hariri** kazi yako kabla ya kuiwasilisha
## Umuhimu wa fasihi
Huelimisha, huburudisha, hukuza na kuhifadhi **utamaduni**, hukosoa jamii, huendeleza **lugha ya Kiswahili** na kukuza ubunifu.`,
questions:[mcq("Hadithi fupi huwa na:",["Beti za shairi","Maonyesho ya jukwaa pekee","Tukio moja kuu na wahusika wachache","Matukio mengi na wahusika wengi sana"],"C"),
mcq("Mkusanyiko wa hadithi fupi katika kitabu kimoja huitwa:",["Riwaya","Tamthilia","Kamusi","Diwani"],"D"),
mcq("Kuchambua na kutathmini kazi ya fasihi ni:",["Uhakiki","Utunzi","Ufupisho","Ufahamu"],"A"),
mcq("Jinsi kazi ya fasihi ilivyoandikwa huitwa:",["Ujumbe","Fani","Maudhui","Dhamira"],"B"),
mcq("Nadharia inayoangazia nafasi na haki za mwanamke ni:",["Uhalisia","Utamaduni","Ufeministi","Umaksi"],"C"),
mcq("Funzo analolipata msomaji kutoka kwa kazi ya fasihi ni:",["Mandhari","Msuko","Mtindo","Ujumbe"],"D")]}},

{s:"indigenous_languages",g:"12",key:"g12-ind-media",d:{strand:"Themes: Media, Technology, Careers and Heritage",substrand:"Creative Writing, Mother-Tongue Media, Language Careers and Documentation",order:1,
notes:`## Note for learners
These notes apply to **any Kenyan indigenous language** you study. Your teacher will give examples in your language.
## Creative writing in the mother tongue
- **Stories** that draw on community experiences, values and humour
- **Poems and songs** using the rhythm, sounds and imagery of the language
- **Short plays and skits** for school and community events
- Use **proverbs, idioms, riddles and praise names** to enrich writing
- Follow the **correct orthography** and punctuation; revise and edit
## Mother-tongue media
Kenya has many **vernacular radio and TV stations** and growing **online content** (YouTube channels, podcasts, social media pages, music) in indigenous languages.
**Roles:** inform and educate communities (news, health, farming, civic education), entertain, preserve culture and language.
**Responsibilities:** accurate reporting, avoiding **hate speech** and **incitement** (illegal under the National Cohesion and Integration Act), promoting peace and unity.
## Careers using indigenous languages
- **Translators and interpreters** (hospitals, courts, NGOs, research)
- **Broadcasters**, journalists and content creators
- **Teachers** of indigenous languages
- **Writers**, publishers, Bible and literature translators
- **Cultural officers**, tour guides, researchers, language technologists (developing keyboards, dictionaries and apps)
## Documenting and developing the language
- Recording elders' stories, songs and oral history (with **consent**)
- Writing **dictionaries**, grammar books, readers and storybooks
- Developing **new terms** for modern concepts (technology, science) in consistent ways
- Digital archives and apps
## Language and identity
Language carries a community's **history, values, knowledge and worldview** (e.g. traditional knowledge of plants, weather and medicine). Speaking your mother tongue builds identity and confidence, while respecting and learning other Kenyan languages builds **national unity**.
## Formal writing
Letters, reports, minutes and speeches in the mother tongue follow the same formats as in English and Kiswahili, using respectful and formal vocabulary.`,
questions:[mcq("A key responsibility of mother-tongue media is to avoid:",["Hate speech and incitement","Local news","Music","Farming programmes"],"A"),
mcq("A person who converts written text from one language to another is a:",["Publisher","Translator","Broadcaster","Editor only"],"B"),
mcq("Recording elders' stories helps to:",["Stop people speaking","Create hate speech","Document and preserve the language","Replace the language"],"C"),
mcq("When writing in the mother tongue, you should use the correct:",["Currency","Formula","Timetable","Orthography"],"D"),
mcq("Language carries a community's:",["History, values and knowledge","Only food recipes","Only songs","Nothing important"],"A"),
mcq("Developing words for new concepts such as technology is part of:",["Media piracy","Language development","Translation only","Hate speech"],"B")]}},

{s:"sign_language",g:"12",key:"g12-ksl-professional",d:{strand:"Using Kenyan Sign Language",substrand:"KSL in Professional Settings, Deaf History and Assistive Technology",order:1,
notes:`## KSL in professional settings
- **Health:** communicating symptoms, medicine instructions and consent – qualified **interpreters** prevent dangerous misunderstandings; health workers can learn basic signs
- **Legal/justice:** Deaf people have a right to an interpreter in police stations and courts (**Article 50** of the Constitution – fair hearing includes an interpreter)
- **Education:** schools for the Deaf, **bilingual education** (KSL and written English/Kiswahili), inclusive classrooms with interpreters
- **Workplace and services:** banks, government offices, customer care
- **Media:** sign language interpretation on TV news and national events
**Specialised vocabulary:** learners practise signs for medical, legal, technical and business terms, and use **fingerspelling** for new terms until a sign is agreed.
## Deaf history and rights
- Schools for the Deaf in Kenya began in the **1950s–1960s**
- **Kenyan Sign Language** developed within Deaf communities and is distinct from other sign languages (such as American or British Sign Language)
- The **Constitution of Kenya (2010)** recognises KSL – **Article 7(3)(b)** requires the State to promote the development and use of **Kenyan Sign Language**; **Article 54** protects the rights of **persons with disabilities**
- **International Week of the Deaf** (September) and **International Day of Sign Languages (23 September)**
- Organisations: **Kenya National Association of the Deaf (KNAD)**, **National Council for Persons with Disabilities (NCPWD)**
## Assistive technology
- **Hearing aids** and **cochlear implants**
- **Video relay services** and video calls for signing
- **Captions/subtitles** and **real-time captioning**
- **Visual alarms** (flashing lights for doorbells and fire alarms), vibrating alerts
- Text messaging, apps and sign language dictionaries online
## Deaf culture and etiquette (review)
Getting attention by tapping the shoulder or waving; maintaining **eye contact**; not covering the mouth or signing space; signing in good lighting; Deaf people's identity and community are respected.
## Careers
Sign language **interpreter**, teacher of the Deaf, audiologist, special needs educator, accessibility consultant, Deaf community worker.`,
questions:[mcq("The constitutional article requiring the State to promote Kenyan Sign Language is:",["Article 260","Article 170","Article 7","Article 1"],"C"),
mcq("The right to an interpreter in court is part of the right to a:",["Free education","Clean environment","Free movement","Fair hearing"],"D"),
mcq("The International Day of Sign Languages is on:",["23 September","1 January","20 October","12 December"],"A"),
mcq("Flashing lights used instead of sound alerts are:",["Captions","Visual alarms","Hearing aids","Cochlear implants"],"B"),
mcq("Teaching in both KSL and written language is:",["Fingerspelling","Interpreting","Bilingual education","Oral education only"],"C"),
mcq("To get a Deaf person's attention politely, you can:",["Shout loudly","Turn off the lights repeatedly","Grab their face","Tap their shoulder or wave"],"D")]}},

{s:"arabic",g:"12",key:"g12-arb-future",d:{strand:"Themes: Environment, Technology and the World of Work (البيئة والتكنولوجيا)",substrand:"The Future Tense, Environment and Technology Vocabulary and Formal Letters",order:1,
notes:`## The present tense (الفعل المضارع) – review
Formed with prefixes: **يَكْتُبُ** (yaktubu – he writes), **أَكْتُبُ** (aktubu – I write), **نَكْتُبُ** (naktubu – we write), **تَكْتُبُ** (taktubu – you/she writes).
## The future tense (المستقبل)
Add **سَـ (sa-)** or **سَوْفَ (sawfa)** before the present tense verb:
- **سَأَذْهَبُ إلى الجامعة** – sa'adhhabu ilā al-jāmi'a – I will go to university
- **سَوْفَ أَدْرُسُ الطبَّ** – sawfa adrusu aṭ-ṭibb – I will study medicine
- **غداً سنزور المتحف** – ghadan sanazūru al-matḥaf – Tomorrow we will visit the museum
**Negative future:** **لَنْ (lan)** + present verb (ending changes): **لن أتأخّرَ** – I will not be late.
## Environment (البيئة)
- **بيئة** (bī'a) – environment; **شجرة / أشجار** – tree / trees
- **ماء** (mā') – water; **هواء** (hawā') – air
- **تلوّث** (talawwuth) – pollution; **نظيف** (naẓīf) – clean
- **نزرع الأشجار لحماية البيئة.** – We plant trees to protect the environment.
## Technology (التكنولوجيا)
- **حاسوب** (ḥāsūb) – computer; **هاتف** (hātif) – telephone
- **إنترنت** – internet; **بريد إلكتروني** (barīd iliktrūnī) – email
- **أستخدم الحاسوب للدراسة.** – I use the computer for studying.
## Work and careers (العمل)
- **أريد أن أعمل مهندساً.** – I want to work as an engineer.
- **وظيفة** (waẓīfa) – job; **شركة** (sharika) – company; **راتب** (rātib) – salary
## Formal letter (الرسالة الرسمية)
- Date and address
- Formal greeting: **السيد المدير المحترم** (Respected Mr Director)
- **السلام عليكم ورحمة الله وبركاته**
- **الموضوع:** (Subject:) …
- Body
- Closing: **وتفضلوا بقبول فائق الاحترام** (Please accept my highest respect)
- **المخلص** (Sincerely) + name
## Useful connectors
**لأنّ** (because), **لكنّ** (but), **ثمّ** (then), **أيضاً** (also), **لذلك** (therefore).`,
questions:[mcq("The prefix added to a present verb to show the future is:",["سَـ (sa-)","لَمْ (lam)","قَدْ (qad)","ما (mā)"],"A"),
mcq("'سَأَذْهَبُ' means:",["Go!","I will go","I went","He goes"],"B"),
mcq("The word for 'environment' is:",["شركة","راتب","بيئة","حاسوب"],"C"),
mcq("'تلوّث' means:",["Clean","Tree","Water","Pollution"],"D"),
mcq("The word for 'computer' is:",["حاسوب","هاتف","وظيفة","هواء"],"A"),
mcq("'لأنّ' means:",["Also","Because","But","Then"],"B")]}},

{s:"french",g:"12",key:"g12-fre-future",d:{strand:"Themes: Environment, Technology and Careers",substrand:"The Futur Simple, the Imparfait, Environment, Technology and Formal Letters",order:1,
notes:`## The futur simple (will)
**Infinitive + endings: -ai, -as, -a, -ons, -ez, -ont** (for -re verbs drop the final e).
- parler → **je parlerai**, tu parleras, il parlera, nous parlerons, vous parlerez, ils parleront
- finir → **je finirai**; vendre → **je vendrai**
**Irregular stems:** être → **ser-** (je serai), avoir → **aur-** (j'aurai), aller → **ir-** (j'irai), faire → **fer-** (je ferai), pouvoir → **pourr-**, venir → **viendr-**, voir → **verr-**.
*L'année prochaine, j'irai à l'université et j'étudierai l'informatique.*
## The imparfait (was doing / used to)
**Nous form of the present minus -ons + endings: -ais, -ais, -ait, -ions, -iez, -aient**.
- finir (nous finissons) → **je finissais**; parler → **je parlais**
- Only irregular stem: être → **ét-** (j'étais)
**Use:** descriptions in the past, habits and background: *Quand j'étais petit, je jouais au football tous les jours.*
**Passé composé vs imparfait:** *Je regardais la télé (background) quand le téléphone **a sonné** (single completed action).*
## The environment (l'environnement)
la pollution, le réchauffement climatique (global warming), les déchets (waste), recycler, planter des arbres, économiser l'eau/l'énergie, la sécheresse (drought), les inondations (floods), protéger la nature.
*Il faut **recycler** les bouteilles en plastique.*
## Technology (la technologie)
l'ordinateur (computer), le portable (mobile phone), l'internet, les réseaux sociaux (social media), un courriel/e-mail, télécharger (download), envoyer (send), en ligne (online).
## Careers (les métiers et l'avenir)
*Je voudrais devenir médecin / ingénieur(e) / avocat(e) / enseignant(e).* *Je veux travailler dans le tourisme parce que j'aime les langues.*
## The formal letter (la lettre formelle)
- Sender's address, place and date (*Nairobi, le 10 mars 2027*)
- **Madame, Monsieur,** (opening)
- **Objet :** (subject) Demande de stage
- Body using **vous**
- Closing: **Veuillez agréer, Madame, Monsieur, l'expression de mes salutations distinguées.**
- Signature and name`,
questions:[mcq("'Je parlerai' is in the:",["Imparfait","Present tense","Futur simple","Passé composé"],"C"),
mcq("The futur simple stem of 'aller' is:",["all-","va-","alle-","ir-"],"D"),
mcq("The futur simple of 'être' for 'je' is:",["je serai","j'étais","je suis","j'ai été"],"A"),
mcq("The imparfait is used mainly for:",["Completed single actions only","Descriptions and past habits","Future plans","Commands"],"B"),
mcq("'Le réchauffement climatique' means:",["Drought","Pollution","Global warming","Recycling"],"C"),
mcq("A formal French letter begins with:",["Salut !","Coucou","Bisous","Madame, Monsieur,"],"D")]}},

{s:"german",g:"12",key:"g12-ger-future",d:{strand:"Themes: Environment, Technology and Careers",substrand:"Future with werden, Präteritum of sein and haben, Dass-Clauses and Formal Letters",order:1,
notes:`## The future with werden
**werden** (conjugated) + **infinitive at the end**:
- ich **werde**, du **wirst**, er/sie/es **wird**, wir **werden**, ihr **werdet**, sie/Sie **werden**
- *Ich **werde** an der Universität **studieren**.* – I will study at university.
- *Nächstes Jahr **wird** sie Ärztin **werden**.* – Next year she will become a doctor.
(German often uses the **present tense with a time word** for the future: *Morgen fahre ich nach Nakuru.*)
## Präteritum (simple past) of sein and haben
These are used more often than the Perfekt:
- **sein:** ich **war**, du warst, er **war**, wir **waren**, ihr wart, sie **waren**
- **haben:** ich **hatte**, du hattest, er **hatte**, wir **hatten**, ihr hattet, sie **hatten**
- Modal verbs: ich **konnte** (could), ich **musste** (had to), ich **wollte** (wanted to)
*Gestern **war** ich krank und **hatte** Fieber.*
## Dass- and wenn-clauses
Subordinating conjunctions send the verb to the **end**:
- *Ich glaube, **dass** Recycling wichtig **ist**.* – I believe that recycling is important.
- ***Wenn** es regnet, **bleibe** ich zu Hause.* – If it rains, I stay at home. (When the clause comes first, the main verb comes next.)
## The environment (die Umwelt)
der Umweltschutz (environmental protection), die Verschmutzung (pollution), der Klimawandel (climate change), der Müll (rubbish), recyceln, Bäume pflanzen, Wasser sparen, die Dürre (drought).
## Technology (die Technik)
der Computer, das Handy (mobile phone), das Internet, die sozialen Medien, die E-Mail, herunterladen (download), online.
## Careers (die Zukunft)
*Ich möchte Ingenieur/Ingenieurin werden, **weil** ich Technik **mag**.*
## The formal letter/email (formeller Brief)
- Place and date: *Nairobi, den 10. März 2027*
- **Betreff:** (subject) Bewerbung um ein Praktikum
- Opening: **Sehr geehrte Damen und Herren,** (or Sehr geehrter Herr …/Sehr geehrte Frau …)
- Body using **Sie**
- Closing: **Mit freundlichen Grüßen** + name`,
questions:[mcq("The future in German is formed with:",["werden + infinitive","haben + participle","sein + participle","können only"],"A"),
mcq("The 'ich' form of werden is:",["werden","werde","wirst","wird"],"B"),
mcq("The Präteritum of 'ich bin' is:",["ich bin gewesen","ich werde","ich war","ich hatte"],"C"),
mcq("After 'dass', the verb goes:",["Second","First","It disappears","To the end of the clause"],"D"),
mcq("'Der Klimawandel' means:",["Climate change","Recycling","Pollution","Drought"],"A"),
mcq("A formal German letter usually ends with:",["Liebe Grüße","Mit freundlichen Grüßen","Tschüss","Bis bald"],"B")]}},

{s:"mandarin",g:"12",key:"g12-man-future",d:{strand:"Themes: Environment, Technology and the World of Work",substrand:"Future Expressions, Complex Sentences, Environment and Technology",order:1,
notes:`## Talking about the future
- **会 huì** – will (prediction/possibility): **明天会下雨。** Míngtiān huì xià yǔ. – It will rain tomorrow.
- **要 yào** – going to / want to: **我要去大学。** Wǒ yào qù dàxué. – I am going to go to university.
- **打算 dǎsuan** – plan to: **我打算学医。** Wǒ dǎsuan xué yī. – I plan to study medicine.
- **将来 jiānglái** – in the future: **我将来想当工程师。** Wǒ jiānglái xiǎng dāng gōngchéngshī.
## Complex sentence patterns
- **因为…所以… yīnwèi… suǒyǐ…** – because… therefore…: **因为下雨，所以我们没去。** – Because it rained, we didn't go.
- **虽然…但是… suīrán… dànshì…** – although… (but)…: **虽然中文很难，但是很有意思。** – Although Chinese is difficult, it is interesting.
- **如果…就… rúguǒ… jiù…** – if… then…: **如果你努力，就会成功。** – If you work hard, you will succeed.
- **一边…一边… yìbiān… yìbiān…** – doing two things at once: **他一边听音乐一边做作业。**
## The environment (环境 huánjìng)
- **污染** wūrǎn – pollution; **空气** kōngqì – air; **水** shuǐ – water
- **保护环境** bǎohù huánjìng – protect the environment
- **种树** zhòng shù – plant trees; **回收** huíshōu – recycle; **垃圾** lājī – rubbish
- **我们应该保护环境。** Wǒmen yīnggāi bǎohù huánjìng. – We should protect the environment.
## Technology (科技 kējì)
- **电脑** diànnǎo – computer; **手机** shǒujī – mobile phone
- **上网** shàng wǎng – go online; **电子邮件** diànzǐ yóujiàn – email
- **我每天用手机学习中文。** – I use my phone to study Chinese every day.
## Work and careers
**公司** gōngsī (company), **工资** gōngzī (salary), **面试** miànshì (interview), **经验** jīngyàn (experience).
**中国和肯尼亚** Zhōngguó hé Kěnníyà – China and Kenya: trade, infrastructure projects (such as the **SGR – 标准轨距铁路**), tourism and language careers (translators, tour guides).
## Writing a short paragraph
Use time words first, then subject, then verb; join sentences with **因为、所以、但是、然后 (ránhòu – then)**.`,
questions:[mcq("'明天会下雨' means:",["It is raining now","It never rains","It will rain tomorrow","It rained yesterday"],"C"),
mcq("'打算' (dǎsuan) means:",["To finish","To forget","To arrive","To plan to"],"D"),
mcq("The pattern for 'because… therefore…' is:",["因为…所以…","虽然…但是…","如果…就…","一边…一边…"],"A"),
mcq("'虽然…但是…' means:",["Both… and…","Although… (but)…","If… then…","Because… so…"],"B"),
mcq("'污染' (wūrǎn) means:",["Environment","Air","Pollution","Recycling"],"C"),
mcq("'手机' (shǒujī) means:",["Computer","Email","Internet","Mobile phone"],"D")]}}
]);
