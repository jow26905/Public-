/* JOW Senior School notes pack – Grade 11 – loaded only when needed */
window.JOW_SENIOR=(window.JOW_SENIOR||[]).concat([
/* ===================== MATHEMATICS GRADE 11 ===================== */
{s:"mathematics",g:"11",key:"g11-mat-quadratic2",d:{strand:"1.0 Numbers and Algebra",substrand:"1.1 Quadratic Expressions and Equations II",order:1,
notes:`## Completing the square
Write ax² + bx + c in the form a(x + p)² + q.
For x² + bx: add and subtract **(b/2)²**: x² + 6x + 2 = (x² + 6x + 9) − 9 + 2 = **(x + 3)² − 7**.
**Solving by completing the square:** x² + 6x + 2 = 0 → (x + 3)² = 7 → x + 3 = ±√7 → **x = −3 ± √7** (x ≈ −0.354 or x ≈ −5.646).
## The quadratic formula
For **ax² + bx + c = 0**:
**x = [−b ± √(b² − 4ac)] ÷ 2a**
Example: 2x² − 5x − 3 = 0 → a = 2, b = −5, c = −3 → x = [5 ± √(25 + 24)] ÷ 4 = (5 ± 7) ÷ 4 → **x = 3 or x = −½**.
## The discriminant (b² − 4ac)
- **> 0** – two different real roots
- **= 0** – two equal (repeated) roots
- **< 0** – no real roots
Example: x² + 4x + 4: b² − 4ac = 16 − 16 = 0 → equal roots (x = −2).
## Graphs of quadratic functions
y = ax² + bx + c is a **parabola**: opens **upwards** (minimum point) if a > 0, **downwards** (maximum point) if a < 0. The roots are where the graph **cuts the x-axis**; the **line of symmetry** is **x = −b/2a**; the y-intercept is **c**.
## Forming quadratic equations from roots
If the roots are α and β: (x − α)(x − β) = 0 → **x² − (α + β)x + αβ = 0**. Roots 2 and 5 → x² − 7x + 10 = 0.
## Applications
Area problems, projectile height h = ut − 5t², profit maximisation. A ball's height h = 20t − 5t² is greatest when t = −20/(2 × −5) = **2 s**, h = 40 − 20 = **20 m**.`,
questions:[mcq("x² + 6x + 2 written by completing the square is:",["(x + 3)² − 7","(x + 3)² + 2","(x + 6)² − 34","(x − 3)² − 7"],"A"),
mcq("The quadratic formula is x =",["−b ÷ 2a only","[−b ± √(b² − 4ac)] ÷ 2a","[b ± √(b² + 4ac)] ÷ 2a","[−b ± √(b² − 4ac)] ÷ a"],"B"),
mcq("The roots of 2x² − 5x − 3 = 0 are:",["5 and 3","1 and −3","3 and −½","−3 and ½"],"C"),
mcq("If b² − 4ac < 0, the equation has:",["Two equal roots","Two different real roots","Infinitely many roots","No real roots"],"D"),
mcq("The discriminant of x² + 4x + 4 is:",["0","8","32","−4"],"A"),
mcq("The line of symmetry of y = ax² + bx + c is:",["x = 2a/b","x = −b/2a","x = b/a","y = c"],"B"),
mcq("A quadratic with roots 2 and 5 is:",["x² − 10x + 7 = 0","x² + 3x − 10 = 0","x² − 7x + 10 = 0","x² + 7x + 10 = 0"],"C"),
mcq("y = −2x² + 3x + 1 has a:",["Minimum point","No turning point","Straight line graph","Maximum point"],"D")]}},

{s:"mathematics",g:"11",key:"g11-mat-surds",d:{strand:"1.0 Numbers and Algebra",substrand:"1.2 Irrational Numbers (Surds) and 1.3 Linear Inequalities",order:2,
notes:`## Surds
A **surd** is an irrational root that cannot be simplified to a whole number or fraction: √2, √3, √5, ∛4.
**Rules:**
- **√a × √b = √(ab)**; **√a ÷ √b = √(a/b)**; √a × √a = a
- **Simplifying:** take out square factors: √50 = √(25 × 2) = **5√2**; √72 = √(36 × 2) = 6√2
- **Adding/subtracting like surds:** 3√2 + 5√2 = 8√2; √12 + √27 = 2√3 + 3√3 = **5√3**
- **Expanding:** (2 + √3)(2 − √3) = 4 − 3 = **1**
## Rationalising the denominator
Remove the surd from the denominator:
- 6/√3 = 6√3/3 = **2√3** (multiply top and bottom by √3)
- 1/(√5 − 2): multiply by the **conjugate** (√5 + 2): = (√5 + 2)/(5 − 4) = **√5 + 2**
## Linear inequalities
Symbols: **<** (less than), **>** (greater than), **≤** (less than or equal to), **≥** (greater than or equal to).
**Solving:** like equations, but **reverse the inequality sign when multiplying or dividing by a negative number**.
- 3x − 4 > 11 → 3x > 15 → **x > 5**
- −2x ≤ 8 → **x ≥ −4** (sign reversed)
- Compound: −1 < 2x + 3 ≤ 9 → −4 < 2x ≤ 6 → **−2 < x ≤ 3**
**Number line:** open circle for < or >, closed (shaded) circle for ≤ or ≥.
## Graphical inequalities (regions)
Draw the boundary line (solid for ≤/≥, **broken** for < or >), test a point (e.g. the origin) and shade the **unwanted** region (or the wanted region as instructed). E.g. y < 2x + 1: draw a broken line y = 2x + 1; (0,0) gives 0 < 1 true, so the origin side is wanted.
**Linear programming (introduction):** use several inequalities to describe a region of possible solutions (e.g. a farmer's constraints on land and money) and find the best point.`,
questions:[mcq("√50 simplified is:",["5√2","2√5","25√2","10√5"],"A"),
mcq("√12 + √27 =",["6√3","5√3","√39","3√5"],"B"),
mcq("(2 + √3)(2 − √3) =",["4 − √3","−1","1","7"],"C"),
mcq("Rationalising 6/√3 gives:",["6√3","3√2","√18/3","2√3"],"D"),
mcq("Solve 3x − 4 > 11:",["x > 5","x < 5","x > 7/3","x ≥ 5"],"A"),
mcq("Solve −2x ≤ 8:",["x ≤ 4","x ≥ −4","x ≤ −4","x ≥ 4"],"B"),
mcq("For y < 2x + 1 the boundary line is drawn:",["Curved","Not drawn","Broken (dashed)","Solid"],"C"),
mcq("Solve −1 < 2x + 3 ≤ 9:",["−1 < x ≤ 6","−2 ≤ x < 3","x ≤ 3 only","−2 < x ≤ 3"],"D")]}},

{s:"mathematics",g:"11",key:"g11-mat-logs",d:{strand:"1.0 Numbers and Algebra",substrand:"1.4 Logarithms II and 1.5 Formulae and Variation",order:3,
notes:`## Laws of logarithms (any base a)
- **logₐ(MN) = logₐM + logₐN**
- **logₐ(M/N) = logₐM − logₐN**
- **logₐ(Mⁿ) = n logₐM**
- **logₐa = 1**, **logₐ1 = 0**
- Definition: **if aˣ = N then logₐN = x** (log₂8 = 3 because 2³ = 8)
**Simplify:** log 2 + log 5 = log 10 = **1**; log₃81 = **4**; 2 log 3 + log 4 = log (9 × 4) = log 36.
## Solving equations
- **Logarithmic:** log x + log 4 = log 20 → 4x = 20 → **x = 5**
- **Exponential:** 3ˣ = 20 → x log 3 = log 20 → x = 1.3010 ÷ 0.4771 ≈ **2.727**
## Change of subject of a formula
Make a given letter the subject using inverse operations.
- v = u + at → **t = (v − u)/a**
- A = πr² → **r = √(A/π)**
- T = 2π√(l/g) → **l = gT²/4π²**
## Variation
- **Direct:** y ∝ x → **y = kx** (y doubles when x doubles). If y = 12 when x = 3, k = 4.
- **Inverse:** y ∝ 1/x → **y = k/x** (y halves when x doubles). Speed and time for a fixed distance.
- **Joint:** y varies as x and z → y = kxz
- **Partial:** y is partly constant and partly varies as x → **y = a + bx** (e.g. a taxi fare: fixed charge + cost per km). Use two pairs of values to form simultaneous equations to find a and b.
**Example (inverse):** 6 workers take 10 days; 15 workers take 6 × 10 ÷ 15 = **4 days**.
**Example (partial):** C = a + bn; C = 500 when n = 10, C = 800 when n = 20 → 10b = 300, b = 30, a = 200 → C = 200 + 30n.`,
questions:[mcq("log 2 + log 5 =",["1","log 7","10","log 3"],"A"),
mcq("log₂8 =",["16","3","4","2"],"B"),
mcq("logₐ(Mⁿ) =",["(logₐM)ⁿ","logₐn × M","n logₐM","logₐM + n"],"C"),
mcq("Solve log x + log 4 = log 20:",["x = 16","x = 80","x = 24","x = 5"],"D"),
mcq("Making t the subject of v = u + at gives:",["t = (v − u)/a","t = v − u − a","t = a/(v − u)","t = (v + u)/a"],"A"),
mcq("If y varies inversely as x, then:",["y = kx²","y = k/x","y = kx","y = k + x"],"B"),
mcq("6 workers take 10 days. At the same rate, 15 workers take:",["6 days","2.5 days","4 days","25 days"],"C"),
mcq("A taxi fare made of a fixed charge plus a cost per km is an example of:",["Inverse variation","Joint variation","No variation","Partial variation"],"D")]}},

{s:"mathematics",g:"11",key:"g11-mat-sequences",d:{strand:"1.0 Numbers and Algebra",substrand:"1.6 Sequences and Series",order:4,
notes:`## Sequences and series
A **sequence** is an ordered list of numbers (terms): 3, 7, 11, 15, … A **series** is the **sum** of the terms: 3 + 7 + 11 + 15.
## Arithmetic progression (AP)
Each term is found by **adding a constant common difference d**.
- **nth term: Tₙ = a + (n − 1)d** (a = first term)
- **Sum of n terms: Sₙ = n/2 [2a + (n − 1)d]** or Sₙ = n/2 (a + l), where l is the last term
Example: 3, 7, 11, … → a = 3, d = 4. T₂₀ = 3 + 19 × 4 = **79**. S₂₀ = 20/2 (3 + 79) = **820**.
## Geometric progression (GP)
Each term is found by **multiplying by a constant common ratio r**.
- **nth term: Tₙ = arⁿ⁻¹**
- **Sum of n terms: Sₙ = a(rⁿ − 1)/(r − 1)** (r > 1) or a(1 − rⁿ)/(1 − r) (r < 1)
Example: 2, 6, 18, … → a = 2, r = 3. T₆ = 2 × 3⁵ = **486**. S₅ = 2(3⁵ − 1)/2 = **242**.
## Sum to infinity (|r| < 1)
**S∞ = a/(1 − r)**. For 8 + 4 + 2 + 1 + … : S∞ = 8/(1 − ½) = **16**.
## Applications
- **Savings that increase by a fixed amount** each month (AP)
- **Compound interest and population growth** (GP): KSh 10 000 at 10% per year → 10 000 × 1.1ⁿ
- **Depreciation** of machines (GP with r < 1)
- Seats in rows of a stadium (AP)
Example: a learner saves KSh 50 in week 1, KSh 70 in week 2, KSh 90 in week 3… Total after 10 weeks: S₁₀ = 10/2 [100 + 9 × 20] = **KSh 1 400**.`,
questions:[mcq("In the sequence 3, 7, 11, 15…, the common difference is:",["4","3","7","11"],"A"),
mcq("The 20th term of 3, 7, 11, … is:",["80","79","83","76"],"B"),
mcq("The nth term of an AP is:",["a + nd²","n/2(a + l) always","a + (n − 1)d","arⁿ⁻¹"],"C"),
mcq("In 2, 6, 18, …, the common ratio is:",["4","2","12","3"],"D"),
mcq("The 6th term of 2, 6, 18, … is:",["486","162","1 458","243"],"A"),
mcq("The sum to infinity of 8 + 4 + 2 + 1 + … is:",["8","16","15","∞"],"B"),
mcq("Saving KSh 50, 70, 90, … for 10 weeks gives a total of:",["KSh 230","KSh 1 500","KSh 1 400","KSh 1 300"],"C"),
mcq("Compound interest growth follows a:",["Arithmetic progression","Constant sequence","Random pattern","Geometric progression"],"D")]}},

{s:"mathematics",g:"11",key:"g11-mat-matrices",d:{strand:"1.0 Numbers and Algebra",substrand:"1.7 Matrices (I)",order:5,
notes:`## What is a matrix?
A **matrix** is a rectangular arrangement of numbers in **rows and columns**. Its **order** is rows × columns: a matrix with 2 rows and 3 columns is a **2 × 3** matrix. Matrices store data such as sales of items in shops or marks of learners.
## Addition and subtraction
Only for matrices of the **same order** – add/subtract corresponding elements.
(1 2 / 3 4) + (5 0 / 1 2) = (6 2 / 4 6)  [rows separated by /]
## Scalar multiplication
Multiply every element: 3 × (1 2 / 3 4) = (3 6 / 9 12).
## Matrix multiplication
AB is possible only if the **number of columns of A = number of rows of B**. An (m × n) times an (n × p) matrix gives an **(m × p)** matrix. Multiply **rows by columns**:
(1 2 / 3 4) × (5 / 6) = (1×5 + 2×6 / 3×5 + 4×6) = **(17 / 39)**
In general **AB ≠ BA**.
## Identity matrix
**I = (1 0 / 0 1)**; AI = IA = A.
## Determinant and inverse of a 2 × 2 matrix
For **A = (a b / c d)**:
- **Determinant |A| = ad − bc**
- **Inverse A⁻¹ = (1/|A|) × (d −b / −c a)** (swap a and d, change signs of b and c)
- If |A| = 0 the matrix is **singular** and has **no inverse**
Example: A = (3 2 / 1 1): |A| = 3 − 2 = 1; A⁻¹ = (1 −2 / −1 3).
## Solving simultaneous equations with matrices
3x + 2y = 12 and x + y = 5 → (3 2 / 1 1)(x / y) = (12 / 5) → (x / y) = A⁻¹(12 / 5) = (1×12 − 2×5 / −1×12 + 3×5) = **(2 / 3)** → **x = 2, y = 3**.`,
questions:[mcq("A matrix with 2 rows and 3 columns has order:",["2 × 3","3 × 2","6","5"],"A"),
mcq("Two matrices can be added only if they:",["Are identity matrices","Have the same order","Are both square","Have determinant 0"],"B"),
mcq("A (2 × 3) matrix multiplied by a (3 × 1) matrix gives a matrix of order:",["2 × 3","1 × 2","2 × 1","3 × 3"],"C"),
mcq("The determinant of (3 2 / 1 1) is:",["5","3","−1","1"],"D"),
mcq("A matrix with determinant 0 is called:",["Singular","Identity","Inverse","Square only"],"A"),
mcq("The identity matrix of order 2 is:",["(0 0 / 0 0)","(1 0 / 0 1)","(0 1 / 1 0)","(1 1 / 1 1)"],"B"),
mcq("(1 2 / 3 4) × (5 / 6) =",["(11 / 27)","(6 / 10)","(17 / 39)","(5 12 / 15 24)"],"C"),
mcq("Solving 3x + 2y = 12 and x + y = 5 gives:",["x = 3, y = 2","x = 4, y = 0","x = 1, y = 4","x = 2, y = 3"],"D")]}},

{s:"mathematics",g:"11",key:"g11-mat-errors",d:{strand:"2.0 Measurements and Geometry",substrand:"2.1 Approximation and Errors and 2.3 Commercial Arithmetic",order:6,
notes:`## Approximation and errors
- **Rounding** to decimal places or significant figures: 3.476 → 3.48 (2 d.p.); 0.004 562 → 0.0046 (2 s.f.)
- **Absolute error** = half the last unit of measurement: a length measured as 6.4 cm (to 0.1 cm) has absolute error **0.05 cm**; limits 6.35 ≤ L < 6.45
- **Relative error = absolute error ÷ measured value**: 0.05 ÷ 6.4 ≈ 0.0078
- **Percentage error = relative error × 100%** ≈ **0.78%**
- **Errors in sums and differences:** add the absolute errors
- **Errors in products and quotients:** use maximum and minimum values (e.g. area of a 6.4 cm by 3.2 cm rectangle: max = 6.45 × 3.25, min = 6.35 × 3.15)
## Simple interest
**I = PRT/100** (P – principal, R – rate % per year, T – years). KSh 20 000 at 8% for 3 years: I = **KSh 4 800**; amount = KSh 24 800.
## Compound interest
Interest is added to the principal each period: **A = P(1 + r/100)ⁿ**.
KSh 20 000 at 10% p.a. for 2 years: A = 20 000 × 1.1² = **KSh 24 200** (interest KSh 4 200).
If compounded **half-yearly**, use r/2 and 2n periods.
## Appreciation and depreciation
- **Appreciation** (increase in value, e.g. land): A = P(1 + r/100)ⁿ
- **Depreciation** (decrease, e.g. a car): **A = P(1 − r/100)ⁿ**. A KSh 1 000 000 car depreciating at 20% p.a. is worth 1 000 000 × 0.8² = **KSh 640 000** after 2 years.
## Hire purchase (HP)
Buying goods by paying a **deposit** and then **instalments**. HP price = deposit + total instalments; HP price − cash price = the extra charge (interest).
Example: cash price KSh 30 000; deposit KSh 6 000 and 12 instalments of KSh 2 500 → HP price = **KSh 36 000** (KSh 6 000 more).
## Commission
Payment to agents as a percentage of sales: 5% commission on sales of KSh 80 000 = **KSh 4 000** (often plus a basic salary).
## Income tax (PAYE)
Tax deducted from employees' pay by the employer and remitted to **KRA**; calculated in **bands (graduated rates)** on taxable income, minus **personal relief**. Other statutory deductions may apply.`,
questions:[mcq("3.476 rounded to 2 decimal places is:",["3.48","3.47","3.5","3.476"],"A"),
mcq("A length measured as 6.4 cm (to 0.1 cm) has an absolute error of:",["0.01 cm","0.05 cm","0.1 cm","0.5 cm"],"B"),
mcq("Simple interest on KSh 20 000 at 8% for 3 years is:",["KSh 6 000","KSh 24 800","KSh 4 800","KSh 1 600"],"C"),
mcq("KSh 20 000 at 10% compound interest for 2 years amounts to:",["KSh 24 000","KSh 22 000","KSh 4 200","KSh 24 200"],"D"),
mcq("The formula for depreciation is:",["A = P(1 − r/100)ⁿ","A = P(1 + r/100)ⁿ","A = PRT/100","A = P − r"],"A"),
mcq("A car worth KSh 1 000 000 depreciating at 20% p.a. is worth after 2 years:",["KSh 960 000","KSh 640 000","KSh 600 000","KSh 800 000"],"B"),
mcq("Deposit KSh 6 000 plus 12 instalments of KSh 2 500 gives a hire purchase price of:",["KSh 32 500","KSh 8 500","KSh 36 000","KSh 30 000"],"C"),
mcq("5% commission on sales of KSh 80 000 is:",["KSh 400","KSh 8 000","KSh 40 000","KSh 4 000"],"D")]}},

{s:"mathematics",g:"11",key:"g11-mat-circles",d:{strand:"2.0 Measurements and Geometry",substrand:"2.2 Angle Properties of a Circle and 2.4 Circles, Chords and Tangents",order:7,
notes:`## Parts of a circle
Centre, radius, diameter, **chord** (line joining two points on the circle), **arc**, **sector**, **segment**, **tangent** (touches the circle at one point), circumference.
## Angle properties
1. The **angle at the centre** is **twice** the angle at the circumference subtended by the same arc. (If the angle at the circumference is 40°, the angle at the centre is **80°**.)
2. **Angles in the same segment are equal.**
3. The **angle in a semicircle is 90°** (angle subtended by a diameter).
4. **Opposite angles of a cyclic quadrilateral add up to 180°**. (A cyclic quadrilateral has all four vertices on a circle.)
5. The **exterior angle of a cyclic quadrilateral equals the interior opposite angle**.
## Chords
- A **perpendicular from the centre to a chord bisects** the chord.
- **Equal chords are equidistant** from the centre.
- **Intersecting chords:** if chords AB and CD meet at X inside the circle, **AX × XB = CX × XD**.
Example: AX = 4, XB = 6, CX = 3 → XD = 24 ÷ 3 = **8**.
- Finding a chord length: radius 13 cm, distance from centre 5 cm → half chord = √(13² − 5²) = 12 → chord = **24 cm**.
## Tangents
- A tangent is **perpendicular to the radius** at the point of contact.
- **Two tangents from an external point are equal** in length.
- **Tangent length:** from a point 10 cm from the centre of a circle of radius 6 cm: √(10² − 6²) = **8 cm**.
- **Alternate segment theorem:** the angle between a tangent and a chord equals the angle in the alternate segment.
- **Tangent–secant:** PT² = PA × PB (T the point of contact, PAB a secant).
## Constructions
Tangent at a point on a circle; tangents from an external point; **inscribed circle** (bisect angles of a triangle) and **circumscribed circle** (perpendicular bisectors of sides).`,
questions:[mcq("The angle at the centre is ___ the angle at the circumference on the same arc:",["Twice","Half","Equal to","Three times"],"A"),
mcq("The angle in a semicircle is:",["60°","90°","180°","45°"],"B"),
mcq("Opposite angles of a cyclic quadrilateral add up to:",["90°","270°","180°","360°"],"C"),
mcq("A tangent meets the radius at the point of contact at:",["45°","180°","60°","90°"],"D"),
mcq("Two tangents drawn from an external point are:",["Equal in length","Parallel","Perpendicular","Always unequal"],"A"),
mcq("Chords AB and CD meet at X; AX = 4, XB = 6, CX = 3. XD =",["2","8","6","4.5"],"B"),
mcq("A circle of radius 13 cm has a chord 5 cm from the centre. The chord length is:",["18 cm","26 cm","24 cm","12 cm"],"C"),
mcq("From a point 10 cm from the centre of a circle of radius 6 cm, the tangent length is:",["4 cm","16 cm","11.7 cm","8 cm"],"D")]}},

{s:"mathematics",g:"11",key:"g11-mat-trig2",d:{strand:"2.0 Measurements and Geometry",substrand:"2.5 Trigonometry (II) and 2.6 Graphical Methods",order:8,
notes:`## Trigonometric ratios of any angle
Using the unit circle / CAST rule: in the **1st quadrant** all ratios are positive; **2nd** – **sine** positive; **3rd** – **tangent** positive; **4th** – **cosine** positive.
- sin(180° − θ) = sin θ → sin 150° = sin 30° = **0.5**
- cos(180° − θ) = −cos θ → cos 120° = −cos 60° = −0.5
## The sine rule
**a/sin A = b/sin B = c/sin C** – used when you know two angles and a side, or two sides and a non-included angle.
Example: A = 30°, B = 45°, a = 10 cm → b = 10 sin 45° ÷ sin 30° ≈ **14.1 cm**.
## The cosine rule
**a² = b² + c² − 2bc cos A** – used for two sides and the included angle, or three sides.
Example: b = 5, c = 7, A = 60° → a² = 25 + 49 − 70 × 0.5 = 39 → a ≈ **6.24**.
## Area of a triangle
**Area = ½ab sin C**. With a = 8, b = 6, C = 150°: ½ × 8 × 6 × 0.5 = **12 cm²**.
## Graphs of trigonometric functions
- **y = sin x** and **y = cos x** – waves between **−1 and 1**, period **360°**; **y = a sin x** has amplitude a
- **y = tan x** – period **180°**, undefined at 90°, 270°
Graphs are used to solve equations such as sin x = 0.5 (x = 30°, 150° for 0° ≤ x ≤ 360°).
## Graphical methods
- **Tables of values and graphs** of quadratic and cubic functions, e.g. y = x³ − 3x
- **Solving equations graphically:** the solutions of f(x) = 0 are the **x-intercepts**; f(x) = g(x) – where the two graphs **intersect**
- **Rate of change:** gradient of a **chord** gives the **average rate of change**; gradient of a **tangent** gives the rate at a point
- **Area under a curve:** estimated by the **trapezium rule** (strips) – e.g. distance from a velocity–time curve
- **Linear laws:** reduce relations like y = axⁿ to straight lines using logarithms (log y = n log x + log a) to find constants from experimental data`,
questions:[mcq("In the 2nd quadrant, which ratio is positive?",["Sine","Cosine","Tangent","All"],"A"),
mcq("sin 150° =",["−0.866","0.5","−0.5","0.866"],"B"),
mcq("The sine rule is:",["Area = ½ab sin C","sin² + cos² = 1 only","a/sin A = b/sin B = c/sin C","a² = b² + c² − 2bc cos A"],"C"),
mcq("The cosine rule is mainly used when given:",["Two angles and a side","Only angles","Only one side","Two sides and the included angle"],"D"),
mcq("The area of a triangle with a = 8, b = 6 and C = 150° is:",["12 cm²","24 cm²","48 cm²","20.8 cm²"],"A"),
mcq("The period of y = sin x is:",["720°","360°","180°","90°"],"B"),
mcq("The solutions of f(x) = 0 on a graph are where the graph:",["Has a maximum","Is steepest","Cuts the x-axis","Cuts the y-axis"],"C"),
mcq("The area under a curve can be estimated by the:",["Cosine rule","Sine rule","Quadratic formula","Trapezium rule"],"D")]}},

{s:"mathematics",g:"11",key:"g11-mat-prob2",d:{strand:"3.0 Statistics and Probability",substrand:"3.1 Permutations and Combinations and 3.2 Probability II",order:9,
notes:`## Factorial notation
**n! = n × (n − 1) × … × 2 × 1**; 5! = 120; **0! = 1**.
## Counting principle
If one task can be done in m ways and another in n ways, both can be done in **m × n** ways. A shirt (3 choices) and trousers (4 choices): **12** outfits.
## Permutations (order matters)
Arrangements of r items from n: **ⁿPᵣ = n!/(n − r)!**
- Arrange 3 of 5 learners in a line: ⁵P₃ = 5!/2! = **60**
- All letters of MATHS: 5! = **120**
- With repeated items divide by the factorials of repeats: arrangements of LETTER (T and E each twice): 6!/(2! 2!) = **180**
## Combinations (order does not matter)
Selections of r items from n: **ⁿCᵣ = n!/[r!(n − r)!]**
- Choose a committee of 3 from 7: ⁷C₃ = **35**
- ⁿCᵣ = ⁿCₙ₋ᵣ (choosing 3 to include = choosing 4 to leave out)
## Probability II
- **P(A) = favourable outcomes ÷ total outcomes**; 0 ≤ P ≤ 1; **P(A′) = 1 − P(A)**
- **Mutually exclusive:** P(A or B) = P(A) + P(B)
- **General addition law:** **P(A or B) = P(A) + P(B) − P(A and B)**
- **Independent events:** P(A and B) = P(A) × P(B)
- **Conditional probability:** **P(A | B) = P(A and B) ÷ P(B)** – probability of A given that B has happened
- **Without replacement**, the second probability changes
## Using combinations in probability
From 5 boys and 4 girls, choose 3 at random. P(all girls) = ⁴C₃ ÷ ⁹C₃ = 4 ÷ 84 = **1/21**.
## Tree diagrams
Multiply along branches, add the end results for "or". Probability a learner passes Maths is 0.7 and English 0.8 (independent): P(passes exactly one) = 0.7 × 0.2 + 0.3 × 0.8 = **0.38**.`,
questions:[mcq("5! equals:",["120","25","60","720"],"A"),
mcq("0! equals:",["10","1","0","Undefined"],"B"),
mcq("The number of ways to arrange 3 of 5 learners in a line is:",["15","125","60","10"],"C"),
mcq("The number of committees of 3 chosen from 7 people is:",["210","21","7","35"],"D"),
mcq("In permutations, order:",["Matters","Does not matter","Is random","Is ignored"],"A"),
mcq("P(A or B) for events that are not mutually exclusive is:",["1 − P(A)","P(A) + P(B) − P(A and B)","P(A) × P(B)","P(A) + P(B) + P(A and B)"],"B"),
mcq("Conditional probability P(A | B) =",["P(B) ÷ P(A)","P(A) + P(B)","P(A and B) ÷ P(B)","P(A) × P(B)"],"C"),
mcq("P(pass Maths) = 0.7, P(pass English) = 0.8 (independent). P(passes both) =",["1.5","0.38","0.06","0.56"],"D")]}},

{s:"mathematics",g:"11",key:"g11-mat-functions",d:{strand:"4.0 Calculus",substrand:"4.1 Functions",order:10,
notes:`## Relations and functions
- A **relation** links elements of one set (inputs) to another (outputs).
- A **function** is a relation in which **every input has exactly one output**. (One-to-one and many-to-one relations are functions; one-to-many is not.)
- **Vertical line test:** a graph is a function if no vertical line cuts it more than once.
## Function notation
**f(x) = 2x + 3** means "f of x". f(4) = 2(4) + 3 = **11**. Also written **f: x → 2x + 3**.
## Domain and range
- **Domain** – the set of allowed **input** values (x)
- **Range** – the set of resulting **output** values (f(x))
Examples:
- f(x) = 2x + 3 for domain {0, 1, 2} → range **{3, 5, 7}**
- f(x) = x² (all real x) → range **f(x) ≥ 0**
- f(x) = 1/(x − 2) → domain: all real x **except x = 2** (cannot divide by zero)
- f(x) = √(x − 1) → domain **x ≥ 1**
## Composite functions
**fg(x) = f(g(x))** – apply g first, then f.
If f(x) = 2x + 1 and g(x) = x²: fg(3) = f(9) = **19**; gf(3) = g(7) = **49**. In general fg ≠ gf.
## Inverse functions
**f⁻¹** reverses f. Method: write y = f(x), make x the subject, then swap x and y.
f(x) = 3x − 4 → y = 3x − 4 → x = (y + 4)/3 → **f⁻¹(x) = (x + 4)/3**. Check: f⁻¹(f(2)) = f⁻¹(2) = 2 ✔.
The graph of f⁻¹ is the **reflection** of f in the line **y = x**.
## Graphs of functions
Linear (straight line), quadratic (parabola), cubic, reciprocal (y = 1/x, a hyperbola with asymptotes), exponential (y = 2ˣ). Functions model real situations: cost of items, motion, population growth – and lead to **calculus** (rates of change: differentiation; area: integration) in later grades.`,
questions:[mcq("A function is a relation in which every input has:",["Exactly one output","Two outputs","No output","Many outputs"],"A"),
mcq("If f(x) = 2x + 3, then f(4) =",["8","11","10","14"],"B"),
mcq("The set of allowed input values is the:",["Codomain only","Gradient","Domain","Range"],"C"),
mcq("The range of f(x) = x² for all real x is:",["All real numbers","f(x) ≤ 0","f(x) > 1","f(x) ≥ 0"],"D"),
mcq("x = 2 is excluded from the domain of f(x) = 1/(x − 2) because:",["Division by zero is undefined","2 is even","The graph is a line","x must be negative"],"A"),
mcq("If f(x) = 2x + 1 and g(x) = x², then fg(3) =",["10","19","49","7"],"B"),
mcq("The inverse of f(x) = 3x − 4 is:",["(x − 4)/3","1/(3x − 4)","(x + 4)/3","3x + 4"],"C"),
mcq("The graph of f⁻¹ is a reflection of f in the line:",["y = 0","x = 0","y = −x","y = x"],"D")]}},
/* ===================== ENGLISH GRADE 11 ===================== */
{s:"english",g:"11",key:"g11-eng-listening",d:{strand:"1.0 Listening and Speaking",substrand:"Critical Listening, Debates, Interviews and Digital Etiquette",order:1,
notes:`## Critical listening
Listening to **evaluate** what is said: identify the speaker's **purpose**, main points and **evidence**; separate **fact** from **opinion**; notice **bias**, exaggeration and persuasive techniques (emotional appeals, repetition, slogans, "everyone is doing it"). Take brief notes and ask clarifying questions.
## Pronunciation and intonation
- **Stress shift** in word families: **PHO**tograph – pho**TO**grapher – photo**GRA**phic
- **Contrastive stress** changes meaning: "*I* didn't say he stole it" vs "I didn't say he *stole* it"
- **Intonation:** falling for statements and Wh-questions; rising for Yes/No questions, lists (rising on each item, falling on the last), and doubt
## Debates and discussions
- **Structure:** motion → proposers and opposers → chairperson/speaker → points of information → summary → vote
- **Skills:** strong arguments with evidence, **rebuttal** (answering the other side's points), clear voice, time keeping, respect – attack ideas, not people
- **Useful language:** "I beg to differ…", "With due respect…", "My first point is…", "In conclusion…"
## Interviews
- **Job / admission interviews:** research the organisation, dress appropriately, arrive early, greet politely, maintain eye contact, give clear answers with examples, ask a question at the end, thank the panel
- **Conducting an interview:** prepare open questions, listen actively, take notes, ask follow-up questions, get consent to record
## Digital etiquette (netiquette)
Communicating respectfully online:
- Think before you post; be polite and clear; avoid writing in ALL CAPITALS (shouting)
- Respect **privacy** – do not share others' photos or personal information without consent
- Avoid **cyberbullying**, hate speech and spreading **fake news** – verify sources
- Use proper greetings and closings in emails; reply promptly; use a clear subject line
- Protect your **digital footprint** – what you post can be seen by future employers
## Oral presentations
Plan an introduction, body and conclusion; use visual aids (slides) sparingly; vary voice; use gestures and eye contact; manage time; handle questions confidently.`,
questions:[mcq("Listening to evaluate a speaker's evidence and bias is:",["Critical listening","Passive listening","Casual hearing","Daydreaming"],"A"),
mcq("In the word 'photographer', the stress falls on:",["PHER","TO","PHO","GRA"],"B"),
mcq("Answering the other side's points in a debate is called:",["Summary","Applause","Rebuttal","Motion"],"C"),
mcq("Yes/No questions usually end with a:",["Falling intonation","Whisper","Pause only","Rising intonation"],"D"),
mcq("Writing an online message in ALL CAPITALS is seen as:",["Shouting","Polite","Formal","Correct grammar"],"A"),
mcq("Good digital etiquette includes:",["Spreading rumours","Verifying information before sharing","Sharing others' photos without consent","Cyberbullying"],"B"),
mcq("At the end of a job interview you should:",["Argue with the panel","Check your phone","Thank the panel","Leave without speaking"],"C"),
mcq("Everything you post online forms your:",["Bibliography","Résumé only","Password","Digital footprint"],"D")]}},

{s:"english",g:"11",key:"g11-eng-reading",d:{strand:"2.0 Reading",substrand:"Fluency, Extensive Reading, Critical Reading and Note-making",order:2,
notes:`## Reading fluency
Reading **accurately, at a good speed and with expression**. Practise by reading aloud, reading phrases rather than single words, and re-reading familiar texts. Fluency improves comprehension.
## Extensive reading
Reading widely for **pleasure and general knowledge** – novels, biographies, magazines, newspapers, quality websites – on themes such as **renewable energy and the environment, artificial intelligence, travel and nature, careers, culture, sports, health and safety, and budgeting**. Keep a **reading log** (title, author, summary, opinion).
## Intensive and critical reading
- Identify the **main idea** and supporting details
- **Infer** meaning not directly stated
- Identify the writer's **purpose** (inform, persuade, entertain, instruct), **tone** (serious, ironic, optimistic, critical) and **attitude**
- Evaluate **arguments and evidence**; spot **bias** and **propaganda**
- Respond to the text with your own reasoned opinion
## Reading non-print and digital texts
Interpret **charts, graphs, tables, infographics** and adverts; check the **reliability of online sources** (author, date, evidence, reputable website).
## Summary writing
Identify points asked for → leave out examples and repetitions → write in your own words → keep to the word limit → write in continuous prose or in points as instructed.
## Note-making
Use **headings and sub-headings**, key words, **abbreviations** and symbols (e.g. → leads to, ∴ therefore, e.g., i.e.), numbering and diagrams (mind maps). Notes should be brief, organised and in your own words.
## Vocabulary development
Work out meanings from context; learn **word formation** (prefixes, suffixes, roots: *bio-* life, *-logy* study of, *tele-* far); use **collocations** (make a decision, do homework, heavy rain); **idioms** (a blessing in disguise, break the ice); and topic vocabulary (renewable, sustainable, algorithm, budget, deficit).`,
questions:[mcq("Reading accurately, at a good speed and with expression is:",["Reading fluency","Skimming only","Note-making","Dictation"],"A"),
mcq("Reading widely for pleasure and general knowledge is:",["Scanning","Extensive reading","Intensive reading","Proofreading"],"B"),
mcq("The writer's attitude shown through word choice is the:",["Setting","Index","Tone","Plot"],"C"),
mcq("When checking an online source you should look at the:",["Colour of the website only","Number of adverts","Font size","Author, date and evidence"],"D"),
mcq("In note-making, the symbol ∴ means:",["Therefore","Because","Leads to","Equals"],"A"),
mcq("The prefix 'tele-' means:",["Study of","Far","Life","Small"],"B"),
mcq("Which is a correct collocation?",["Take homework","Make homework","Make a decision","Do a decision"],"C"),
mcq("In a summary you should leave out:",["Main points","Your own words","The word limit","Examples and repetitions"],"D")]}},

{s:"english",g:"11",key:"g11-eng-grammar",d:{strand:"3.0 Grammar in Use",substrand:"Tenses and Aspect, Conditionals, Modals, Reported Speech and Phrasal Verbs",order:3,
notes:`## Tense and aspect
- **Present simple** – habits and facts: *She studies every evening.*
- **Present continuous** – actions happening now: *She is studying.*
- **Present perfect** – past actions linked to now: *She has studied for two hours.* (with *since/for/already/yet*)
- **Past simple** – completed actions: *She studied yesterday.*
- **Past continuous** – actions in progress in the past: *She was studying when I called.*
- **Past perfect** – the earlier of two past actions: *She had studied before the exam started.*
- **Future forms:** *will* (decisions, predictions), *going to* (plans, evidence), present continuous (arrangements)
## Conditionals
- **Zero** (facts): If you heat ice, it **melts**.
- **First** (real future): If it **rains**, we **will stay** indoors.
- **Second** (unreal present/future): If I **were** the principal, I **would build** a library.
- **Third** (unreal past): If she **had revised**, she **would have passed**.
- **Unless** = if not: *Unless you hurry, you will miss the bus.*
## Modal verbs
**can/could** (ability, permission), **may/might** (possibility, permission), **must** (obligation, certainty), **should/ought to** (advice), **will/would**, **need not/needn't** (no necessity), **mustn't** (prohibition).
*You mustn't use phones in the exam.* (not allowed) vs *You needn't bring a calculator.* (not necessary)
## Reported (indirect) speech
"I **am** tired," she said. → She said (that) she **was** tired.
Changes: tenses move back (am → was, will → would, have done → had done), pronouns change, time/place words change (**today → that day, tomorrow → the next day, here → there, now → then**).
- Questions: "Where **do you live**?" he asked. → He asked where **I lived**. ("Are you ready?" → He asked **if/whether** I was ready.)
- Commands: "Sit down," the teacher said. → The teacher **told us to sit** down.
## Phrasal verbs
Verb + particle with a new meaning: **give up** (stop), **look after** (care for), **put off** (postpone), **turn down** (reject), **carry out** (perform), **run out of** (have no more), **come across** (find by chance), **look up** (search for information).
## Concord (subject–verb agreement)
*Each of the learners **has** a book. Neither the teacher nor the learners **were** late. Mathematics **is** my best subject. The news **is** good.*`,
questions:[mcq("'She had studied before the exam started' uses the:",["Past perfect","Present perfect","Past continuous","Future perfect"],"A"),
mcq("'If I were the principal, I would build a library' is a:",["Zero conditional","Second conditional","First conditional","Third conditional"],"B"),
mcq("Complete: If she had revised, she ___ passed.",["would","has","would have","will have"],"C"),
mcq("Which modal shows that something is not allowed?",["needn't","could","might","mustn't"],"D"),
mcq("Report: \"I will come tomorrow,\" he said.",["He said he would come the next day.","He said he will come tomorrow.","He said I would come tomorrow.","He says he would come."],"A"),
mcq("'Put off the meeting' means:",["Attend the meeting","Postpone the meeting","Cancel forever","Start the meeting"],"B"),
mcq("Choose the correct verb: Each of the learners ___ a book.",["are having","were having","has","have"],"C"),
mcq("'Unless you hurry' means:",["If you hurry","Because you hurry","Although you hurry","If you do not hurry"],"D")]}},

{s:"english",g:"11",key:"g11-eng-writing",d:{strand:"4.0 Writing",substrand:"Reports, Speeches, Articles, Argumentative Essays and Budgets",order:4,
notes:`## Reports
A formal document presenting findings on an issue.
**Structure:** **title**, **terms of reference** (who asked for the report and why), **procedure/method** (how information was gathered), **findings**, **conclusions**, **recommendations**, name, signature and date. Use formal, objective language, headings and numbered points.
## Speeches
Begin by **acknowledging the audience** (protocol: "The Principal, teachers, fellow learners…"), introduce the topic, give points with examples, use rhetorical questions and repetition for effect, conclude with a call to action, and **thank the audience**.
## Articles (newspaper/magazine/blog)
Catchy **headline**, **byline** (writer's name), engaging introduction, paragraphs with sub-headings, facts and quotes, a strong conclusion. Suit the language to the readers.
## Argumentative essays
Take a clear **stand** on an issue (e.g. "Artificial intelligence should be used in schools"):
1. Introduction with a **thesis statement**
2. Body paragraphs – each with one argument, evidence and explanation
3. **Counterargument and rebuttal**
4. Conclusion restating the position
Use linking words: *firstly, furthermore, moreover, however, on the other hand, consequently, therefore, in conclusion*.
## Other functional writing
- **Curriculum vitae (CV)** and **application/cover letters**
- **Emails** – clear subject line, greeting, short paragraphs, polite closing
- **Minutes**, **memos**, **notices**, **posters** and **brochures** (e.g. for travel and nature)
- **Budgets** – a personal or event budget listing **income** and **expenditure** items with amounts, totals and the balance (surplus or deficit); clear table layout
## The writing process
**Plan** (brainstorm, outline) → **draft** → **revise** (content, organisation) → **edit** (grammar, spelling, punctuation) → **publish**.
## Mechanics
Correct capitalisation, punctuation (commas in lists and after introductory phrases, apostrophes, colons before lists, semicolons joining related sentences), paragraphing and spelling.`,
questions:[mcq("The part of a report that explains who asked for it and why is the:",["Terms of reference","Findings","Recommendations","Procedure"],"A"),
mcq("A speech should begin by:",["Reading the minutes","Acknowledging the audience (protocol)","Thanking the audience only","Giving the conclusion"],"B"),
mcq("The writer's name under a newspaper headline is the:",["Masthead","Footnote","Byline","Caption"],"C"),
mcq("The sentence stating your position in an argumentative essay is the:",["Topic list","Byline","Salutation","Thesis statement"],"D"),
mcq("Presenting and answering the opposing view is:",["Counterargument and rebuttal","Summary","Introduction","Byline"],"A"),
mcq("A budget lists:",["Only dates","Income and expenditure","Only income","Only names"],"B"),
mcq("Correcting grammar and spelling is the stage of:",["Brainstorming","Publishing","Editing","Planning"],"C"),
mcq("Which linking word introduces a contrast?",["Furthermore","Moreover","Consequently","However"],"D")]}},

/* ===================== KISWAHILI GREDI 11 ===================== */
{s:"kiswahili",g:"11",key:"g11-kis-kusikiliza",d:{strand:"1.0 Kusikiliza na Kuzungumza",substrand:"Matamshi Bora, Kusikiliza kwa Kuhakiki na Mjadala",order:1,
notes:`## Matamshi bora
Sauti zinazotatiza katika Gredi 11: **/chw/, /shw/, /jw/, /njw/**
- **/chw/** – ki**chw**a, ku**chw**a (jua kutua)
- **/shw/** – **shw**ari (utulivu), ku**shw**a
- **/jw/** – ku**jw**a (kuja + -wa)
- **/njw/** – ugo**njw**a, mgo**njw**a
Tunga na kutamka **vitanza ndimi** vyenye sauti hizi, k.m. *Mgonjwa mwenye kichwa kizito alipata shwari*.
## Ufahamu wa kusikiliza: matini elezi
Matini elezi hutoa maelezo/maarifa kuhusu jambo (k.m. mazungumzo kuhusu usalama kazini). Sikiliza ili kutambua **ujumbe**, **hoja kuu**, na **fani** (mbinu za lugha, msamiati maalum).
## Kusikiliza kwa kuhakiki
Kusikiliza kwa makini huku ukichambua: kutofautisha **ukweli** na **maoni**, kutambua **upendeleo**, kupima ushahidi na kutathmini lugha ya kushawishi. Hutumika katika **miktadha rasmi** (mikutano, hotuba) na **isiyo rasmi** (soga, mazungumzo ya marafiki).
## Mjadala
Majadiliano rasmi kuhusu **hoja** (k.m. *Teknolojia imeleta madhara zaidi kuliko manufaa*):
- **Mwenyekiti/spika**, **watetezi** (wanaounga mkono), **wapinzani**, **katibu**, waamuzi
- Taratibu: kusalimia hadhira, kujitambulisha, kutoa hoja zenye ushahidi, **kupinga hoja** za upande mwingine kwa adabu, kuzingatia muda, kuhitimisha
- Lugha: *Mheshimiwa Spika…, Naomba kutofautiana na…, Hoja yangu ya kwanza ni…*
## Adabu katika mazungumzo
Tumia **lugha ya heshima**, subiri zamu, usimkatize mzungumzaji, tumia **viziada lugha** (ishara, sura, kiimbo) ipasavyo.
## Mada za Gredi 11
Maadili katika kujipatia **mapato**, **kutatua migogoro**, **usalama kazini**, **dhuluma za kijinsia**, **afya ya akili**, teknolojia na mazingira.`,
questions:[mcq("Neno lenye sauti /njw/ ni:",["Ugonjwa","Kichwa","Shwari","Kujua"],"A"),
mcq("Neno 'shwari' lina maana ya:",["Haraka","Utulivu","Ugonjwa","Kichwa"],"B"),
mcq("Matini inayotoa maelezo au maarifa kuhusu jambo ni:",["Kitendawili","Methali","Matini elezi","Shairi"],"C"),
mcq("Kutofautisha ukweli na maoni ni sehemu ya:",["Kusoma kwa sauti","Kuandika insha","Kuimba","Kusikiliza kwa kuhakiki"],"D"),
mcq("Katika mjadala, wanaounga mkono hoja huitwa:",["Watetezi","Wapinzani","Waamuzi","Katibu"],"A"),
mcq("Kiongozi wa mjadala huitwa:",["Hadhira","Mwenyekiti/Spika","Mpinzani","Mtetezi"],"B"),
mcq("Ishara, sura na kiimbo katika mazungumzo ni:",["Ngeli","Vihisishi","Viziada lugha","Vivumishi"],"C")]}},

{s:"kiswahili",g:"11",key:"g11-kis-kusoma",d:{strand:"2.0 Kusoma",substrand:"Ufahamu, Ufupisho, Kusoma kwa Kina na Kusoma kwa Mapana",order:2,
notes:`## Kusoma kwa ufahamu
Soma kifungu kwa makini; tambua **wazo kuu**, **hoja**, **msimamo wa mwandishi**, **toni** na **dhamira**. Jibu maswali ya moja kwa moja na ya **kufikiri** (kukisia, kutoa maoni). Tumia maneno yako mwenyewe.
## Ufupisho
1. Soma kifungu na swali
2. Teua **hoja kuu** zinazohitajika tu
3. Acha mifano, takwimu zisizohitajika, marudio na tamathali
4. Andika kwa **maneno yako** na kwa **idadi ya maneno** iliyotolewa
5. Andika rasimu kisha nakala safi
## Kusoma kwa kina
Uchambuzi wa kina wa matini fupi: hadithi fupi, makala, ripoti – fani (lugha, wahusika, muundo) na maudhui.
## Kusoma kwa mapana
Kusoma vitabu, magazeti, majarida na matini za kidijitali kwa ajili ya maarifa na burudani. Andika **kumbukumbu ya usomaji** (kichwa, mwandishi, muhtasari, maoni).
## Msamiati
- **Msamiati wa mada:** mapato (mshahara, ujira, faida, rushwa), mazingira (uchafuzi, uhifadhi, nishati jadidifu), afya (afya ya akili, msongo wa mawazo, ushauri nasaha), teknolojia (tarakilishi, mtandao, akili bandia)
- **Visawe na vinyume**; **maneno ya maana zaidi ya moja**; **istilahi**
- Kutumia **kamusi** kupata maana, matamshi na aina ya neno
## Mbinu za kusoma
**Kudondoa** (kupata wazo la jumla), **kutafuta habari mahususi**, **kubashiri** kitakachofuata, **kuuliza maswali** wakati wa kusoma, **kufupisha** baada ya kusoma.`,
questions:[mcq("Katika ufupisho, unapaswa kuacha:",["Hoja kuu","Maneno yako","Idadi ya maneno","Mifano na marudio"],"D"),
mcq("Hisia au mtazamo wa mwandishi katika kifungu ni:",["Toni","Mandhari","Ngeli","Kiimbo cha sauti"],"A"),
mcq("Kusoma vitabu na magazeti mengi kwa maarifa na burudani ni:",["Ufupisho","Kusoma kwa mapana","Kusoma kwa kina","Kuhariri"],"B"),
mcq("Kusoma haraka ili kupata wazo la jumla ni:",["Kuhariri","Kunakili","Kudondoa","Kubashiri"],"C"),
mcq("Nishati inayotokana na jua na upepo huitwa:",["Nishati ya makaa","Petroli","Gesi ya kupikia pekee","Nishati jadidifu"],"D"),
mcq("Kitabu chenye maana na matamshi ya maneno ni:",["Kamusi","Diwani","Riwaya","Shajara"],"A"),
mcq("Msongo wa mawazo unahusiana na mada ya:",["Usafiri","Afya ya akili","Uchumi wa kilimo","Michezo"],"B")]}},

{s:"kiswahili",g:"11",key:"g11-kis-kuandika",d:{strand:"3.0 Kuandika",substrand:"Hotuba, Ripoti, Kumbukumbu, Barua Rasmi na Insha za Kubuni",order:3,
notes:`## Hotuba
Maneno yanayotolewa mbele ya hadhira. **Muundo:** salamu kulingana na **itifaki** (k.m. *Mgeni wa heshima, Mwalimu Mkuu, walimu, wanafunzi wenzangu…*), utangulizi wa mada, hoja zenye mifano, hitimisho na **shukrani**. Tumia lugha ya kushawishi, maswali ya balagha na takriri.
## Ripoti
Taarifa rasmi kuhusu uchunguzi au tukio. **Sehemu:** **kichwa**, **utangulizi/madhumuni** (aliyeagiza ripoti na sababu), **utaratibu** (jinsi taarifa ilivyokusanywa), **matokeo**, **mapendekezo**, jina, sahihi na tarehe. Lugha rasmi na ya kweli.
## Kumbukumbu za mkutano
Kichwa (jina la kikundi, tarehe, mahali, saa), **waliohudhuria**, **waliotuma udhuru**, **wasiohudhuria**, **waalikwa**, **ajenda**, **kumbukumbu** (KUMB 1/2027: Kufungua mkutano…), **mengineyo**, **kufunga mkutano**, sahihi ya **mwenyekiti** na **katibu**.
## Barua rasmi
Anwani ya mwandishi, tarehe, anwani ya mpokeaji, mtajo (*Kwa Mkurugenzi*), **KUH:** (kichwa), utangulizi, kiini, hitimisho, *Wako mwaminifu*, sahihi na jina. Aina: barua ya **kuomba kazi**, ya **malalamishi**, ya **kuomba msaada**.
## Wasifu-kazi (CV)
Maelezo binafsi, elimu, ujuzi, uzoefu wa kazi, mambo unayopenda, **warejelewa**.
## Insha za kubuni
- **Insha ya masimulizi** – kisa chenye mwanzo, mgogoro, kilele na suluhisho
- **Insha ya mdokezo** – kuanzia au kumalizia kwa maneno uliyopewa
- **Insha ya methali** – kisa kinachothibitisha maana ya methali (k.m. *Mchelea mwana kulia hulia yeye*)
- **Insha ya mjadala/kubishana** – kutetea au kupinga hoja
Tumia **msamiati teule**, **methali na nahau**, **tamathali za usemi**, aya zilizopangwa vyema na hijai sahihi.
## Kuhariri
Sahihisha makosa ya **sarufi, tahajia na viakifishi**, na uhakikishe mtiririko wa mawazo.`,
questions:[mcq("Salamu za hotuba kulingana na vyeo vya hadhira huitwa:",["Kumbukumbu","Ufupisho","Itifaki","Ajenda"],"C"),
mcq("Sehemu ya ripoti inayoeleza jinsi taarifa ilivyokusanywa ni:",["Matokeo","Mapendekezo","Sahihi","Utaratibu"],"D"),
mcq("Katika kumbukumbu, waliotuma sababu ya kutohudhuria ni:",["Waliotuma udhuru","Waalikwa","Waliohudhuria","Katibu"],"A"),
mcq("Kumbukumbu za mkutano hutiwa sahihi na mwenyekiti na:",["Kila mwanachama","Katibu","Mweka hazina pekee","Mgeni"],"B"),
mcq("Barua rasmi huishia kwa:",["Ni mimi mpendwa","Kwaheri","Wako mwaminifu","Rafiki yako"],"C"),
mcq("Insha inayothibitisha maana ya methali ni insha ya:",["Masimulizi tu","Ripoti","Barua","Methali"],"D"),
mcq("Watu wanaoweza kuthibitisha sifa zako katika CV ni:",["Warejelewa","Waalikwa","Wapinzani","Watetezi"],"A")]}},

{s:"kiswahili",g:"11",key:"g11-kis-sarufi",d:{strand:"4.0 Matumizi ya Lugha",substrand:"Mnyambuliko, Usemi Halisi na Usemi wa Taarifa, Uchanganuzi na Sajili",order:4,
notes:`## Mnyambuliko wa vitenzi (kauli zaidi)
- **Kutenda:** pika
- **Kutendea:** pikia
- **Kutendwa:** pikwa
- **Kutendewa:** pikiwa
- **Kutendesha/kutendeza:** pikisha (kumfanya mtu apike)
- **Kutendeshwa:** pikishwa
- **Kutendeka:** pikika (inawezekana kupikwa)
- **Kutendana:** pigana, pendana
- **Kutendata/kutendama:** kamata, simama (hali ya kushikilia)
- **Kutendua:** funga → **fungua**; vaa → **vua** (kinyume cha kitendo)
- **Kutendeana:** pigiana
## Usemi halisi na usemi wa taarifa
- **Usemi halisi** – maneno halisi ya msemaji ndani ya **alama za kunukuu**: *"Nitakuja kesho," Juma alisema.*
- **Usemi wa taarifa (wa kuripoti)** – kueleza yaliyosemwa bila alama za kunukuu: *Juma alisema kwamba **angekuja siku iliyofuata**.*
Mabadiliko: viwakilishi (mimi → yeye), nyakati (-ta- → -nge-; -na- → -li-), wakati (*kesho → siku iliyofuata, leo → siku hiyo, hapa → pale*).
## Aina za sentensi na uchanganuzi
- **Sahili, ambatano, changamano**
- **Vishazi:** huru na tegemezi (vya kivumishi, vya kielezi)
- Uchanganuzi kwa **jedwali**, **matawi (mchoro wa mti)** na **mishale**: S → KN + KT; KN → N + V; KT → T + N/E
*Mwanafunzi hodari alisoma kitabu kipya.* KN: Mwanafunzi (N) hodari (V); KT: alisoma (T) kitabu kipya (N + V).
## Viambishi
- **Viambishi awali:** nafsi (ni-, u-, a-), ngeli, wakati (-li-, -na-, -ta-, -me-), kirejeshi, mtendwa
- **Viambishi tamati:** kiishio (-a, -e), kauli (-ia, -wa, -ika)
*A-li-ye-m-pik-i-a*: a (nafsi), li (wakati), ye (kirejeshi), m (mtendwa), pik (mzizi), i (kauli ya kutendea), a (kiishio).
## Isimujamii: sajili
**Sajili** ni mtindo wa lugha unaotumika katika muktadha maalum:
- **Sajili ya hospitalini** – msamiati wa matibabu, lugha ya upole
- **Sajili ya sokoni** – lugha ya kushawishi, kupunguza bei, kuchanganya ndimi
- **Sajili ya mahakamani** – lugha rasmi, istilahi za sheria
- **Sajili ya kidini**, **ya michezo**, **ya bungeni**, **ya mitandaoni**`,
questions:[mcq("Kauli ya 'pikisha' ni:",["Kutendana","Kutendesha","Kutendea","Kutendwa"],"B"),
mcq("Kinyume cha kitendo 'funga' ni 'fungua'. Hii ni kauli ya:",["Kutendana","Kutendesha","Kutendua","Kutendeka"],"C"),
mcq("'Pendana' ni kauli ya:",["Kutendewa","Kutendeka","Kutendua","Kutendana"],"D"),
mcq("Maneno halisi ya msemaji ndani ya alama za kunukuu ni:",["Usemi halisi","Usemi wa taarifa","Ufupisho","Kumbukumbu"],"A"),
mcq("Katika usemi wa taarifa, 'kesho' hubadilika kuwa:",["Kesho kutwa","Siku iliyofuata","Jana","Leo"],"B"),
mcq("Katika 'alimpikia', kiambishi '-li-' kinaonyesha:",["Mtendwa","Kirejeshi","Wakati uliopita","Nafsi"],"C"),
mcq("Mtindo wa lugha unaotumika katika muktadha maalum ni:",["Ngeli","Methali","Kiimbo","Sajili"],"D"),
mcq("Lugha ya kushawishi na kupunguza bei hupatikana katika sajili ya:",["Sokoni","Mahakamani","Hospitalini","Kidini"],"A")]}},

/* ===================== CSL GRADE 11 ===================== */
{s:"csl",g:"11",key:"g11-csl-civic",d:{strand:"1.0 Citizenship",substrand:"1.1 Civic Dialogue and 1.2 Advocacy in the Community",order:1,
notes:`## Civic dialogue
**Civic dialogue** is respectful, open discussion among citizens and leaders about **public issues** to understand different views and find solutions together (e.g. water shortages, insecurity, youth unemployment).
**Principles:** respect, active listening, inclusiveness (all groups – youth, women, persons with disabilities), honesty, openness to other views, focus on issues not persons, commitment to solutions.
**Platforms:** barazas, public participation forums (county budget meetings), town halls, school councils, radio talk shows, social media (used responsibly).
**Steps:** identify the issue → invite stakeholders → set ground rules → share views → find common ground → agree on actions → follow up.
**Public participation** is a constitutional requirement in Kenya – citizens have a right to take part in decisions on laws, budgets and projects.
## Advocacy in the community
**Advocacy** is speaking up or acting to **influence decisions** and bring change on behalf of oneself or others, especially vulnerable groups.
**Issues for advocacy:** child rights, girls' education, environmental conservation, drug abuse, gender-based violence, access to clean water, rights of persons with disabilities.
**Advocacy strategies:**
- **Awareness campaigns** – posters, drama, songs, walks, social media
- **Petitions** to leaders and institutions
- **Lobbying** – meeting decision-makers directly
- **Media engagement** – radio, TV, newspapers
- **Partnerships/coalitions** with organisations
- Peaceful demonstrations (within the law)
**Advocacy plan:** identify the problem → research facts → set SMART objectives → identify the target audience and allies → choose the message and strategies → act → monitor and evaluate.
**Ethics:** be truthful, respect the law and others' rights, protect the privacy of the people you represent, remain peaceful.`,
questions:[mcq("Respectful discussion among citizens and leaders about public issues is:",["Violence","Civic dialogue","Gossip","Propaganda"],"B"),
mcq("Which is a principle of civic dialogue?",["Excluding youth","Dishonesty","Active listening","Insulting others"],"C"),
mcq("Taking part in county budget meetings is an example of:",["Lobbying only","Advertising","Litigation","Public participation"],"D"),
mcq("Speaking up to influence decisions on behalf of vulnerable groups is:",["Advocacy","Bribery","Arbitration","Taxation"],"A"),
mcq("Meeting decision-makers directly to influence them is:",["Voting","Lobbying","Petitioning","Fundraising"],"B"),
mcq("A written request signed by many people to a leader is a:",["Receipt","Report card","Petition","Minute"],"C"),
mcq("Advocacy should always be:",["Violent","Secretive","Illegal","Truthful and peaceful"],"D")]}},

{s:"csl",g:"11",key:"g11-csl-leadership",d:{strand:"1.0 Citizenship",substrand:"1.3 Leadership Development and 1.4 Intercultural Competence",order:2,
notes:`## Leadership development
Leadership skills can be **learnt and improved** through practice, mentorship, training and reflection.
**Leadership skills:** communication, decision-making, problem-solving, **delegation**, time management, teamwork, **emotional intelligence**, conflict management, vision setting, motivating others.
**Ways to develop leadership:** taking up roles (class representative, club officials, captain), volunteering in community projects, mentorship by role models, reading about great leaders, leadership training/camps, reflecting on feedback.
**Ethical leadership** – leaders act with **integrity**, accountability, transparency, fairness and **servant leadership**; Chapter Six of the Constitution (Leadership and Integrity) and the **national values** guide leaders in Kenya.
**Youth leadership:** youth can lead in school, church/mosque, community groups and county youth forums; Kenya's Constitution recognises the role of youth.
## Intercultural competence
The ability to **communicate and work effectively** with people of different cultures.
**Components:** **knowledge** of other cultures, **attitudes** (respect, openness, curiosity, empathy), **skills** (listening, adapting, interpreting, managing misunderstanding).
**Benefits:** national unity and cohesion, peaceful coexistence, better teamwork, tourism and trade, global citizenship and employability.
**Barriers:** **stereotypes**, prejudice, **ethnocentrism**, negative ethnicity, language barriers, misinformation, discrimination.
**Promoting intercultural competence:** cultural days and exchange programmes, learning other languages (Kiswahili unites Kenyans), inter-school and inter-community activities, respectful use of social media, celebrating national holidays together, inclusive school policies.`,
questions:[mcq("Giving tasks to others to share work is called:",["Delegation","Dictatorship","Bribery","Ethnocentrism"],"A"),
mcq("Understanding and managing your own and others' emotions is:",["Stereotyping","Emotional intelligence","Lobbying","Advocacy"],"B"),
mcq("Which chapter of the Constitution of Kenya deals with leadership and integrity?",["Chapter Eleven","Chapter Four","Chapter Six","Chapter Two"],"C"),
mcq("The ability to work effectively with people of different cultures is:",["Ethnocentrism","Negative ethnicity","Prejudice","Intercultural competence"],"D"),
mcq("A fixed, generalised belief about a group is a:",["Stereotype","Value","Tradition","Dialogue"],"A"),
mcq("Which activity promotes intercultural competence?",["Isolation","Cultural exchange programmes","Hate speech","Discrimination"],"B"),
mcq("A leader who puts others' needs first practises:",["Laissez-faire leadership","Corruption","Servant leadership","Autocratic leadership"],"C")]}},

{s:"csl",g:"11",key:"g11-csl-lifeskills",d:{strand:"2.0 Life Skills Education",substrand:"2.1 Nurturing Empathy, 2.2 Negotiation Skills and 2.3 Building Consensus",order:3,
notes:`## Empathy
**Empathy** is the ability to **understand and share another person's feelings** – "putting yourself in their shoes". It differs from **sympathy** (feeling pity for someone).
**Ways to nurture empathy:** active listening without judging, observing body language, asking how others feel, imagining their situation, volunteering with vulnerable groups (children's homes, elderly, persons with disabilities), reading stories about other people's lives.
**Benefits:** better relationships, less bullying and conflict, kindness and teamwork, support for people facing difficulties (including mental health challenges).
## Negotiation skills
**Negotiation** is discussion between parties to reach an **agreement** acceptable to all.
**Steps:** prepare (know your needs and the other side's) → open discussion → explore options → bargain and compromise → agree → put the agreement in writing → follow up.
**Approaches:** **win–win** (both sides benefit – best), win–lose, lose–lose.
**Skills:** active listening, clear communication, assertiveness (not aggression), patience, problem-solving, controlling emotions, using "I" statements.
**Uses:** settling disputes, buying and selling, group projects, salary discussions, family decisions.
## Building consensus
**Consensus** is a decision that **everyone in a group can support**, even if it is not each person's first choice.
**Process:** define the issue → share information → hear all views → discuss options → modify proposals to address concerns → test for agreement → decide and act.
**Tips:** a fair **facilitator**, ground rules, respect for minority views, focus on common goals, patience.
**Advantages:** commitment and unity, better decisions, fewer conflicts. **Challenges:** takes time, difficult in large groups.`,
questions:[mcq("Understanding and sharing another person's feelings is:",["Sympathy","Apathy","Pity","Empathy"],"D"),
mcq("Feeling pity for someone is:",["Sympathy","Empathy","Negotiation","Consensus"],"A"),
mcq("Discussion between parties to reach an agreement is:",["Voting","Negotiation","Gossip","Litigation"],"B"),
mcq("The best negotiation outcome is usually:",["Lose–lose","No agreement","Win–win","Win–lose"],"C"),
mcq("Expressing your views firmly but respectfully is being:",["Aggressive","Passive","Rude","Assertive"],"D"),
mcq("A decision that everyone in a group can support is:",["Consensus","A majority vote only","A dictatorship","A boycott"],"A"),
mcq("The person who guides a group discussion fairly is the:",["Spectator","Facilitator","Opponent","Defendant"],"B")]}},

{s:"csl",g:"11",key:"g11-csl-research",d:{strand:"3.0 Action Research / 4.0 Social Entrepreneurship",substrand:"3.1 Problem Identification, 3.2 Implementation and Reflection; 4.1–4.3 Social Enterprise Development, Promotion and Management",order:4,
notes:`## Action research – problem identification
1. **Observe** the community and consult people (interviews, questionnaires, focus groups)
2. **List** problems and **prioritise** them (urgency, number affected, feasibility)
3. Write a clear **problem statement**
4. Set **SMART objectives** and research questions
5. Review existing information (literature)
## Implementation and reflection
- Prepare a **work plan** (activities, responsibilities, timeline, budget, resources)
- **Collect data** ethically (informed consent, confidentiality)
- **Implement** the intervention (e.g. a hand-washing campaign, a tree nursery)
- **Monitor** progress and **evaluate** results against objectives
- **Reflect:** What worked? What did not? Why? What did I learn? What next? (reflective journals, group discussions)
- **Report and share** findings with the community
## Social enterprise development
A **social enterprise** uses business methods to solve social or environmental problems; profits are reinvested in the mission.
**Steps:** identify a need → generate ideas → **feasibility study** (market, cost, skills, legal) → business plan → mobilise resources → register (where needed) → start.
Examples: recycling plastics into products, affordable sanitary pads, community water kiosks, solar lighting, school feeding gardens.
## Social enterprise promotion (marketing)
**Marketing mix (4 Ps):** **Product** (quality, packaging), **Price** (affordable yet sustainable), **Place** (distribution, location), **Promotion** (social media, posters, word of mouth, events, partnerships). Tell the **impact story** – customers like supporting good causes. Branding: name, logo, slogan.
## Social enterprise management
- **Financial management:** budgets, record keeping (sales, expenses, cash book), separating personal and business money, pricing to cover costs
- **Human resources:** roles, teamwork, volunteers, motivation
- **Operations:** stock control, quality, customer service
- **Measuring impact:** number of people served, environmental benefit
- **Sustainability:** reinvest profits, diversify income, partnerships
- **Accountability:** transparency to members, donors and the community`,
questions:[mcq("Ranking community problems by urgency and feasibility is:",["Branding","Pricing","Prioritising","Monitoring"],"C"),
mcq("Thinking about what worked and what did not after a project is:",["Advertising","Fundraising","Registration","Reflection"],"D"),
mcq("Getting people's permission to collect information from them is:",["Informed consent","Plagiarism","Branding","Lobbying"],"A"),
mcq("A study to find out if a business idea is workable is a:",["Petition","Feasibility study","Final report","Receipt"],"B"),
mcq("The 4 Ps of marketing are Product, Price, Place and:",["People","Plan","Promotion","Profit"],"C"),
mcq("A social enterprise mainly aims to:",["Only make the owner rich","Avoid customers","Pollute","Solve a social or environmental problem"],"D"),
mcq("Keeping records of sales and expenses is part of:",["Financial management","Branding only","Advocacy","Dialogue"],"A")]}},
/* ===================== MATHEMATICS GRADE 11 (extra) ===================== */
{s:"mathematics",g:"11",key:"g11-mat-differentiation",d:{strand:"4.0 Calculus",substrand:"4.2 Introduction to Differentiation",order:11,
notes:`## Gradient of a curve
The gradient of a straight line is constant, but the gradient of a curve **changes** from point to point. The gradient at a point is the gradient of the **tangent** at that point.
## Limits
As a chord PQ on a curve gets shorter (Q → P), its gradient approaches the gradient of the tangent at P. For y = x² at x = 3: gradient of chord from x = 3 to x = 3 + h is [(3 + h)² − 9]/h = 6 + h → as h → 0, gradient → **6**.
## The derivative
The **derivative dy/dx** (or f′(x)) gives the gradient function.
**Rule:** if **y = axⁿ**, then **dy/dx = naxⁿ⁻¹**
- y = x² → dy/dx = 2x
- y = 5x³ → dy/dx = 15x²
- y = 7x → dy/dx = 7
- y = 4 (constant) → dy/dx = **0**
- Differentiate term by term: y = 3x² − 4x + 1 → **dy/dx = 6x − 4**
## Tangents and normals
- **Gradient of the tangent** at x = a is the value of dy/dx at a
- Equation of the tangent: y − y₁ = m(x − x₁)
- The **normal** is perpendicular to the tangent: **m(normal) = −1/m(tangent)**
Example: y = x² at (3, 9): m = 6 → tangent y − 9 = 6(x − 3) → **y = 6x − 9**; normal gradient = −1/6.
## Stationary (turning) points
At a turning point **dy/dx = 0**. y = x² − 4x + 1 → 2x − 4 = 0 → x = 2, y = −3 → turning point **(2, −3)** (a minimum, since the parabola opens upwards).
## Kinematics
If displacement **s** is a function of time t:
- **Velocity v = ds/dt**
- **Acceleration a = dv/dt**
Example: s = 5t² + 2t → v = 10t + 2 → at t = 3 s, v = **32 m/s**; a = **10 m/s²**.`,
questions:[mcq("If y = x², dy/dx =",["2x","x","2","x³/3"],"A"),
mcq("If y = 5x³, dy/dx =",["3x²","15x²","5x²","15x³"],"B"),
mcq("The derivative of a constant is:",["The constant","x","0","1"],"C"),
mcq("If y = 3x² − 4x + 1, dy/dx =",["3x − 4","6x + 1","6x² − 4","6x − 4"],"D"),
mcq("At a turning point, dy/dx =",["0","1","−1","Undefined always"],"A"),
mcq("The gradient of y = x² at x = 3 is:",["2","6","9","3"],"B"),
mcq("If a tangent has gradient 6, the normal has gradient:",["−6","1/6","−1/6","6"],"C"),
mcq("If s = 5t² + 2t, the velocity at t = 3 s is:",["47 m/s","30 m/s","17 m/s","32 m/s"],"D")]}},

/* ===================== BIOLOGY GRADE 11 ===================== */
{s:"biology",g:"11",key:"g11-bio-classification",d:{strand:"1.0 Cell Biology and Biodiversity",substrand:"Classification of Organisms and Cell Division",order:1,
notes:`## Classification
Grouping organisms according to **similarities** in structure and other features. **Taxonomy** is the science of naming and classifying.
**Taxonomic units (largest to smallest):** **Kingdom → Phylum (Division in plants) → Class → Order → Family → Genus → Species**. (Memory aid: *King Philip Came Over For Good Soup*.)
A **species** is a group of organisms that can **interbreed and produce fertile offspring**.
## Binomial nomenclature
Introduced by **Carolus Linnaeus**: each organism has two names – **Genus** (capital letter) and **species** (small letter), **italicised** when printed or **underlined separately** when handwritten: *Homo sapiens* (human), *Zea mays* (maize), *Felis domesticus* (cat).
## The five kingdoms
1. **Monera** – prokaryotes (no true nucleus), e.g. bacteria
2. **Protoctista** – simple eukaryotes, e.g. *Amoeba*, *Paramecium*, algae
3. **Fungi** – no chlorophyll, cell walls of chitin, feed by absorption, e.g. mushrooms, yeast, *Rhizopus*
4. **Plantae** – multicellular, chlorophyll, cellulose cell walls
5. **Animalia** – multicellular, no cell walls, heterotrophic
**Plant groups:** mosses (Bryophyta), ferns (Pteridophyta), conifers (gymnosperms – naked seeds in cones), flowering plants (angiosperms – **monocots** and **dicots**).
**Animal groups:** arthropods (jointed legs – insects, spiders, crustaceans), chordates (fish, amphibians, reptiles, birds, mammals), molluscs, annelids.
**Dichotomous key** – identifies organisms using pairs of contrasting statements.
## Cell division
- **Mitosis** – produces **two identical daughter cells** with the **same number of chromosomes** (diploid, 2n) as the parent; for **growth, repair and asexual reproduction**. Stages: **prophase, metaphase, anaphase, telophase** (interphase before).
- **Meiosis** – produces **four daughter cells** with **half** the chromosome number (haploid, n); forms **gametes** (sperm, ova, pollen); introduces **variation** (crossing over). Occurs in testes, ovaries, anthers and ovules.
Humans have **46 chromosomes** (23 pairs) in body cells and **23** in gametes.`,
questions:[mcq("The correct order of taxonomic units from largest is:",["Kingdom, phylum, class, order, family, genus, species","Species, genus, family, order, class, phylum, kingdom","Kingdom, class, phylum, family, order, species, genus","Phylum, kingdom, class, order, genus, family, species"],"A"),
mcq("Binomial nomenclature was introduced by:",["Robert Hooke","Carolus Linnaeus","Charles Darwin","Gregor Mendel"],"B"),
mcq("In the name Zea mays, 'Zea' is the:",["Family","Kingdom","Genus","Species"],"C"),
mcq("Bacteria belong to the kingdom:",["Protoctista","Fungi","Plantae","Monera"],"D"),
mcq("Fungi have cell walls made of:",["Chitin","Cellulose","Starch","Protein only"],"A"),
mcq("Mitosis produces:",["One cell","Two identical daughter cells","Four haploid cells","Gametes only"],"B"),
mcq("Meiosis is important because it:",["Forms identical cells","Stops growth","Forms gametes and causes variation","Repairs wounds"],"C"),
mcq("Human gametes contain how many chromosomes?",["46","92","12","23"],"D")]}},

{s:"biology",g:"11",key:"g11-bio-ecology",d:{strand:"1.0 Cell Biology and Biodiversity",substrand:"Ecology",order:2,
notes:`## Key terms
- **Ecology** – study of relationships between organisms and their environment
- **Habitat** – the place where an organism lives
- **Population** – organisms of the same species in an area
- **Community** – all populations living in an area
- **Ecosystem** – a community interacting with its non-living environment
- **Niche** – the role of an organism in its ecosystem
- **Biosphere** – all parts of the Earth where life exists
## Factors in an ecosystem
- **Abiotic (non-living):** light, temperature, water, humidity, wind, soil (pH, salinity), topography
- **Biotic (living):** producers, consumers, decomposers, predators, parasites, competitors
## Feeding relationships
- **Food chain:** grass → grasshopper → frog → snake → hawk
- **Food web:** interlinked food chains
- **Trophic levels:** producers → primary consumers (herbivores) → secondary consumers → tertiary consumers; **decomposers** (bacteria, fungi) recycle nutrients
- Only about **10%** of energy passes to the next level; the rest is lost as heat in respiration – so food chains are short
- **Ecological pyramids:** of numbers, biomass and energy
## Interactions
**Predation**, **competition** (intra- and inter-specific), **parasitism** (one benefits, host harmed – ticks, tapeworms), **mutualism/symbiosis** (both benefit – *Rhizobium* in legume nodules, lichens), **commensalism** (one benefits, other unaffected).
## Nutrient cycles
- **Carbon cycle:** photosynthesis removes CO₂; respiration, decomposition and burning fuels release it
- **Nitrogen cycle:** nitrogen fixation (*Rhizobium*, lightning), nitrification (nitrifying bacteria), denitrification, absorption by plants
## Population estimation
- **Quadrat method** – for plants and slow-moving organisms
- **Capture–recapture** – for mobile animals: **N = (number marked first × number caught second) ÷ number marked in second catch**. 50 marked, 40 caught later of which 10 marked → N = **200**
## Human impact
Pollution (air, water, soil, plastics), deforestation, overgrazing, **climate change**, loss of **biodiversity**; conservation through protected areas, tree planting, recycling and laws (NEMA, KWS).`,
questions:[mcq("All organisms of the same species living in an area form a:",["Population","Community","Ecosystem","Biosphere"],"A"),
mcq("Which is an abiotic factor?",["Decomposers","Temperature","Predators","Parasites"],"B"),
mcq("In grass → grasshopper → frog → snake, the frog is a:",["Primary consumer","Decomposer","Secondary consumer","Producer"],"C"),
mcq("About how much energy passes from one trophic level to the next?",["50%","90%","100%","10%"],"D"),
mcq("Rhizobium in legume root nodules is an example of:",["Mutualism","Parasitism","Predation","Competition"],"A"),
mcq("Ticks feeding on cattle show:",["Decomposition","Parasitism","Mutualism","Commensalism"],"B"),
mcq("50 animals were marked; later 40 were caught of which 10 were marked. The population is:",["400","90","200","100"],"C"),
mcq("The method used to estimate plant populations is the:",["Capture–recapture","Census of birds","Pitfall only","Quadrat method"],"D")]}},

{s:"biology",g:"11",key:"g11-bio-plantrepro",d:{strand:"2.0 Plant Anatomy and Physiology",substrand:"Reproduction, Growth and Development, and Excretion in Plants",order:3,
notes:`## Asexual reproduction in plants
One parent; offspring identical. Methods: **cuttings** (cassava, sugarcane), **grafting/budding** (avocado, citrus), **layering**, **tubers** (Irish potato), **bulbs** (onion), **suckers** (banana), **runners/stolons** (strawberry), **tissue culture**.
## Sexual reproduction in flowering plants
**Parts of a flower:**
- **Sepals** (calyx) – protect the bud
- **Petals** (corolla) – attract insects
- **Stamen** (male) – **anther** (makes pollen) and filament
- **Carpel/pistil** (female) – **stigma** (receives pollen), **style**, **ovary** (contains ovules)
**Pollination** – transfer of pollen from anther to stigma:
- **Self-pollination** (same flower/plant) and **cross-pollination** (different plants – more variation)
- **Insect-pollinated flowers:** large, coloured, scented, nectar, sticky pollen
- **Wind-pollinated flowers:** small, dull, no scent, feathery stigmas hanging out, light smooth pollen in large amounts (maize, grasses)
**Fertilisation:** a pollen tube grows down the style to the ovule; **double fertilisation** – one male nucleus fuses with the egg (→ **zygote → embryo**), another with the polar nuclei (→ **endosperm**).
**After fertilisation:** ovule → **seed**; ovary → **fruit**; integuments → seed coat (testa).
**Fruit and seed dispersal:** wind (light, winged or hairy fruits and seeds), animals (hooks, fleshy fruits), water (coconut – fibrous), self/explosive (pods of beans).
## Growth and development
- **Germination** needs water, oxygen and warmth; **epigeal** (cotyledons above ground – bean) and **hypogeal** (below – maize)
- **Primary growth** (length) at **apical meristems**; **secondary growth** (girth) by **cambium** – forms **annual rings**
- **Growth hormones:** auxins (cell elongation, phototropism, rooting), gibberellins (stem elongation, breaking dormancy), cytokinins (cell division), abscisic acid (dormancy, stomatal closure), ethylene (ripening)
- **Tropisms:** phototropism (light), geotropism (gravity), hydrotropism (water), thigmotropism (touch)
## Excretion in plants
Plants produce few wastes and excrete them by **diffusion** through stomata and lenticels (CO₂, O₂, water vapour), storing them in leaves that fall, bark and vacuoles. Useful plant waste products: **tannins** (leather), **gums**, **latex/rubber**, **alkaloids** (quinine, caffeine, nicotine), **resins**.`,
questions:[mcq("The part of the flower that produces pollen is the:",["Anther","Stigma","Ovary","Sepal"],"A"),
mcq("The part that receives pollen is the:",["Petal","Stigma","Anther","Filament"],"B"),
mcq("Wind-pollinated flowers usually have:",["Sticky heavy pollen","Strong scent","Feathery stigmas and light pollen","Bright petals and nectar"],"C"),
mcq("After fertilisation, the ovary develops into the:",["Seed","Embryo","Endosperm","Fruit"],"D"),
mcq("After fertilisation, the ovule develops into the:",["Seed","Fruit","Petal","Stamen"],"A"),
mcq("Bananas reproduce asexually by:",["Spores","Suckers","Runners","Bulbs"],"B"),
mcq("Growth of a plant towards light is:",["Hydrotropism","Thigmotropism","Phototropism","Geotropism"],"C"),
mcq("Quinine and caffeine are plant excretory products called:",["Tannins","Gums","Resins","Alkaloids"],"D")]}},

{s:"biology",g:"11",key:"g11-bio-animalrepro",d:{strand:"3.0 Animal Anatomy and Physiology",substrand:"Reproduction, Growth and Development in Animals",order:4,
notes:`## Asexual reproduction in animals
**Binary fission** (*Amoeba*), **budding** (*Hydra*), **fragmentation** and **regeneration** (flatworms).
## Human male reproductive system
- **Testes** – produce **sperm** and the hormone **testosterone**; held in the **scrotum** (cooler temperature)
- **Epididymis** – stores sperm; **sperm duct (vas deferens)** – carries sperm
- **Seminal vesicles, prostate gland** – produce fluid that nourishes sperm (forms **semen**)
- **Urethra** and penis
## Human female reproductive system
- **Ovaries** – produce **ova (eggs)** and hormones **oestrogen** and **progesterone**
- **Oviduct (fallopian tube)** – site of **fertilisation**
- **Uterus** – where the embryo **implants** and develops
- **Cervix** and vagina
## Menstrual cycle (about 28 days)
- **Days 1–5:** menstruation – the uterine lining breaks down
- **FSH** (pituitary) stimulates a follicle to develop; the follicle makes **oestrogen**, which repairs the uterine lining
- **Ovulation** (about **day 14**) triggered by **LH**
- The **corpus luteum** produces **progesterone**, which maintains the uterine lining
- If no fertilisation, progesterone falls and menstruation begins again
## Fertilisation and pregnancy
Sperm fuses with the ovum in the oviduct → **zygote** → divides into an embryo → **implants** in the uterus. The **placenta** allows exchange of food, oxygen and wastes between mother and foetus **without mixing blood**, produces hormones and acts as a partial barrier; the **umbilical cord** connects foetus and placenta; the **amnion** and amniotic fluid protect the foetus. Pregnancy lasts about **40 weeks (9 months)**.
**Antenatal care:** balanced diet, clinic visits, avoiding alcohol, smoking and drugs.
## Reproductive health
**STIs** (gonorrhoea, syphilis, HIV) – prevention through **abstinence**, faithfulness and responsible behaviour; seek early treatment. Avoid early pregnancy.
## Growth and development in animals
- **Growth** – permanent increase in size; measured by height/mass; shows an **S-shaped (sigmoid) growth curve**
- **Metamorphosis** in insects:
  - **Complete** – egg → **larva** → **pupa** → adult (butterfly, housefly)
  - **Incomplete** – egg → **nymph** → adult (grasshopper, cockroach); growth by **moulting (ecdysis)**
- Hormones: **growth hormone** (pituitary), **thyroxine** (thyroid); in insects **ecdysone** (moulting) and **juvenile hormone**`,
questions:[mcq("Sperm are produced in the:",["Testes","Prostate gland","Urethra","Epididymis only"],"A"),
mcq("Fertilisation in humans normally takes place in the:",["Cervix","Oviduct (fallopian tube)","Uterus","Ovary"],"B"),
mcq("Ovulation in a 28-day cycle occurs about day:",["5","28","14","1"],"C"),
mcq("The hormone that maintains the uterine lining is:",["FSH","Testosterone","Adrenaline","Progesterone"],"D"),
mcq("The organ that allows exchange between mother and foetus is the:",["Placenta","Amnion","Ovary","Cervix"],"A"),
mcq("Complete metamorphosis includes the stages egg, larva, ___ and adult:",["Embryo","Pupa","Nymph","Zygote"],"B"),
mcq("The grasshopper shows:",["No growth","Binary fission","Incomplete metamorphosis","Complete metamorphosis"],"C"),
mcq("Amoeba reproduces asexually by:",["Budding","Spores","Sexual reproduction only","Binary fission"],"D")]}},

{s:"biology",g:"11",key:"g11-bio-excretion",d:{strand:"3.0 Animal Anatomy and Physiology",substrand:"Excretion and Homeostasis",order:5,
notes:`## Excretion
The removal of **metabolic waste** products from the body.
- **Lungs** – carbon dioxide and water vapour
- **Kidneys** – urea, excess salts and water (urine)
- **Skin** – sweat (water, salts, small amounts of urea)
- **Liver** – forms **urea** from excess amino acids (**deamination**) and breaks down old red blood cells (bile pigments)
## The human urinary system
Kidneys → **ureters** → **bladder** → **urethra**.
## The nephron (kidney tubule)
1. **Ultrafiltration** – high pressure in the **glomerulus** forces water, glucose, salts and urea into **Bowman's capsule** (blood cells and proteins stay in the blood)
2. **Selective reabsorption** – in the **proximal convoluted tubule**, all **glucose**, amino acids and much water and salts return to the blood
3. **Loop of Henle** – helps reabsorb water by creating a salt concentration in the medulla
4. **Distal tubule and collecting duct** – water reabsorption controlled by **ADH**
Urine = water, urea, excess salts.
## Homeostasis
Maintaining a **constant internal environment** (temperature, blood sugar, water and salt levels) using **negative feedback**.
**Osmoregulation (water balance):** when the body lacks water, the hypothalamus detects it and the **pituitary** releases **ADH (antidiuretic hormone)** → kidney tubules reabsorb more water → **small amount of concentrated urine**. Too much water → less ADH → large volume of dilute urine.
**Blood sugar:** high glucose → pancreas releases **insulin** → glucose changed to **glycogen** in the liver. Low glucose → **glucagon** → glycogen changed to glucose. Failure of insulin control leads to **diabetes mellitus**.
**Temperature regulation (normal about 37 °C):**
- **Too hot:** sweating, **vasodilation** (skin arterioles widen – more heat lost), hairs lie flat
- **Too cold:** shivering, **vasoconstriction**, hairs stand (goose bumps), less sweating, increased metabolism
## Kidney health
Drink enough water; limit salt; avoid misuse of painkillers; manage blood pressure and diabetes. Kidney failure is treated by **dialysis** or a **transplant**.`,
questions:[mcq("Urea is formed in the:",["Liver","Kidney","Lungs","Skin"],"A"),
mcq("Ultrafiltration takes place in the:",["Collecting duct only","Glomerulus/Bowman's capsule","Bladder","Ureter"],"B"),
mcq("All glucose is normally reabsorbed in the:",["Urethra","Glomerulus","Proximal convoluted tubule","Bladder"],"C"),
mcq("The hormone that increases water reabsorption in the kidneys is:",["Insulin","Glucagon","Adrenaline","ADH"],"D"),
mcq("Maintaining a constant internal environment is called:",["Homeostasis","Excretion","Digestion","Respiration"],"A"),
mcq("When blood sugar is high, the pancreas releases:",["Thyroxine","Insulin","Glucagon","ADH"],"B"),
mcq("Widening of skin arterioles when hot is:",["Shivering","Deamination","Vasodilation","Vasoconstriction"],"C"),
mcq("The tube that carries urine from the kidney to the bladder is the:",["Urethra","Oviduct","Vas deferens","Ureter"],"D")]}},

/* ===================== CHEMISTRY GRADE 11 ===================== */
{s:"chemistry",g:"11",key:"g11-che-mole",d:{strand:"Physical Chemistry",substrand:"The Mole",order:1,
notes:`## The mole
A **mole** is the amount of substance containing **6.02 × 10²³** particles (the **Avogadro constant, L**).
**Molar mass** – the mass of one mole in grams = relative atomic/formula mass in g. Na = 23 g/mol; H₂O = 2 + 16 = **18 g/mol**; CaCO₃ = 40 + 12 + 48 = **100 g/mol**.
## Key formulae
- **Moles = mass ÷ molar mass** → 9 g of water = 9/18 = **0.5 mol**
- **Number of particles = moles × 6.02 × 10²³** → 0.5 mol = 3.01 × 10²³ molecules
- **Gas volume:** 1 mole of any gas occupies **22.4 dm³ at s.t.p.** (0 °C, 1 atm) or **24 dm³ at r.t.p.** (room temperature)
- **Concentration (molarity) = moles ÷ volume in dm³** (mol/dm³ or M); 0.2 mol in 500 cm³ = 0.4 M
## Empirical and molecular formula
- **Empirical formula** – simplest whole-number ratio of atoms. A compound with 40% C, 6.7% H, 53.3% O: C 40/12 = 3.33; H 6.7/1 = 6.7; O 53.3/16 = 3.33 → ratio 1 : 2 : 1 → **CH₂O**
- **Molecular formula** – actual number of atoms = (empirical formula)ₙ. If molar mass is 180: (CH₂O = 30) → n = 6 → **C₆H₁₂O₆**
## Reacting masses
Use the balanced equation. CaCO₃ → CaO + CO₂: 100 g CaCO₃ gives 56 g CaO. So 25 g CaCO₃ gives **14 g** CaO and 0.25 mol CO₂ (= 6 dm³ at r.t.p.).
## Volumetric analysis (titration)
Find the concentration of a solution by reacting it with a **standard solution** of known concentration using a burette, pipette and indicator.
NaOH + HCl → NaCl + H₂O (1 : 1). 25 cm³ of NaOH needed 20 cm³ of 0.1 M HCl → moles HCl = 0.002 → NaOH = 0.002 mol in 25 cm³ → **0.08 M**.
## Percentage composition
% of element = (mass of element in formula ÷ molar mass) × 100. % of C in CO₂ = 12/44 × 100 = **27.3%**.`,
questions:[mcq("One mole contains how many particles?",["6.02 × 10²³","22.4","1 000","3.01 × 10²³"],"A"),
mcq("The molar mass of water (H = 1, O = 16) is:",["10 g/mol","18 g/mol","17 g/mol","16 g/mol"],"B"),
mcq("How many moles are in 9 g of water?",["9 mol","0.25 mol","0.5 mol","2 mol"],"C"),
mcq("The molar volume of a gas at s.t.p. is:",["24 dm³","1 dm³","6.02 dm³","22.4 dm³"],"D"),
mcq("0.2 mol of solute in 500 cm³ of solution has a concentration of:",["0.4 M","0.1 M","0.2 M","1 M"],"A"),
mcq("The simplest whole-number ratio of atoms in a compound is the:",["Ionic equation","Empirical formula","Molecular formula","Structural formula"],"B"),
mcq("A compound with empirical formula CH₂O and molar mass 180 has molecular formula:",["CH₂O","C₂H₄O₂","C₆H₁₂O₆","C₃H₆O₃"],"C"),
mcq("25 cm³ of NaOH reacts with 20 cm³ of 0.1 M HCl. The NaOH concentration is:",["0.1 M","0.125 M","0.02 M","0.08 M"],"D")]}},

{s:"chemistry",g:"11",key:"g11-che-gaslaws",d:{strand:"Physical Chemistry",substrand:"Gas Laws",order:2,
notes:`## Kinetic theory of gases
Gas particles move **randomly and rapidly**, collide with each other and the container walls (causing **pressure**); spaces between particles are large; higher temperature means faster particles.
## Units
Pressure: atm, mmHg, Pa/kPa (**1 atm = 760 mmHg = 101.3 kPa**). Temperature must be in **kelvin**: **K = °C + 273**.
## Boyle's law
At **constant temperature**, the volume of a fixed mass of gas is **inversely proportional** to its pressure: **P₁V₁ = P₂V₂**.
Example: 200 cm³ at 100 kPa compressed to 400 kPa → V₂ = 100 × 200 ÷ 400 = **50 cm³**.
## Charles's law
At **constant pressure**, volume is **directly proportional** to absolute temperature: **V₁/T₁ = V₂/T₂**.
Example: 300 cm³ at 27 °C (300 K) heated to 127 °C (400 K) → V₂ = 300 × 400/300 = **400 cm³**.
## Pressure law
At constant volume, P₁/T₁ = P₂/T₂ (why aerosol cans can explode when heated).
## Combined gas law
**P₁V₁/T₁ = P₂V₂/T₂** – used to convert gas volumes to **s.t.p.** (273 K, 101.3 kPa/760 mmHg).
## Graham's law of diffusion
The rate of diffusion of a gas is **inversely proportional to the square root of its density (or molar mass)**: **R₁/R₂ = √(M₂/M₁)**.
Hydrogen (M = 2) diffuses √(32/2) = **4 times faster** than oxygen (M = 32). Ammonia (17) diffuses faster than hydrogen chloride (36.5) – the white ring of NH₄Cl forms **nearer the HCl end**.
## Gay-Lussac's law of combining volumes
Gases react in **simple whole-number volume ratios** (at the same temperature and pressure): H₂ + Cl₂ → 2HCl (1 : 1 : 2).
## Applications
Tyre pressure changes with temperature, breathing (lungs change volume), syringes, hot-air balloons, gas cylinders, deep-sea diving.`,
questions:[mcq("Boyle's law applies at constant:",["Temperature","Pressure","Volume","Density"],"A"),
mcq("Boyle's law is written as:",["R₁/R₂ = √(M₂/M₁)","P₁V₁ = P₂V₂","V₁/T₁ = V₂/T₂","P₁/T₁ = P₂/T₂"],"B"),
mcq("200 cm³ of gas at 100 kPa is compressed to 400 kPa. The new volume is:",["100 cm³","400 cm³","50 cm³","800 cm³"],"C"),
mcq("27 °C in kelvin is:",["246 K","27 K","273 K","300 K"],"D"),
mcq("300 cm³ of gas at 300 K is heated to 400 K at constant pressure. The new volume is:",["400 cm³","225 cm³","300 cm³","700 cm³"],"A"),
mcq("Hydrogen (M = 2) diffuses faster than oxygen (M = 32) by a factor of:",["8","4","16","2"],"B"),
mcq("1 atmosphere equals:",["273 mmHg","22.4 mmHg","760 mmHg","100 mmHg"],"C"),
mcq("Gas pressure is caused by:",["Particles being still","Liquids evaporating","Heat only","Particles colliding with the container walls"],"D")]}},

{s:"chemistry",g:"11",key:"g11-che-rates",d:{strand:"Physical Chemistry",substrand:"Rates of Reaction and Chemical Equilibrium",order:3,
notes:`## Rate of reaction
How fast reactants are used up or products formed: **rate = change in amount ÷ time**. Measured by gas volume collected, mass loss, colour change or precipitate formation (e.g. sodium thiosulphate + HCl – time for a cross to disappear).
## Collision theory
Particles must **collide** with enough energy – at least the **activation energy (Eₐ)** – and the correct orientation.
## Factors affecting rate
- **Concentration/pressure** ↑ → more frequent collisions
- **Temperature** ↑ → particles move faster, more collisions with energy ≥ Eₐ (a 10 °C rise often roughly doubles the rate)
- **Surface area** ↑ (powder) → more exposed particles
- **Catalyst** – provides an alternative path with **lower activation energy**; not used up (e.g. MnO₂ in decomposition of H₂O₂; **iron** in the Haber process; **vanadium(V) oxide** in the Contact process; enzymes in living things)
- **Light** – photosynthesis, photographic film, reaction of H₂ and Cl₂
**Rate curves:** steep at first, then level off as reactants are used up.
## Reversible reactions and equilibrium
A **reversible reaction** goes both ways (⇌). In a **closed system**, **dynamic equilibrium** is reached when the **forward and backward rates are equal** and concentrations stay constant.
Examples: N₂ + 3H₂ ⇌ 2NH₃ (ΔH negative); hydrated copper(II) sulphate ⇌ anhydrous (blue ⇌ white); 2CrO₄²⁻ (yellow) + 2H⁺ ⇌ Cr₂O₇²⁻ (orange) + H₂O.
## Le Chatelier's principle
When a change is made to a system at equilibrium, the position of equilibrium **shifts to oppose the change**.
- **Concentration:** adding a reactant shifts equilibrium to the **right** (more products)
- **Pressure:** increasing pressure favours the side with **fewer gas molecules** (Haber: 4 → 2, so high pressure gives more NH₃)
- **Temperature:** increasing temperature favours the **endothermic** direction (for the exothermic Haber reaction, high temperature gives **less** NH₃)
- **Catalyst:** **does not shift** the equilibrium; it only helps reach it faster
**Haber process conditions:** about **450 °C**, **200 atm**, iron catalyst – a compromise between yield and rate.`,
questions:[mcq("The minimum energy needed for a reaction is the:",["Activation energy","Kinetic energy","Lattice energy","Bond length"],"A"),
mcq("Increasing temperature increases rate mainly because particles:",["Lose mass","Move faster and collide with more energy","Become larger","Stop moving"],"B"),
mcq("A catalyst works by:",["Being used up","Shifting equilibrium","Lowering the activation energy","Raising the temperature"],"C"),
mcq("The catalyst used in the Haber process is:",["Platinum only","Manganese(IV) oxide","Vanadium(V) oxide","Iron"],"D"),
mcq("At dynamic equilibrium:",["Forward and backward rates are equal","The reaction stops completely","Only products remain","Only reactants remain"],"A"),
mcq("For N₂ + 3H₂ ⇌ 2NH₃, increasing pressure:",["Stops the reaction","Increases the yield of NH₃","Decreases the yield of NH₃","Has no effect"],"B"),
mcq("Adding a catalyst to a system at equilibrium:",["Shifts it to the left","Removes products","Does not shift the equilibrium","Shifts it to the right"],"C"),
mcq("Le Chatelier's principle says a system at equilibrium:",["Ignores changes","Always makes more products","Becomes irreversible","Shifts to oppose a change"],"D")]}},

{s:"chemistry",g:"11",key:"g11-che-gases",d:{strand:"Inorganic Chemistry",substrand:"Non-metals and their Compounds (Gases): Nitrogen, Ammonia, Sulphur and Chlorine",order:4,
notes:`## Nitrogen
About **78%** of air; obtained by **fractional distillation of liquid air**. Fairly **unreactive** (strong triple bond N≡N). Used in fertilisers (ammonia), food packaging (inert), liquid nitrogen for freezing.
## Ammonia (NH₃)
- **Laboratory preparation:** heat an ammonium salt with an alkali: **2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃**; dried with **calcium oxide** (not H₂SO₄ or CaCl₂); collected by **upward delivery** (less dense than air)
- **Properties:** colourless, **pungent** smell, **very soluble** in water (fountain experiment), forms an **alkaline** solution (turns red litmus **blue**); forms **white fumes** of NH₄Cl with HCl gas
- **Industrial preparation – Haber process:** N₂ + 3H₂ ⇌ 2NH₃ (iron catalyst, 450 °C, 200 atm)
- **Uses:** fertilisers (ammonium nitrate, ammonium sulphate, urea), nitric acid (Ostwald process), cleaning agents, refrigerant
## Sulphur and its compounds
- **Sulphur** – yellow non-metal; occurs naturally near volcanoes; extracted by the **Frasch process**
- **Sulphur dioxide (SO₂)** – choking gas; turns acidified **potassium dichromate** from **orange to green**; a **bleaching** and reducing agent; causes **acid rain**
- **Sulphuric acid** – made by the **Contact process**: S → SO₂ → **SO₃** (V₂O₅ catalyst, about 450 °C) → dissolved in concentrated acid to form oleum, then diluted. Concentrated H₂SO₄ is a **dehydrating agent** (turns sugar black) and drying agent. Uses: fertilisers, batteries, detergents, paints.
## Chlorine (Cl₂)
- **Preparation:** oxidising concentrated HCl with MnO₂ or KMnO₄; industrially by **electrolysis of brine**
- **Properties:** **greenish-yellow**, choking, poisonous gas, denser than air; **bleaches** damp litmus (first turns it red); a strong **oxidising agent**; displaces bromine and iodine from their salts
- **Uses:** **water treatment** (kills germs), bleach, PVC plastics, disinfectants, HCl manufacture
## Environmental effects
SO₂ and nitrogen oxides cause **acid rain** (damage to plants, buildings, lakes); chlorine compounds (CFCs) damage the **ozone layer**; excess nitrate fertilisers cause **eutrophication** of lakes.`,
questions:[mcq("About what percentage of air is nitrogen?",["78%","21%","1%","50%"],"A"),
mcq("Ammonia is dried using:",["Water","Calcium oxide","Concentrated sulphuric acid","Calcium chloride"],"B"),
mcq("Ammonia is collected by upward delivery because it is:",["Insoluble","Coloured","Less dense than air","Denser than air"],"C"),
mcq("Ammonia and hydrogen chloride react to form white fumes of:",["Ammonium nitrate","Sodium chloride","Urea","Ammonium chloride"],"D"),
mcq("Sulphur dioxide turns acidified potassium dichromate from:",["Orange to green","Green to orange","Blue to white","Colourless to pink"],"A"),
mcq("Sulphuric acid is manufactured by the:",["Ostwald process","Contact process","Haber process","Frasch process"],"B"),
mcq("Chlorine is used in water treatment because it:",["Makes water hard","Increases pH to 14","Kills germs","Adds colour"],"C"),
mcq("Acid rain is mainly caused by:",["Nitrogen gas","Oxygen","Water vapour","Sulphur dioxide and nitrogen oxides"],"D")]}},

{s:"chemistry",g:"11",key:"g11-che-salts2",d:{strand:"Inorganic Chemistry",substrand:"Salts II",order:5,
notes:`## Solubility of salts
- **All** sodium, potassium and ammonium salts are **soluble**
- **All nitrates** are soluble
- **Chlorides** are soluble **except** silver chloride (AgCl) and lead(II) chloride (soluble in hot water)
- **Sulphates** are soluble **except** barium sulphate, lead(II) sulphate (calcium sulphate slightly soluble)
- **Carbonates** are **insoluble except** sodium, potassium and ammonium carbonates
## Preparation of salts
- **Soluble salts:** acid + metal / base / carbonate (excess solid, filter, evaporate and crystallise); acid + alkali by **titration** (for Na, K, NH₄ salts)
- **Insoluble salts:** **precipitation** (double decomposition) – mix two soluble salts: Pb(NO₃)₂ + 2KI → **PbI₂** (yellow ppt) + 2KNO₃; then filter, wash, dry
- **Direct combination (synthesis):** 2Fe + 3Cl₂ → 2FeCl₃
## Action of heat on salts
- **Carbonates:** most decompose to oxide + CO₂ (CuCO₃ → CuO + CO₂ – green to black); sodium and potassium carbonates do **not** decompose
- **Nitrates:**
  - Na/K nitrates → **nitrite + O₂**
  - Most others (e.g. Cu, Pb, Zn) → **metal oxide + NO₂ (brown gas) + O₂**
  - Ammonium nitrate → N₂O + H₂O
- **Hydrated salts** lose **water of crystallisation**: CuSO₄·5H₂O (blue) → CuSO₄ (white) + 5H₂O – used to **test for water** (white turns blue)
## Tests for ions (qualitative analysis)
- **Cations with NaOH(aq):** Cu²⁺ – **blue** precipitate; Fe²⁺ – **green** ppt; Fe³⁺ – **red-brown** ppt; Zn²⁺, Al³⁺, Pb²⁺ – **white** ppt soluble in excess (amphoteric); Ca²⁺, Mg²⁺ – white ppt insoluble in excess; NH₄⁺ – ammonia gas on warming
- **Anions:** **Cl⁻** – white ppt with acidified **AgNO₃**; **SO₄²⁻** – white ppt with acidified **BaCl₂/Ba(NO₃)₂**; **CO₃²⁻** – effervescence with acid, gas turns **lime water milky**; **NO₃⁻** – brown ring test
## Uses of salts
Fertilisers (NH₄NO₃, KCl), table salt (NaCl), plaster of Paris (CaSO₄), baking soda (NaHCO₃), photography (AgBr), Epsom salts (MgSO₄), water treatment (aluminium sulphate).`,
questions:[mcq("Which salt is insoluble in water?",["Barium sulphate","Sodium chloride","Potassium nitrate","Ammonium sulphate"],"A"),
mcq("All nitrates are:",["Explosive","Soluble","Insoluble","Coloured"],"B"),
mcq("Insoluble salts are prepared by:",["Evaporation of the acid","Crystallisation of a gas","Precipitation","Titration"],"C"),
mcq("Heating copper(II) carbonate gives a residue that is:",["White","Blue","Green","Black copper(II) oxide"],"D"),
mcq("Heating copper(II) nitrate gives a brown gas called:",["Nitrogen dioxide","Oxygen","Carbon dioxide","Ammonia"],"A"),
mcq("Anhydrous copper(II) sulphate turns blue with:",["Sodium hydroxide","Water","Oxygen","Carbon dioxide"],"B"),
mcq("Adding NaOH to a solution containing Cu²⁺ ions gives a:",["Red-brown precipitate","White precipitate","Blue precipitate","Green precipitate"],"C"),
mcq("A white precipitate with acidified silver nitrate shows the presence of:",["Sulphate ions","Carbonate ions","Nitrate ions","Chloride ions"],"D")]}},

{s:"chemistry",g:"11",key:"g11-che-hydrocarbons",d:{strand:"Organic Chemistry",substrand:"Hydrocarbons",order:6,
notes:`## Organic chemistry
The chemistry of **carbon compounds**. Carbon forms **four covalent bonds** and long chains. **Hydrocarbons** contain **only carbon and hydrogen**. Main source: **crude oil**, separated by **fractional distillation** into fractions (gas, petrol, kerosene/paraffin, diesel, lubricating oil, bitumen).
## Homologous series
A family of compounds with the **same general formula**, similar chemical properties, a **gradual change in physical properties**, each member differing by **–CH₂–**.
## Alkanes (CₙH₂ₙ₊₂) – saturated
Only **single** C–C bonds. Methane CH₄, ethane C₂H₆, propane C₃H₈, butane C₄H₁₀, pentane C₅H₁₂.
- **Combustion:** CH₄ + 2O₂ → CO₂ + 2H₂O (incomplete combustion gives poisonous **CO** and soot)
- **Substitution** with chlorine in **UV light**: CH₄ + Cl₂ → CH₃Cl + HCl
- Uses: fuels (LPG – propane/butane, biogas – methane)
## Alkenes (CₙH₂ₙ) – unsaturated
Contain a **C=C double bond**. Ethene C₂H₄, propene C₃H₆, butene C₄H₈.
- **Addition reactions:**
  - with **bromine water**: decolourises it from **orange/brown to colourless** – the **test for unsaturation**
  - with hydrogen (Ni catalyst) → alkane (**hydrogenation** – making margarine)
  - with steam → **ethanol**
- **Polymerisation:** many ethene molecules join to form **polythene**; propene → polypropene; chloroethene → **PVC**
- Ethene is made by **cracking** large alkanes (heat + catalyst) – also gives more petrol
## Alkynes (CₙH₂ₙ₋₂)
Contain a **C≡C triple bond**. **Ethyne** (acetylene) C₂H₂ – burns with a very hot flame for **welding** (oxy-acetylene).
## Naming (IUPAC)
Prefix for carbon number: meth (1), eth (2), prop (3), but (4), pent (5), hex (6); ending **-ane**, **-ene**, **-yne**. Number the position of double bonds (but-1-ene, but-2-ene) and branches (2-methylpropane).
**Isomers** – same molecular formula, different structures (butane and 2-methylpropane: both C₄H₁₀).
## Environmental issues
Burning fuels releases CO₂ (**global warming**), CO and soot; plastics are **non-biodegradable** – reduce, reuse and recycle.`,
questions:[mcq("Hydrocarbons contain only:",["Carbon and hydrogen","Carbon and oxygen","Hydrogen and oxygen","Carbon, hydrogen and nitrogen"],"A"),
mcq("The general formula of alkanes is:",["CₙHₙ","CₙH₂ₙ₊₂","CₙH₂ₙ","CₙH₂ₙ₋₂"],"B"),
mcq("Alkenes contain a:",["Only single bonds","Benzene ring","C=C double bond","C≡C triple bond"],"C"),
mcq("The test for unsaturation is that alkenes:",["Turn lime water milky","Turn litmus blue","Burn with a blue flame only","Decolourise bromine water"],"D"),
mcq("Many ethene molecules joining to form polythene is:",["Polymerisation","Substitution","Cracking","Combustion"],"A"),
mcq("Breaking large alkanes into smaller molecules is:",["Hydrogenation","Cracking","Polymerisation","Distillation of water"],"B"),
mcq("The hydrocarbon used in welding with oxygen is:",["Ethene","Butane","Ethyne","Methane"],"C"),
mcq("Butane and 2-methylpropane are:",["Polymers","Alkenes","Alkynes","Isomers"],"D")]}},

/* ===================== PHYSICS GRADE 11 ===================== */
{s:"physics",g:"11",key:"g11-phy-fluids",d:{strand:"1.0 Mechanics and Thermal Physics",substrand:"Fluid Flow and Dimensional Analysis",order:1,
notes:`## Fluid flow
A **fluid** is a liquid or gas – it can flow.
- **Streamline (laminar) flow** – smooth flow in parallel layers; each particle follows the path of the one before
- **Turbulent flow** – irregular, swirling flow at high speeds
## Equation of continuity
For an incompressible fluid in a pipe, the volume flowing per second is constant: **A₁v₁ = A₂v₂** (A = cross-sectional area, v = speed).
A narrow section makes the fluid flow **faster**: if a pipe narrows from 4 cm² to 1 cm² and the speed was 2 m/s, the new speed is **8 m/s** (why a thumb over a hose pipe makes water jet further).
**Volume flow rate = Av** (m³/s).
## Bernoulli's principle
For streamline flow, **where the speed of a fluid is high, its pressure is low**.
**Applications:**
- **Aeroplane wing (aerofoil):** air moves faster over the curved top → lower pressure above → **lift**
- **Bunsen burner** and **spray guns/atomisers:** fast-moving gas creates low pressure that draws in air/liquid
- Roofs blown off in strong winds; two passing vehicles/ships pulled together
- **Curving (swinging) balls** in football and cricket
- **Carburettor** in engines
## Viscosity
The "thickness" or resistance of a fluid to flow (honey is more viscous than water). Viscosity of liquids **decreases** as temperature rises.
## Dimensional analysis
**Base quantities and dimensions:** mass **[M]**, length **[L]**, time **[T]** (also current, temperature).
- Speed: m/s → **[L][T]⁻¹**
- Acceleration: **[L][T]⁻²**
- Force (ma): **[M][L][T]⁻²**
- Pressure (F/A): **[M][L]⁻¹[T]⁻²**
- Energy/work (Fd): **[M][L]²[T]⁻²**
**Uses:** checking whether an equation is **homogeneous** (correct – both sides have the same dimensions), deriving relationships, converting units. Check v² = u² + 2as: [L]²[T]⁻² on both sides ✔. (Dimensions cannot check pure numbers like ½ or 2.)`,
questions:[mcq("Smooth flow of a fluid in parallel layers is:",["Streamline flow","Turbulent flow","Convection","Diffusion"],"A"),
mcq("The equation of continuity is:",["V = IR","A₁v₁ = A₂v₂","P₁V₁ = P₂V₂","F = ma"],"B"),
mcq("Water at 2 m/s flows from a 4 cm² pipe into a 1 cm² pipe. Its new speed is:",["2 m/s","4 m/s","8 m/s","0.5 m/s"],"C"),
mcq("Bernoulli's principle states that where fluid speed is high, pressure is:",["High","Unchanged","Zero always","Low"],"D"),
mcq("Lift on an aeroplane wing is explained by:",["Bernoulli's principle","Hooke's law","Ohm's law","Archimedes' principle only"],"A"),
mcq("The dimensions of force are:",["[M][L]⁻¹[T]⁻²","[M][L][T]⁻²","[M][L]²[T]⁻²","[L][T]⁻¹"],"B"),
mcq("The dimensions of acceleration are:",["[M][L]","[T]⁻²","[L][T]⁻²","[L][T]⁻¹"],"C"),
mcq("Resistance of a fluid to flow is called:",["Density","Pressure","Turbulence","Viscosity"],"D")]}},

{s:"physics",g:"11",key:"g11-phy-motion",d:{strand:"1.0 Mechanics and Thermal Physics",substrand:"Linear Motion and Projectile Motion",order:2,
notes:`## Equations of uniformly accelerated motion
- **v = u + at**
- **s = ut + ½at²**
- **v² = u² + 2as**
- **s = ½(u + v)t**
Example: a car moving at 10 m/s accelerates at 2 m/s² for 5 s: v = 10 + 10 = **20 m/s**; s = 50 + 25 = **75 m**.
**Free fall:** a = g ≈ **9.8 m/s² (10 m/s²)** downwards (no air resistance). A stone dropped from rest falls s = ½ × 10 × 3² = **45 m** in 3 s.
## Motion graphs
- **Displacement–time:** gradient = velocity
- **Velocity–time:** gradient = acceleration; **area under graph = displacement**
## Measuring acceleration
Ticker-timer tapes, light gates, motion sensors, video analysis.
## Projectile motion
A **projectile** moves under gravity only after being launched (a kicked ball, a thrown javelin, water from a hose).
- **Horizontal motion:** **constant velocity** (no horizontal force, ignoring air resistance)
- **Vertical motion:** **constant acceleration g** downwards
- The path is a **parabola**
### Horizontal projection
Object thrown horizontally at speed u from height h:
- Time of flight: **t = √(2h/g)**
- Horizontal range: **R = u × t**
Example: a ball rolls off a table 1.25 m high at 3 m/s: t = √(2 × 1.25/10) = **0.5 s**; R = 3 × 0.5 = **1.5 m**.
### Projection at an angle θ
Resolve the initial velocity: horizontal **u cos θ**, vertical **u sin θ**.
- Time to maximum height: **t = u sin θ / g**; total time of flight **T = 2u sin θ / g**
- Maximum height: **H = u² sin² θ / 2g**
- Range: **R = u² sin 2θ / g** – the **maximum range is at θ = 45°**
Example: u = 20 m/s at 30°: T = 2 × 20 × 0.5/10 = **2 s**; R = 400 × sin 60°/10 ≈ **34.6 m**.
**Complementary angles** (e.g. 30° and 60°) give the **same range**.`,
questions:[mcq("A car at 10 m/s accelerates at 2 m/s² for 5 s. Its final velocity is:",["20 m/s","12 m/s","17 m/s","50 m/s"],"A"),
mcq("A stone dropped from rest falls in 3 s (g = 10 m/s²) a distance of:",["15 m","45 m","30 m","90 m"],"B"),
mcq("The area under a velocity–time graph gives:",["Force","Momentum","Displacement","Acceleration"],"C"),
mcq("In projectile motion (no air resistance), the horizontal velocity is:",["Increasing","Decreasing","Zero","Constant"],"D"),
mcq("The path of a projectile is a:",["Parabola","Circle","Straight line","Spiral"],"A"),
mcq("A ball leaves a 1.25 m high table at 3 m/s. It lands from the table a horizontal distance of:",["2.5 m","1.5 m","3.75 m","0.5 m"],"B"),
mcq("The maximum range of a projectile is achieved at an angle of:",["60°","90°","45°","30°"],"C"),
mcq("Projectiles launched at 30° and 60° with the same speed have:",["The same maximum height","The same time of flight","No range","The same range"],"D")]}},

{s:"physics",g:"11",key:"g11-phy-heat",d:{strand:"1.0 Mechanics and Thermal Physics",substrand:"Heat Transmission",order:3,
notes:`## Methods of heat transfer
**1. Conduction** – transfer of heat through a material **without the material moving**, by vibrating particles and (in metals) **free electrons**.
- **Good conductors:** metals (copper, aluminium, silver)
- **Poor conductors (insulators):** wood, plastic, air, wool, glass
- Uses: cooking pots of aluminium with wooden/plastic handles; air trapped in sweaters and feathers keeps us warm
**2. Convection** – transfer of heat in **fluids (liquids and gases)** by the **movement of the fluid**: heated fluid expands, becomes **less dense** and rises; cooler, denser fluid sinks → **convection currents**.
- Examples: heating water in a kettle (element at the bottom), **sea and land breezes**, domestic hot-water systems, refrigerator freezing compartment at the top, ventilation
**3. Radiation** – transfer of heat by **electromagnetic waves (infrared)**; needs **no medium** – how heat reaches Earth from the Sun through a vacuum.
- **Dull black surfaces** are the **best absorbers and emitters** of radiation
- **Shiny/white surfaces** are **poor absorbers and good reflectors**
- Uses: white roofs and clothes in hot areas, black solar water-heater panels, shiny emergency blankets
## The vacuum (thermos) flask
Keeps liquids hot or cold by reducing all three:
- **Vacuum** between double walls – stops **conduction and convection**
- **Silvered walls** – reduce **radiation** (reflect it back)
- **Cork/plastic stopper** – reduces conduction and convection (and evaporation)
- Insulating supports
## Applications in Kenya
**Solar cookers and solar water heaters** (black absorbers, glass covers to trap heat – greenhouse effect), **energy-saving jikos** (insulated clay liners reduce heat loss), **fireless cookers** (insulated baskets), insulation of buildings.
## Thermal conductivity experiments
Rods of different metals with wax/pins at the ends – pins fall first from the **best conductor** (copper).`,
questions:[mcq("Heat transfer in solids without the material moving is:",["Conduction","Convection","Radiation","Evaporation"],"A"),
mcq("Heat transfer by movement of a fluid is:",["Insulation","Convection","Conduction","Radiation"],"B"),
mcq("Heat reaches the Earth from the Sun by:",["Convection","Insulation","Radiation","Conduction"],"C"),
mcq("The best absorbers and emitters of radiation are:",["Shiny silver surfaces","White surfaces","Transparent surfaces","Dull black surfaces"],"D"),
mcq("The vacuum in a thermos flask reduces:",["Conduction and convection","Radiation only","Evaporation only","Reflection"],"A"),
mcq("The silvered walls of a thermos flask reduce:",["Sound","Radiation","Conduction","Convection"],"B"),
mcq("Which is a good conductor of heat?",["Plastic","Wool","Copper","Wood"],"C"),
mcq("Sea breezes during the day are caused by:",["Conduction in water","Radiation from the sea only","Magnetism","Convection currents"],"D")]}},

{s:"physics",g:"11",key:"g11-phy-optics",d:{strand:"2.0 Waves and Optics",substrand:"Refraction of Light, Electromagnetic Waves and Thermionic Emission",order:4,
notes:`## Refraction of light
**Refraction** – the bending of light as it passes from one medium to another because its **speed changes**.
- Light bends **towards the normal** when entering a denser medium (air → glass) and **away from the normal** when leaving it
**Snell's law:** **sin i / sin r = n** (constant – the **refractive index**). Also **n = speed of light in vacuum ÷ speed in the medium** = real depth ÷ apparent depth.
Glass n ≈ 1.5; water n ≈ 1.33.
Example: i = 30°, r = 19.5° → n = 0.5 ÷ 0.334 ≈ **1.5**.
**Effects:** a pool looks **shallower**; a stick looks bent in water; mirages.
## Total internal reflection
When light travels from a **denser to a less dense** medium at an angle **greater than the critical angle (c)**, all light is reflected back.
**sin c = 1/n** → glass (n = 1.5): c ≈ **42°**.
**Applications:** **optical fibres** (internet, endoscopes in medicine), periscopes and binoculars using prisms, sparkle of diamonds, mirages.
## Dispersion
White light splits into the **spectrum** (ROYGBIV – red, orange, yellow, green, blue, indigo, violet) through a prism because different colours refract by different amounts; **violet bends most**. Rainbows form by dispersion in raindrops.
## Electromagnetic waves
**Transverse** waves that travel through a **vacuum** at **3 × 10⁸ m/s**; obey **v = fλ**.
**Spectrum (increasing frequency, decreasing wavelength):**
**Radio waves** (broadcasting, communication) → **microwaves** (mobile phones, satellite, cooking) → **infrared** (remote controls, heating, thermal imaging) → **visible light** → **ultraviolet** (sterilising, detecting fake notes; causes sunburn) → **X-rays** (medical imaging, security) → **gamma rays** (killing cancer cells, sterilising equipment).
Higher-frequency waves (UV, X-rays, gamma) are **ionising** and dangerous in large doses.
## Thermionic emission
The emission of **electrons from a heated metal surface** (e.g. a heated tungsten filament).
**Cathode rays** – streams of electrons in a vacuum tube: travel in straight lines, cast shadows, are **deflected by electric and magnetic fields** (negative charge), cause fluorescence and produce X-rays when stopped by a metal target.
**Uses:** the **cathode ray oscilloscope (CRO)** – displays and measures voltages and waveforms; old TV and computer **CRT** screens; **X-ray tubes**.`,
questions:[mcq("The bending of light as it passes between media is:",["Refraction","Reflection","Diffraction","Dispersion only"],"A"),
mcq("When light enters glass from air, it bends:",["Not at all","Towards the normal","Away from the normal","Back to air"],"B"),
mcq("Snell's law states that sin i / sin r =",["Speed of light","Critical angle","n (refractive index)","1"],"C"),
mcq("The critical angle of glass with n = 1.5 is about:",["30°","60°","90°","42°"],"D"),
mcq("Optical fibres work by:",["Total internal reflection","Dispersion","Diffraction","Absorption"],"A"),
mcq("Which colour of light is bent most by a prism?",["Green","Violet","Red","Yellow"],"B"),
mcq("Electromagnetic waves travel in a vacuum at:",["3 × 10⁶ m/s","1 500 m/s","3 × 10⁸ m/s","340 m/s"],"C"),
mcq("Emission of electrons from a heated metal is:",["Photosynthesis","Radioactivity","Conduction","Thermionic emission"],"D")]}},

{s:"physics",g:"11",key:"g11-phy-electricity",d:{strand:"3.0 Electricity and Magnetism",substrand:"Capacitors, Magnetic Effect of Electric Current and Diodes",order:5,
notes:`## Capacitors
A **capacitor** stores **charge** on two plates separated by an insulator (**dielectric**).
- **Q = CV** (charge = capacitance × voltage); capacitance in **farads (F)**
- Capacitance increases with **larger plate area**, **smaller separation** and a dielectric with higher permittivity
- **Parallel:** C = C₁ + C₂; **Series:** 1/C = 1/C₁ + 1/C₂
- **Energy stored: W = ½CV²** → a 100 µF capacitor at 20 V stores ½ × 100 × 10⁻⁶ × 400 = **0.02 J**
- **Charging/discharging** through a resistor follows a curve; **time constant = RC**
- Uses: camera flash, smoothing rectified d.c., tuning radios, timing circuits, starting motors
## Magnetic effect of an electric current
A current-carrying conductor produces a **magnetic field** (Oersted). Direction: **right-hand grip rule**.
- **Straight wire:** concentric circles; **solenoid:** like a bar magnet
- **Electromagnets:** soft iron core – strength increases with **current** and **number of turns**
## Force on a current-carrying conductor (motor effect)
A conductor carrying current in a magnetic field experiences a **force**: **F = BIL** (B – flux density in tesla, I – current, L – length).
Direction: **Fleming's left-hand rule** – **F**irst finger = **F**ield, se**C**ond finger = **C**urrent, thu**M**b = **M**otion (force).
Example: B = 0.2 T, I = 5 A, L = 0.5 m → F = **0.5 N**.
**D.C. motor:** a coil in a magnetic field rotates; the **split-ring commutator** reverses the current every half turn so the coil keeps turning. Speed increases with more current, more turns, stronger magnet.
**Moving-coil loudspeaker** and **moving-coil meters** use the same effect.
## Diodes
A **semiconductor diode** (PN junction) allows current in **one direction** only.
- **Forward bias** – conducts (after about **0.7 V** for silicon)
- **Reverse bias** – blocks current
**Rectification:** **half-wave** (one diode) and **full-wave** (bridge of four diodes) change a.c. to d.c.; a **capacitor smooths** the output.
**Special diodes:** **LED** (gives light), **Zener diode** (voltage regulation), **photodiode** (light sensor).`,
questions:[mcq("The relationship between charge, capacitance and voltage is:",["Q = CV","V = IR","P = IV","F = ma"],"A"),
mcq("The unit of capacitance is the:",["Henry","Farad","Tesla","Ohm"],"B"),
mcq("The energy stored in a capacitor is:",["Q/V","½QV²","½CV²","CV"],"C"),
mcq("The force on a current-carrying conductor in a magnetic field is:",["F = ma","F = kx","F = Gm₁m₂/r²","F = BIL"],"D"),
mcq("B = 0.2 T, I = 5 A, L = 0.5 m. The force on the conductor is:",["0.5 N","5 N","2 N","0.05 N"],"A"),
mcq("In Fleming's left-hand rule, the second finger represents:",["Voltage","Current","Field","Motion"],"B"),
mcq("The part of a d.c. motor that reverses the current every half turn is the:",["Armature","Field magnet","Split-ring commutator","Brush only"],"C"),
mcq("A diode conducts when it is:",["Reverse biased","Disconnected","Cooled","Forward biased"],"D")]}},

{s:"physics",g:"11",key:"g11-phy-space",d:{strand:"4.0 Environmental and Space Physics",substrand:"Physics of Wind Formation and Introduction to Rocket Science",order:6,
notes:`## Wind formation
**Wind** is air moving from areas of **high pressure** to areas of **low pressure**.
**Causes:**
- **Uneven heating** of the Earth's surface by the Sun → warm air rises (low pressure), cool air sinks (high pressure) → convection currents
- **Pressure gradient force** – the bigger the pressure difference, the **stronger** the wind
- **Coriolis effect** – the Earth's rotation deflects winds (to the right in the Northern Hemisphere, to the left in the Southern)
- **Friction** with the ground slows winds near the surface
## Local and global winds
- **Sea breeze** (day): land heats faster → air over land rises → cool air from the sea flows to land
- **Land breeze** (night): land cools faster → air flows from land to sea
- **Mountain and valley winds**
- **Global:** **trade winds**, **monsoon winds** (Kaskazi – NE monsoon; Kusi – SE monsoon at the Kenyan coast), westerlies; the **ITCZ** (Inter-Tropical Convergence Zone) influences Kenya's long and short rains
**Measuring wind:** **anemometer** (speed), **wind vane/windsock** (direction); **Beaufort scale** describes strength (0 calm to 12 hurricane).
**Wind energy:** wind turbines convert kinetic energy to electricity (e.g. **Lake Turkana Wind Power**, Ngong Hills). Power increases sharply with wind speed.
## Introduction to rocket science
**Newton's third law:** for every action there is an **equal and opposite reaction**. A rocket pushes hot exhaust gases **backwards**; the gases push the rocket **forwards** (**thrust**). Rockets work in **space** because they do not need air to push against – they carry their own **fuel and oxidiser**.
**Conservation of momentum:** momentum of gases backwards = momentum gained by the rocket forwards.
**Forces on a rocket:** **thrust** (up), **weight** (down), **air resistance/drag**. Lift-off when thrust > weight. Acceleration = (thrust − weight) ÷ mass; as fuel burns, mass decreases and acceleration **increases**.
**Escape velocity** from Earth ≈ **11.2 km/s**; orbiting satellites need about 7.9 km/s near Earth.
**Multi-stage rockets** drop empty fuel tanks to reduce mass.
**Uses:** launching **satellites** (communication, weather, GPS, Earth observation), space exploration, the **International Space Station**. Kenya launched its first operational Earth-observation satellite, **Taifa-1**, in 2023; the **Kenya Space Agency** promotes space science. Kenya's **Luigi Broglio Space Centre** near Malindi was used for launches in the past.`,
questions:[mcq("Wind moves from areas of:",["High pressure to low pressure","Low pressure to high pressure","Cold to hot only","East to west always"],"A"),
mcq("A sea breeze blows during the:",["Night, from sea to land","Day, from sea to land","Night, from land to sea","Day, from land to sea"],"B"),
mcq("Wind speed is measured with an:",["Hygrometer","Thermometer","Anemometer","Barometer"],"C"),
mcq("The deflection of winds by the Earth's rotation is the:",["Greenhouse effect","Doppler effect","Bernoulli effect","Coriolis effect"],"D"),
mcq("A rocket moves forward because of Newton's:",["Third law","First law only","Law of gravitation only","Zeroth law"],"A"),
mcq("Rockets can work in space because they:",["Need no fuel","Carry their own fuel and oxidiser","Push against air","Use wings"],"B"),
mcq("As a rocket burns fuel at constant thrust, its acceleration:",["Stays zero","Becomes negative","Increases","Decreases"],"C"),
mcq("Kenya's first operational Earth-observation satellite is:",["Sputnik","Apollo","Hubble","Taifa-1"],"D")]}},
/* ===================== GENERAL SCIENCE GRADE 11 ===================== */
{s:"general_science",g:"11",key:"g11-gsc-transport",d:{strand:"1.0 Biology",substrand:"Transport in Animals and Gaseous Exchange in Humans",order:1,
notes:`## Why animals need transport
Large animals have a small surface area to volume ratio, so diffusion alone is too slow. A **circulatory system** carries oxygen, food, wastes, hormones and heat.
## The human heart
Four chambers: **right atrium, right ventricle, left atrium, left ventricle**.
- **Right side** pumps **deoxygenated** blood to the **lungs** (pulmonary circulation)
- **Left side** pumps **oxygenated** blood to the **body** (systemic circulation); the **left ventricle wall is thickest** because it pumps blood furthest
- **Valves** (bicuspid, tricuspid, semi-lunar) prevent **backflow**
This is **double circulation** – blood passes through the heart twice in one complete circuit.
## Blood vessels
- **Arteries** – carry blood **away from** the heart; thick, elastic, muscular walls; high pressure; pulse (except the **pulmonary artery**, all carry oxygenated blood)
- **Veins** – carry blood **to** the heart; thin walls, wide lumen, **valves**; low pressure (the **pulmonary vein** carries oxygenated blood)
- **Capillaries** – one cell thick; where exchange with tissues takes place
## Blood
- **Plasma** – carries dissolved food, CO₂, urea, hormones
- **Red blood cells** – carry oxygen using **haemoglobin**; no nucleus; biconcave
- **White blood cells** – fight infection (**phagocytes** engulf germs; **lymphocytes** make antibodies)
- **Platelets** – help **blood clotting**
**Blood groups:** A, B, AB, O; **O is the universal donor**, **AB the universal recipient**.
## Gaseous exchange in humans
Air path: nose → pharynx → larynx → **trachea** (C-shaped cartilage rings) → **bronchi** → **bronchioles** → **alveoli**.
**Alveoli** are adapted by: a **large surface area**, **thin walls** (one cell thick), **moist** lining and a **rich blood supply** (capillaries).
**Breathing in (inhalation):** intercostal muscles contract, ribs move **up and out**, **diaphragm contracts and flattens** → chest volume increases, pressure falls, air rushes in. **Breathing out** is the reverse.
**Effects of smoking:** tar (cancer), nicotine (addiction), carbon monoxide (reduces oxygen carried), bronchitis, emphysema.`,
questions:[mcq("The chamber of the heart with the thickest wall is the:",["Left ventricle","Right ventricle","Left atrium","Right atrium"],"A"),
mcq("Blood vessels that carry blood away from the heart are:",["Lymph vessels","Arteries","Veins","Capillaries"],"B"),
mcq("Valves in veins:",["Make red cells","Carry oxygen","Prevent backflow of blood","Pump blood"],"C"),
mcq("Oxygen is carried in red blood cells by:",["Plasma","Platelets","Antibodies","Haemoglobin"],"D"),
mcq("The blood cells that help clotting are:",["Platelets","Red blood cells","Lymphocytes","Phagocytes"],"A"),
mcq("The universal donor blood group is:",["B","O","AB","A"],"B"),
mcq("Gaseous exchange in the lungs takes place in the:",["Bronchi","Larynx","Alveoli","Trachea"],"C"),
mcq("During inhalation, the diaphragm:",["Relaxes and domes upward","Does not move","Pushes air out","Contracts and flattens"],"D")]}},

{s:"general_science",g:"11",key:"g11-gsc-coordination",d:{strand:"1.0 Biology",substrand:"Human Reproduction, the Nervous System, Sensory and Endocrine Systems",order:2,
notes:`## Human reproduction (summary)
- **Male:** testes make sperm and testosterone; sperm duct, seminal vesicles, prostate gland, urethra
- **Female:** ovaries make ova, oestrogen and progesterone; **fertilisation in the oviduct**; implantation in the **uterus**
- **Menstrual cycle** about 28 days; **ovulation** about day 14
- **Placenta** – exchange of food, oxygen and wastes between mother and foetus
- Responsible behaviour prevents STIs (including HIV) and early pregnancy
## The nervous system
- **Central nervous system (CNS):** brain and spinal cord
- **Peripheral nervous system:** nerves to and from the body
- **Neurones:** **sensory** (receptors → CNS), **relay** (inside CNS), **motor** (CNS → effectors: muscles/glands)
- **Synapse** – a gap between neurones crossed by chemical transmitters
**Parts of the brain:** **cerebrum** (thinking, memory, voluntary actions), **cerebellum** (balance and coordination), **medulla oblongata** (breathing, heartbeat – involuntary actions).
**Reflex action** – a fast, automatic response (e.g. pulling the hand from a hot object, knee jerk, blinking). **Reflex arc:** receptor → sensory neurone → relay neurone (spinal cord) → motor neurone → effector.
## Sense organs
- **Eye:** **cornea** and **lens** focus light on the **retina** (rods – dim light; cones – colour); **iris** controls pupil size; **optic nerve** to the brain. **Short sight** corrected with a **concave** lens; **long sight** with a **convex** lens.
- **Ear:** outer ear, **eardrum**, ossicles (hammer, anvil, stirrup), **cochlea** (hearing), **semicircular canals** (balance)
- Skin (touch, temperature, pain), tongue (taste), nose (smell)
## The endocrine system
**Hormones** – chemical messengers made by **ductless glands** and carried in the **blood**; slower but longer-lasting than nerves.
- **Pituitary** – the "master gland" (growth hormone, ADH, FSH, LH)
- **Thyroid** – **thyroxine** (metabolism); lack of iodine causes **goitre**
- **Adrenal** – **adrenaline** ("fight or flight": faster heartbeat and breathing)
- **Pancreas** – **insulin** and glucagon (blood sugar)
- **Ovaries/testes** – sex hormones`,
questions:[mcq("The central nervous system consists of the:",["Brain and spinal cord","Nerves only","Heart and lungs","Eyes and ears"],"A"),
mcq("Neurones that carry impulses from receptors to the CNS are:",["Hormones","Sensory neurones","Motor neurones","Relay neurones"],"B"),
mcq("The part of the brain responsible for balance is the:",["Medulla oblongata","Pituitary","Cerebellum","Cerebrum"],"C"),
mcq("Pulling your hand away from a hot object is a:",["Voluntary action","Hormonal response","Learned skill","Reflex action"],"D"),
mcq("Short sight is corrected using a:",["Concave lens","Convex lens","Plane mirror","Prism"],"A"),
mcq("The part of the ear concerned with balance is the:",["Ossicles","Semicircular canals","Cochlea","Eardrum"],"B"),
mcq("The 'master gland' is the:",["Adrenal gland","Pancreas","Pituitary gland","Thyroid gland"],"C"),
mcq("The hormone that prepares the body for 'fight or flight' is:",["Insulin","Thyroxine","Progesterone","Adrenaline"],"D")]}},

{s:"general_science",g:"11",key:"g11-gsc-chemistry",d:{strand:"2.0 Chemistry",substrand:"The Mole, Salts II and Hydrocarbons",order:3,
notes:`## The mole
- **1 mole = 6.02 × 10²³ particles** (Avogadro constant)
- **Moles = mass ÷ molar mass**: 22 g of CO₂ (M = 44) = **0.5 mol**
- **1 mole of gas = 24 dm³ at room temperature (r.t.p.)**, 22.4 dm³ at s.t.p.
- **Concentration (mol/dm³) = moles ÷ volume (dm³)**
- **Empirical formula** – simplest ratio of atoms; **molecular formula** – actual numbers of atoms
- Reacting masses come from balanced equations
## Salts II
- **Soluble:** all Na, K, NH₄ salts; all **nitrates**; most chlorides (not AgCl, PbCl₂) and sulphates (not BaSO₄, PbSO₄)
- **Insoluble:** most **carbonates**
- **Preparation:** soluble salts – acid + excess metal/base/carbonate, filter, crystallise; or titration of acid with alkali. **Insoluble salts – precipitation**
- **Heating:** CuCO₃ → CuO (black) + CO₂; most nitrates give **brown NO₂** gas and oxygen; hydrated salts lose water of crystallisation (blue CuSO₄·5H₂O → white CuSO₄)
- **Tests:** CO₂ turns **lime water milky**; Cl⁻ gives white ppt with acidified **AgNO₃**; SO₄²⁻ gives white ppt with acidified **BaCl₂**; Cu²⁺ gives **blue** ppt with NaOH
## Hydrocarbons
Compounds of **carbon and hydrogen only**, mainly from **crude oil** (separated by fractional distillation).
- **Alkanes CₙH₂ₙ₊₂** – single bonds, **saturated**; methane, ethane, propane, butane; used as fuels (biogas, LPG). React with chlorine by **substitution** in sunlight.
- **Alkenes CₙH₂ₙ** – one **C=C double bond**, **unsaturated**; ethene, propene. **Decolourise bromine water** (test). Form **polymers** (polythene) by addition.
- **Alkynes CₙH₂ₙ₋₂** – C≡C triple bond; **ethyne** used in welding
- **Cracking** breaks large molecules into smaller, more useful ones
- Complete combustion → CO₂ + H₂O; incomplete → poisonous **CO** and soot`,
questions:[mcq("How many moles are in 22 g of CO₂ (M = 44)?",["0.5 mol","2 mol","22 mol","44 mol"],"A"),
mcq("One mole of gas at room temperature occupies:",["6.02 dm³","24 dm³","22.4 cm³","1 dm³"],"B"),
mcq("Which salt is insoluble?",["Copper(II) nitrate","Potassium sulphate","Barium sulphate","Sodium chloride"],"C"),
mcq("Carbon dioxide is tested using:",["Bromine water","Litmus only","Silver nitrate","Lime water"],"D"),
mcq("Alkenes are described as unsaturated because they contain:",["A C=C double bond","Only single bonds","Oxygen","Chlorine"],"A"),
mcq("Bromine water is decolourised by:",["Butane","Ethene","Methane","Ethane"],"B"),
mcq("The general formula CₙH₂ₙ₊₂ is for:",["Alkynes","Alcohols","Alkanes","Alkenes"],"C"),
mcq("Incomplete combustion of hydrocarbons produces poisonous:",["Oxygen","Nitrogen","Water","Carbon monoxide"],"D")]}},

{s:"general_science",g:"11",key:"g11-gsc-lenses",d:{strand:"3.0 Physics",substrand:"Thin Lenses and the Heating Effect of an Electric Current",order:4,
notes:`## Thin lenses
- **Convex (converging) lens** – thicker in the middle; brings parallel rays to a real **principal focus F**
- **Concave (diverging) lens** – thinner in the middle; spreads rays out; focus is virtual
- **Focal length (f)** – distance from the optical centre to F
## Ray diagrams (convex lens)
Use: (1) a ray parallel to the axis refracts through F; (2) a ray through the optical centre goes straight; (3) a ray through F emerges parallel.
**Images formed by a convex lens:**
- Object beyond 2F → real, inverted, **diminished** image (**camera, eye**)
- Object at 2F → real, inverted, **same size** (photocopier)
- Object between F and 2F → real, inverted, **magnified** (**projector**)
- Object between F and lens → **virtual, upright, magnified** (**magnifying glass**)
A concave lens always gives a **virtual, upright, diminished** image.
## Lens formula and magnification
- **1/f = 1/u + 1/v** (real-is-positive)
- **Magnification m = v/u = image height ÷ object height**
Example: f = 10 cm, u = 30 cm → 1/v = 1/10 − 1/30 = 2/30 → v = **15 cm**; m = 0.5.
**Power of a lens = 1/f (in metres)**, unit **dioptre (D)**: f = 0.25 m → **4 D**.
## Heating effect of an electric current
When current flows through a resistor, electrical energy changes to **heat**.
- **Heat produced H = I²Rt = VIt = (V²/R)t** (joules)
- **Power P = VI = I²R = V²/R** (watts)
Example: a 2 kW heater used for 3 hours uses 6 **kWh** (units); at KSh 25 per unit costs **KSh 150**.
**Applications:** electric kettles, cookers, irons, water heaters (nichrome elements – high resistance and melting point), filament lamps (tungsten), **fuses** (thin wire melts when current is too high).
**Fuse rating:** a 2 300 W kettle on 230 V draws 10 A → use a **13 A** fuse.
**Safety:** earthing, correct fuse ratings, avoid overloading sockets.`,
questions:[mcq("A convex lens is also called a:",["Converging lens","Diverging lens","Plane lens","Mirror"],"A"),
mcq("A magnifying glass uses a convex lens with the object placed:",["At infinity","Between F and the lens","Beyond 2F","At 2F"],"B"),
mcq("A concave lens always forms an image that is:",["Magnified and real","Same size","Virtual, upright and diminished","Real and inverted"],"C"),
mcq("f = 10 cm, u = 30 cm. The image distance v is:",["20 cm","7.5 cm","30 cm","15 cm"],"D"),
mcq("A lens of focal length 0.25 m has a power of:",["4 D","0.25 D","25 D","2.5 D"],"A"),
mcq("The heat produced by a current in a resistor is:",["mgh","I²Rt","IR","V/I"],"B"),
mcq("A 2 kW heater used for 3 hours uses:",["5 kWh","2 kWh","6 kWh","1.5 kWh"],"C"),
mcq("A fuse works because its thin wire:",["Increases the current","Stores charge","Makes light","Melts when the current is too high"],"D")]}},

{s:"general_science",g:"11",key:"g11-gsc-newton",d:{strand:"3.0 Physics",substrand:"Newton's Laws of Motion and Uniform Circular Motion",order:5,
notes:`## Newton's first law
A body stays **at rest** or moves with **uniform velocity** in a straight line unless acted on by a **resultant force**. This tendency is **inertia** – greater mass, greater inertia. Seat belts protect passengers who continue moving forward when a vehicle stops suddenly.
## Momentum
**Momentum p = mass × velocity** (kg m/s). A 1 000 kg car at 20 m/s has momentum **20 000 kg m/s**.
## Newton's second law
The rate of change of momentum is proportional to the resultant force: **F = ma**.
Example: a 5 kg mass accelerating at 4 m/s² needs **20 N**. **Weight W = mg**.
**Impulse = Ft = change in momentum** – airbags, crumple zones and bending knees when landing **increase the time** of impact, reducing the force.
## Newton's third law
For every action there is an **equal and opposite reaction** (on different bodies): recoil of a gun, rocket propulsion, walking, swimming.
## Conservation of momentum
In a collision or explosion with no external force, **total momentum before = total momentum after**.
Example: a 2 kg trolley at 3 m/s hits and sticks to a stationary 1 kg trolley: 6 = 3v → v = **2 m/s**.
## Uniform circular motion
A body moving in a circle at **constant speed** has a **changing velocity** (direction changes), so it is **accelerating towards the centre**.
- **Angular velocity ω = θ/t** (rad/s); **v = ωr**
- **Centripetal acceleration a = v²/r**
- **Centripetal force F = mv²/r** – directed towards the centre
Example: m = 0.5 kg, v = 4 m/s, r = 2 m → F = 0.5 × 16 ÷ 2 = **4 N**.
**Sources of centripetal force:** **tension** (stone on a string), **friction** (car turning a corner), **gravity** (satellites, Moon), normal reaction.
**Applications:** **banking** of roads and racing tracks, **centrifuges** (separating milk/cream, blood), spin dryers, satellites in orbit. If the string breaks, the stone moves off along a **tangent**.`,
questions:[mcq("The tendency of a body to resist change in motion is:",["Inertia","Momentum","Friction","Impulse"],"A"),
mcq("Momentum is calculated as:",["Weight ÷ mass","Mass × velocity","Mass × acceleration","Force × distance"],"B"),
mcq("A 5 kg mass accelerating at 4 m/s² needs a resultant force of:",["9 N","45 N","20 N","1.25 N"],"C"),
mcq("Airbags reduce injury by:",["Increasing the force","Reducing mass","Increasing speed","Increasing the time of impact"],"D"),
mcq("The recoil of a gun is explained by Newton's:",["Third law","First law","Law of gravitation","Zeroth law"],"A"),
mcq("A 2 kg trolley at 3 m/s sticks to a stationary 1 kg trolley. Their common velocity is:",["6 m/s","2 m/s","3 m/s","1 m/s"],"B"),
mcq("Centripetal force acts:",["Along the tangent","Upwards always","Towards the centre of the circle","Away from the centre"],"C"),
mcq("m = 0.5 kg, v = 4 m/s, r = 2 m. The centripetal force is:",["1 N","8 N","16 N","4 N"],"D")]}},

/* ===================== AGRICULTURE GRADE 11 ===================== */
{s:"s_agriculture",g:"11",key:"g11-agr-propagation",d:{strand:"1.0 Crop Production",substrand:"Crop Propagation and Nursery Management",order:1,
notes:`## Methods of propagation
**1. Sexual (seeds)** – cheap, easy to store and transport, gives **variation** and new varieties; but some seeds are dormant and plants take long to mature.
**2. Vegetative (asexual)** – plant parts used:
- **Stem cuttings** – cassava, sugarcane, sweet potato vines, napier grass
- **Suckers** – bananas, pineapples, sisal (bulbils)
- **Tubers** – Irish potatoes; **rhizomes** – ginger; **bulbs** – onion
- **Grafting** (joining a **scion** onto a **rootstock**) and **budding** (a bud as the scion) – avocado, mango, citrus
- **Layering** – rooting a stem while still attached to the parent
- **Tissue culture** – disease-free plantlets in a laboratory (bananas, pyrethrum)
**Advantages of vegetative propagation:** plants mature faster, are **true to type** (identical to the parent), and combine good qualities (e.g. a disease-resistant rootstock with a high-yielding scion).
## Seed quality and treatment
Good seed: **certified**, high germination percentage, free from pests/diseases, correct variety for the area, mature and undamaged.
**Germination % = (number germinated ÷ number planted) × 100**. 85 out of 100 → **85%**.
**Breaking dormancy:** soaking, scarification (nicking hard seed coats), heat treatment. **Seed dressing** with fungicides/insecticides protects seeds.
## Nursery management
A **nursery** raises seedlings before transplanting (tomatoes, cabbages, kales, onions, coffee, tree seedlings).
**Site:** near water, well-drained fertile soil, gentle slope, protected from strong wind, accessible.
**Nursery practices:** fine tilth, drills, thin sowing, **mulching** (removed at germination), **shading**, watering, pricking out, weeding, pest and disease control, **hardening off** (reducing water and shade before transplanting).
**Transplanting:** at the right stage (e.g. 4–6 true leaves), in the **evening or on a cloudy day**, with a ball of soil around the roots, firming and watering.
**Containers:** seed boxes, polythene sleeves (tree seedlings – less root disturbance).`,
questions:[mcq("Joining a scion onto a rootstock is:",["Grafting","Layering","Budding only","Tissue culture"],"A"),
mcq("Bananas are commonly propagated using:",["Tubers","Suckers","Seeds","Bulbs"],"B"),
mcq("A major advantage of vegetative propagation is that plants are:",["Slower to mature","Always seedless","True to type","More varied"],"C"),
mcq("85 seeds out of 100 germinated. The germination percentage is:",["15%","100%","8.5%","85%"],"D"),
mcq("Nicking a hard seed coat to break dormancy is:",["Scarification","Seed dressing","Hardening off","Pricking out"],"A"),
mcq("Reducing water and shade in the nursery before transplanting is:",["Thinning","Hardening off","Pricking out","Mulching"],"B"),
mcq("The best time to transplant seedlings is:",["During heavy hail","Only at night in dry soil","In the evening or on a cloudy day","At midday in hot sun"],"C"),
mcq("Seeds from plants grown through sexual propagation show:",["No variation","Identical traits to one parent","No germination","Variation"],"D")]}},

{s:"s_agriculture",g:"11",key:"g11-agr-fertility",d:{strand:"1.0 Crop Production",substrand:"Soil Fertility, Fertilisers and Water Management",order:2,
notes:`## Soil fertility
A **fertile soil** supplies all **plant nutrients** in the right amounts and has good depth, drainage, water-holding capacity, correct **pH** and is free from pests and diseases.
**Macronutrients** (large amounts): **nitrogen (N)**, **phosphorus (P)**, **potassium (K)**, calcium, magnesium, sulphur.
**Micronutrients** (trace elements): iron, zinc, copper, boron, manganese, molybdenum.
## Roles and deficiency signs
- **Nitrogen** – leafy growth, green colour; deficiency: **yellowing (chlorosis)** of older leaves, stunted growth
- **Phosphorus** – root development, flowering, seed formation; deficiency: **purple** leaves, poor roots
- **Potassium** – disease resistance, strong stems, quality fruits; deficiency: **scorched leaf edges**
## Maintaining fertility
Crop rotation, legumes (nitrogen fixation), **organic manures** (farmyard manure, compost, green manure), fertilisers, **liming** acidic soils, controlling erosion, proper drainage.
## Fertilisers
- **Nitrogenous:** CAN (calcium ammonium nitrate), **urea** (46% N), sulphate of ammonia (SA) – used for **top dressing**
- **Phosphatic:** single/double/triple superphosphate (SSP, DSP, TSP) – used at **planting**
- **Compound:** **NPK** (e.g. 17:17:17), **DAP** (diammonium phosphate 18:46:0)
**Methods of application:** broadcasting, **placement** (in planting holes), side dressing/top dressing, **foliar sprays**, fertigation.
**Calculation:** to supply 40 kg N using CAN (26% N): 40 × 100/26 ≈ **154 kg CAN**.
## Water management
- **Irrigation** – artificial supply of water: **surface/furrow** (cheap), **overhead/sprinkler**, **drip/trickle** (most water-efficient – water goes directly to roots; suits dry areas), **basin** (rice)
- **Drainage** – removing excess water (open ditches, French drains, cambered beds, planting trees like eucalyptus)
- **Water harvesting** – roof catchment, dams, water pans, zai pits
- **Water conservation** – mulching, shading, cover crops`,
questions:[mcq("Yellowing of older leaves is a deficiency sign of:",["Nitrogen","Phosphorus","Potassium","Calcium"],"A"),
mcq("Phosphorus is important for:",["Stopping growth","Root development and flowering","Green leaf colour only","Leaf scorching"],"B"),
mcq("Which is a micronutrient?",["Potassium","Phosphorus","Zinc","Nitrogen"],"C"),
mcq("DAP is mainly applied:",["As a foliar spray only","After harvest","To kill weeds","At planting"],"D"),
mcq("Acidic soils are corrected by:",["Liming","Adding sulphur","Adding urea","Irrigation"],"A"),
mcq("To supply 40 kg N using CAN (26% N), about how much CAN is needed?",["66 kg","154 kg","104 kg","26 kg"],"B"),
mcq("The most water-efficient irrigation method is:",["Flood irrigation","Basin irrigation","Drip irrigation","Furrow irrigation"],"C"),
mcq("Removing excess water from soil is called:",["Irrigation","Liming","Mulching","Drainage"],"D")]}},

{s:"s_agriculture",g:"11",key:"g11-agr-feeding",d:{strand:"2.0 Animal Production",substrand:"Livestock Nutrition and Feeds",order:3,
notes:`## Components of animal feed
- **Water** – most important; digestion, temperature control
- **Carbohydrates** – energy (maize, molasses, grass)
- **Proteins** – growth and repair, milk (fish meal, soya, cotton seed cake, sunflower cake, lucerne, desmodium)
- **Fats/oils** – concentrated energy
- **Minerals** – calcium and phosphorus (bones, milk, eggshells), sodium (salt licks), iron
- **Vitamins** – A, D, E etc. for health
## Types of feeds
- **Roughages** – high fibre, low energy: **fresh** (pasture, napier grass, fodder crops), **dry** (**hay**, straw), **succulent** (**silage**, root crops)
- **Concentrates** – low fibre, high nutrients: **energy** (maize, sorghum) and **protein** (fish meal, oil seed cakes); manufactured meals: **dairy meal, layers' mash, chick mash, pig finisher**
- **Feed additives** – minerals, vitamins
## Digestive systems
- **Ruminants** (cattle, sheep, goats, camels): four-chambered stomach – **rumen** (microbial fermentation of cellulose), **reticulum**, **omasum**, **abomasum** (true stomach); they **chew the cud**
- **Non-ruminants** (pigs, poultry, rabbits): simple stomach; poultry have a **crop** and **gizzard** (grinds food with grit)
## Ration formulation
A **ration** is the feed given in 24 hours. **Maintenance ration** keeps the animal alive; **production ration** supports milk, eggs, growth or work. A **balanced ration** has all nutrients in correct proportions.
**Pearson's square** – mixes two feeds to get a desired protein %. To make 18% DCP from maize (10%) and soya (44%): parts maize = 44 − 18 = **26**, parts soya = 18 − 10 = **8**.
## Feed conservation
- **Hay** – grass cut at flowering, dried, baled
- **Silage** – green fodder (maize, napier) chopped, compacted and sealed **airtight** to ferment; molasses added
- **Standing hay** – grass left in the field for the dry season`,
questions:[mcq("The most important component of animal feed is:",["Water","Fat","Vitamins","Minerals"],"A"),
mcq("Fish meal is a source of:",["Vitamin C","Protein","Carbohydrates only","Fibre"],"B"),
mcq("Feeds high in fibre and low in energy are:",["Additives","Mashes","Roughages","Concentrates"],"C"),
mcq("The compartment of the ruminant stomach where microbes ferment cellulose is the:",["Abomasum","Omasum","Crop","Rumen"],"D"),
mcq("In poultry, food is ground in the:",["Gizzard","Crop","Rumen","Caecum"],"A"),
mcq("Feed given to an animal in 24 hours is a:",["Lick","Ration","Silage","Mash"],"B"),
mcq("Silage is made by sealing chopped green fodder:",["In water","With salt only","Airtight so it ferments","In the open sun"],"C"),
mcq("The method used to mix two feeds to a desired protein level is:",["Crop rotation","Grafting","Culling","Pearson's square"],"D")]}},

{s:"s_agriculture",g:"11",key:"g11-agr-breeding",d:{strand:"2.0 Animal Production",substrand:"Livestock Reproduction, Breeding and Rearing",order:4,
notes:`## Reproduction in livestock
- **Puberty** – age at which an animal can reproduce
- **Heat (oestrus)** – period when a female accepts the male. **Signs in cows:** mounting others and **standing to be mounted**, bellowing, restlessness, **clear mucus** from the vulva, swollen red vulva, reduced milk
- **Oestrous cycle:** cow **21 days**, sow 21 days, doe (goat) about 21 days, ewe about 17 days
- **Gestation periods:** cow about **9 months (283 days)**, sow **3 months 3 weeks 3 days (114 days)**, ewe/doe about **5 months (150 days)**, rabbit about **31 days**; chicken eggs hatch in **21 days**
## Mating methods
- **Natural mating** – using a bull/buck; cheap but risk of spreading diseases and inbreeding
- **Artificial insemination (AI)** – semen placed in the female by a trained inseminator. **Advantages:** uses superior sires, reduces disease spread, no need to keep a bull, semen can be stored and transported
## Breeding systems
- **Inbreeding** – mating closely related animals (fixes traits but reduces vigour)
- **Line breeding** – mating less closely related animals
- **Out-crossing** – unrelated animals of the same breed
- **Cross-breeding** – different breeds (e.g. Friesian × Boran) → **hybrid vigour (heterosis)**
- **Upgrading** – repeatedly mating local females with exotic sires
**Selection** – choosing the best animals using records, appearance and performance. **Culling** – removing unproductive, old or sick animals.
## Rearing young stock
- **Calf:** ensure it receives **colostrum** within the first hours (antibodies, laxative, vitamins); navel dipped in iodine; feed milk, then calf pellets and hay; **weaning** at about 3 months; disbudding, identification, vaccination, deworming
- **Piglets:** iron injection (prevents **anaemia**), clipping needle teeth, warmth (creep area)
- **Chicks:** **brooder** with heat, light, water, chick mash, litter, vaccination (Newcastle, Gumboro)
## Livestock records
Breeding, feeding, health, production (milk, eggs) and financial records guide decisions.`,
questions:[mcq("A sign of heat in a cow is:",["Standing to be mounted","Refusing all food for a week","Producing more milk","Losing hair"],"A"),
mcq("The oestrous cycle of a cow is about:",["283 days","21 days","7 days","45 days"],"B"),
mcq("The gestation period of a sow is about:",["150 days","21 days","114 days","283 days"],"C"),
mcq("Chicken eggs hatch after:",["14 days","31 days","42 days","21 days"],"D"),
mcq("An advantage of artificial insemination is that it:",["Reduces spread of diseases","Requires keeping a bull","Increases inbreeding","Cannot use stored semen"],"A"),
mcq("Mating two different breeds to gain hybrid vigour is:",["Culling","Cross-breeding","Inbreeding","Line breeding"],"B"),
mcq("Newborn calves must receive colostrum because it contains:",["Grass fibre","Iron injection","Antibodies","Only water"],"C"),
mcq("Piglets are given an iron injection to prevent:",["Newcastle disease","Mastitis","Bloat","Anaemia"],"D")]}},

{s:"s_agriculture",g:"11",key:"g11-agr-economics",d:{strand:"3.0 Agricultural Technologies and Entrepreneurship",substrand:"Farm Structures, Farm Power and Agricultural Economics",order:5,
notes:`## Farm structures
- **Livestock houses:** cattle **crush** (restraining for treatment), zero-grazing unit, calf pen, piggery (farrowing pen with **creep area**), poultry house (deep litter, battery cages), rabbit hutch
- **Storage:** **granary/store** (dry, raised, rodent-proof with **rat guards**, ventilated), water tanks
- **Others:** dip/spray race, silos, fences, greenhouses
**Fencing materials:** barbed wire, chain link, posts, **live fences** (kei apple, Euphorbia). Uses: keep animals in/out, mark boundaries, paddocking for rotational grazing, security.
## Farm power and machinery
**Sources:** human, **animal draught power** (oxen, donkeys, camels), **tractors**, wind (windmills pump water), water, solar, electricity, biogas.
**Tractor implements:** mouldboard and disc **ploughs** (primary tillage), **harrows** (secondary tillage), planters, sprayers, trailers, combine harvesters.
**Tractor maintenance:** check oil, water and fuel daily; tyre pressure; grease moving parts; clean air filter; service as recommended.
## Agricultural economics
- **Scarcity** and **choice**; **opportunity cost** – the value of the best alternative forgone
- **Factors of production:** land, labour, **capital**, management (entrepreneurship)
- **Law of diminishing returns** – adding more units of one input to fixed inputs eventually gives smaller increases in output
## Farm records and accounts
Inventory, production, labour, field operation and **financial records**.
- **Gross margin = gross income − variable costs** (seeds, fertiliser, casual labour)
- **Net profit = total income − total costs (fixed + variable)**
Example: maize income KSh 120 000; variable costs KSh 45 000 → gross margin **KSh 75 000**.
- **Balance sheet** – assets and liabilities at a point in time; **profit and loss account** – income and expenditure over a period
## Marketing and risk
Market channels, cooperatives, contract farming, value addition. **Risks:** weather, pests, price changes – managed by **insurance**, diversification and irrigation.`,
questions:[mcq("A structure used to restrain cattle for treatment is a:",["Crush","Granary","Silo","Hutch"],"A"),
mcq("Rat guards are fitted on:",["Poultry feeders","Granaries","Fences","Tractors"],"B"),
mcq("Primary tillage is done using a:",["Sprayer","Trailer","Plough","Harrow"],"C"),
mcq("The value of the best alternative forgone is:",["Gross margin","Net profit","Capital","Opportunity cost"],"D"),
mcq("Gross margin is gross income minus:",["Variable costs","Fixed costs","Total assets","Taxes only"],"A"),
mcq("Income KSh 120 000, variable costs KSh 45 000. The gross margin is:",["KSh 120 000","KSh 75 000","KSh 165 000","KSh 45 000"],"B"),
mcq("Which is a factor of production?",["Marketing","Insurance","Capital","Profit"],"C"),
mcq("A record of assets and liabilities at a point in time is a:",["Inventory only","Labour record","Field record","Balance sheet"],"D")]}},

/* ===================== COMPUTER STUDIES GRADE 11 ===================== */
{s:"computer_studies",g:"11",key:"g11-cmp-algorithms",d:{strand:"3.0 Software Development",substrand:"Algorithms: Searching and Sorting, Arrays and File Handling",order:1,
notes:`## Algorithms
An **algorithm** is a step-by-step procedure for solving a problem. Represented by **pseudocode** or **flowcharts** (oval – start/stop, parallelogram – input/output, rectangle – process, diamond – decision).
## Arrays / lists
An **array** stores many values of the same kind under one name, accessed by an **index** (starting at **0** in Python).
\`\`\`
marks = [56, 78, 45, 90]
print(marks[1])      # 78
marks.append(66)
total = sum(marks)
average = total / len(marks)
\`\`\`
## Searching
- **Linear search** – checks each item **one by one**; works on unsorted lists; slow for large lists
\`\`\`
def linear_search(items, target):
    for i in range(len(items)):
        if items[i] == target:
            return i
    return -1
\`\`\`
- **Binary search** – the list must be **sorted**; compare with the **middle** item and discard half the list each time; much faster (about 20 steps for 1 million items)
## Sorting
- **Bubble sort** – compares **adjacent** pairs and swaps them if in the wrong order; repeats passes until no swaps. Simple but slow
- **Selection sort** – finds the smallest item and places it at the front, then repeats for the rest
- **Insertion sort** – builds the sorted list one item at a time
\`\`\`
def bubble_sort(a):
    n = len(a)
    for i in range(n - 1):
        for j in range(n - 1 - i):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
    return a
\`\`\`
## File handling
Programs save data permanently in **files**.
\`\`\`
f = open("learners.txt", "w")   # "w" write, "a" append, "r" read
f.write("Amina,78\\n")
f.close()
with open("learners.txt", "r") as f:
    for line in f:
        print(line.strip())
\`\`\`
- **"w"** overwrites the file; **"a"** adds to the end; **"r"** reads
- Use **try/except** to handle errors such as a missing file
## Testing and debugging
Errors: **syntax** (breaking language rules), **runtime** (e.g. division by zero), **logic** (wrong output). Test with **normal, boundary and invalid** data.`,
questions:[mcq("A step-by-step procedure for solving a problem is an:",["Algorithm","Array","Operating system","Compiler"],"A"),
mcq("In Python, the first item of a list has index:",["10","0","1","-1"],"B"),
mcq("Binary search requires the list to be:",["Empty","Very short","Sorted","Unsorted"],"C"),
mcq("Linear search checks items:",["From the middle","Randomly","Only the last item","One by one"],"D"),
mcq("Bubble sort works by:",["Comparing and swapping adjacent items","Picking the middle item","Deleting duplicates","Reading files"],"A"),
mcq("Opening a file in mode \"a\":",["Overwrites the file","Adds data to the end","Deletes the file","Reads only"],"B"),
mcq("An error caused by breaking the rules of the language is a:",["Runtime error","Boundary error","Syntax error","Logic error"],"C"),
mcq("In a flowchart, a decision is shown by a:",["Rectangle","Oval","Parallelogram","Diamond"],"D")]}},

{s:"computer_studies",g:"11",key:"g11-cmp-databases",d:{strand:"4.0 Data and Information Management",substrand:"Databases and SQL",order:2,
notes:`## Database concepts
A **database** is an organised collection of related data. A **DBMS (Database Management System)** creates and manages it (e.g. MySQL, Microsoft Access, SQLite, Firebase).
**Advantages over files:** less **data redundancy** (duplication), better **consistency** and **integrity**, data sharing, security, easier searching.
## Structure of a relational database
- **Table (relation)** – data about one entity (e.g. Learners)
- **Record (row/tuple)** – one learner
- **Field (column/attribute)** – one property (Name, Grade)
- **Primary key** – a field that **uniquely identifies** each record (e.g. AdmissionNo)
- **Foreign key** – a field linking to the primary key of another table
**Relationships:** one-to-one, **one-to-many** (one class – many learners), many-to-many.
**Data types:** text/string, integer, decimal, date/time, Boolean.
**Validation** – checks that data is sensible (range check: mark 0–100; presence check; format check: phone number).
## Normalisation
Organising tables to **reduce redundancy** and avoid update errors (1NF – no repeating groups; 2NF; 3NF).
## SQL (Structured Query Language)
\`\`\`
CREATE TABLE Learners (
  AdmNo INT PRIMARY KEY,
  Name VARCHAR(40),
  Grade INT,
  Mark INT
);
INSERT INTO Learners VALUES (101, 'Amina', 11, 78);
SELECT Name, Mark FROM Learners WHERE Mark >= 50 ORDER BY Mark DESC;
UPDATE Learners SET Mark = 80 WHERE AdmNo = 101;
DELETE FROM Learners WHERE AdmNo = 101;
SELECT AVG(Mark) FROM Learners;
\`\`\`
- **SELECT** – retrieve; **WHERE** – filter; **ORDER BY** – sort; **INSERT** – add; **UPDATE** – change; **DELETE** – remove
- Aggregate functions: **COUNT, SUM, AVG, MAX, MIN**
## Forms and reports
**Forms** make data entry easy; **queries** answer questions; **reports** present results neatly for printing.
## Data protection
Back up data regularly; use passwords and access levels; follow Kenya's **Data Protection Act (2019)** – collect only needed personal data and keep it safe.`,
questions:[mcq("An organised collection of related data is a:",["Database","Spreadsheet cell","Network","Compiler"],"A"),
mcq("A field that uniquely identifies each record is the:",["Query","Primary key","Foreign key","Data type"],"B"),
mcq("A row in a database table is called a:",["Key","Form","Record","Field"],"C"),
mcq("The SQL command used to retrieve data is:",["INSERT","DELETE","CREATE","SELECT"],"D"),
mcq("Which SQL clause filters records?",["WHERE","ORDER BY","VALUES","TABLE"],"A"),
mcq("Unnecessary duplication of data is:",["Normalisation","Data redundancy","Data integrity","Validation"],"B"),
mcq("Checking that a mark is between 0 and 100 is a:",["Format check","Primary key","Range check","Presence check"],"C"),
mcq("The SQL function that gives the average is:",["SUM","COUNT","MAX","AVG"],"D")]}},

{s:"computer_studies",g:"11",key:"g11-cmp-web",d:{strand:"5.0 Web Technologies",substrand:"Web Design: HTML, CSS and Introduction to JavaScript",order:3,
notes:`## The World Wide Web
- **Web page** – a document viewed in a **browser** (Chrome, Firefox); **website** – a collection of linked pages; **web server** – stores and delivers sites
- **URL** – address of a page (https://www.example.com/index.html); **HTTP/HTTPS** – protocol (HTTPS is **secure/encrypted**)
- **Domain names** (.ke, .co.ke, .ac.ke, .go.ke), **hosting**
## HTML (HyperText Markup Language) – structure
\`\`\`
<!DOCTYPE html>
<html>
<head><title>My School</title></head>
<body>
  <h1>Welcome</h1>
  <p>This is a <b>paragraph</b>.</p>
  <a href="about.html">About us</a>
  <img src="logo.png" alt="School logo">
  <ul><li>Maths</li><li>Biology</li></ul>
</body>
</html>
\`\`\`
- **Tags** usually come in pairs: opening \`<p>\` and closing \`</p>\`
- Headings **h1–h6**, **p**, **a** (hyperlink, **href** attribute), **img** (**src**, **alt** for accessibility), lists (**ul** unordered, **ol** ordered), **table/tr/td**, **form/input/button**
## CSS (Cascading Style Sheets) – presentation
\`\`\`
h1 { color: green; text-align: center; }
p  { font-size: 16px; }
.note { background: #eef; padding: 8px; }
\`\`\`
- **Inline**, **internal** (\`<style>\`) and **external** (.css file – best for many pages)
- **Selectors:** element (h1), class (.note), id (#top)
- **Responsive design** – pages adapt to phones and computers (media queries)
## JavaScript – behaviour
Makes pages **interactive** (buttons, form checks, quizzes).
\`\`\`
<button onclick="greet()">Click</button>
<script>
function greet() { alert("Hello learner!"); }
</script>
\`\`\`
## Good web design
Clear navigation, readable fonts and colours, fast-loading images, mobile-friendly, accessible (alt text), correct spelling, regularly updated, secure (HTTPS).`,
questions:[mcq("HTML is used to define a web page's:",["Structure","Database","Operating system","Hardware"],"A"),
mcq("The HTML tag for a hyperlink is:",["<h1>","<a>","<p>","<img>"],"B"),
mcq("The attribute that gives a hyperlink its destination is:",["alt","style","href","src"],"C"),
mcq("CSS is used to control a page's:",["Hardware","Server storage","File system","Appearance/presentation"],"D"),
mcq("The language used to make web pages interactive is:",["JavaScript","HTML","CSS","SQL"],"A"),
mcq("The 'alt' attribute of an image helps with:",["Encryption","Accessibility","Speed of the CPU","Database keys"],"B"),
mcq("HTTPS differs from HTTP because it is:",["Only for images","Offline","Secure/encrypted","Slower always"],"C"),
mcq("An unordered (bulleted) list uses the tag:",["<ol>","<td>","<tr>","<ul>"],"D")]}},

{s:"computer_studies",g:"11",key:"g11-cmp-security",d:{strand:"6.0 Computer Security and Ethics",substrand:"Cyber Security, Ethics and Emerging Technologies",order:4,
notes:`## Threats to computer systems
- **Malware:** **virus** (attaches to files, spreads when they run), **worm** (spreads by itself over networks), **Trojan horse** (looks useful but is harmful), **ransomware** (locks files and demands payment), **spyware**
- **Phishing** – fake messages/websites that trick people into revealing passwords or M-Pesa PINs
- **Hacking** – unauthorised access; **denial of service** attacks; **identity theft**
- **Physical threats:** theft, fire, power surges, dust, water
## Protection measures
- **Strong passwords** (long, mixed characters), never sharing PINs; **two-factor authentication**
- **Antivirus** software kept updated; **firewalls** (filter network traffic)
- **Encryption** – scrambling data so only authorised people can read it
- Regular **backups** (cloud, external drives); **software updates/patches**
- **UPS** (uninterruptible power supply) and surge protectors
- Access controls, CCTV, locked rooms
## Laws and ethics
- Kenya's **Computer Misuse and Cybercrimes Act (2018)** – crimes such as unauthorised access, cyber harassment, false publication
- **Data Protection Act (2019)** – protects personal data
- **Copyright** – do not pirate software, music or films; **plagiarism** is presenting others' work as your own
- **Netiquette** – respectful online behaviour; avoid **cyberbullying** and spreading fake news
- **Digital footprint** – what you post online can remain permanently
## Health and environment
Correct posture and ergonomics, screen breaks (eye strain), avoid excessive screen time; safe **e-waste** disposal and recycling.
## Emerging technologies
- **Artificial Intelligence (AI)** and **machine learning** – systems that learn from data (chatbots, crop disease detection apps)
- **Cloud computing** – storage and software over the internet
- **Internet of Things (IoT)** – connected devices (smart meters, sensors on farms)
- **Blockchain**, **robotics**, **3D printing**, **virtual and augmented reality**
- **Mobile money and fintech** (M-Pesa) – Kenya is a world leader`,
questions:[mcq("Malware that spreads by itself across networks is a:",["Worm","Trojan horse","Firewall","Backup"],"A"),
mcq("Software that locks files and demands payment is:",["Firmware","Ransomware","Antivirus","Spyware"],"B"),
mcq("Fake messages that trick people into revealing passwords are:",["Backups","Patches","Phishing","Encryption"],"C"),
mcq("Scrambling data so only authorised people can read it is:",["Hacking","Plagiarism","Formatting","Encryption"],"D"),
mcq("A device that keeps a computer running during a power cut is a:",["UPS","Router","Scanner","Modem"],"A"),
mcq("Kenya's law dealing with cybercrimes is the:",["Forest Act","Computer Misuse and Cybercrimes Act (2018)","Traffic Act","Water Act"],"B"),
mcq("Presenting someone else's work as your own is:",["Encryption","Backup","Plagiarism","Netiquette"],"C"),
mcq("Connected everyday devices such as smart sensors form the:",["Blockchain","Cloud only","Operating system","Internet of Things"],"D")]}},

/* ===================== HOME SCIENCE GRADE 11 ===================== */
{s:"home_science",g:"11",key:"g11-hsc-meals",d:{strand:"1.0 Foods and Nutrition",substrand:"Meal Planning, Special Diets and Food Preservation",order:1,
notes:`## Meal planning
**Factors to consider:** nutritional needs (age, sex, activity, health), **family income**, food in season and available locally, time and skills, equipment, religion and culture, likes and dislikes, variety (colour, texture, flavour).
A **balanced meal** contains foods from all groups: **energy-giving** (ugali, rice, potatoes), **body-building** (beans, meat, eggs, fish, milk), **protective** (vegetables, fruits).
## Special diets
- **Infants** – exclusive **breastfeeding for 6 months**, then complementary foods
- **Children and adolescents** – extra proteins, calcium and iron for growth
- **Pregnant and lactating mothers** – extra protein, **iron**, **folic acid**, calcium, fluids
- **Elderly** – soft, easily digested foods, less fat and salt, more fibre
- **Invalids/convalescents** – light, nourishing, attractively served meals
- **Vegetarians** – combine **legumes and cereals** for complete proteins
- **Diabetics** – controlled sugar and refined starch; **hypertension** – low salt
- **Athletes/manual workers** – high energy
## Deficiency diseases
- **Kwashiorkor** – lack of protein (swollen stomach and feet, hair colour change)
- **Marasmus** – lack of energy and protein (very thin)
- **Anaemia** – lack of iron; **rickets** – lack of vitamin D/calcium; **scurvy** – lack of vitamin C; **goitre** – lack of iodine; **night blindness** – lack of vitamin A
## Food preservation
Prevents spoilage by **micro-organisms** (bacteria, yeasts, moulds) and **enzymes**; makes food available out of season and reduces waste.
**Methods:**
- **Drying** (sun/solar driers) – removes water: grains, vegetables (managu, kunde), fish, meat (biltong)
- **Low temperature** – refrigeration, **freezing**
- **Heating** – boiling, **pasteurisation** of milk (about 72 °C for 15 seconds), canning
- **Salting**, **sugaring** (jam), **pickling** in vinegar (acid), **smoking**
- **Fermentation** – maziwa lala, yoghurt
- Store grains dry and in airtight containers to prevent **aflatoxins** from moulds.`,
questions:[mcq("Beans, meat and eggs are mainly:",["Body-building foods","Energy-giving foods","Protective foods","Roughages"],"A"),
mcq("Infants should be exclusively breastfed for:",["3 weeks","6 months","1 month","2 years"],"B"),
mcq("Pregnant mothers especially need extra:",["Alcohol","Sugar only","Iron and folic acid","Salt"],"C"),
mcq("Kwashiorkor is caused by a lack of:",["Vitamin C","Iodine","Iron","Protein"],"D"),
mcq("Scurvy is caused by a lack of:",["Vitamin C","Vitamin D","Protein","Iodine"],"A"),
mcq("Heating milk to about 72 °C for 15 seconds is:",["Smoking","Pasteurisation","Fermentation","Pickling"],"B"),
mcq("Food preservation by drying works by removing:",["Protein","Salt","Water","Vitamins"],"C"),
mcq("Poorly stored damp grains may develop poisonous:",["Vitamins","Enzymes","Proteins","Aflatoxins"],"D")]}},

{s:"home_science",g:"11",key:"g11-hsc-childcare",d:{strand:"2.0 Home Management",substrand:"Maternal Health and Child Care",order:2,
notes:`## Antenatal care (during pregnancy)
- **Clinic visits** (at least eight contacts recommended) – check weight, blood pressure, blood tests, baby's growth; **tetanus** vaccination; iron and folic acid supplements
- **Balanced diet**, plenty of fluids, rest and light exercise
- **Avoid** alcohol, smoking, drugs not prescribed, heavy work
- **Danger signs** needing urgent care: bleeding, severe headache, blurred vision, swelling of face and hands, high fever, reduced baby movements, breaking of water early
- Prepare for **skilled delivery** in a health facility
## Postnatal care (after birth)
Mother: rest, nutritious diet, personal hygiene, clinic check-ups, **family planning** advice.
## Care of the newborn and infant
- Start **breastfeeding within one hour** – **colostrum** gives antibodies
- **Exclusive breastfeeding for 6 months**, then complementary foods (porridge, mashed foods) with continued breastfeeding up to 2 years
- **Advantages of breast milk:** right nutrients and temperature, antibodies, clean, cheap, builds bonding
- Keep baby **warm**, cord clean and dry, bath daily
## Immunisation (Kenya schedule examples)
**BCG** (tuberculosis) and **polio** at birth; **pentavalent**, pneumococcal (PCV), rotavirus and polio at 6, 10 and 14 weeks; **measles-rubella** at 9 and 18 months. Use the **Mother and Child Health booklet** to track vaccines and growth.
## Child development
- **Milestones:** smiling (about 6 weeks), sitting (about 6 months), crawling, standing, **walking (about 12 months)**, first words
- **Growth monitoring** – regular weighing; a falling curve signals malnutrition
- **Play** develops physical, social and mental skills; use safe, clean toys
## Common childhood illnesses
Diarrhoea (give **ORS** and **zinc**, continue feeding), malaria (sleep under a treated **mosquito net**), pneumonia, measles, worms (deworming).
## Child safety
Keep medicines, chemicals, matches and sharp objects **out of reach**; supervise near water and fire; cover sockets; never leave a baby alone on a high surface.`,
questions:[mcq("Care given to a mother during pregnancy is:",["Antenatal care","Postnatal care","Immunisation","Weaning"],"A"),
mcq("A danger sign in pregnancy is:",["Regular baby movements","Bleeding","Normal appetite","Light exercise"],"B"),
mcq("The first milk rich in antibodies is:",["Skimmed milk","Yoghurt","Colostrum","Formula"],"C"),
mcq("Breastfeeding should start within:",["One week","One month","Six months","One hour of birth"],"D"),
mcq("BCG vaccine protects against:",["Tuberculosis","Measles","Malaria","Polio only"],"A"),
mcq("Most children begin walking at about:",["4 years","12 months","3 months","6 weeks"],"B"),
mcq("A child with diarrhoea should be given:",["Only salt","Antibiotics always","ORS and zinc","No fluids"],"C"),
mcq("Malaria in children is prevented by sleeping under a:",["Fan","Blanket only","Window","Treated mosquito net"],"D")]}},

{s:"home_science",g:"11",key:"g11-hsc-garments",d:{strand:"3.0 Clothing and Textiles",substrand:"Garment Construction: Patterns, Openings, Fastenings and Facings",order:3,
notes:`## Body measurements
Taken with a **tape measure** over light clothing: **bust/chest**, **waist**, **hips**, back length, shoulder width, sleeve length, skirt/trouser length. Record carefully.
## Patterns
A **pattern** is a paper guide for cutting fabric.
**Pattern markings:** **straight grain** line (place along the warp threads), **place-to-fold** line, **notches** (match pieces), **darts**, seam allowance, cutting line, button and buttonhole positions.
**Laying out and cutting:** prepare fabric (iron, straighten grain), lay pattern economically with grain lines parallel to the **selvedge**, pin, cut with **sharp shears** using long smooth strokes; transfer markings with **tailor's chalk**, tracing wheel or **tailor's tacks**.
## Openings
Allow a garment to be put on and taken off. Must be strong, flat, neat and the right length.
- **Continuous wrap opening** – sleeves, children's wear
- **Faced slit opening** – necklines, sleeves
- **Zip openings** – centre, semi-concealed, concealed and open-ended zips (skirts, trousers, jackets)
## Fastenings
Hold openings closed: **buttons and buttonholes** (worked or bound), **press studs**, **hooks and eyes/bars**, **zips**, **Velcro**, ties.
Choose according to the garment's style, position, fabric weight, age of the wearer and laundering.
## Facings and interfacings
- **Facing** – a piece of fabric that **neatens raw edges** (necklines, armholes): **shaped facing**, **bias facing/binding**
- **Interfacing** – fabric placed between garment and facing to give **firmness and shape** (collars, cuffs, waistbands)
**Bias strips** – cut at **45°** to the selvedge (true bias); stretch to fit curves.
## Collars, waistbands and hems
- **Collars** – flat (Peter Pan), stand, shirt collars
- **Waistbands** – finish skirt and trouser waists
- **Hems** – neaten lower edges: **slip-stitched**, machine-stitched, herringbone (heavy fabrics)
## Fitting and finishing
Fit the garment, adjust, press as you sew (**press seams open**), trim threads, final pressing.`,
questions:[mcq("A paper guide used to cut fabric is a:",["Pattern","Facing","Hem","Notch"],"A"),
mcq("The straight grain line on a pattern should be placed parallel to the:",["Notch","Selvedge","Hem","Bias"],"B"),
mcq("Notches on a pattern help to:",["Show the hem","Show the fold","Match pieces together","Mark buttonholes only"],"C"),
mcq("A garment part that allows it to be put on and taken off is an:",["Interfacing","Hem","Dart","Opening"],"D"),
mcq("Interfacing is used to give:",["Firmness and shape","Colour","Length","Fastening"],"A"),
mcq("A facing is mainly used to:",["Mark grain","Neaten raw edges","Close openings","Shorten sleeves"],"B"),
mcq("True bias strips are cut at an angle of:",["30°","180°","45°","90°"],"C"),
mcq("Markings are transferred onto fabric using:",["A zip","A press stud","Interfacing","Tailor's chalk"],"D")]}},
/* ===================== TECHNICAL SUBJECTS GRADE 11 ===================== */
{s:"aviation",g:"11",key:"g11-avn-systems",d:{strand:"2.0 Aircraft Systems",substrand:"Aircraft Structures, Powerplants and Systems",order:1,
notes:`## Aircraft structures
- **Truss** structure – a frame of tubes (early and light aircraft)
- **Monocoque** – the skin carries the loads
- **Semi-monocoque** – skin supported by **formers, frames, stringers and longerons** (most modern aircraft)
- **Wing parts:** **spars** (main load-carrying beams), **ribs** (give aerofoil shape), skin
**Materials:** aluminium alloys (light and strong), titanium (high temperatures), steel (landing gear), **composites** such as carbon fibre (light, strong, no corrosion).
## Flight controls
- **Ailerons** – on the wings; control **roll** (about the longitudinal axis)
- **Elevators** – on the horizontal stabiliser; control **pitch** (nose up/down, lateral axis)
- **Rudder** – on the vertical fin; controls **yaw** (nose left/right, vertical axis)
- **Flaps and slats** – increase **lift** at low speeds (take-off and landing)
- **Spoilers/speed brakes** – reduce lift and increase drag
- **Trim tabs** – reduce the pilot's control effort
## Powerplants
- **Piston engines** – drive a **propeller** (small aircraft); use **AVGAS**
- **Gas turbine (jet) engines** – **turbojet**, **turbofan** (most airliners), **turboprop** (e.g. regional aircraft), **turboshaft** (helicopters); use **Jet A-1** fuel
- Jet engine stages: **intake → compressor → combustion chamber → turbine → exhaust** ("suck, squeeze, bang, blow"); thrust follows **Newton's third law**
## Aircraft systems
- **Hydraulic** – operates landing gear, brakes and flight controls using pressurised fluid
- **Fuel** – tanks (often in wings), pumps, filters
- **Electrical** – generators, batteries, **APU** (auxiliary power unit) for ground power
- **Pneumatic** and **pressurisation/air conditioning** – keep cabin air breathable at altitude
- **Landing gear** – **tricycle** (nose wheel) or tail-wheel; retractable or fixed
- **Instruments:** **altimeter** (height), **airspeed indicator**, attitude indicator, heading indicator, vertical speed indicator
## Maintenance
Scheduled inspections, logbooks and certified engineers; regulated in Kenya by the **Kenya Civil Aviation Authority (KCAA)**.`,
questions:[mcq("The control surface that controls roll is the:",["Aileron","Rudder","Elevator","Flap"],"A"),
mcq("The rudder controls movement about the:",["Horizontal tail only","Vertical axis (yaw)","Lateral axis (pitch)","Longitudinal axis (roll)"],"B"),
mcq("Flaps are used mainly to:",["Steer on the ground","Store fuel","Increase lift at low speed","Increase cruising speed"],"C"),
mcq("The main load-carrying beams in a wing are the:",["Ribs","Stringers","Tabs","Spars"],"D"),
mcq("Most modern airliners use which type of engine?",["Turbofan","Piston","Turboshaft","Steam"],"A"),
mcq("The instrument that shows an aircraft's height is the:",["Fuel gauge","Altimeter","Airspeed indicator","Compass"],"B")]}},

{s:"aviation",g:"11",key:"g11-avn-navigation",d:{strand:"3.0 Flight Operations",substrand:"Air Navigation, Air Traffic Control and Human Factors",order:2,
notes:`## Air navigation
- **Pilotage** – flying by recognising landmarks (rivers, roads, mountains)
- **Dead reckoning** – using speed, time and heading to calculate position (**distance = speed × time**: 240 knots for 1.5 h = **360 nautical miles**)
- **Radio navigation** – **VOR**, **DME** (distance), **NDB**, and the **ILS** (Instrument Landing System) for guiding landings in poor visibility
- **Satellite navigation** – **GPS/GNSS**
**Units:** distance in **nautical miles**, speed in **knots** (nautical miles per hour), altitude in **feet**.
**Headings** in degrees from north (000°–360°); runway numbers are headings divided by 10 (runway **06** faces about **060°**).
## Charts and flight planning
Aeronautical charts show airports, airspace, navigation aids and terrain. A **flight plan** includes route, altitude, fuel, alternate airports and estimated times. **NOTAMs** warn of temporary hazards.
## Air Traffic Control (ATC)
Keeps aircraft safely separated and traffic flowing.
- **Ground control** – taxiing; **Tower** – take-off and landing; **Approach/Departure** – near the airport; **Area/en-route control** – cruising
- **Radar** and **transponders** identify aircraft
- Standard **phraseology** and the **phonetic alphabet** (Alpha, Bravo, Charlie…) avoid confusion
- **Squawk codes:** 7500 hijack, **7600 radio failure**, **7700 emergency**
## Human factors in aviation
Most accidents involve human error. The **"Dirty Dozen"** includes lack of communication, complacency, lack of knowledge, distraction, lack of teamwork, **fatigue**, lack of resources, pressure, lack of assertiveness, stress, lack of awareness and norms.
**Safety culture:** checklists, **Crew Resource Management (CRM)**, rest rules, reporting of incidents without blame, medical fitness, no alcohol before duty.
## Careers
Pilots, air traffic controllers, aircraft maintenance engineers, flight dispatchers, cabin crew, airport managers – trained in Kenya at institutions such as the **East African School of Aviation**.`,
questions:[mcq("Aircraft speed is usually measured in:",["Metres per minute","Miles per day","Knots","Kilometres per second"],"C"),
mcq("An aircraft flying at 240 knots for 1.5 hours covers:",["160 nautical miles","240 nautical miles","480 nautical miles","360 nautical miles"],"D"),
mcq("The system that guides aircraft to land in poor visibility is the:",["ILS","APU","CRM","NOTAM"],"A"),
mcq("The squawk code for a general emergency is:",["1200","7700","7500","7600"],"B"),
mcq("Runway 06 faces a heading of about:",["600°","160°","060°","006°"],"C"),
mcq("Flying by recognising landmarks is called:",["Dead reckoning","Radar control","Trimming","Pilotage"],"D")]}},

{s:"building_construction",g:"11",key:"g11-bld-walls",d:{strand:"3.0 Building Construction Processes",substrand:"Walling, Openings, Lintels and Arches",order:1,
notes:`## Walls
**Functions:** carry loads (**load-bearing** walls), divide space (**partitions**), provide security, privacy, weather protection, sound and heat insulation.
**Materials:** stone (machine-cut), burnt clay bricks, concrete blocks, **interlocking stabilised soil blocks (ISSB)** – cheap and eco-friendly, timber, prefabricated panels.
## Bonding
Arranging bricks/blocks so that **vertical joints do not line up** (avoid **continuous vertical joints**), spreading loads and making the wall strong.
- **Stretcher bond** – all stretchers; half-brick walls
- **English bond** – alternate courses of **headers and stretchers** (strongest)
- **Flemish bond** – headers and stretchers alternate **in each course** (attractive)
**Terms:** **course** (one layer), **header** (short face showing), **stretcher** (long face), **bed joint** (horizontal, about 10 mm), **perpend** (vertical joint), **quoin** (corner), **queen closer** (cut brick to maintain bond).
**Tools:** trowel, spirit level, plumb bob, line and pins, gauge rod, jointer.
**Mortar:** cement and sand (e.g. **1 : 4**) mixed with clean water; used within its working time.
**Damp-proof course (DPC)** – laid at least **150 mm above ground** to stop rising damp.
## Openings
Doors and windows provide access, light and **ventilation**. **Building regulations** require windows of at least about **10%** of the floor area for light. Frames are fixed with **hoop iron/ties** built into the wall.
## Lintels
A **lintel** spans an opening to **carry the load** of the wall above.
- **Reinforced concrete** (most common – steel bars in the **bottom (tension) zone**), steel, timber, stone
- Bearing on each side at least **150 mm**
## Arches
Curved structures that span openings by transferring loads **outwards and downwards** through wedge-shaped units (**voussoirs**) locked by the central **keystone**.
**Types:** semi-circular, segmental, flat (soldier), pointed (Gothic).
**Parts:** springing line, **span**, **rise**, intrados (inner curve), extrados (outer curve), abutments.
Arches are built on temporary **centering** until the mortar sets.`,
questions:[mcq("A bond with alternate courses of headers and stretchers is:",["English bond","Flemish bond","Stretcher bond","Stack bond"],"A"),
mcq("Bonding aims mainly to avoid:",["Openings","Continuous vertical joints","Horizontal joints","Use of mortar"],"B"),
mcq("A damp-proof course is laid to prevent:",["Wind damage","Termite flight","Rising damp","Fire"],"C"),
mcq("The member that carries the wall load above an opening is a:",["Sill","Quoin","Footing","Lintel"],"D"),
mcq("In a reinforced concrete lintel, the steel bars are placed in the:",["Bottom (tension) zone","Top only","Centre line","Outside face"],"A"),
mcq("The central wedge-shaped unit that locks an arch is the:",["Abutment","Keystone","Voussoir","Springer"],"B")]}},

{s:"building_construction",g:"11",key:"g11-bld-roofs",d:{strand:"3.0 Building Construction Processes / 4.0 Building Services",substrand:"Roofs, Finishes and Drainage",order:2,
notes:`## Roofs
**Functions:** protect from rain, sun and wind; insulate; add beauty; can **harvest rainwater**.
**Types:**
- **Flat roofs** – pitch below **10°**; concrete slabs (can be used as terraces)
- **Pitched roofs** – **lean-to/mono-pitch**, **gable** (two slopes with triangular end walls), **hipped** (slopes on all four sides – strong in wind)
**Roof members:** **wall plate** (fixed on top of the wall, receives rafters), **rafters**, **ridge board**, **purlins** (support roofing sheets), **ceiling joists/ties**, **struts**, **fascia board** (finishes rafter ends, holds gutters).
**Roof trusses** – triangulated frames of timber or steel that span wide buildings; the **triangle** is a rigid shape.
**Coverings:** iron/aluminium sheets (**mabati**), tiles (clay, concrete), thatch, **decra/stone-coated** sheets.
**Fixing:** roofing nails/screws with washers on the **ridges (crowns)** of corrugations; correct **overlap**; tie roof to walls with hoop iron to resist **wind uplift**.
## Wall and floor finishes
- **Plastering/rendering** – cement-sand mortar to make walls smooth and weatherproof (**render** = external; **plaster** = internal); applied after wetting the wall; **curing** prevents cracks
- **Painting** – primer/undercoat, then finishing coats (emulsion for walls, gloss for wood/metal)
- **Floor finishes** – cement screed, ceramic tiles, terrazzo, timber, vinyl
## Drainage and sanitation
- **Rainwater goods:** gutters and **downpipes** leading to tanks or drains
- **Soil and waste pipes** – **traps** (U-bends) hold a **water seal** to stop foul smells entering the house
- **Inspection chambers/manholes** at junctions and changes of direction
- Disposal to **sewers**, **septic tanks** with **soak pits**, or **pit latrines** (at least 30 m from water sources)
- Drains laid to the correct **gradient (fall)** so waste flows
## Building regulations
Approved plans, the **National Building Code**, the **National Construction Authority (NCA)** and county approvals ensure safety.`,
questions:[mcq("A roof with slopes on all four sides is a:",["Lean-to roof","Flat roof","Hipped roof","Gable roof"],"C"),
mcq("Purlins mainly support the:",["Foundations","Floor tiles","Windows","Roofing sheets"],"D"),
mcq("Roof trusses are strong because they are made of:",["Triangles","Squares","Circles","Single beams"],"A"),
mcq("Roofing sheet nails should be driven through the:",["Gutters","Crowns (ridges) of corrugations","Troughs","Edges only"],"B"),
mcq("A trap in a drainage pipe holds a water seal to:",["Store water","Filter food","Stop foul smells entering","Increase flow"],"C"),
mcq("External plastering of a wall is called:",["Screeding","Curing","Pointing","Rendering"],"D")]}},

{s:"electricity",g:"11",key:"g11-elc-ac",d:{strand:"1.0 Fundamentals of Electrical Technology",substrand:"Alternating Current Theory and Transformers",order:1,
notes:`## Alternating current (a.c.)
Current that **reverses direction** periodically; produced by **alternators**. Kenya's supply: **240 V (single phase)** / **415 V (three phase)** at **50 Hz**.
**Terms:**
- **Cycle**; **period T** (time for one cycle); **frequency f = 1/T** (Hz). At 50 Hz, T = **0.02 s**
- **Peak value (Vₘ)**, **peak-to-peak**, **instantaneous value**
- **r.m.s. (effective) value = 0.707 × peak** → a 240 V r.m.s. supply has a peak of about **339 V**
- **Average value = 0.637 × peak** (half cycle)
## A.C. circuits
- **Pure resistance** – current and voltage **in phase**
- **Pure inductance** – current **lags** voltage by 90°; **inductive reactance X_L = 2πfL**
- **Pure capacitance** – current **leads** voltage by 90°; **capacitive reactance X_C = 1/(2πfC)**
- **Impedance Z = V/I** (ohms); for series R–L: **Z = √(R² + X_L²)**. R = 3 Ω, X_L = 4 Ω → **Z = 5 Ω**
- **Power factor = cos φ = R/Z = true power ÷ apparent power**; poor power factor wastes capacity (improved using capacitors)
- **True power P = VI cos φ** (W); apparent power S = VI (VA)
## Transformers
Change a.c. voltage using **mutual induction**; do **not** work on steady d.c.
**Parts:** **laminated soft-iron core** (reduces **eddy current** losses), primary winding, secondary winding.
**Turns ratio:** **Vs/Vp = Ns/Np**
- **Step-up** (Ns > Np) – at power stations for transmission
- **Step-down** (Ns < Np) – phone chargers, distribution
Example: Np = 1 000, Ns = 50, Vp = 240 V → Vs = **12 V**.
**Ideal transformer:** VpIp = VsIs.
**Efficiency = output power ÷ input power × 100%**.
**Losses:** copper (I²R heating in windings – use thick wire), **eddy currents** (laminations), **hysteresis** (soft iron), flux leakage.
**Why high-voltage transmission?** For the same power, higher voltage means **smaller current**, so less **I²R loss** in cables.`,
questions:[mcq("The frequency of Kenya's mains supply is:",["50 Hz","60 Hz","240 Hz","100 Hz"],"A"),
mcq("The period of a 50 Hz supply is:",["0.2 s","0.02 s","0.5 s","50 s"],"B"),
mcq("The r.m.s. value of an a.c. voltage equals:",["2 × peak","Peak value","0.707 × peak","0.637 × peak"],"C"),
mcq("In a pure inductor, current:",["Leads the voltage by 90°","Is in phase","Is zero","Lags the voltage by 90°"],"D"),
mcq("A series circuit with R = 3 Ω and X_L = 4 Ω has impedance:",["5 Ω","7 Ω","1 Ω","12 Ω"],"A"),
mcq("A transformer with 1 000 primary turns and 50 secondary turns on 240 V gives:",["120 V","12 V","4 800 V","24 V"],"B"),
mcq("Transformer cores are laminated to reduce:",["Voltage","Frequency","Eddy current losses","Copper losses"],"C"),
mcq("Power is transmitted at high voltage to:",["Increase current","Make cables heavier","Increase frequency","Reduce current and I²R losses"],"D")]}},

{s:"electricity",g:"11",key:"g11-elc-machines",d:{strand:"2.0 Electrical Machines / 3.0 Electrical Installation",substrand:"D.C. and A.C. Machines, Earthing and Testing of Installations",order:2,
notes:`## D.C. generators and motors
- **Generator** – converts **mechanical → electrical** energy (electromagnetic induction; **Fleming's right-hand rule**)
- **Motor** – converts **electrical → mechanical** energy (motor effect; **Fleming's left-hand rule**)
**Main parts:** yoke, **field poles and windings**, **armature**, **commutator** (converts/reverses current), **carbon brushes**, bearings.
**Types of d.c. motor:** **series** (high starting torque – cranes, starter motors; must never run without load), **shunt** (nearly constant speed – lathes, fans), **compound**.
**Back e.m.f.** – opposes the supply in a running motor; a **starter** limits current when starting.
## A.C. machines
- **Alternator** – generates a.c.; rotating magnetic field
- **Three-phase induction motor** – most common industrial motor; **squirrel-cage rotor**; simple, robust, little maintenance (pumps, mills, compressors)
- **Single-phase motors** – need a **capacitor** or auxiliary winding to start (fans, fridges, washing machines)
- **Synchronous speed n = 60f/p** (p = pole pairs): 50 Hz, 2 pole pairs → **1 500 rev/min**
**Starting methods:** direct-on-line (small motors), **star-delta**, auto-transformer.
## Earthing
Connecting exposed metal parts to the **general mass of earth** so fault current flows safely and operates the fuse/breaker.
**Components:** **earth electrode (rod)**, earthing conductor, **main earthing terminal**; colour **green/yellow**.
## Protective devices
- **Fuses** and **MCBs** (miniature circuit breakers) – protect against **overcurrent**
- **RCD/RCCB (residual current device)** – trips when current leaks to earth (e.g. 30 mA) – protects people from **electric shock**
- **Surge protectors** and **lightning arresters**
## Inspection and testing of installations
Before connection to the supply:
1. **Visual inspection** – correct cables, polarity, workmanship
2. **Continuity of protective conductors** and **ring final circuits**
3. **Insulation resistance test** – using a **500 V insulation tester (megger)**; should be at least **1 MΩ**
4. **Polarity test** – switches and fuses in the **live (phase)** conductor only
5. **Earth electrode resistance** and **earth fault loop impedance**
6. RCD operation
**Cable colours (new):** live **brown**, neutral **blue**, earth **green/yellow**. Work only as a licensed electrician (**EPRA**).`,
questions:[mcq("An electric motor converts:",["Electrical energy to mechanical energy","Mechanical to electrical energy","Heat to electricity","Light to sound"],"A"),
mcq("A d.c. motor with high starting torque used in starter motors is the:",["Stepper motor","Series motor","Shunt motor","Synchronous motor"],"B"),
mcq("The synchronous speed of a 50 Hz motor with 2 pole pairs is:",["1 000 rev/min","750 rev/min","1 500 rev/min","3 000 rev/min"],"C"),
mcq("The device that protects people by tripping when current leaks to earth is an:",["MCB only","Ammeter","Transformer","RCD"],"D"),
mcq("Insulation resistance is tested using a:",["Megger (insulation tester)","Voltmeter only","Ammeter","Wattmeter"],"A"),
mcq("Switches and fuses should be connected in the:",["Any conductor","Live (phase) conductor","Neutral conductor","Earth conductor"],"B"),
mcq("The colour of the earth conductor is:",["Brown","Red","Green/yellow","Blue"],"C"),
mcq("The part of a d.c. machine that reverses current in the armature is the:",["Yoke","Field winding","Bearing","Commutator"],"D")]}},

{s:"metalwork",g:"11",key:"g11-mtw-machining",d:{strand:"4.0 Metal Processes",substrand:"Drilling, Lathe Work and Heat Treatment",order:1,
notes:`## Drilling
- **Machines:** hand drill, portable electric drill, **pillar/bench drilling machine**
- **Twist drill parts:** point (**118°** for general work), cutting lips, flutes, body, **shank** (straight or **taper** – Morse taper)
- **Process:** mark out, **centre punch** (guides the drill), clamp work in a **machine vice**, select speed, use **cutting fluid**, drill pilot hole for large sizes
- **Related operations:** countersinking (for screw heads), counterboring, **reaming** (accurate finish), **tapping** (internal threads)
- **Speed:** smaller drills and softer metals → higher speeds
## The centre lathe
Used to produce **cylindrical** work by rotating the workpiece against a cutting tool.
**Main parts:** **headstock** (spindle, gears), **tailstock** (supports long work, holds drills), **bed**, **carriage** with **saddle**, **cross-slide** and **compound slide**, **tool post**, lead screw.
**Work holding:** **3-jaw self-centring chuck** (round work), **4-jaw independent chuck** (irregular shapes), between centres, faceplate.
**Operations:** **facing** (flat end), **plain/parallel turning** (reducing diameter), **taper turning**, **knurling** (rough grip pattern), **parting off**, drilling, **thread cutting**.
**Cutting speed formula:** N = 1 000 × S ÷ (π × D) (S in m/min, D in mm). For S = 30 m/min, D = 50 mm → N ≈ **191 rev/min**.
**Safety:** remove the **chuck key** before starting, no loose clothing, goggles, stop the machine to measure.
## Heat treatment of steel
Changing properties by heating and cooling:
- **Hardening** – heat to red heat (above upper critical temperature) and **quench** rapidly in water/oil → hard but **brittle**
- **Tempering** – reheat hardened steel to a lower temperature (oxide colours: pale straw → brown → purple → blue) and cool → reduces brittleness, increases **toughness** (chisels, punches)
- **Annealing** – heat and cool **very slowly** (in the furnace/ashes) → **softest** state, relieves stress, easy to machine
- **Normalising** – heat and cool **in still air** → refines grain
- **Case hardening** – low-carbon steel given a hard **outer skin** (carburising) and tough core (gears)
Only **medium and high carbon steels** can be directly hardened.`,
questions:[mcq("The point angle of a general-purpose twist drill is:",["118°","90°","60°","45°"],"A"),
mcq("Before drilling, a centre punch is used to:",["Cool the drill","Guide the drill point","Cut threads","Hold the work"],"B"),
mcq("Producing a flat surface on the end of work in a lathe is:",["Parting off","Reaming","Facing","Knurling"],"C"),
mcq("The chuck used for irregular-shaped work is the:",["3-jaw self-centring chuck","Drill chuck","Collet only","4-jaw independent chuck"],"D"),
mcq("Heating steel and cooling it very slowly to make it soft is:",["Annealing","Hardening","Tempering","Quenching"],"A"),
mcq("Tempering hardened steel reduces its:",["Weight greatly","Brittleness","Length","Carbon content"],"B"),
mcq("A rough grip pattern on a tool handle made on the lathe is:",["Chamfering","Tapping","Knurling","Facing"],"C"),
mcq("Before starting a lathe you must always remove the:",["Tool post","Bed","Tailstock","Chuck key"],"D")]}},

{s:"metalwork",g:"11",key:"g11-mtw-welding",d:{strand:"4.0 Metal Joining and Finishing Processes",substrand:"Welding, Brazing and Metal Finishing",order:2,
notes:`## Permanent and temporary joints
- **Temporary:** nuts and bolts, screws (can be undone)
- **Permanent:** **rivets**, **soldering**, **brazing**, **welding**, adhesives
## Soldering and brazing
- **Soft soldering** – tin-lead or lead-free alloy, low temperature (about 180–250 °C); uses **flux** to clean and prevent oxidation; electronics, tin cans
- **Hard soldering/brazing** – brass or silver alloy (**spelter**), higher temperatures (above about 450 °C); stronger joints; uses **borax** flux
## Welding
Joins metals by **melting the parent metals together**, usually with a **filler rod**.
**1. Oxy-acetylene (gas) welding**
- **Oxygen cylinder – black**; **acetylene cylinder – maroon**
- Flame temperature about **3 200 °C**
- Flames: **neutral** (equal gases – most welding), **carburising** (excess acetylene), **oxidising** (excess oxygen – brass)
- Also used for **cutting** steel
**2. Electric arc welding (SMAW)**
- An electric **arc** between a **flux-coated electrode** and the work melts the metal; flux forms **slag** that protects the weld (chip it off)
- Equipment: transformer/welding machine, electrode holder, **earth clamp**, cables
- Other types: **MIG** (wire feed with shielding gas), **TIG** (tungsten electrode), spot welding (sheet metal, car bodies)
**Weld joints:** butt, lap, tee (fillet), corner, edge. **Positions:** flat (easiest), horizontal, vertical, overhead.
**Defects:** porosity, slag inclusion, undercut, cracks, lack of penetration.
## Welding safety
**Welding helmet/shield with dark filter** (arc light damages eyes – "arc eye"), leather gloves and apron, good **ventilation**, no flammable materials nearby, check for gas leaks with **soapy water** (never a flame), dry floor (shock).
## Metal finishing
Protects against **corrosion** and improves appearance:
- **Painting** (primer + top coat), **galvanising** (zinc coating – mabati), **electroplating** (chromium, nickel), **tin plating**, **powder coating**, **lacquering**, **oiling**, **blueing**
- Mechanical finishes: filing, **draw filing**, emery cloth, polishing, buffing`,
questions:[mcq("Which is a temporary joining method?",["Nuts and bolts","Welding","Riveting","Brazing"],"A"),
mcq("Flux is used in soldering to:",["Add strength only","Clean the joint and prevent oxidation","Colour the joint","Cool the joint"],"B"),
mcq("The acetylene cylinder is coloured:",["Green","Blue","Maroon","Black"],"C"),
mcq("The flame with equal oxygen and acetylene is the:",["Oxidising flame","Carburising flame","Cold flame","Neutral flame"],"D"),
mcq("In arc welding, the flux coating forms a protective layer called:",["Slag","Spelter","Borax","Rust"],"A"),
mcq("Gas leaks should be checked using:",["Petrol","Soapy water","A lit match","Bare hands"],"B"),
mcq("Coating steel with zinc to prevent rust is:",["Annealing","Blueing","Galvanising","Chromium plating"],"C"),
mcq("The easiest welding position is:",["Overhead","Vertical","Horizontal","Flat"],"D")]}},

{s:"power_mechanics",g:"11",key:"g11-pwm-engine",d:{strand:"4.0 Engines",substrand:"Engine Operation, Fuel, Cooling and Lubrication Systems",order:1,
notes:`## Four-stroke cycle (Otto cycle)
1. **Induction (intake)** – piston moves **down**, inlet valve open, air-fuel mixture enters
2. **Compression** – piston moves **up**, both valves closed, mixture compressed
3. **Power (expansion)** – spark plug ignites mixture (petrol) → piston forced **down**
4. **Exhaust** – piston moves up, exhaust valve open, burnt gases pushed out
One power stroke every **two crankshaft revolutions** (720°).
## Two-stroke engine
Completes the cycle in **one revolution**; uses **ports** instead of valves; lubricated by mixing **oil with petrol**; light and simple (motorcycles, chainsaws, outboard engines) but more fuel use and pollution.
## Petrol vs diesel engines
- **Petrol (spark ignition):** spark plug, carburettor or petrol injection, compression ratio about **8–12 : 1**
- **Diesel (compression ignition):** no spark plug; air compressed to high temperature (ratio about **14–22 : 1**) and fuel **injected** ignites by heat; **glow plugs** help cold starting; more economical, high torque (lorries, tractors)
## Engine measurements
- **Swept volume = π/4 × bore² × stroke**
- **Engine capacity = swept volume × number of cylinders** (e.g. 1 500 cc)
- **Compression ratio = (swept volume + clearance volume) ÷ clearance volume**: swept 450 cc, clearance 50 cc → **10 : 1**
## Fuel system
**Petrol:** tank → fuel pump → filter → carburettor/**fuel injectors** → inlet manifold. **Diesel:** tank → lift pump → filters → **injection pump** → injectors. Bleed air from diesel systems.
## Cooling system
Prevents **overheating** and keeps the engine at its best working temperature.
- **Air cooling** – **fins** and fans (motorcycles)
- **Water/liquid cooling** – **radiator**, **water pump**, **thermostat** (opens when engine warms up), hoses, fan, **coolant/antifreeze**
- Never open a hot radiator cap
## Lubrication system
Reduces **friction and wear**, cools, cleans, seals and prevents rust.
**Parts:** **sump**, oil strainer, **oil pump**, **oil filter**, oil galleries, dipstick, pressure warning light.
**Maintenance:** check oil level with the **dipstick** on level ground; change oil and filter at the recommended mileage; use the correct **grade** (e.g. SAE 15W-40).`,
questions:[mcq("In a four-stroke engine, the stroke in which the mixture enters is:",["Induction","Compression","Power","Exhaust"],"A"),
mcq("A four-stroke engine produces one power stroke every:",["Half a revolution","Two crankshaft revolutions","One revolution","Four revolutions"],"B"),
mcq("Diesel engines ignite fuel by:",["A battery directly","A carburettor","Heat of compression","A spark plug"],"C"),
mcq("Swept volume 450 cc and clearance volume 50 cc give a compression ratio of:",["9 : 1","8 : 1","5 : 1","10 : 1"],"D"),
mcq("The part that opens to allow coolant to the radiator when the engine warms up is the:",["Thermostat","Water pump","Fan belt","Radiator cap"],"A"),
mcq("Two-stroke engines are commonly lubricated by:",["Grease in the tank","Mixing oil with the petrol","A separate sump only","Water"],"B"),
mcq("The engine oil level is checked using the:",["Spark plug","Fuel gauge","Dipstick","Thermostat"],"C"),
mcq("A main function of lubrication is to:",["Increase friction","Ignite fuel","Charge the battery","Reduce friction and wear"],"D")]}},

{s:"power_mechanics",g:"11",key:"g11-pwm-transmission",d:{strand:"3.0 Vehicle Systems",substrand:"Transmission, Brakes, Steering and Vehicle Electrics",order:2,
notes:`## Transmission system
Transfers power from the engine to the driving wheels.
**Engine → clutch → gearbox → propeller shaft → final drive and differential → half shafts → wheels**
- **Clutch** – connects/disconnects the engine from the gearbox for smooth starting and gear changing (friction plate, pressure plate, release bearing)
- **Gearbox** – gives different **torque and speed ratios**; low gears – high torque for starting/climbing; **reverse** gear; manual or **automatic**
- **Gear ratio = teeth on driven gear ÷ teeth on driver**: driver 15 teeth, driven 45 → **3 : 1**
- **Propeller shaft** with **universal joints** (allow changes of angle)
- **Differential** – allows the outer wheel to turn **faster** than the inner wheel when **cornering**
- Front-wheel drive vehicles use **constant velocity (CV) joints**
## Braking system
Converts kinetic energy into **heat** by friction.
- **Drum brakes** – shoes push against a rotating drum
- **Disc brakes** – **pads** squeeze a rotating disc; better cooling (front wheels)
- **Hydraulic brakes** – pedal → **master cylinder** → brake fluid → **wheel cylinders/callipers** (Pascal's principle)
- **Air brakes** – lorries and buses
- **Handbrake (parking brake)** – mechanical
- **ABS** prevents wheels locking during hard braking
**Maintenance:** check brake fluid level, bleed air from lines, replace worn pads/linings.
## Steering system
Steering wheel → steering column → **steering box/rack and pinion** → tie rods → stub axles. **Power steering** reduces effort. **Wheel alignment** (camber, castor, toe-in) prevents uneven tyre wear.
## Suspension
Springs (leaf, coil), **shock absorbers** (dampers) – give comfort and keep tyres in contact with the road.
## Vehicle electrical system
- **Battery** – 12 V **lead-acid** (six cells of about 2 V); check electrolyte, clean terminals
- **Charging system** – **alternator** driven by the fan belt; **regulator** controls voltage
- **Starting system** – **starter motor** and solenoid
- **Ignition system** (petrol) – ignition coil steps up voltage to thousands of volts for the **spark plugs**
- **Lighting and signalling** – headlamps, indicators, brake lights, horn; **fuses** protect circuits`,
questions:[mcq("The part that disconnects the engine from the gearbox is the:",["Clutch","Differential","Propeller shaft","Alternator"],"A"),
mcq("A driver gear of 15 teeth turns a driven gear of 45 teeth. The gear ratio is:",["15 : 1","3 : 1","1 : 3","45 : 1"],"B"),
mcq("The differential allows wheels to:",["Change gear","Steer the car","Turn at different speeds when cornering","Stop together"],"C"),
mcq("Hydraulic brakes work on:",["Ohm's law","Archimedes' principle","Hooke's law","Pascal's principle"],"D"),
mcq("ABS prevents:",["Wheels locking during hard braking","Engine overheating","Battery discharge","Tyre punctures"],"A"),
mcq("A car battery is usually:",["6 V nickel","12 V lead-acid","240 V a.c.","1.5 V dry cell"],"B"),
mcq("The vehicle battery is charged by the:",["Ignition coil","Spark plug","Alternator","Starter motor"],"C"),
mcq("Shock absorbers are part of the:",["Braking system","Fuel system","Ignition system","Suspension system"],"D")]}},

{s:"woodwork",g:"11",key:"g11-wdw-machines",d:{strand:"3.0 Wood Processes and Products",substrand:"Woodwork Machines, Boards and Fittings",order:1,
notes:`## Woodworking machines
- **Circular saw** – ripping and cross-cutting; use the **riving knife** (prevents binding/kick-back), blade guard and **push stick**
- **Band saw** – cutting **curves** and irregular shapes
- **Planer/thicknesser** – **surface planing** (flat face and edge) and thicknessing to size
- **Mortiser** – cuts **mortises** (chisel or chain)
- **Wood lathe** – **turning** round items (table legs, bowls) using gouges and chisels; between centres or on a faceplate
- **Router** – grooves, rebates, mouldings
- **Portable power tools** – electric drill, jigsaw, orbital sander, power planer
**Machine safety:** guards in place, **push sticks**, goggles and ear protection, no loose clothing or jewellery, sharp blades, switch off and isolate before adjusting, one operator at a time, never remove waste near a running blade.
## Manufactured boards
Made to give **large, stable sheets** that do not warp much:
- **Plywood** – thin **veneers** glued with grain **at right angles** in alternate layers (odd number of plies) – strong in all directions
- **Blockboard** – strips of wood core between veneers
- **Chipboard (particle board)** – wood chips and resin; cheap, often **melamine**-faced; weak in screws and water
- **Hardboard** – compressed fibres; one smooth face (backs of cupboards, drawer bottoms)
- **MDF (medium density fibreboard)** – smooth, easy to shape and paint
**Advantages:** large sizes, uniform strength, stable, uses waste wood. **Disadvantages:** edges need covering (**lipping/edge banding**), some are weakened by moisture.
## Fittings and fixtures
- **Hinges** – butt hinges (doors), tee hinges (gates), piano hinges, concealed hinges (kitchen cabinets)
- **Locks, catches** (magnetic, ball), handles, knobs, **drawer runners**, **knock-down fittings** (flat-pack furniture), brackets
- **Fasteners:** nails (round wire, oval, panel pins), **screws** (countersunk, round-head), bolts, dowels
**Screw sizes** are given by gauge and length; **pilot holes** prevent splitting; **countersink** screw heads below the surface.`,
questions:[mcq("The machine best for cutting curves in wood is the:",["Band saw","Circular saw","Planer","Mortiser"],"A"),
mcq("The riving knife on a circular saw prevents:",["Rust","Binding and kick-back","Dust","Noise"],"B"),
mcq("Round table legs are made on the:",["Band saw","Thicknesser","Wood lathe","Mortiser"],"C"),
mcq("Plywood is strong in all directions because its veneers are:",["All in the same direction","Made of chips","Compressed fibres","Glued with grain at right angles"],"D"),
mcq("A board with one smooth face used for cupboard backs is:",["Hardboard","Blockboard","Plywood","Solid timber"],"A"),
mcq("Pilot holes are drilled before screwing to:",["Save glue","Prevent the wood splitting","Make screws loose","Colour the wood"],"B")]}},

{s:"woodwork",g:"11",key:"g11-wdw-finishing",d:{strand:"3.0 Wood Processes / 4.0 Related Drawing",substrand:"Wood Finishing, Preservation and Working Drawings",order:2,
notes:`## Wood finishes
Protect wood from moisture, dirt and wear and **bring out the beauty of the grain**.
**Surface preparation:** remove marks, fill holes with **wood filler/stopping**, **sand** with the grain using finer grades of **glasspaper** (e.g. 80 → 120 → 180), remove dust.
**Types of finish:**
- **Stains** – change colour without hiding grain (water, spirit, oil stains)
- **Varnish** (polyurethane) – hard, clear, waterproof coat
- **French polish** (shellac in methylated spirit) – high gloss, applied with a **rubber**
- **Lacquer** – quick-drying, sprayed
- **Paint** – primer → undercoat → gloss/top coat; hides grain
- **Oil** (linseed, teak oil) and **wax polish** – natural look
Apply in a **dust-free, ventilated** area; brush along the grain; rub down lightly between coats.
## Wood preservation
Protects timber from **fungi (rot)**, **insects (termites, beetles)** and weather, especially outdoors and in contact with soil.
- **Creosote** (oily, smells strongly – fence posts, poles)
- **Water-borne preservatives** – e.g. **CCA** (copper-chrome-arsenic) under **pressure treatment** (power and telephone poles)
- **Organic solvent** preservatives
**Methods:** brushing, spraying, **dipping/steeping**, **pressure impregnation** (deepest penetration).
**Natural durability:** some timbers resist decay naturally (e.g. **mvule**, camphor, teak).
Handle chemicals with gloves and keep them away from food and water.
## Wood defects (review)
Knots, **shakes** (splits), checks, **warping** (bow, cup, twist, spring), decay, insect damage – reduced by correct **seasoning**.
## Working drawings
Communicate the design accurately for making.
- **Orthographic projection** – **front elevation, end elevation, plan** (first angle or **third angle**)
- **Isometric** and **oblique** pictorial views; **exploded views** show how parts fit
- **Sectional views** show joint details
- **Dimensions** in **millimetres**; scale (e.g. 1 : 5)
- **Cutting list** – part name, number, length × width × thickness, material
- **Title block** – name, title, scale, date
**Costing:** materials (cutting list), fittings, finishes, labour and overheads.`,
questions:[mcq("Wood is sanded mainly:",["In circles only","Against knots","Along the grain","Across the grain"],"C"),
mcq("A finish that changes colour without hiding the grain is a:",["Paint","Filler","Primer","Stain"],"D"),
mcq("French polish is made from:",["Shellac in methylated spirit","Linseed oil and water","Creosote","Paint thinner"],"A"),
mcq("The method of preservation giving the deepest penetration is:",["Dipping briefly","Pressure impregnation","Brushing","Spraying"],"B"),
mcq("A list showing sizes and number of parts to be cut is a:",["Elevation","Section","Cutting list","Title block"],"C"),
mcq("A drawing showing front, end and plan views is:",["Isometric drawing","Perspective","Freehand sketch","Orthographic projection"],"D")]}},

{s:"media_technology",g:"11",key:"g11-mdt-journalism",d:{strand:"2.0 Media Components",substrand:"Broadcast Journalism, Scriptwriting and Graphic Design",order:1,
notes:`## News and journalism
**News values** – what makes a story newsworthy: **timeliness**, **proximity**, **prominence** (famous people), **impact/consequence**, conflict, human interest, novelty.
**The 5 Ws and H:** **Who, What, When, Where, Why** and **How**.
**Inverted pyramid** – the most important facts first (the **lead/intro**), then supporting details.
**Broadcast news:** short sentences, conversational style, written for the **ear**; voice-overs, sound bites, **anchor/presenter**, **field reporter**, packages.
## Scriptwriting
- **Script** – written plan of words and actions for radio, TV or film
- **Radio script** – presenter lines, **SFX** (sound effects), **music** cues
- **TV/film script** – **scene headings** (INT./EXT., location, DAY/NIGHT), action, dialogue, **camera directions**
- **Two-column (A/V) script** – **video** on the left, **audio** on the right (documentaries, adverts)
- **Storyboard** – drawings of each shot with notes; plans visuals before shooting
- Story structure: **beginning (setup), middle (conflict), end (resolution)**
## Graphic design
**Elements:** line, shape, colour, texture, space, **typography**, images.
**Principles:** **balance**, **contrast**, **alignment**, **hierarchy** (most important first), **repetition/consistency**, **white space**, proximity.
- **Colour models:** **RGB** for screens, **CMYK** for print
- **Raster** images (pixels – photos; lose quality when enlarged) vs **vector** graphics (paths – logos; scale without losing quality)
- **Resolution:** about **300 dpi** for print, 72–96 ppi for screens
- **Tools:** Canva, Adobe Photoshop/Illustrator, GIMP, Inkscape
- Products: posters, logos, brochures, social media posts, book covers
## Ethics and law
Accuracy, fairness, **balance**, independence, protecting sources, avoiding **hate speech** and **fake news**, respecting **privacy** and **copyright** (get permission; credit sources). Kenya's **Media Council of Kenya** sets the **Code of Conduct** for journalists.`,
questions:[mcq("Placing the most important facts first in a news story is the:",["Inverted pyramid","Storyboard","Two-column script","Hierarchy rule"],"A"),
mcq("The news value 'proximity' means the story is:",["Funny","Close to the audience","Very old","About famous people only"],"B"),
mcq("Drawings of each planned shot with notes form a:",["Lead","Logo","Storyboard","Cutting list"],"C"),
mcq("The colour model used for printing is:",["RGB","HTML","MP4","CMYK"],"D"),
mcq("Graphics that can be enlarged without losing quality are:",["Vector graphics","Raster images","JPEG photos","Low-resolution images"],"A"),
mcq("The body that sets the code of conduct for journalists in Kenya is the:",["EPRA","Media Council of Kenya","KCAA","NCA"],"B")]}},

{s:"media_technology",g:"11",key:"g11-mdt-digital",d:{strand:"3.0 Digital Media and Entrepreneurship",substrand:"Social Media, Digital Marketing and Media Laws",order:2,
notes:`## Digital and social media
Platforms: **YouTube**, TikTok, Facebook, Instagram, X (Twitter), WhatsApp, podcasts, blogs.
**Features:** user-generated content, instant sharing, interaction (likes, comments), **algorithms** that decide what users see, **hashtags**, live streaming.
## Content creation
- Know your **target audience** and purpose
- Plan with a **content calendar**
- Use good lighting, clear sound and steady shots (a phone **tripod**/gimbal)
- Short videos with a strong **hook** in the first seconds; captions for viewers without sound
- Edit with apps such as CapCut, DaVinci Resolve, Audacity (audio)
- Measure performance with **analytics** – views, reach, **engagement rate**, watch time
**Engagement rate = (likes + comments + shares) ÷ followers × 100**: 300 interactions with 6 000 followers → **5%**.
## Digital marketing
- **SEO** (search engine optimisation) – helping content appear in search results
- **Influencer marketing**, paid adverts, email marketing
- **Branding** – logo, colours, consistent voice
- **Monetisation** – ads revenue, sponsorships, affiliate links, selling products/services, paid subscriptions
## Media entrepreneurship
Opportunities: photography and videography for events, graphic design, video editing, **podcasting**, social media management for businesses, printing and branding.
**Business basics:** business plan, pricing, registering the business, **contracts**, invoicing, customer care, building a **portfolio**.
## Media laws and responsibility
- **Copyright Act** – protects creators' works; using others' music or videos without permission can get content removed
- **Computer Misuse and Cybercrimes Act (2018)** – cyber-bullying, false publications
- **Data Protection Act (2019)** – consent before sharing people's personal data/photos
- **Defamation** – false statements that damage someone's reputation (**libel** = written/published; **slander** = spoken)
- Consent and **child protection** – do not publish children's images without parental consent
## Media literacy
Check facts before sharing, identify the source, look for **bias**, recognise **deepfakes** and manipulated images, and think about the purpose of messages.`,
questions:[mcq("Software rules that decide what social media users see are:",["Captions","Tripods","Algorithms","Hashtags"],"C"),
mcq("300 interactions with 6 000 followers gives an engagement rate of:",["50%","0.5%","20%","5%"],"D"),
mcq("Helping content appear higher in search results is:",["SEO","CMYK","ABS","CRM"],"A"),
mcq("A false published statement that damages someone's reputation is:",["Branding","Libel","Slander","Copyright"],"B"),
mcq("Before publishing a child's photo you need:",["A tripod","A hashtag","Parental consent","Many likes"],"C"),
mcq("Fake videos made with AI to look real are called:",["Podcasts","Storyboards","Vectors","Deepfakes"],"D")]}},

{s:"marine_fisheries",g:"11",key:"g11-mrn-postharvest",d:{strand:"3.0 Capture Fisheries / 4.0 Fish Post-Harvest",substrand:"Fishing Gear and Methods, and Fish Handling, Processing and Preservation",order:1,
notes:`## Fishing gear and methods
- **Gill nets** – catch fish by the **gills**; **mesh size** determines the size caught (larger mesh lets young fish escape)
- **Seine nets** – **beach seines** (dragged to the shore – damage breeding grounds; restricted) and **purse seines** (encircle shoals at sea)
- **Trawl nets** – cone-shaped nets **dragged** by boats (bottom and mid-water trawling)
- **Hook and line**, **long lines** (many baited hooks – tuna)
- **Traps and pots** – basket traps (malema/madema), lobster pots
- **Cast nets**, scoop nets, **spears**
**Illegal/destructive methods:** fish poison, **dynamite**, **monofilament nets**, undersized mesh, fishing in breeding areas.
**Fishing crafts:** dug-out canoes, **dhows**, fibreglass boats, motorised vessels.
## Fish spoilage
Fish spoils fast because of high water and protein content, **bacteria**, **enzymes** (autolysis) and **oxidation** of oils (rancidity). Tropical temperatures speed spoilage.
**Signs of fresh fish:** **bright, bulging eyes**; **red gills**; firm flesh that springs back; shiny skin; fresh sea smell. **Spoilt fish:** sunken cloudy eyes, brown/grey gills, soft flesh, bad smell.
## Handling and processing
Keep fish **cool, clean and quick**: ice (fish to ice about **1 : 1**), clean boats and crates, avoid sun, gut and wash with clean water.
**Processing:** scaling, gutting, filleting, **value addition** (fish fingers, sausages, fish meal from waste, oil, skins for leather).
## Preservation methods
- **Chilling/icing** and **freezing** (cold rooms, solar-powered coolers at **landing beaches**)
- **Sun drying** on **raised drying racks** (cleaner than drying on the ground) – dagaa/omena
- **Salting** (dry salting, brining) – draws out water
- **Smoking** (hot or cold smoking) – dries and adds flavour (improved smoking kilns reduce wood use)
- **Canning** (tuna), **fermentation**
## Quality and marketing
Hygiene standards, **Beach Management Units (BMUs)**, cold chains, **Kenya Fisheries Service** regulations, certification for export.`,
questions:[mcq("Gill nets catch fish by their:",["Gills","Tails","Fins only","Eyes"],"A"),
mcq("A larger mesh size in nets helps to:",["Increase poisoning","Let young fish escape","Catch more small fish","Kill fish faster"],"B"),
mcq("A sign of fresh fish is:",["Soft flesh","Grey gills","Bright, bulging eyes","Sunken cloudy eyes"],"C"),
mcq("Fish spoil quickly mainly due to:",["Too much salt","Low water content","Freezing","Bacteria and enzymes"],"D"),
mcq("Drying fish on raised racks is better because it is:",["Cleaner","Slower","Cheaper than nothing","Wetter"],"A"),
mcq("Which is a destructive fishing method?",["Basket traps","Dynamite fishing","Hook and line","Correct-mesh gill nets"],"B"),
mcq("Smoking preserves fish by:",["Raising its pH only","Freezing it","Drying it and adding protective chemicals from smoke","Adding water"],"C"),
mcq("Community groups that manage fish landing sites are:",["Water Resource Authorities","Cooperative banks","County assemblies","Beach Management Units"],"D")]}},

{s:"marine_fisheries",g:"11",key:"g11-mrn-management",d:{strand:"4.0 Fisheries Management and Conservation",substrand:"Fisheries Management, Marine Conservation and the Blue Economy",order:2,
notes:`## Why manage fisheries?
Fish are a **renewable** resource only if harvested **sustainably**. **Overfishing** reduces stocks, catch sizes and incomes.
**Maximum Sustainable Yield (MSY)** – the largest catch that can be taken year after year without reducing the stock.
## Management tools
- **Licensing** of fishers and boats
- **Closed seasons** (during breeding) and **closed areas** (breeding grounds)
- **Gear restrictions** – minimum **mesh sizes**, banning beach seines and monofilament nets
- **Size limits** – minimum landing size so fish breed at least once
- **Catch quotas** and limiting the number of boats
- **Co-management** through **Beach Management Units (BMUs)**
- **Monitoring, control and surveillance** (patrols, vessel monitoring systems)
- **Restocking** with fingerlings
Main law: the **Fisheries Management and Development Act (2016)**; institutions: **Kenya Fisheries Service**, **KMFRI** (Kenya Marine and Fisheries Research Institute).
## Threats to aquatic ecosystems
- Overfishing and illegal fishing
- **Pollution** – sewage, plastics, oil spills, fertiliser run-off causing **eutrophication** and algal blooms
- **Invasive species** – e.g. **water hyacinth** on Lake Victoria; the introduced **Nile perch** reduced many native cichlid species
- Destruction of **mangroves**, **coral reefs** and **seagrass beds** (nursery areas)
- **Climate change** – warmer water, **coral bleaching**, ocean acidification
## Conservation
- **Marine protected areas** – **marine national parks and reserves** (e.g. **Watamu**, Malindi, **Kisite-Mpunguti**, Mombasa)
- **Mangrove restoration** – mangroves protect coastlines, store carbon and are fish nurseries
- Protecting endangered species (sea turtles, dugongs) and avoiding **by-catch**
- Clean-ups, reducing plastics, treating waste water
## The Blue Economy
Sustainable use of ocean, lake and river resources for growth and jobs: fisheries, **aquaculture**, shipping and ports (Mombasa, Lamu), tourism, marine energy, seaweed farming. Kenya has an **Exclusive Economic Zone (EEZ)** extending **200 nautical miles** offshore.`,
questions:[mcq("The largest catch that can be taken yearly without reducing the stock is the:",["Maximum Sustainable Yield","Overfishing limit","Gross margin","Exclusive Economic Zone"],"A"),
mcq("Stopping fishing during breeding periods is a:",["By-catch","Closed season","Catch quota","Licence"],"B"),
mcq("The invasive weed that affects Lake Victoria is:",["Mangrove","Napier grass","Water hyacinth","Seagrass"],"C"),
mcq("Mangroves are important because they:",["Cause pollution","Stop all rain","Are invasive","Act as fish nurseries and protect coastlines"],"D"),
mcq("An example of a marine protected area in Kenya is:",["Watamu Marine National Park","Lake Nakuru","Aberdare Forest","Tsavo West"],"A"),
mcq("Kenya's Exclusive Economic Zone extends offshore for:",["1 000 miles","200 nautical miles","12 nautical miles","50 kilometres"],"B"),
mcq("Warmer sea water causing corals to lose colour is:",["Restocking","Upwelling","Coral bleaching","Eutrophication"],"C"),
mcq("The research institute for marine and fisheries in Kenya is:",["KCAA","EPRA","NCA","KMFRI"],"D")]}},
/* ===================== SOCIAL SCIENCES GRADE 11 ===================== */
{s:"history_citizenship",g:"11",key:"g11-his-colonialkenya",d:{strand:"1.0 Themes in Kenyan History and Citizenship",substrand:"Colonial Economy and the Struggle for Independence in Kenya",order:1,
notes:`## The colonial economy
- **Uganda Railway** (Mombasa to Kisumu, completed **1901**) – opened the interior; built mainly by **Indian** labourers; led to settlement and towns (Nairobi grew from a railway depot)
- **Land alienation** – fertile land in the central highlands and Rift Valley ("**White Highlands**") given to European settlers; Africans moved to **reserves**
- **Settler agriculture** – coffee, tea, sisal, wheat, dairy; Africans were at first **barred from growing cash crops** like coffee
- **Labour** – **hut and poll taxes** forced Africans into wage labour; **kipande** (identity/registration document worn around the neck) controlled movement; forced labour; **squatters** on settler farms
- **Swynnerton Plan (1954)** – land consolidation and allowing Africans to grow cash crops
## Early African political associations
**East African Association** (Harry Thuku, 1921 – arrested 1922), **Kikuyu Central Association (KCA)**, **Young Kavirondo Association**, **Ukamba Members Association**, **Taita Hills Association** – protested land loss, taxes, kipande and forced labour.
## Kenya African Union (KAU) and Mau Mau
- **KAU** formed **1944**; led by **Jomo Kenyatta** from 1947
- **Mau Mau** (Kenya Land and Freedom Army) – armed struggle for land and freedom; **State of Emergency** declared **October 1952**; leaders such as **Dedan Kimathi** (executed 1957); the **Kapenguria Six** (Kenyatta, Kaggia, Kubai, Karumba, Ngei, Oneko) jailed
- Effects: thousands killed and detained, villagisation, but colonial rule was weakened
## Road to independence
- Constitutional changes allowed more **African members (LegCo)** – e.g. **Lyttelton (1954)** and **Lennox-Boyd (1958)** constitutions
- **Lancaster House Conferences** (London, 1960, 1962, 1963) prepared the independence constitution
- **KANU** and **KADU** formed in **1960**; KADU supported **majimbo** (regionalism)
- **Internal self-government** – 1 June **1963** (**Madaraka Day**)
- **Independence** – **12 December 1963** (**Jamhuri Day**); Kenya became a **republic** on 12 December **1964** with Kenyatta as President
## Lessons for citizens
Value **patriotism**, sacrifice of heroes (honoured on **Mashujaa Day, 20 October**), unity and justice.`,
questions:[mcq("The Uganda Railway reached Kisumu in:",["1901","1895","1920","1963"],"A"),
mcq("The kipande was used by the colonial government to:",["Register voters","Control African movement and labour","Pay pensions","Grant land titles"],"B"),
mcq("The leader of the East African Association arrested in 1922 was:",["Tom Mboya","Oginga Odinga","Harry Thuku","Dedan Kimathi"],"C"),
mcq("The State of Emergency in Kenya was declared in:",["1944","1960","1963","1952"],"D"),
mcq("The Swynnerton Plan (1954) allowed Africans to:",["Grow cash crops","Own the White Highlands only","Join the army","Avoid taxes"],"A"),
mcq("Kenya's independence constitution was prepared at the:",["Bandung Conference","Lancaster House Conferences","Berlin Conference","Arusha Conference"],"B"),
mcq("Kenya attained independence on:",["20 October 1952","12 December 1964","12 December 1963","1 June 1963"],"C"),
mcq("KADU supported a system of government called:",["One-party state","Monarchy","Military rule","Majimbo (regionalism)"],"D")]}},

{s:"history_citizenship",g:"11",key:"g11-his-postindependence",d:{strand:"1.0 Themes in Kenyan History and Citizenship",substrand:"Political and Constitutional Developments in Kenya since 1963",order:2,
notes:`## The Kenyatta era (1963–1978)
- **1964** – Kenya became a **republic**; KADU dissolved and joined KANU – Kenya became a **de facto one-party state**
- **1966** – the **Kenya People's Union (KPU)** formed by **Oginga Odinga**; banned in **1969**
- **Sessional Paper No. 10 of 1965** – "African Socialism"
- Challenges: land, unemployment, political assassinations (**Tom Mboya, 1969**; **J. M. Kariuki, 1975**)
## The Moi era (1978–2002)
- **Daniel arap Moi** became President in **1978** after Kenyatta's death; **Nyayo** philosophy (peace, love, unity)
- **1982** – **Section 2A** made Kenya a **de jure one-party state**; an attempted coup in August 1982
- **1988** – **mlolongo** (queue) voting
- **1991** – Section 2A repealed → return of **multi-party democracy**; multi-party elections in **1992** and 1997
- **8-4-4** system of education introduced in **1985**
## Kibaki and after (2002–)
- **2002** – **NARC** coalition won; **Mwai Kibaki** President; **free primary education (2003)**
- **2007–2008 post-election violence** – over 1 000 people killed; resolved by the **National Accord** (Kofi Annan mediation) and a **Grand Coalition Government**
- **2010** – **new Constitution** promulgated on **27 August 2010** after a referendum
- **2013** – first general election under the new constitution; **Uhuru Kenyatta** President; **devolution** to **47 counties**
- **2022** – **William Ruto** elected President
## The Constitution of Kenya 2010 – key features
- **Bill of Rights** (Chapter 4)
- **Devolved government** – national and **47 county governments**
- **Bicameral Parliament** – **National Assembly** and **Senate**
- Independent commissions (e.g. **IEBC**), independent **Judiciary** with a **Supreme Court**
- Chapter 6 – **Leadership and Integrity**
## Citizenship
Citizenship by **birth** or by **registration**; dual citizenship allowed. Rights come with **responsibilities**: obeying laws, paying taxes, voting, protecting the environment and promoting national unity.`,
questions:[mcq("Kenya became a republic in:",["1964","1963","1969","1978"],"A"),
mcq("The Kenya People's Union was formed by:",["Ronald Ngala","Oginga Odinga","Tom Mboya","Daniel arap Moi"],"B"),
mcq("Section 2A which made Kenya a one-party state was repealed in:",["1978","2002","1991","1982"],"C"),
mcq("Free primary education was introduced in Kenya in:",["1985","1963","2010","2003"],"D"),
mcq("The current Constitution of Kenya was promulgated in:",["2010","2002","2013","1992"],"A"),
mcq("Under the 2010 Constitution, Kenya has how many counties?",["50","47","8","42"],"B"),
mcq("The two houses of Kenya's Parliament are:",["LegCo and KANU","County Assembly and Supreme Court","National Assembly and Senate","Cabinet and Judiciary"],"C"),
mcq("The Bill of Rights is found in Chapter ___ of the Constitution:",["6","1","11","4"],"D")]}},

{s:"history_citizenship",g:"11",key:"g11-his-world",d:{strand:"2.0 African and International Themes",substrand:"Decolonisation in Africa, the World Wars and the Cold War",order:3,
notes:`## Decolonisation in Africa
- **Ghana** – first sub-Saharan colony to gain independence (**6 March 1957**) under **Kwame Nkrumah** and the **Convention People's Party (CPP)**; used strikes, boycotts and "**positive action**"
- **Tanganyika** – independence **1961** under **Julius Nyerere** (TANU); united with Zanzibar to form **Tanzania** in **1964**
- **Algeria** – armed struggle by the **FLN** against France (1954–1962)
- **Mozambique and Angola** – armed struggles against Portugal; independence **1975** (FRELIMO in Mozambique)
- **Zimbabwe** – liberation war; independence **1980**
- **South Africa** – **apartheid** (racial segregation from **1948**); resistance by the **ANC**; **Nelson Mandela** imprisoned for 27 years, released **1990**; first democratic election **1994** – Mandela became President
## The World Wars
- **First World War (1914–1918)** – causes: alliances, militarism, imperial rivalry, nationalism; immediate cause – assassination of **Archduke Franz Ferdinand** (1914). In East Africa, Britain fought Germany (Lettow-Vorbeck); Africans served as soldiers and **carrier corps**. Ended with the **Treaty of Versailles (1919)**; **League of Nations** formed
- **Second World War (1939–1945)** – causes: weaknesses of the Versailles treaty, failure of the League of Nations, rise of **Hitler** (Nazism) and fascism, invasion of **Poland (1939)**. Africans fought in Ethiopia, North Africa and Burma. Ended in 1945; atomic bombs on Hiroshima and Nagasaki
**Effects on Africa:** ex-servicemen returned with new ideas, growth of **nationalism**, weakening of colonial powers, formation of the **United Nations (1945)**
## The Cold War (about 1945–1991)
Tension between the **USA (capitalism)** and the **USSR (communism)** without direct war between them.
- **Features:** arms race (nuclear weapons), space race, military alliances (**NATO** and the **Warsaw Pact**), propaganda, proxy wars (Korea, Vietnam, Angola)
- **Berlin Wall** built 1961, fell **1989**; the **USSR collapsed in 1991**
- **Non-Aligned Movement** – countries (including Kenya) that did not formally join either bloc
## African unity
**OAU** formed **1963** in Addis Ababa; replaced by the **African Union (AU)** in **2002**.`,
questions:[mcq("The first sub-Saharan African colony to gain independence was:",["Ghana","Kenya","Nigeria","Tanzania"],"A"),
mcq("Apartheid in South Africa was officially introduced in:",["1994","1948","1910","1960"],"B"),
mcq("Nelson Mandela became President of South Africa in:",["1964","2002","1994","1990"],"C"),
mcq("The immediate cause of the First World War was the assassination of:",["Adolf Hitler","Winston Churchill","Kwame Nkrumah","Archduke Franz Ferdinand"],"D"),
mcq("The organisation formed after the Second World War to keep world peace is the:",["United Nations","League of Nations","OAU","NATO"],"A"),
mcq("The Cold War was mainly between:",["France and Algeria","USA and USSR","Britain and Germany","Kenya and Uganda"],"B"),
mcq("Countries that did not join either Cold War bloc formed the:",["NATO","Commonwealth only","Non-Aligned Movement","Warsaw Pact"],"C"),
mcq("The OAU was replaced by the African Union in:",["1963","1991","2010","2002"],"D")]}},

{s:"geography",g:"11",key:"g11-geo-faulting",d:{strand:"2.0 Natural Systems and Processes",substrand:"Faulting, Lakes and the Rift Valley",order:1,
notes:`## Faulting
A **fault** is a crack in the Earth's crust along which rocks have been **displaced**. Caused by **tension** (pulling apart) or **compression** (pushing together) forces.
**Parts:** fault line, fault plane, **fault scarp** (steep slope), **upthrow** and **downthrow** sides, **hade**, throw.
**Types of faults:** **normal** (tension), **reverse** (compression), **tear/strike-slip** (horizontal movement), **thrust** (low-angle reverse).
## Features of faulting
- **Rift valley** – a long, narrow depression between parallel faults (**graben**)
- **Block mountains (horsts)** – raised blocks between faults, e.g. **Usambara** and **Ruwenzori** mountains
- **Tilt blocks**, **fault scarps**, **escarpments** (e.g. **Elgeyo** and **Mau** escarpments)
- **Fault steps**
## The Great Rift Valley
Stretches from the **Jordan valley/Dead Sea** through the **Red Sea**, Ethiopia, Kenya, Tanzania to **Mozambique** – over **6 000 km**.
**Formation theories:**
- **Tensional theory** – crust pulled apart; the central block **sank**
- **Compressional theory** – crust pushed together; side blocks **rose** over the central block
**Rift valley lakes in Kenya:** **Turkana**, Baringo, Bogoria, Nakuru, Elementaita, Naivasha, **Magadi**. Most are **salty/alkaline** because they have **no outlets** and high evaporation (Naivasha and Baringo are fresh – underground outlets).
## Formation of lakes
- **Tectonic (faulting)** – rift valley lakes; **downwarping** – **Lake Victoria** (shallow, large)
- **Volcanic** – crater lakes (e.g. **Lake Chala**, Lake Paradise on Marsabit), **lava-dammed** lakes (e.g. **Lake Kivu**)
- **Glacial** – tarns on Mt Kenya (e.g. **Teleki tarn**)
- **Erosional/deposition** – **oxbow lakes**, lagoons
- **Man-made** – reservoirs behind dams (**Masinga**, Kiambere, Turkwel)
## Significance of faulting and lakes
**Positive:** tourism (scenery, flamingos), **geothermal power** (Olkaria), minerals (**soda ash** at Magadi, salt), fishing, water for irrigation, transport.
**Negative:** steep escarpments hinder transport and farming, earthquakes, soil erosion.`,
questions:[mcq("A crack in the crust along which rocks are displaced is a:",["Fault","Fold","Joint only","Dyke"],"A"),
mcq("A long narrow depression between parallel faults is a:",["Delta","Rift valley","Horst","Syncline"],"B"),
mcq("A raised block of land between two faults is a:",["Crater","Oxbow","Horst (block mountain)","Graben"],"C"),
mcq("The Ruwenzori mountains are an example of a:",["Volcanic mountain","Fold mountain","Residual hill","Block mountain"],"D"),
mcq("Lake Victoria was formed by:",["Downwarping","Volcanic eruption","Glaciation","Human activity"],"A"),
mcq("Most rift valley lakes are salty because they:",["Are man-made","Have no outlets and high evaporation","Are connected to the sea","Receive snow water"],"B"),
mcq("Soda ash is mined at Lake:",["Victoria","Chala","Magadi","Naivasha"],"C"),
mcq("Geothermal power in Kenya is produced mainly at:",["Masinga","Kiambere","Turkwel","Olkaria"],"D")]}},

{s:"geography",g:"11",key:"g11-geo-weathering",d:{strand:"2.0 Natural Systems and Processes",substrand:"Weathering, Mass Wasting and Rivers",order:2,
notes:`## Weathering
The **breaking down of rocks in place** (no movement).
**Physical (mechanical) weathering:**
- **Exfoliation** – outer layers peel off due to heating by day and cooling at night (hot deserts)
- **Block disintegration** and **granular disintegration**
- **Frost action** – water freezes in cracks and expands (high mountains like Mt Kenya)
- **Salt crystallisation**, **pressure release**
**Chemical weathering:** **solution/carbonation** (rain with CO₂ dissolves **limestone**), **oxidation** (rusting – red soils), **hydration**, **hydrolysis**.
**Biological weathering:** plant roots widening cracks, burrowing animals, human activities.
**Factors:** climate, rock type, relief, vegetation, time.
## Mass wasting
**Downslope movement of weathered material under gravity**.
- **Slow:** soil creep, talus creep
- **Rapid:** **landslides**, **mudflows**, rock falls, slumping
**Causes:** heavy rain (saturated soils), steep slopes, earthquakes, **deforestation**, quarrying and road cutting. In Kenya, landslides occur in Murang'a, **Elgeyo-Marakwet**, West Pokot and Mt Elgon areas.
## Rivers
**Terms:** source, **tributary**, **confluence**, **mouth**, **drainage basin**, **watershed**.
**River processes:**
- **Erosion** – hydraulic action, **abrasion (corrasion)**, attrition, solution
- **Transportation** – traction, saltation, suspension, solution
- **Deposition** – when the river loses energy
**Youthful (upper) stage:** steep, fast; **V-shaped valleys**, **waterfalls** (e.g. **Thomson's Falls**), rapids, gorges, interlocking spurs
**Mature (middle) stage:** wider valleys, **meanders** begin
**Old (lower) stage:** gentle, slow; **meanders**, **oxbow lakes**, **flood plains**, **levees**, **deltas** (e.g. **Tana delta**)
**Drainage patterns:** **dendritic** (tree-like), **radial** (from a mountain – Mt Kenya), **trellis**, **parallel**, centripetal.
## Importance of rivers
**Hydro-electric power** (Seven Forks on the **Tana**), irrigation (**Bura** and **Hola** schemes), domestic and industrial water, fishing, transport, tourism; but **floods** in lower areas (e.g. **Budalang'i** on the Nzoia).`,
questions:[mcq("Peeling of rock layers due to heating and cooling is:",["Exfoliation","Carbonation","Oxidation","Frost action"],"A"),
mcq("Limestone is weathered mainly by:",["Pressure release","Carbonation/solution","Frost action","Exfoliation"],"B"),
mcq("Downslope movement of material under gravity is:",["Deposition","Transportation","Mass wasting","Weathering"],"C"),
mcq("A V-shaped valley is a feature of a river's:",["Old stage","Delta","Flood plain","Youthful (upper) stage"],"D"),
mcq("Oxbow lakes form in a river's:",["Old (lower) stage","Youthful stage","Source","Watershed"],"A"),
mcq("The point where two rivers join is a:",["Watershed","Confluence","Mouth","Source"],"B"),
mcq("Rivers flowing outwards from Mt Kenya form a ___ pattern:",["Dendritic","Parallel","Radial","Trellis"],"C"),
mcq("The Seven Forks hydro-electric dams are on River:",["Nzoia","Athi","Yala","Tana"],"D")]}},

{s:"geography",g:"11",key:"g11-geo-climate",d:{strand:"2.0 Natural Systems and Processes",substrand:"Weather and Climate",order:3,
notes:`## Weather and climate
- **Weather** – the condition of the atmosphere at a place over a **short period**
- **Climate** – the **average** weather conditions of a place over a **long period** (about **30–35 years**)
## Elements of weather and instruments
- **Temperature** – thermometer; **Six's (maximum and minimum) thermometer**
- **Rainfall** – **rain gauge**
- **Humidity** – **hygrometer** (wet and dry bulb thermometers)
- **Air pressure** – **barometer** (mercury, aneroid)
- **Wind direction** – **wind vane**; **wind speed** – **anemometer**
- **Sunshine** – Campbell-Stokes sunshine recorder
Instruments that need shade are kept in a **Stevenson screen** (white, louvred, about 1.2 m above ground).
**Calculations:** mean daily temperature = (max + min) ÷ 2; **range = max − min**. Max 28 °C, min 14 °C → mean **21 °C**, range **14 °C**.
## Types of rainfall
- **Convectional** – intense heating, air rises (Lake Victoria basin – afternoon storms)
- **Relief (orographic)** – moist air forced over highlands; **windward** side wet, **leeward** side dry (**rain shadow**)
- **Frontal/cyclonic** – warm air meets cold air
## Factors influencing climate
**Latitude**, **altitude** (temperature falls about **0.6 °C per 100 m**), distance from the sea, ocean currents, **prevailing winds**, relief, vegetation, human activities.
## Climatic regions of Kenya
- **Modified equatorial** – Lake Victoria region (rain most of the year)
- **Tropical/savanna** – parts of central and western Kenya
- **Highland/mountain climate** – central highlands, Mt Kenya, Aberdares
- **Coastal** – hot and humid; most rain in **April–June** (SE monsoon)
- **Semi-arid and arid (desert)** – north and north-eastern Kenya (Turkana, Mandera); low unreliable rainfall
Kenya generally has **long rains (March–May)** and **short rains (October–December)** due to the movement of the **ITCZ**.
## Climate change
Long-term change in climate patterns, mainly due to **greenhouse gases** (CO₂, methane) from burning fossil fuels and deforestation.
**Effects:** prolonged droughts, floods, melting **Mt Kenya glaciers**, rising sea levels, crop failure. **Mitigation:** tree planting, renewable energy, conservation agriculture.`,
questions:[mcq("The average weather of a place over a long period is:",["Climate","Weather","Humidity","Pressure"],"A"),
mcq("Air pressure is measured using a:",["Rain gauge","Barometer","Hygrometer","Anemometer"],"B"),
mcq("Humidity is measured using a:",["Wind vane","Sunshine recorder","Hygrometer","Barometer"],"C"),
mcq("Max temperature 28 °C and min 14 °C give a daily range of:",["21 °C","42 °C","7 °C","14 °C"],"D"),
mcq("The leeward side of a mountain is usually:",["Dry (rain shadow)","Very wet","Snow-covered always","Cloudy only"],"A"),
mcq("Rainfall caused by intense heating and rising air is:",["Cyclonic rainfall","Convectional rainfall","Relief rainfall","Frontal rainfall"],"B"),
mcq("Temperature generally decreases with altitude by about:",["1 °C per 10 m","0.1 °C per 1 000 m","0.6 °C per 100 m","6 °C per 100 m"],"C"),
mcq("Kenya's long rains normally fall in:",["October–December","June–August","January–February","March–May"],"D")]}},

{s:"geography",g:"11",key:"g11-geo-tourism",d:{strand:"3.0 Human and Economic Activities",substrand:"Tourism, Transport and Trade, and Population",order:4,
notes:`## Tourism
**Tourist attractions in Kenya:** wildlife in **national parks and reserves** (Maasai Mara – the wildebeest **migration**, Amboseli, Tsavo, Nairobi National Park), **sandy beaches** and coral reefs (Diani, Malindi, Watamu), mountains (Mt Kenya), lakes (flamingos at Nakuru, Bogoria), **culture and heritage** (Lamu Old Town, Fort Jesus – UNESCO World Heritage Sites), conferences.
**Types:** domestic and international tourism, ecotourism, cultural tourism.
**Benefits:** foreign exchange, employment, market for local products, infrastructure, conservation.
**Problems:** seasonality, insecurity, **human–wildlife conflict**, poaching, environmental damage, cultural erosion.
## Transport
- **Road** – most widely used; flexible, door-to-door; **Northern Corridor** (Mombasa–Nairobi–Malaba); expressways
- **Railway** – **Standard Gauge Railway (SGR)** Mombasa–Nairobi (2017), extended to Naivasha (2019); bulky goods
- **Air** – fast, for perishables (**flowers**, horticulture) and passengers; **JKIA**, Moi International Airport
- **Water** – **Port of Mombasa** (main port of East Africa), **Lamu Port (LAPSSET)**, lake transport on Lake Victoria
- **Pipeline** – Kenya Pipeline from Mombasa to Nairobi, Eldoret and Kisumu (petroleum products)
## Trade
- **Internal (home) trade** and **external (international) trade**
- **Exports:** **tea**, **horticulture** (cut flowers, vegetables), coffee, **tourism** services; **imports:** petroleum, machinery, vehicles
- **Regional blocs:** **EAC (East African Community)**, **COMESA**, **AfCFTA** (African Continental Free Trade Area)
- **Balance of trade** = exports − imports (Kenya usually has a deficit)
## Population
- **Census** – official count of people (Kenya: every 10 years; **2019** census – about **47.6 million**)
- **Population growth** = births − deaths ± migration
- **Population structure** – shown by **age–sex pyramids**; Kenya has a **broad base** (many young people)
- **Rural–urban migration** – push factors (landlessness, unemployment) and pull factors (jobs, services) → growth of **informal settlements**
- **Urbanisation** challenges: housing, congestion, pollution, unemployment, crime`,
questions:[mcq("The great wildebeest migration takes place in the:",["Maasai Mara","Nairobi National Park","Lamu","Mt Kenya forest"],"A"),
mcq("A UNESCO World Heritage Site at the Kenyan coast is:",["Naivasha","Lamu Old Town","Thika town","Kisumu port"],"B"),
mcq("Cut flowers are mainly exported by:",["Lake transport","Animal transport","Air transport","Pipeline"],"C"),
mcq("The Standard Gauge Railway first connected Mombasa to:",["Kisumu","Malaba","Lamu","Nairobi"],"D"),
mcq("Kenya's main seaport is:",["Mombasa","Kisumu","Lamu only","Malindi"],"A"),
mcq("Balance of trade is calculated as:",["Population ÷ area","Exports − imports","Imports + exports","Imports − taxes"],"B"),
mcq("A population pyramid with a broad base shows:",["A shrinking population only","No births","Many young people","Many old people"],"C"),
mcq("Kenya's 2019 census recorded a population of about:",["20 million","100 million","35 million","47.6 million"],"D")]}},

{s:"business_studies",g:"11",key:"g11-bst-insurance",d:{strand:"3.0 Business Services",substrand:"Insurance, Transport and Warehousing",order:1,
notes:`## Insurance
A way of **sharing risk**: many people pay small amounts (**premiums**) into a common pool from which the few who suffer losses are **compensated**.
**Terms:** **insurer** (company), **insured/policyholder**, **premium**, **policy** (contract document), **proposal form**, **cover note** (temporary cover), **claim**, **sum insured**, **broker/agent**.
**Insurable risks** – losses that can be measured in money and occur by chance (fire, theft, accidents). **Non-insurable** – gambling, speculation, deliberate losses, changes in fashion.
## Principles of insurance
1. **Utmost good faith (uberrimae fidei)** – disclose all **material facts**
2. **Insurable interest** – you must suffer a **financial loss** if the property is lost
3. **Indemnity** – restore the insured to the **same financial position** as before the loss (no profit)
4. **Contribution** – several insurers share the compensation
5. **Subrogation** – after compensation, the insurer takes over the insured's rights (e.g. to salvage)
6. **Proximate cause** – the nearest/main cause of the loss must be an insured risk
## Classes of insurance
- **Life assurance** (certainty – death will occur): **whole life**, **endowment** (paid at the end of a period or on death), education policies
- **General insurance:** fire, **motor** (**third-party** cover is compulsory by law; comprehensive), marine, burglary, **medical/health (SHIF)**, workmen's compensation, crop and livestock insurance
## Transport in business
Moves goods to where they are needed – creates **place utility**.
**Factors in choosing transport:** cost, speed, nature of goods (perishable, fragile, bulky), distance, reliability, safety, urgency.
**Documents:** **delivery note**, consignment note, **bill of lading** (sea), **airway bill** (air).
## Warehousing
Storing goods until they are needed – creates **time utility**.
**Types:** private (owned by a firm), public (hired), **bonded warehouses** (imported goods stored until **customs duty** is paid), cold storage.
**Importance:** stabilises prices, continuous supply, protection of goods, seasonal goods available all year, processing (grading, packing). **Warehouse warrant** – document of ownership that can be used to transfer goods.`,
questions:[mcq("The amount paid regularly to an insurer is a:",["Premium","Claim","Policy","Cover note"],"A"),
mcq("The principle requiring disclosure of all material facts is:",["Contribution","Utmost good faith","Indemnity","Subrogation"],"B"),
mcq("Restoring the insured to the same financial position as before the loss is:",["Proximate cause","Speculation","Indemnity","Insurable interest"],"C"),
mcq("The insurer taking over the rights of the insured after compensation is:",["Contribution","Utmost good faith","Assurance","Subrogation"],"D"),
mcq("Which motor insurance cover is compulsory in Kenya?",["Third-party","Comprehensive","Fire only","Theft only"],"A"),
mcq("A warehouse storing imported goods until customs duty is paid is a:",["Retail shop","Bonded warehouse","Private warehouse","Cold store"],"B")]}},

{s:"business_studies",g:"11",key:"g11-bst-marketing",d:{strand:"2.0 Business and Its Environment",substrand:"Marketing and Product Promotion",order:2,
notes:`## Marketing
All activities involved in identifying **customer needs** and getting goods and services to them **profitably**.
**Marketing concepts:** production, product, selling, **marketing (customer-focused)** and **societal** concepts.
## The marketing mix (4 Ps)
- **Product** – quality, design, **branding**, **packaging**, after-sales service
- **Price** – cost-plus, competitive, penetration (low to enter a market), skimming (high at launch), discounts
- **Place** – channels of distribution: manufacturer → wholesaler → retailer → consumer; or direct selling, e-commerce
- **Promotion** – communicating with customers
## Market research
Collecting information about customers, competitors and the market using questionnaires, interviews, observation and online surveys. **Market segmentation** – dividing the market by age, income, location or lifestyle.
## Product promotion methods
**1. Advertising** – paid, non-personal communication through **media**: TV, radio, newspapers, **social media**, billboards, posters, SMS.
- **Informative** (new product), **persuasive** (competitive), **reminder** advertising
- **Advantages:** reaches many people, builds brand. **Disadvantages:** costly, can mislead consumers
**2. Personal selling** – face-to-face by salespersons; allows demonstration and feedback
**3. Sales promotion** – short-term incentives: **free samples**, **discounts**, **buy one get one free**, coupons, competitions/raffles, trade fairs and **exhibitions** (e.g. **ASK shows**), loyalty points
**4. Public relations (PR)** – building a good image: sponsorship (sports, education), press releases, **corporate social responsibility**
**5. Digital marketing** – websites, social media pages, influencers, email
## Product life cycle
**Introduction → growth → maturity → decline**; promotion needs differ at each stage.
## Consumer protection
Advertising must be truthful. The **Kenya Bureau of Standards (KEBS)** sets quality standards; the **Competition Authority of Kenya** and the **Consumer Protection Act (2012)** protect consumers from misleading adverts, unfair prices and unsafe goods.`,
questions:[mcq("The 4 Ps of the marketing mix are product, price, place and:",["People","Production","Promotion","Profit"],"C"),
mcq("Setting a low price to enter a new market is:",["Skimming","Cost-plus pricing","Discounting","Penetration pricing"],"D"),
mcq("Paid, non-personal promotion through media is:",["Advertising","Personal selling","Public relations","Market research"],"A"),
mcq("Giving free samples is an example of:",["Warehousing","Sales promotion","Advertising","Market segmentation"],"B"),
mcq("Sponsoring a school sports event is mainly:",["Pricing","Packaging","Public relations","Personal selling"],"C"),
mcq("The body that sets quality standards for goods in Kenya is:",["KCAA","NCA","EPRA","KEBS"],"D")]}},

{s:"business_studies",g:"11",key:"g11-bst-ledger",d:{strand:"4.0 Financial Records in Business",substrand:"Ledgers, Trial Balance and Final Accounts",order:3,
notes:`## The ledger
The main book of accounts containing all **accounts**. Each account is a **T-account** with a **debit (Dr)** side on the left and a **credit (Cr)** side on the right.
## Double-entry rule
**Every transaction is recorded twice:** **debit** the account **receiving** value and **credit** the account **giving** value.
- **Assets** and **expenses** increase on the **debit** side
- **Liabilities**, **capital** and **income** increase on the **credit** side
**Examples:**
- Bought goods for cash KSh 5 000 → **Dr Purchases, Cr Cash**
- Sold goods on credit to Amina KSh 3 000 → **Dr Amina (debtor), Cr Sales**
- Paid rent by cheque KSh 2 000 → **Dr Rent, Cr Bank**
- Owner brought in KSh 50 000 cash as capital → **Dr Cash, Cr Capital**
**Balancing an account:** total both sides; the difference is the **balance carried down (c/d)** and then **brought down (b/d)**.
## Trial balance
A list of all **ledger balances** on a date to check the **arithmetic accuracy**: **total debits = total credits**.
**Errors not revealed by a trial balance:** omission, commission (wrong person's account), principle (wrong class of account), original entry, complete reversal, compensating errors.
## Final accounts
**Trading account** – finds **gross profit**:
- **Cost of sales = opening stock + purchases − closing stock**
- **Gross profit = net sales − cost of sales**
Example: opening stock 10 000, purchases 60 000, closing stock 15 000 → cost of sales **55 000**; sales 90 000 → gross profit **35 000**.
**Profit and loss account** – **net profit = gross profit + other income − expenses**. Expenses 20 000 → net profit **15 000**.
**Balance sheet (statement of financial position)** – shows **assets = capital + liabilities** at a date.
- **Non-current (fixed) assets** – land, buildings, vehicles; **current assets** – stock, debtors, cash, bank
- **Current liabilities** – creditors, bank overdraft; **long-term liabilities** – loans
- **Closing capital = opening capital + net profit − drawings**
## Ratios
- **Gross profit margin = gross profit ÷ sales × 100** → 35 000/90 000 ≈ **38.9%**
- **Working capital = current assets − current liabilities**`,
questions:[mcq("In double entry, the account receiving value is:",["Debited","Credited","Closed","Ignored"],"A"),
mcq("Bought goods for cash: the entry is:",["Dr Capital, Cr Cash","Dr Purchases, Cr Cash","Dr Cash, Cr Purchases","Dr Sales, Cr Cash"],"B"),
mcq("Expenses increase on the:",["Balance sheet liabilities","Capital account","Debit side","Credit side"],"C"),
mcq("A trial balance checks that:",["Profit is high","All errors are found","Stock is counted","Total debits equal total credits"],"D"),
mcq("Opening stock 10 000, purchases 60 000, closing stock 15 000. Cost of sales is:",["55 000","85 000","65 000","45 000"],"A"),
mcq("Net sales 90 000 and cost of sales 55 000 give a gross profit of:",["90 000","35 000","145 000","55 000"],"B"),
mcq("The balance sheet equation is:",["Capital = assets + liabilities","Profit = assets − capital","Assets = capital + liabilities","Assets = sales − purchases"],"C"),
mcq("Working capital is:",["Fixed assets + stock","Capital + drawings","Sales − expenses","Current assets − current liabilities"],"D")]}},

{s:"cre",g:"11",key:"g11-cre-jeremiah",d:{strand:"1.0 The Old Testament",substrand:"Prophet Jeremiah and Nehemiah",order:1,
notes:`## The call of Jeremiah (Jeremiah 1)
Jeremiah prophesied in **Judah** (about **627–586 BC**) before and during the **Babylonian exile**. God said He knew him **before he was formed in the womb**. Jeremiah protested that he was **too young** and could not speak; God **touched his mouth** and put His words in it.
**Two visions:** an **almond rod** (God is watching to fulfil His word) and a **boiling pot** facing from the north (disaster from the north – Babylon).
## Jeremiah's message
- Condemned **idolatry**, **false prophets**, **social injustice** and **hypocritical worship**
- **Temple sermon (Jeremiah 7)** – the Temple would not save them unless they changed their ways ("den of robbers")
- Warned of **judgement** – Jerusalem and the Temple would be destroyed by Babylon (fulfilled in **586 BC**)
## Symbolic acts
- **Linen waistcloth** (ruined) – Judah's pride would be ruined
- **Potter's house** – God can reshape His people as a potter shapes clay
- **Breaking a clay jar** – Jerusalem would be shattered
- **Wooden/iron yoke** – submit to Babylon
- **Buying a field at Anathoth** – there was **hope**; people would return and own land again
- He was told **not to marry** – a sign of coming disaster
## Suffering of Jeremiah
Rejected by his family and people of Anathoth, beaten, put in **stocks**, thrown into a **cistern** (rescued by **Ebed-melech**), imprisoned, called a traitor. His **"confessions"** show his inner struggles and complaints to God.
## The New Covenant (Jeremiah 31:31–34)
God would make a **new covenant**, writing His law **on their hearts**; each person would know God personally; sins forgiven. Christians see it fulfilled in **Jesus Christ**.
## Nehemiah
A Jewish **cupbearer** to the Persian King **Artaxerxes**. On hearing that Jerusalem's walls were broken, he **prayed and fasted**, then asked the king for permission to rebuild.
- Inspected the walls at night, **mobilised** the people, organised work by families
- Faced **opposition** from **Sanballat, Tobiah and Geshem** (mockery, threats, plots) – workers held tools in one hand and weapons in the other
- Walls completed in **52 days**; led religious reforms with **Ezra** (reading of the Law, covenant renewal)
- Dealt with injustice (cancelled interest on loans to the poor)
## Lessons for Christians
Courage in standing for truth, prayer before action, good leadership, integrity, hope in difficult times, social justice.`,
questions:[mcq("Jeremiah objected to his call by saying he was:",["Too young and could not speak","Too old","From a foreign land","A priest only"],"A"),
mcq("The vision of the almond rod meant that God:",["Had forgotten Judah","Was watching to fulfil His word","Would destroy the trees","Wanted sacrifices"],"B"),
mcq("The symbolic act of buying a field at Anathoth showed:",["Coming famine","Rejection of the covenant","Hope of restoration","Judah's pride"],"C"),
mcq("Jeremiah was rescued from the cistern by:",["Baruch","Nehemiah","Ezra","Ebed-melech"],"D"),
mcq("In the New Covenant, God would write His law:",["On people's hearts","On stone tablets","On the Temple walls","In the sand"],"A"),
mcq("Nehemiah served the Persian king as a:",["Prophet","Cupbearer","Priest","Soldier"],"B"),
mcq("One of Nehemiah's opponents was:",["Josiah","Ebed-melech","Sanballat","Baruch"],"C"),
mcq("The walls of Jerusalem under Nehemiah were completed in:",["40 days","7 days","3 years","52 days"],"D")]}},

{s:"cre",g:"11",key:"g11-cre-luke",d:{strand:"2.0 The New Testament",substrand:"The Journey to Jerusalem, the Passion and Resurrection of Jesus (Luke)",order:2,
notes:`## Jesus' journey to Jerusalem (Luke 9:51–19:27)
- **Cost of discipleship** – putting God first, taking up one's cross
- **Mission of the seventy-two** – sent in pairs to preach and heal
- **Parable of the Good Samaritan** – love your neighbour, including strangers and enemies
- **Mary and Martha** – priority of listening to God's word
- **The Lord's Prayer** and teaching on persistence in prayer
- **Parables of the lost** (Luke 15): **lost sheep, lost coin, lost (prodigal) son** – God's joy over sinners who repent
- **Rich fool** and **rich man and Lazarus** – dangers of greed
- **Zacchaeus** – a tax collector who repented and restored fourfold
## Jesus in Jerusalem
- **Triumphal entry** on a **colt** (fulfilling Zechariah 9:9) – crowds shouted "Blessed is the King"
- **Cleansing of the Temple** – "My house shall be a house of prayer"
- Questions on authority and **paying taxes to Caesar** ("Give to Caesar what is Caesar's and to God what is God's")
- **The widow's offering** – she gave all she had
## The Passion
- **Last Supper** – Passover meal; Jesus instituted the **Lord's Supper/Holy Communion** (bread – His body; cup – the **new covenant** in His blood)
- Prayer at the **Mount of Olives**; **betrayal by Judas** with a kiss
- **Peter's denial** three times before the cock crowed
- **Trial** before the **Sanhedrin**, **Pilate** and **Herod**; Pilate found no fault but handed Him over; **Barabbas** released
- **Simon of Cyrene** carried the cross; crucified at **the Skull (Calvary)** between two criminals – one repented ("Today you will be with me in Paradise")
- Jesus prayed "**Father, forgive them**"; the Temple curtain tore; He died; buried by **Joseph of Arimathea**
## The Resurrection and Ascension
- Women found the **empty tomb** on the first day of the week; angels announced He had risen
- Jesus appeared to two disciples on the road to **Emmaus** (recognised in the breaking of bread) and to the eleven
- Commissioned them to preach repentance and forgiveness to all nations; promised the **Holy Spirit**
- **Ascension** near **Bethany**
## Significance for Christians
The resurrection proves Jesus is the **Son of God**, conquers death, gives hope of eternal life and is the foundation of Christian faith.`,
questions:[mcq("The parable of the Good Samaritan teaches:",["Love for all, including strangers","Saving money","Obeying priests only","Avoiding Samaritans"],"A"),
mcq("Luke 15 contains parables about:",["Wedding feasts only","The lost (sheep, coin, son)","Farming","Kings and wars"],"B"),
mcq("The tax collector who repented and restored fourfold was:",["Levi","Judas","Zacchaeus","Matthew"],"C"),
mcq("At the Last Supper, Jesus instituted:",["Baptism","Circumcision","Passover","The Lord's Supper (Holy Communion)"],"D"),
mcq("The man who carried Jesus' cross was:",["Simon of Cyrene","Joseph of Arimathea","Barabbas","Peter"],"A"),
mcq("Jesus was buried by:",["Pilate","Joseph of Arimathea","Simon Peter","Nicodemus only"],"B"),
mcq("The two disciples on the road to Emmaus recognised Jesus when He:",["Walked on water","Entered the Temple","Broke bread","Healed them"],"C"),
mcq("Jesus' prayer on the cross recorded by Luke was:",["Let this cup pass","Feed my sheep","Follow me","Father, forgive them"],"D")]}},

{s:"cre",g:"11",key:"g11-cre-ethics",d:{strand:"4.0 Christian Living Today",substrand:"Christian Approaches to Work, Leisure, Wealth, Law and Technology",order:3,
notes:`## Work
**Christian view:** work is **ordained by God** (Adam was put in the garden to work it); a way of serving God and others; "Whoever does not work should not eat" (2 Thessalonians 3:10).
**Christian work ethics:** honesty, diligence, punctuality, avoiding **corruption** and bribery, respecting authority, fair wages from employers, avoiding **child labour**, rest on the Sabbath.
**Unemployment:** causes (population growth, lack of skills, corruption); Christians respond by creating jobs, training and **self-employment**.
## Leisure
Time free from work for rest and refreshment; **God rested on the seventh day**.
**Christian use of leisure:** worship, Bible study, sports, visiting the sick, family time, hobbies. **Misuse:** drug and alcohol abuse, gambling, pornography, idleness.
## Wealth, money and poverty
- Wealth is a **blessing from God**; Christians should be **stewards**
- "The **love of money** is a root of all kinds of evil" (1 Timothy 6:10)
- Share with the needy, pay **tithes**, pay taxes, avoid greed, earn honestly
- **Causes of poverty:** unemployment, corruption, poor governance, disasters, laziness, unfair distribution
- **Christian response:** charity, advocacy for justice, income-generating projects, education
## Law, order and justice
- Laws maintain order and protect rights; Christians **obey the government** (Romans 13) unless laws go against God's will
- **Causes of crime:** poverty, drugs, peer pressure, broken families
- **Christian approaches:** prayer, counselling and **rehabilitation** of offenders, prison ministry, promoting justice and **human rights**, forgiveness and reconciliation
- Debate on **capital punishment** (Kenya has the death penalty in law but has not carried out executions since 1987)
## Christian approaches to science and technology
**Benefits:** better health care, communication, farming, transport.
**Concerns:** environmental pollution, **e-waste**, misuse of the internet (cyberbullying, pornography, fraud), **genetic engineering**, **artificial insemination**, **euthanasia**, abortion, nuclear weapons.
Christians should use technology **responsibly**, respect the **sanctity of life**, protect God's creation and use media to spread the Gospel.
## Christian approaches to the environment
Humans are **stewards** of creation (Genesis 1:28; 2:15) – plant trees, avoid pollution, conserve water and energy.`,
questions:[mcq("According to Christians, work was ordained by:",["God","Employers","Governments only","Trade unions"],"A"),
mcq("'Whoever does not work should not eat' is found in:",["Revelation","2 Thessalonians","Genesis","Psalms"],"B"),
mcq("Christians see the love of money as:",["Necessary for salvation","A good thing always","A root of all kinds of evil","A sign of holiness"],"C"),
mcq("A Christian response to offenders is:",["Revenge","Ignoring them","Mob justice","Rehabilitation and counselling"],"D"),
mcq("God resting on the seventh day teaches the importance of:",["Leisure and rest","Hard work only","Fasting","Paying taxes"],"A"),
mcq("Christians care for the environment because they are:",["Government officials","Stewards of God's creation","Owners of the earth","Scientists"],"B")]}},

{s:"ire",g:"11",key:"g11-ire-quran",d:{strand:"1.0 Study of the Qur'an and Hadith",substrand:"Surah Al-Hujurat (49:10–13) and Selected Hadith on Good Character",order:1,
notes:`## Surah Al-Hujurat (Chapter 49)
A **Madinan** surah; the name means "**The Private Rooms/Apartments**" (of the Prophet ﷺ). It teaches manners towards the Prophet and **social etiquette** among Muslims.
## Teachings of verses 10–13
- **Verse 10:** the believers are **brothers**; make **peace (islah)** between them and fear Allah so that you may receive mercy
- **Verse 11:** do not **ridicule/mock** others (they may be better than you), do not **defame** one another or call each other by **offensive nicknames**
- **Verse 12:** **avoid much suspicion** (some suspicion is sin), **do not spy**, and **do not backbite (ghibah)** – backbiting is likened to **eating the flesh of one's dead brother**
- **Verse 13:** mankind was created from **a male and a female** and made into **nations and tribes** to **know one another**; the most honoured in the sight of Allah is the most **righteous (taqwa)**
## Lessons
- **Unity and brotherhood** among Muslims
- Resolving conflicts peacefully
- Respecting the dignity and privacy of others
- Rejecting **tribalism, racism and discrimination** – superiority is only by piety
- Guarding the tongue against gossip and slander
## Selected Hadith on good character (akhlaq)
- The Prophet ﷺ said he was sent to **perfect good character**
- "None of you truly believes until he **loves for his brother what he loves for himself**" (Bukhari and Muslim)
- "Whoever believes in Allah and the Last Day should **speak good or keep silent**" (Bukhari and Muslim)
- "The **strong** person is not the one who overcomes others by strength, but the one who **controls himself when angry**" (Bukhari and Muslim)
- "**Smiling** in the face of your brother is charity (sadaqah)" (Tirmidhi)
## Application today
Avoid spreading rumours on **social media**, respect people of other communities, mediate in disputes, practise kindness and honesty.`,
questions:[mcq("Surah Al-Hujurat was revealed in:",["Ta'if","Jerusalem","Madinah","Makkah"],"C"),
mcq("According to Surah Al-Hujurat 49:10, the believers are:",["Strangers","Rivals","Servants of each other","Brothers"],"D"),
mcq("Backbiting is likened in the Qur'an to:",["Eating the flesh of one's dead brother","Drinking poison","Breaking a covenant","Stealing gold"],"A"),
mcq("According to 49:13, the most honoured in the sight of Allah is the most:",["Educated","Righteous (pious)","Wealthy","Powerful"],"B"),
mcq("The Hadith says the strong person is one who:",["Has many followers","Is very rich","Controls himself when angry","Defeats others in wrestling"],"C"),
mcq("Smiling in the face of your brother is described as:",["Zakat","Hajj","Jihad","Charity (sadaqah)"],"D")]}},

{s:"ire",g:"11",key:"g11-ire-hajj",d:{strand:"2.0 Fiqh al-Ibadat / 4.0 Islamic History",substrand:"Hajj and Umrah, and the Abbasid Caliphate",order:2,
notes:`## Hajj
The **fifth pillar of Islam** – pilgrimage to **Makkah** in the month of **Dhul-Hijjah**, **compulsory once in a lifetime** for every adult Muslim who is **physically and financially able**.
**Conditions:** Islam, sanity, maturity (puberty), freedom, ability (health, finance, safe route); a woman travels with a **mahram**.
## Main rites of Hajj
1. **Ihram** – state of consecration; men wear two white unstitched cloths; entered at the **miqat**; recite the **talbiyah** ("Labbayk Allahumma labbayk…")
2. **Tawaf** – circling the **Ka'bah seven times** anti-clockwise
3. **Sa'i** – walking seven times between **Safa and Marwah** (remembering Hajar's search for water)
4. Staying at **Mina** (8th Dhul-Hijjah)
5. **Wuquf at Arafah** (9th) – standing in prayer; the **most important** rite ("Hajj is Arafah")
6. **Muzdalifah** – spend the night, collect pebbles
7. **Ramy al-Jamarat** – stoning the pillars at Mina (symbolising rejection of **Shaytan**)
8. **Sacrifice (Udhiyah)** on **Eid al-Adha** (10th) – remembering Prophet **Ibrahim's** obedience
9. **Shaving or trimming hair**, **Tawaf al-Ifadah**, and the farewell **Tawaf al-Wada'**
## Umrah
The "**lesser pilgrimage**" – can be done **any time of the year**; includes **ihram, tawaf, sa'i** and shaving/trimming; it is **sunnah** (recommended), not a pillar.
## Significance of Hajj
Unity and **equality** of Muslims (same dress), obedience to Allah, forgiveness of sins, remembering Ibrahim, Hajar and Isma'il, global Muslim brotherhood, discipline and patience.
## The Abbasid Caliphate (750–1258 CE)
- Overthrew the **Umayyads** in **750 CE**; first caliph **Abu al-Abbas al-Saffah**
- Capital moved to **Baghdad** (founded by **al-Mansur**, 762 CE)
- **Golden Age of Islam** under **Harun al-Rashid** and **al-Ma'mun**
- **Bayt al-Hikmah (House of Wisdom)** in Baghdad – translation of Greek, Persian and Indian works; advances in **mathematics** (al-Khwarizmi – **algebra**), medicine (Ibn Sina, al-Razi), astronomy, chemistry, philosophy
- Paper-making, trade, agriculture and architecture flourished
- **Decline:** weak caliphs, rebellions, breakaway states, luxury and corruption; Baghdad destroyed by the **Mongols** in **1258 CE**`,
questions:[mcq("Hajj is performed in the month of:",["Dhul-Hijjah","Ramadan","Muharram","Rajab"],"A"),
mcq("Circling the Ka'bah seven times is called:",["Ihram","Tawaf","Sa'i","Wuquf"],"B"),
mcq("Walking between Safa and Marwah is called:",["Ramy","Talbiyah","Sa'i","Tawaf"],"C"),
mcq("The most important rite of Hajj is standing at:",["Mina","Muzdalifah","Safa","Arafah"],"D"),
mcq("The lesser pilgrimage that can be done any time of the year is:",["Umrah","Hajj","Hijrah","Zakat"],"A"),
mcq("The capital of the Abbasid Caliphate was:",["Cairo","Baghdad","Damascus","Madinah"],"B"),
mcq("The House of Wisdom (Bayt al-Hikmah) was a centre for:",["Military training only","Hajj rites","Learning and translation","Trade in slaves"],"C"),
mcq("Baghdad was destroyed by the Mongols in:",["750 CE","632 CE","1453 CE","1258 CE"],"D")]}},

{s:"hre",g:"11",key:"g11-hre-samskaras",d:{strand:"3.0 Principles of Dharma / 4.0 Cultural Practices",substrand:"Ashramas, Purusharthas and Samskaras",order:1,
notes:`## The four Ashramas (stages of life)
1. **Brahmacharya** – **student** stage; learning, discipline and celibacy under a guru
2. **Grihastha** – **householder** stage; marriage, earning a living, raising a family, supporting society
3. **Vanaprastha** – **retirement/forest-dweller** stage; handing over duties, spiritual reflection
4. **Sannyasa** – **renunciation**; giving up worldly attachments to seek **moksha**
## The four Purusharthas (aims of life)
- **Dharma** – righteousness, duty, moral law
- **Artha** – earning wealth by honest means
- **Kama** – fulfilling legitimate desires and pleasures
- **Moksha** – **liberation** from the cycle of birth and death (**samsara**)
Artha and kama must be guided by **dharma**.
## Samskaras (sacraments/rites of passage)
Hindu tradition lists **sixteen samskaras** marking stages from conception to death. Examples:
- **Namakarana** – **naming ceremony** of a baby
- **Annaprashana** – the child's **first solid food** (rice)
- **Mundan (Chudakarana)** – the child's **first haircut**
- **Upanayana** – **sacred thread** ceremony marking the start of formal learning
- **Vivaha** – **marriage**; the couple take **seven steps (saptapadi)** around the sacred fire
- **Antyeshti** – **funeral rites** (cremation)
## Rites in other Dharmic traditions
- **Sikhism** – **Amrit Sanchar** (initiation into the **Khalsa**; the **five Ks**: kesh, kara, kanga, kachera, kirpan); **Anand Karaj** (marriage around the **Guru Granth Sahib**)
- **Jainism** – **diksha** (initiation as a monk or nun)
- **Buddhism** – ordination into the **sangha**
## Festivals
- **Diwali (Deepavali)** – festival of **lights**, victory of good over evil (Rama's return to Ayodhya); Jains mark Mahavira's nirvana; Sikhs celebrate **Bandi Chhor Divas**
- **Holi** – festival of **colours**, arrival of spring
- **Navaratri** – nine nights honouring the **Divine Mother (Durga)**
- **Vaisakhi** – Sikh festival marking the founding of the **Khalsa (1699)**
- **Vesak** – Buddhist celebration of the Buddha's birth, enlightenment and passing
- **Paryushan** – Jain festival of fasting and forgiveness
## Values
Respect for elders, duty, self-discipline, non-violence (**ahimsa**), service (**seva**) and community harmony.`,
questions:[mcq("The student stage of life is:",["Brahmacharya","Grihastha","Vanaprastha","Sannyasa"],"A"),
mcq("The householder stage of life is:",["Moksha","Grihastha","Brahmacharya","Sannyasa"],"B"),
mcq("Liberation from the cycle of birth and death is:",["Kama","Samsara","Moksha","Artha"],"C"),
mcq("The naming ceremony of a baby is:",["Annaprashana","Upanayana","Vivaha","Namakarana"],"D"),
mcq("In a Hindu marriage, the couple take seven steps called:",["Saptapadi","Mundan","Diksha","Paryushan"],"A"),
mcq("Diwali is known as the festival of:",["Fasting","Lights","Colours","Harvest only"],"B"),
mcq("Vaisakhi marks the founding of the:",["Jain order","Ramayana","Khalsa","Sangha"],"C"),
mcq("The Sikh initiation ceremony is:",["Upanayana","Antyeshti","Vesak","Amrit Sanchar"],"D")]}},

{s:"hre",g:"11",key:"g11-hre-karma",d:{strand:"3.0 Principles of Dharma",substrand:"Karma, Reincarnation, Yoga and Social Service",order:2,
notes:`## The law of Karma
**Karma** means **action**. Every action, word and thought produces results – good actions bring good results; harmful actions bring suffering, in this life or future lives ("**as you sow, so shall you reap**").
**Types of karma:**
- **Sanchita** – accumulated karma from past lives
- **Prarabdha** – the portion being experienced in this life
- **Kriyamana (agami)** – karma created by present actions
**Nishkama karma** – doing one's duty **without attachment to the results** (taught in the **Bhagavad Gita**).
## Reincarnation (Punarjanma) and Samsara
The **atman (soul)** is eternal; after death it takes a new body according to its karma. The cycle of birth, death and rebirth is **samsara**; the goal is **moksha** (Hindus and Jains) or **nirvana** (Buddhists).
In the Gita, Krishna compares this to a person **changing old clothes for new ones**.
## Paths to liberation (Margas/Yogas)
- **Karma yoga** – selfless action/service
- **Bhakti yoga** – devotion to God
- **Jnana yoga** – knowledge and wisdom
- **Raja yoga** – meditation and mind control
## Yoga
Patanjali's **Ashtanga (eight-limbed) yoga**:
1. **Yama** – moral restraints (ahimsa, truth, non-stealing…)
2. **Niyama** – personal disciplines (cleanliness, contentment…)
3. **Asana** – postures
4. **Pranayama** – breath control
5. **Pratyahara** – withdrawal of the senses
6. **Dharana** – concentration
7. **Dhyana** – meditation
8. **Samadhi** – union/absorption
**Benefits:** physical fitness, flexibility, stress relief, concentration, spiritual growth. **International Day of Yoga – 21 June**.
## Teachings in other traditions
- **Buddhism** – the **Four Noble Truths** and the **Noble Eightfold Path** (the Middle Way)
- **Jainism** – the **three jewels**: right faith, right knowledge, right conduct; strict **ahimsa**
- **Sikhism** – remembering God's name (**Naam Japna**), honest work (**Kirat Karni**) and sharing (**Vand Chakna**)
## Seva (selfless service)
Serving others without expecting reward is good karma: **langar** (free community kitchen in gurdwaras), helping the sick and poor, environmental care, blood donation, disaster relief. In Kenya, Hindu, Sikh and Jain communities run **schools, hospitals and charities** open to all.`,
questions:[mcq("The word karma means:",["Action","Soul","Liberation","Prayer"],"A"),
mcq("Karma accumulated from past lives is:",["Nishkama karma","Sanchita karma","Prarabdha karma","Kriyamana karma"],"B"),
mcq("Doing one's duty without attachment to results is:",["Samadhi","Langar","Nishkama karma","Samsara"],"C"),
mcq("The path of devotion to God is:",["Jnana yoga","Raja yoga","Karma yoga","Bhakti yoga"],"D"),
mcq("Breath control in yoga is called:",["Pranayama","Asana","Dhyana","Yama"],"A"),
mcq("The International Day of Yoga is on:",["10 December","21 June","14 November","1 January"],"B"),
mcq("The free community kitchen in Sikh gurdwaras is the:",["Sangha","Ashram","Langar","Mandir"],"C"),
mcq("The Buddhist Middle Way is set out in the:",["Three jewels","Five Ks","Sixteen samskaras","Noble Eightfold Path"],"D")]}},
/* ===================== ARTS, SPORTS AND LANGUAGES GRADE 11 ===================== */
{s:"sports_recreation",g:"11",key:"g11-spr-games",d:{strand:"2.0 Coaching / 4.0 Sports Management",substrand:"Ball Games Skills, Sports Nutrition and Sports Management",order:1,
notes:`## Ball games – skills and tactics
- **Football:** passing (inside of foot), dribbling, shooting, heading, tackling, goalkeeping; formations (e.g. **4-4-2**, 4-3-3); a match is **2 × 45 minutes**; **11 players** a side; **offside** rule
- **Volleyball:** **6 players** a side; dig (forearm pass), **set** (overhead pass), **spike**, **block**, serve; a team may touch the ball **3 times** before sending it over; rotation clockwise; sets to **25 points** (win by 2)
- **Netball:** **7 players** a side with positions (GS, GA, WA, C, WD, GD, GK); no running with the ball; ball released within **3 seconds**; only GS and GA may score
- **Basketball:** **5 players** a side; dribbling, chest pass, bounce pass, lay-up, jump shot; **3-point line**; travelling and double-dribble violations
- **Handball:** 7 players a side; jump shot; 3 steps and 3 seconds with the ball
**Tactics:** attacking (width, support, creating space), defending (marking – man-to-man or zone), set pieces.
## Training principles
**Specificity**, **progression**, **overload**, **reversibility** (fitness lost when training stops), **recovery/rest**, individual differences. **FITT:** Frequency, Intensity, Time, Type.
**Session plan:** **warm-up** → skill practice → conditioned game → **cool-down**.
**Target heart rate:** maximum heart rate ≈ **220 − age**; a 17-year-old: 203 bpm; training zone 60–80% ≈ **122–162 bpm**.
## Sports nutrition
- **Carbohydrates** – main energy source (ugali, rice, bananas); **carbo-loading** before endurance events
- **Proteins** – muscle repair (beans, eggs, fish, milk)
- **Hydration** – drink water before, during and after exercise; dehydration reduces performance
- Avoid heavy meals 2–3 hours before competition
## Doping
Using **banned substances** or methods to improve performance (e.g. anabolic steroids, **EPO**). Dangers: health damage, bans and disgrace. Kenya's **Anti-Doping Agency of Kenya (ADAK)** and **WADA** test athletes. Compete clean.
## Sports management
Planning, organising and running sports events: budget, venue, officials, first aid, fixtures (**round robin** or **knock-out**), publicity, safety.
**Round robin fixtures for n teams = n(n − 1) ÷ 2** → 6 teams play **15** matches.
**Careers:** coach, referee, physiotherapist, sports journalist, sports manager, fitness instructor.`,
questions:[mcq("A volleyball team may touch the ball how many times before sending it over?",["3","2","4","5"],"A"),
mcq("A netball player must release the ball within:",["1 second","3 seconds","5 seconds","10 seconds"],"B"),
mcq("The training principle that fitness is lost when training stops is:",["Specificity","Progression","Reversibility","Overload"],"C"),
mcq("The estimated maximum heart rate of a 17-year-old is:",["180 bpm","220 bpm","237 bpm","203 bpm"],"D"),
mcq("In a round robin with 6 teams, the number of matches is:",["15","30","12","6"],"A"),
mcq("The body that carries out anti-doping tests in Kenya is:",["KCAA","ADAK","KEBS","NCA"],"B")]}},

{s:"music_dance",g:"11",key:"g11-mus-minor",d:{strand:"1.0 Foundations of Music and Dance / 3.0 Critical Appreciation",substrand:"Minor Keys, Intervals, Chords and Baroque and Classical Music",order:1,
notes:`## Minor keys
Each major key has a **relative minor** with the **same key signature**, found **three semitones (a minor 3rd) below** the major tonic:
- C major → **A minor** (no sharps or flats)
- G major → **E minor** (1 sharp: F♯)
- F major → **D minor** (1 flat: B♭)
**Forms of the minor scale (A minor):**
- **Natural minor:** A B C D E F G A
- **Harmonic minor:** **raised 7th** (G♯) up and down
- **Melodic minor:** raised **6th and 7th** going **up** (F♯, G♯), natural going down
## Intervals
The distance between two notes, named by **number** and **quality**.
- C–E = **major 3rd**; C–E♭ = **minor 3rd**; C–G = **perfect 5th**; C–F = **perfect 4th**; C–C' = **perfect octave**
- **Perfect** intervals: unison, 4th, 5th, octave; **major/minor**: 2nds, 3rds, 6ths, 7ths
## Chords and cadences
**Triads** – three notes (root, 3rd, 5th). In C major: **I** (C-E-G), **IV** (F-A-C), **V** (G-B-D) are the **primary triads**.
**Cadences** (endings of phrases):
- **Perfect** (V–I) – sounds finished
- **Plagal** (IV–I) – the "**Amen**" cadence
- **Imperfect** (ending on **V**) – sounds unfinished
- **Interrupted** (V–VI) – surprise
## Baroque period (about 1600–1750)
**Features:** **basso continuo** (harpsichord/organ bass), **terraced dynamics** (sudden loud/soft), ornamentation, **polyphony/counterpoint**, one mood per movement.
**Forms:** fugue, concerto grosso, oratorio, suite, opera.
**Composers:** **J. S. Bach**, **G. F. Handel** (*Messiah*), **Antonio Vivaldi** (*The Four Seasons*).
## Classical period (about 1750–1820)
**Features:** clear, balanced **melodies** with accompaniment (**homophony**), **crescendo and diminuendo**, the piano replaces the harpsichord, the **symphony orchestra** grows.
**Forms:** **sonata form** (exposition, development, recapitulation), **symphony**, string quartet, concerto.
**Composers:** **Joseph Haydn** ("father of the symphony"), **W. A. Mozart**, early **Ludwig van Beethoven**.
## African music links
Call-and-response, polyrhythm and improvisation in Kenyan folk music compare with features of Western music; many Kenyan choirs perform Baroque and Classical works (e.g. Handel's "Hallelujah" chorus).`,
questions:[mcq("The relative minor of C major is:",["D minor","C minor","A minor","E minor"],"C"),
mcq("The harmonic minor scale has a raised:",["3rd","2nd","5th","7th"],"D"),
mcq("The interval C to G is a:",["Perfect 5th","Major 3rd","Perfect 4th","Minor 6th"],"A"),
mcq("A cadence moving from V to I is:",["Interrupted","Perfect","Plagal","Imperfect"],"B"),
mcq("Terraced dynamics and basso continuo are features of ___ music:",["Romantic","Modern","Baroque","Classical"],"C"),
mcq("The composer called the 'father of the symphony' is:",["J. S. Bach","Antonio Vivaldi","G. F. Handel","Joseph Haydn"],"D")]}},

{s:"theatre_film",g:"11",key:"g11-thf-film",d:{strand:"2.0 Production / 3.0 Theatre, Film and Society",substrand:"Film Production, Screenwriting and Film Analysis",order:1,
notes:`## Stages of film production
1. **Development** – idea, research, **logline** (one-sentence summary), **synopsis**, treatment, screenplay
2. **Pre-production** – casting, location scouting, **storyboard**, **shot list**, budget, schedule, crew, permits
3. **Production** – filming (principal photography)
4. **Post-production** – editing, sound design, music, **colour grading**, titles and credits
5. **Distribution and exhibition** – festivals, cinema, TV, **streaming** platforms, YouTube
## Screenwriting format
- **Scene heading (slugline):** INT. CLASSROOM – DAY / EXT. MARKET – NIGHT
- **Action lines** (present tense, what we see)
- **Character name** (in capitals) above **dialogue**
- **Parentheticals** (how a line is said), **transitions** (CUT TO:, FADE OUT.)
One page of screenplay ≈ **one minute** of screen time.
**Story structure:** **three acts** – setup, confrontation, resolution; protagonist, antagonist, conflict, **climax**.
## The film crew
**Director** (creative vision), **producer** (money, organisation), **screenwriter**, **director of photography/cinematographer** (camera and lighting), **sound recordist**, **production designer**, **editor**, gaffer (lighting), make-up and costume, continuity supervisor.
## Film language
- **Shot sizes:** **extreme long shot** (establishing), **long/wide shot**, **medium shot**, **close-up** (emotion), extreme close-up
- **Camera angles:** **high angle** (subject looks weak), **low angle** (subject looks powerful), eye level, bird's eye, **Dutch angle** (unease)
- **Camera movements:** **pan** (side to side), **tilt** (up and down), **dolly/tracking**, zoom, handheld
- **Rule of thirds**, **180-degree rule** (keep characters on the same sides)
- **Editing:** cut, fade, dissolve, **montage**, **cross-cutting**; **diegetic sound** (within the story world) and **non-diegetic** (background music, narration)
- **Mise-en-scène** – everything in the frame: setting, props, costume, lighting, actors' positions
## Film analysis
Discuss genre, plot, themes, characterisation, cinematography, sound, editing, message and audience response.
## Film in Kenya
Kenya's film industry is sometimes called **"Riverwood"** (low-budget films). Regulation and classification are done by the **Kenya Film Classification Board (KFCB)**, while the **Kenya Film Commission** promotes the industry. Kenya hosts film festivals and drama festivals that include film categories.`,
questions:[mcq("A one-sentence summary of a film's story is a:",["Logline","Storyboard","Shot list","Credit"],"A"),
mcq("Editing, sound design and colour grading are done during:",["Distribution only","Post-production","Pre-production","Development"],"B"),
mcq("One page of a screenplay equals about:",["One second","One hour","One minute of screen time","Ten minutes"],"C"),
mcq("A camera angle that makes a subject look powerful is a:",["High angle","Bird's eye view","Eye level","Low angle"],"D"),
mcq("Moving the camera from side to side on a fixed point is a:",["Pan","Tilt","Zoom","Dolly"],"A"),
mcq("Background music that characters cannot hear is:",["Foley only","Non-diegetic sound","Diegetic sound","Dialogue"],"B")]}},

{s:"fine_arts",g:"11",key:"g11-fna-printmaking",d:{strand:"2.0 Multimedia Arts / 1.0 Picture Making",substrand:"Printmaking, Perspective Drawing, Mosaic and Art History",order:1,
notes:`## Printmaking
Making **multiple copies** of an image from a prepared surface (**matrix**). Each copy is a **print**; a numbered set is an **edition** (e.g. 3/20 = third print of 20).
- **Relief printing** – the raised surface is inked: **lino cut**, **woodcut**, potato/vegetable prints, card prints. Carve away the parts that should stay **white**; the image prints in **reverse**
- **Intaglio** – ink held in **incised lines** (etching, engraving)
- **Planographic** – flat surface (lithography, monoprint)
- **Stencil/screen printing** – ink pushed through a mesh with a **squeegee** (T-shirts, posters)
**Tools:** lino cutters/gouges, **brayer (roller)**, inking slab, baren or spoon for burnishing, printing ink, paper.
**Safety:** always cut **away from your body** and keep the free hand behind the cutting edge.
## Perspective drawing
Creates the illusion of **depth and distance** on a flat surface.
- **Horizon line** – the viewer's eye level
- **Vanishing point(s)** – where parallel lines appear to meet
- **One-point perspective** – a road or corridor viewed head-on
- **Two-point perspective** – a building seen from a corner
- **Aerial (atmospheric) perspective** – distant objects appear **lighter, bluer and less detailed**
- **Overlapping** and **diminishing size** also show depth
## Mosaic
Pictures made from small pieces (**tesserae**) of glass, stone, tiles, seeds, bottle tops or paper glued onto a surface, with **grout** filling the gaps. Used on walls, floors and murals.
## Art history and appreciation
- **African art:** **Nok** terracotta sculptures (Nigeria), **Benin bronzes**, Ethiopian church paintings, rock art (e.g. at **Kondoa** in Tanzania and **Mfangano Island** in Kenya), Makonde carvings
- **Western art:** Renaissance (Leonardo da Vinci, Michelangelo), Impressionism (Claude Monet), **Cubism** (Pablo Picasso – influenced by African masks)
- **Kenyan artists:** e.g. sculptor **Elkana Ong'esa** and painter **Michael Soi**; galleries such as the **Nairobi National Museum** and GoDown Arts Centre
**Art criticism steps:** **describe → analyse → interpret → judge**.
## Art as a career
Graphic designer, illustrator, art teacher, curator, printmaker, muralist, animator, interior designer.`,
questions:[mcq("In lino printing, the parts carved away print as:",["Red only","Shaded lines","White (no ink)","Black"],"C"),
mcq("Pushing ink through a mesh with a squeegee is:",["Lino cut","Etching","Mosaic","Screen printing"],"D"),
mcq("The roller used to spread printing ink is a:",["Brayer","Baren","Gouge","Squeegee"],"A"),
mcq("A building drawn viewed from its corner uses:",["No perspective","Two-point perspective","One-point perspective","Aerial perspective only"],"B"),
mcq("Small pieces used to make a mosaic are called:",["Editions","Glazes","Tesserae","Matrices"],"C"),
mcq("Nok terracotta sculptures come from:",["Kenya","Egypt","Ethiopia","Nigeria"],"D")]}},

{s:"literature_english",g:"11",key:"g11-lit-drama",d:{strand:"Drama",substrand:"Elements of Drama and Studying a Play",order:1,
notes:`## What is drama?
Literature written to be **performed** on stage by actors before an audience. A play's text is a **script**.
## Elements of drama
- **Plot** – the sequence of events: **exposition** → **rising action** (complication) → **climax** → **falling action** → **resolution (dénouement)**
- **Conflict** – internal (within a character) or external (character vs character, society, nature)
- **Characters** – **protagonist** (main character), **antagonist** (opposes), foil (contrasts), flat and round characters
- **Dialogue** – conversation that reveals character and moves the plot
- **Monologue** – a long speech to other characters; **soliloquy** – a character speaks thoughts **alone** on stage; **aside** – a short remark heard by the audience but not other characters
- **Stage directions** – italic instructions on movement, setting, tone
- **Setting** – time and place; **acts and scenes** divide the play
## Types of drama
- **Tragedy** – the downfall of a hero due to a **tragic flaw (hamartia)**; evokes pity and fear; ends in death or ruin
- **Comedy** – humour, misunderstandings, happy ending
- **Tragicomedy**, **farce** (exaggerated humour), **satire** (ridicules vices to correct them), **melodrama**
## Dramatic techniques
- **Dramatic irony** – the audience knows something a character does not
- **Foreshadowing**, **flashback**, **suspense**
- **Symbolism**, **imagery**
- **Play within a play**, songs and dances (common in African drama)
## Studying a set play
Analyse: **plot summary**, **themes** (e.g. leadership, corruption, betrayal, gender, culture, power), **characterisation** (traits with evidence), **style** (techniques and their effect), **setting**, **message** and relevance to Kenyan society.
## Answering essay questions
1. Read the question carefully and identify key words
2. Write an **introduction** that states your position
3. Develop **paragraphs** – each with a point, explanation and **evidence (illustration from the text)**
4. Write a **conclusion**
**Extract questions:** place the extract in context (what happens before and after), identify techniques and explain their effect, describe characters' traits shown, and explain the meaning of words as used in the extract.`,
questions:[mcq("The turning point or highest point of tension in a play is the:",["Climax","Exposition","Resolution","Prologue"],"A"),
mcq("A speech in which a character alone on stage reveals their thoughts is a:",["Chorus","Soliloquy","Dialogue","Aside"],"B"),
mcq("When the audience knows something a character does not, it is:",["Flashback","Satire","Dramatic irony","Foreshadowing"],"C"),
mcq("The tragic flaw that leads to a hero's downfall is called:",["Catharsis","Farce","Dénouement","Hamartia"],"D"),
mcq("A play that ridicules vices in order to correct them is a:",["Satire","Tragedy","Melodrama","Monologue"],"A"),
mcq("Instructions in a script on movement and setting are:",["Themes","Stage directions","Dialogues","Asides"],"B")]}},

{s:"literature_english",g:"11",key:"g11-lit-novel",d:{strand:"Prose",substrand:"Studying the Novel: Narrative Techniques and Literary Criticism",order:2,
notes:`## The novel
A long work of **prose fiction** with characters, plot and setting, usually divided into chapters.
## Narrative point of view
- **First person** ("I") – a character tells the story; personal but limited
- **Second person** ("you") – rare
- **Third person limited** – focuses on one character's thoughts
- **Third person omniscient** – an **all-knowing** narrator who knows every character's thoughts
- **Unreliable narrator** – one whose account cannot be fully trusted
## Narrative techniques
- **Flashback** (going back in time) and **flash-forward**
- **Foreshadowing**
- **Stream of consciousness** – the flow of a character's thoughts
- **Letters, diaries, dreams** within the story
- **Symbolism**, **imagery**, **irony**, **satire**, **humour**
- **Use of proverbs, songs and local language** (common in African novels)
- **Multiple narrators**
## Characterisation
Shown through **description**, **actions**, **dialogue**, other characters' comments and thoughts. **Round** characters are complex and change (**dynamic**); **flat** characters show one trait (**static**).
## Themes in African fiction
Colonialism and its effects, **culture conflict** (tradition vs modernity), corruption and leadership, **gender** roles, poverty, education, urbanisation, identity, betrayal, hope.
**Notable East African writers:** **Ngũgĩ wa Thiong'o** (*Weep Not, Child*; *The River Between*), **Margaret Ogola** (*The River and the Source*), **Grace Ogot**, **Meja Mwangi**; **Chinua Achebe** (*Things Fall Apart*, Nigeria).
## Literary criticism approaches
- **Feminist** – how women are portrayed
- **Marxist** – class, power and money
- **Post-colonial** – effects of colonialism and identity
- **Historical/biographical** – the author's background and times
## Writing a character sketch
Name the trait → explain → give **evidence** from the text → show its significance to the plot or theme.
## Reading tips
Make notes per chapter, list characters and relationships, track themes and key quotations, and read the text more than once.`,
questions:[mcq("A narrator who knows every character's thoughts is:",["Second person","Unreliable","Third person omniscient","First person"],"C"),
mcq("Going back to earlier events in a story is:",["Foreshadowing","Climax","Satire","Flashback"],"D"),
mcq("A character who changes during the story is:",["Dynamic (round)","Flat","Static","Minor only"],"A"),
mcq("Weep Not, Child was written by:",["Meja Mwangi","Ngũgĩ wa Thiong'o","Chinua Achebe","Margaret Ogola"],"B"),
mcq("The River and the Source was written by:",["Ngũgĩ wa Thiong'o","Wole Soyinka","Margaret Ogola","Grace Ogot"],"C"),
mcq("A feminist reading of a novel looks mainly at:",["Weather and setting","Grammar errors","Book prices","How women are portrayed"],"D")]}},

{s:"fasihi",g:"11",key:"g11-fas-riwaya",d:{strand:"3.0 Bunilizi",substrand:"Riwaya: Vipengele vya Fani na Maudhui",order:1,
notes:`## Riwaya ni nini?
**Riwaya** ni kazi ya **kubuni** ya **nathari** iliyo ndefu, yenye wahusika wengi, msuko changamano na mandhari mbalimbali. Hugawanywa katika **sura**.
## Aina za riwaya
- **Riwaya ya kihistoria** – inayotumia matukio ya kihistoria
- **Riwaya ya kijamii** – inayoangazia maisha ya jamii
- **Riwaya ya kiupelelezi** – inayohusu uchunguzi wa uhalifu
- **Riwaya ya kifalsafa**, **riwaya ya kimapenzi**, **riwaya ya kitawasifu**
## Vipengele vya fani
- **Msuko (ploti)** – mpangilio wa matukio: **msuko wa moja kwa moja** au **msuko changamano** (kwa kutumia **mbinu rejeshi**)
- **Wahusika** – **mhusika mkuu**, wahusika wasaidizi na wahusika wajenzi; **wahusika duara** (hubadilika) na **wahusika bapa** (hawabadiliki)
- **Mandhari** – mahali na wakati matukio yanapotokea
- **Mtindo** – matumizi ya lugha
- **Mtazamo/msimulizi** – **nafsi ya kwanza** ("mimi") au **nafsi ya tatu** (msimulizi maizi)
## Mbinu za lugha na sanaa
- **Tashbihi** – kulinganisha kwa kutumia "kama", "mithili ya": *Mweupe kama theluji.*
- **Sitiari** – kulinganisha moja kwa moja: *Yeye ni simba.*
- **Tashihisi (uhaishaji)** – kukipa kitu kisicho hai sifa za binadamu: *Upepo uliimba.*
- **Methali**, **nahau** na **misemo**
- **Taharuki** – kuacha msomaji na hamu ya kujua kitakachotokea
- **Kinaya** – kusema kinyume cha kinachotarajiwa
- **Mbinu rejeshi** – kurudi nyuma kwa wakati
- **Ishara/taswira**, **barua**, **ndoto**, **nyimbo**
## Maudhui
Ni yale yanayozungumziwa katika kazi:
- **Dhamira** – lengo kuu la mwandishi
- **Dhamira ndogondogo** – kwa mfano: uongozi mbaya, ufisadi, ukoloni mamboleo, nafasi ya mwanamke, elimu, umaskini, utamaduni, ukombozi
- **Ujumbe** – funzo kwa msomaji
- **Falsafa** – msimamo wa mwandishi kuhusu maisha
## Waandishi maarufu wa riwaya za Kiswahili
**Shaaban Robert**, **Euphrase Kezilahabi** (*Rosa Mistika*), **Said Ahmed Mohamed**, **Ken Walibora** (*Siku Njema*), **Shafi Adam Shafi** (*Kuli*).
## Jinsi ya kujibu swali la insha ya riwaya
Utangulizi → hoja zenye **mifano kutoka riwaya** → hitimisho.`,
questions:[mcq("Riwaya ni kazi ya kubuni ya:",["Nathari iliyo ndefu","Ushairi","Tamthilia fupi","Hotuba"],"A"),
mcq("Wahusika wanaobadilika katika riwaya huitwa:",["Wasimulizi","Wahusika duara","Wahusika bapa","Wahusika wajenzi"],"B"),
mcq("Kulinganisha kwa kutumia 'kama' ni:",["Tashihisi","Kinaya","Tashbihi","Sitiari"],"C"),
mcq("'Upepo uliimba' ni mfano wa:",["Tashbihi","Methali","Taharuki","Tashihisi"],"D"),
mcq("Kurudi nyuma kwa wakati katika hadithi ni:",["Mbinu rejeshi","Taharuki","Kinaya","Sitiari"],"A"),
mcq("Riwaya ya Siku Njema iliandikwa na:",["Shafi Adam Shafi","Ken Walibora","Shaaban Robert","Euphrase Kezilahabi"],"B")]}},

{s:"fasihi",g:"11",key:"g11-fas-tamthilia",d:{strand:"3.0 Bunilizi",substrand:"Tamthilia: Sifa, Vipengele na Uchambuzi",order:2,
notes:`## Tamthilia ni nini?
**Tamthilia** ni kazi ya fasihi andishi iliyoandikwa kwa njia ya **mazungumzo (majibizano)** ili **iigizwe jukwaani** mbele ya hadhira.
## Sifa za tamthilia
- Huandikwa kwa **dayalojia** (majibizano kati ya wahusika)
- Hugawanywa katika **maonyesho** na **matendo**
- Huwa na **maelekezo ya jukwaa** (yanayoeleza mandhari, matendo na hisia)
- Huwa na **wahusika** wanaoigiza
- Hulenga **hadhira** inayotazama
## Aina za tamthilia
- **Tanzia (trajedia)** – huishia kwa huzuni au kifo cha mhusika mkuu
- **Komedia (ramsa)** – ya kuchekesha na huishia kwa furaha
- **Tanzia-ramsa** – mchanganyiko wa tanzia na komedia
- **Tamthilia ya kihistoria**, **ya kisiasa** na **ya kijamii**
## Vipengele vya fani katika tamthilia
- **Msuko** – mwanzo, **mgogoro**, **kilele**, upatanisho na mwisho
- **Mgogoro (mvutano)** – kati ya wahusika, ndani ya mhusika au kati ya mhusika na jamii
- **Wahusika** – mhusika mkuu, mpinzani, wahusika wasaidizi
- **Mandhari** – jukwaa na mazingira
- **Mbinu za kidrama:**
  - **Monolojia** – mhusika anazungumza peke yake kwa muda mrefu
  - **Kando** – mhusika anazungumza na hadhira bila wahusika wengine kusikia
  - **Kinaya cha kidrama** – hadhira inajua jambo ambalo mhusika hajui
  - **Majigambo**, nyimbo, ngoma na **ndoto**
  - **Mchezo ndani ya mchezo**
  - **Taharuki** na **mbinu rejeshi**
## Uigizaji
Wanaohusika: **mwandishi**, **mwelekezi** (anayeongoza uigizaji), **waigizaji**, wabunifu wa mavazi, mwanga na sauti, na **hadhira**.
## Uchambuzi wa tamthilia
Eleza: muhtasari wa matukio, **dhamira na maudhui** (k.m. uongozi, haki, ufisadi, ukombozi, nafasi ya vijana na wanawake), **wahusika na sifa zao** (pamoja na ushahidi), **mbinu za lugha**, na **umuhimu** wa tamthilia kwa jamii ya leo.
## Swali la dondoo
Eleza **muktadha** wa dondoo (msemaji, msemewa, mahali na sababu), kisha mbinu za lugha zilizotumika na sifa za msemaji.`,
questions:[mcq("Tamthilia huandikwa kwa njia ya:",["Barua pekee","Methali pekee","Mazungumzo (majibizano)","Beti za shairi"],"C"),
mcq("Tamthilia inayoishia kwa huzuni au kifo cha mhusika mkuu ni:",["Komedia","Ramsa","Hadithi fupi","Tanzia"],"D"),
mcq("Maelezo yanayoonyesha mandhari na matendo ya wahusika huitwa:",["Maelekezo ya jukwaa","Dayalojia","Dhamira","Dondoo"],"A"),
mcq("Mhusika anapozungumza peke yake kwa muda mrefu hutumia:",["Kinaya","Monolojia","Kando","Dayalojia"],"B"),
mcq("Hadhira inapojua jambo ambalo mhusika hajui, huo ni:",["Mbinu rejeshi","Majigambo","Kinaya cha kidrama","Taharuki"],"C"),
mcq("Anayeongoza waigizaji katika uigizaji ni:",["Hadhira","Mwandishi wa riwaya","Mhakiki","Mwelekezi"],"D")]}},

{s:"indigenous_languages",g:"11",key:"g11-ind-oral",d:{strand:"Themes: Culture, Communication and Heritage",substrand:"Oral Traditions, Translation, Public Speaking and Language Preservation",order:1,
notes:`## Note for learners
These notes apply to **any Kenyan indigenous language** you study (e.g. Dholuo, Ekegusii, Gĩkũyũ, Kalenjin, Kamba, Luhya languages, Maa, Somali). Your teacher will give examples in your language.
## Oral traditions
- **Narratives** – myths (origin of the community), legends (heroes), **trickster stories** (e.g. hare), ogre stories, aetiological stories (why things are as they are)
- **Proverbs** – short wise sayings that teach values
- **Riddles** – sharpen thinking and are used for entertainment
- **Songs** – lullabies, work songs, circumcision/initiation songs, wedding songs, dirges (funeral songs), praise songs
- **Tongue twisters**, **praise names**, **oral poetry**
**Functions:** teach morals, preserve **history and identity**, entertain, educate the young, unite the community.
## Collecting oral literature
Prepare questions, seek **permission (consent)** from the elder, record (phone audio/video, notes), **transcribe**, translate and store safely. Respect cultural rules about what may be shared.
## Translation
Changing a message from one language to another while keeping its **meaning**.
- **Literal (word-for-word)** translation – often loses meaning, especially for idioms and proverbs
- **Free/meaning-based** translation – keeps the meaning and natural style
- Consider the audience, culture and context; find **equivalent** proverbs where possible
## Public speaking in the mother tongue
Speeches at community meetings, weddings, funerals and school events.
- Plan: purpose, audience, main points
- Use proper greetings and **respectful forms of address** for elders
- Use proverbs and examples to persuade
- Good voice projection, eye contact and gestures
## Writing
Use the **correct orthography (spelling system)** of your language; write letters, reports, stories and poems; use punctuation correctly.
## Language preservation
**Why languages are endangered:** few young speakers, urban migration, dominance of English and Kiswahili, intermarriage.
**Ways to preserve:** speaking the language at home, teaching it in school (CBE allows indigenous languages in Senior School), writing books and dictionaries, **local radio and TV stations**, recording elders, social media content.
The **Constitution of Kenya (Article 7)** requires the State to **promote and protect the diversity of language** of the people of Kenya.`,
questions:[mcq("Stories explaining why things are as they are are:",["Aetiological stories","Lullabies","Riddles","Dirges"],"A"),
mcq("A funeral song is called a:",["Praise song","Dirge","Lullaby","Work song"],"B"),
mcq("Before recording an elder's story you must get their:",["Payment","Signature in English","Consent","Phone number only"],"C"),
mcq("Translation that keeps meaning and natural style is:",["Word-for-word translation","Transcription","Orthography","Free (meaning-based) translation"],"D"),
mcq("The correct spelling system of a language is its:",["Orthography","Dialect","Proverb","Accent"],"A"),
mcq("The article of the Constitution requiring the State to protect language diversity is:",["Article 260","Article 7","Article 43","Article 1"],"B")]}},

{s:"sign_language",g:"11",key:"g11-ksl-advanced",d:{strand:"Using Kenyan Sign Language",substrand:"Classifiers, Use of Space, Numbers and Time, and Interpreting Ethics",order:1,
notes:`## Classifiers
**Classifiers** are handshapes that represent a **category of objects** and show their **shape, size, movement or location**. For example, a flat handshape may represent a vehicle moving along a road, and an upright index finger may represent a person walking. Classifiers make signing visual and efficient – first **name** the object with its sign, then use the classifier to show what it does.
## Use of signing space
- The **signing space** is the area in front of the signer's body
- **Referencing (indexing)** – place people or things at points in space and point to them later instead of repeating names
- **Directional (agreement) verbs** – the movement goes **from the subject to the object** (e.g. GIVE, HELP, TELL can move from "me" to "you")
- **Role shift** – turning the shoulders and eye gaze to show different characters speaking in a story
## Numbers, time and money
- Numbers are signed with specific handshapes; learn the KSL forms for 1–10, tens, hundreds and thousands
- **Time:** past is commonly shown **behind** the signer, the present **close to the body**, and the future **in front** (a "timeline")
- Days, months, dates, prices (shillings) and ages are signed in context
## Non-manual features (review)
**Facial expressions**, eyebrow movement (**raised** for yes/no questions, **lowered/furrowed** for WH-questions such as WHO, WHAT, WHERE), head shake for negation, mouth patterns, body lean. They are part of the **grammar**, not decoration.
## Sentence structure
KSL often uses **topic–comment** structure (set up the topic, then say something about it) and places time signs at the beginning. KSL grammar is **different from English** – it is a full language, not signed English.
## Interpreting
An **interpreter** conveys meaning between a spoken language and a sign language.
**Code of ethics:**
- **Confidentiality** – never share information from an assignment
- **Accuracy and completeness** – interpret everything faithfully, without adding or omitting
- **Impartiality** – do not give personal opinions
- **Professional conduct** – punctuality, appropriate dress (plain, contrasting with skin colour), know your limits
**Kenya:** KSL is recognised in the **Constitution of Kenya (2010)**; sign language interpretation appears in Parliament and on TV news. **Kenya National Association of the Deaf (KNAD)** advocates for Deaf people's rights.
## Inclusion
Make schools and workplaces accessible: interpreters, captions, visual alarms, Deaf awareness training and learning basic KSL.`,
questions:[mcq("Handshapes that represent categories of objects and their movement are:",["Glosses","Captions","Classifiers","Fingerspelling"],"C"),
mcq("Directional verbs in sign language move from the:",["Object to the subject","Head to the feet","Left to right only","Subject to the object"],"D"),
mcq("For yes/no questions, the eyebrows are usually:",["Raised","Lowered","Not moved","Closed"],"A"),
mcq("On the KSL timeline, the future is usually shown:",["Above the head","In front of the signer","Behind the signer","Below the waist"],"B"),
mcq("An interpreter who keeps assignment information private follows the principle of:",["Role shift","Indexing","Confidentiality","Impartiality"],"C"),
mcq("Kenyan Sign Language is recognised in the:",["Traffic Act","Penal Code only","Companies Act","Constitution of Kenya (2010)"],"D")]}},

{s:"arabic",g:"11",key:"g11-arb-travel",d:{strand:"Themes: Tourism, Health and the World of Work (السياحة والعمل)",substrand:"Travel, Professions, Past Tense Verbs and the Dual",order:1,
notes:`## Travel and tourism (السفر والسياحة)
- **مطار** (maṭār) – airport; **طائرة** (ṭā'ira) – aeroplane
- **فندق** (funduq) – hotel; **غرفة** (ghurfa) – room
- **جواز سفر** (jawāz safar) – passport; **تذكرة** (tadhkira) – ticket
- **شاطئ** (shāṭi') – beach; **بحر** (baḥr) – sea
- **أريد أن أسافر إلى مومباسا** – I want to travel to Mombasa
- **كم سعر التذكرة؟** – How much is the ticket?
## Professions (المهن)
- **مُعلّم / مُعلّمة** (mu'allim/mu'allima) – teacher (m/f)
- **طبيب / طبيبة** (ṭabīb/ṭabība) – doctor (m/f)
- **مهندس** (muhandis) – engineer
- **فلّاح** (fallāḥ) – farmer
- **تاجر** (tājir) – trader
- **طالب / طالبة** – student (m/f)
Adding **ة (tā' marbūṭa)** usually forms the **feminine**.
*أبي طبيب وأمي معلمة.* – My father is a doctor and my mother is a teacher.
## The past tense (الفعل الماضي)
Arabic verbs are built from a **three-letter root**. The basic past form is **he did** (huwa):
- **كَتَبَ** (kataba) – he wrote; **ذَهَبَ** (dhahaba) – he went; **دَرَسَ** (darasa) – he studied
Endings for other persons (example كتب):
- **كَتَبْتُ** (katabtu) – I wrote
- **كَتَبْتَ** (katabta) – you (m) wrote
- **كَتَبَتْ** (katabat) – she wrote
- **كَتَبْنا** (katabnā) – we wrote
- **كَتَبُوا** (katabū) – they (m) wrote
*ذَهَبْتُ إلى المدرسة أمسِ.* – I went to school yesterday.
## The dual (المثنّى)
Arabic has a special form for **two**: add **ـانِ (-āni)** (nominative) or **ـَيْنِ (-ayni)** (accusative/genitive).
- **كتاب** (kitāb) – a book → **كتابانِ** (kitābāni) – two books
- **طالب** → **طالبانِ** – two students
## Numbers 11–20 (review)
أحد عشر (11), اثنا عشر (12), ثلاثة عشر (13), … عشرون (20).
## Writing
Write short paragraphs about a journey you made using past tense verbs and time words: **أمسِ** (yesterday), **في الصباح** (in the morning), **ثم** (then), **بعد ذلك** (after that).`,
questions:[mcq("The Arabic word for 'airport' is:",["مطار","فندق","شاطئ","تذكرة"],"A"),
mcq("The Arabic word for 'passport' is:",["طائرة","جواز سفر","غرفة","بحر"],"B"),
mcq("'معلمة' means:",["A farmer","A trader","A female teacher","A male doctor"],"C"),
mcq("'كَتَبْتُ' means:",["He wrote","She wrote","They wrote","I wrote"],"D"),
mcq("The dual of 'كتاب' (book) is:",["كتابانِ","كتب","كاتب","مكتبة"],"A"),
mcq("'أمسِ' means:",["Now","Yesterday","Tomorrow","Today"],"B")]}},

{s:"french",g:"11",key:"g11-fre-past",d:{strand:"Themes: Tourism, Health and the World of Work",substrand:"Holidays, Health, Jobs, the Passé Composé and the Futur Proche",order:1,
notes:`## Holidays (les vacances)
- **la plage** (beach), **la montagne** (mountain), **le parc national** (national park), **l'hôtel**, **le camping**
- **visiter**, **voyager**, **nager** (swim), **se reposer** (rest), **prendre des photos**
- *Pendant les vacances, je suis allé(e) à Mombasa.* – During the holidays I went to Mombasa.
## Health (la santé)
- **J'ai mal à la tête** (I have a headache), **J'ai mal au ventre** (stomach ache), **J'ai mal aux dents** (toothache)
- **J'ai de la fièvre** (I have a fever), **Je tousse** (I am coughing), **Je suis fatigué(e)**
- **le médecin** (doctor), **l'hôpital**, **la pharmacie**, **le médicament** (medicine)
- **Il faut** boire de l'eau / manger des fruits / faire du sport (It is necessary to…)
## Jobs (les métiers)
**le professeur**, **le médecin**, **l'infirmier / l'infirmière** (nurse), **l'ingénieur**, **l'agriculteur / l'agricultrice** (farmer), **le chauffeur** (driver), **le commerçant** (trader).
*Plus tard, je voudrais être ingénieur.* – Later I would like to be an engineer.
## The passé composé (completed past actions)
Formed with **avoir** or **être** (present) + **past participle**.
**Past participles:** -er → **-é** (parler → parlé); -ir → **-i** (finir → fini); -re → **-u** (vendre → vendu).
**Irregular:** faire → **fait**, avoir → **eu**, être → **été**, prendre → **pris**, voir → **vu**, boire → **bu**.
- *J'**ai mangé** du riz.* (I ate rice.) *Nous **avons visité** le musée.*
**Verbs with être** (movement/change of state – e.g. aller, venir, arriver, partir, entrer, sortir, naître, mourir, rester, tomber) and all **reflexive** verbs; the participle **agrees** with the subject:
- *Je **suis allé** (m) / Je **suis allée** (f) au marché.* *Elles **sont arrivées**.*
**Negative:** *Je **n'ai pas** mangé.*
## The futur proche (near future)
**aller** (present) + **infinitive**: *Je **vais voyager** demain.* (I am going to travel tomorrow.) *Nous **allons étudier**.*
**aller:** je vais, tu vas, il/elle va, nous allons, vous allez, ils/elles vont.
## Time expressions
**hier** (yesterday), **la semaine dernière** (last week), **demain** (tomorrow), **le week-end prochain** (next weekend), **d'abord** (first), **ensuite** (then), **enfin** (finally).`,
questions:[mcq("'J'ai mal à la tête' means:",["I am at the hospital","I have a fever","I have a headache","I am hungry"],"C"),
mcq("The past participle of 'finir' is:",["finé","finu","finis","fini"],"D"),
mcq("Which verb forms the passé composé with 'être'?",["aller","manger","parler","finir"],"A"),
mcq("'Elles sont arrivées' means:",["They are arriving","They (f) arrived","They will arrive","She arrives"],"B"),
mcq("The futur proche is formed with 'aller' plus:",["'avoir'","The imperfect","The infinitive","The past participle"],"C"),
mcq("'Hier' means:",["Tomorrow","Today","Next week","Yesterday"],"D")]}},

{s:"german",g:"11",key:"g11-ger-perfekt",d:{strand:"Themes: Tourism, Health and the World of Work",substrand:"Holidays, Health, Jobs, the Perfekt and Weil-Clauses",order:1,
notes:`## Holidays (der Urlaub / die Ferien)
- **der Strand** (beach), **das Meer** (sea), **der Berg** (mountain), **das Hotel**, **der Nationalpark**
- **reisen** (travel), **schwimmen**, **fotografieren**, **besuchen** (visit)
- *In den Ferien bin ich nach Mombasa gefahren.* – In the holidays I went (travelled) to Mombasa.
## Health (die Gesundheit)
- **Ich habe Kopfschmerzen** (headache), **Bauchschmerzen** (stomach ache), **Zahnschmerzen** (toothache), **Fieber** (fever)
- **Ich bin krank / müde** (I am ill / tired)
- **der Arzt / die Ärztin** (doctor), **das Krankenhaus** (hospital), **die Apotheke** (pharmacy), **die Tablette**
- **Du sollst** viel Wasser trinken. (You should drink a lot of water.)
## Jobs (die Berufe)
**der Lehrer / die Lehrerin**, **der Arzt / die Ärztin**, **der Ingenieur / die Ingenieurin**, **der Bauer / die Bäuerin** (farmer), **der Fahrer** (driver), **der Koch / die Köchin** (cook).
Feminine forms often add **-in**. *Ich möchte Ärztin werden.* – I would like to become a doctor.
## The Perfekt (conversational past)
**haben** or **sein** (present) + **past participle** at the **end** of the sentence.
**Regular (weak) verbs:** **ge-** + stem + **-t**: machen → **gemacht**, spielen → **gespielt**, kaufen → **gekauft**.
**Irregular (strong) verbs:** often **ge- … -en**: essen → **gegessen**, trinken → **getrunken**, sehen → **gesehen**, schreiben → **geschrieben**.
**Separable verbs:** ge- goes in the middle: einkaufen → **eingekauft**.
**Verbs ending in -ieren** and **inseparable prefixes** have no ge-: fotografieren → **fotografiert**, besuchen → **besucht**.
**sein** is used with verbs of **movement or change of state**: gehen → *ich bin gegangen*, fahren → *ich bin gefahren*, kommen → *er ist gekommen*, fliegen → *wir sind geflogen*.
- *Ich **habe** Fußball **gespielt**.* *Wir **sind** nach Nairobi **gefahren**.*
## Weil-clauses (because)
**weil** sends the verb to the **end** of the clause:
- *Ich bleibe zu Hause, **weil** ich krank **bin**.* (I am staying at home because I am ill.)
Compare **denn** (also "because") – normal word order: *…, denn ich bin krank.*
## Time expressions
**gestern** (yesterday), **letzte Woche** (last week), **morgen** (tomorrow), **zuerst** (first), **dann** (then), **danach** (after that).`,
questions:[mcq("'Ich habe Kopfschmerzen' means:",["I have a headache","I have a fever","I am tired","I am hungry"],"A"),
mcq("The past participle of 'spielen' is:",["gespielte","gespielt","gespielen","spielt"],"B"),
mcq("The past participle of 'essen' is:",["gegesst","essend","gegessen","geesst"],"C"),
mcq("Which verb forms the Perfekt with 'sein'?",["kaufen","spielen","machen","fahren"],"D"),
mcq("After 'weil', the verb goes:",["To the end of the clause","First","Second","It is removed"],"A"),
mcq("'Gestern' means:",["Next week","Yesterday","Tomorrow","Today"],"B")]}},

{s:"mandarin",g:"11",key:"g11-man-past",d:{strand:"Themes: Tourism, Health and the World of Work",substrand:"Travel, Weather, Jobs, the Particle 了 and Experience with 过",order:1,
notes:`## Travel (旅游 lǚyóu)
- **飞机** fēijī – aeroplane; **火车** huǒchē – train; **机场** jīchǎng – airport; **酒店** jiǔdiàn – hotel
- **护照** hùzhào – passport; **票** piào – ticket
- **我想去蒙巴萨旅游。** Wǒ xiǎng qù Méngbāsà lǚyóu. – I want to go to Mombasa for a trip.
- **坐飞机去** zuò fēijī qù – to go by plane (**坐** = to take a vehicle)
## Weather (天气 tiānqì)
- **今天天气很好。** Jīntiān tiānqì hěn hǎo. – The weather is good today.
- **热** rè (hot), **冷** lěng (cold), **下雨** xià yǔ (to rain), **晴天** qíngtiān (sunny day), **刮风** guā fēng (windy)
## Jobs (工作 gōngzuò)
**老师** lǎoshī (teacher), **医生** yīshēng (doctor), **护士** hùshi (nurse), **工程师** gōngchéngshī (engineer), **农民** nóngmín (farmer), **司机** sījī (driver), **商人** shāngrén (businessperson).
- **你爸爸做什么工作？** Nǐ bàba zuò shénme gōngzuò? – What job does your father do?
- **我以后想当医生。** Wǒ yǐhòu xiǎng dāng yīshēng. – In future I want to be a doctor.
## Completed actions with 了 (le)
Mandarin verbs do **not change form** for tense. Placing **了** after a verb shows the action is **completed**:
- **我吃了饭。** Wǒ chī le fàn. – I ate (have eaten).
- **他买了三本书。** Tā mǎi le sān běn shū. – He bought three books.
**Negative:** use **没(有)** méi(yǒu) and **drop 了**: **我没吃饭。** – I didn't eat.
## Experience with 过 (guo)
**Verb + 过** means "have **ever** done something":
- **我去过内罗毕。** Wǒ qù guo Nèiluóbì. – I have been to Nairobi.
- **你吃过中国菜吗？** Nǐ chī guo Zhōngguó cài ma? – Have you ever eaten Chinese food?
- Negative: **我没去过中国。** Wǒ méi qù guo Zhōngguó. – I have never been to China.
## Time words
**昨天** zuótiān (yesterday), **今天** jīntiān (today), **明天** míngtiān (tomorrow), **去年** qùnián (last year), **明年** míngnián (next year). Time words usually come **before the verb**: 我**昨天**去了学校。
## Characters
Practise **stroke order** (top to bottom, left to right, horizontal before vertical). **Radicals** help meaning: 氵 (water) in 河 hé (river), 海 hǎi (sea).`,
questions:[mcq("'飞机' (fēijī) means:",["Hotel","Ticket","Aeroplane","Train"],"C"),
mcq("'医生' (yīshēng) means:",["Teacher","Farmer","Driver","Doctor"],"D"),
mcq("Placing 了 after a verb shows that the action is:",["Completed","In the future","A question","Polite"],"A"),
mcq("The negative of '我吃了饭' is:",["我没吃了饭","我没吃饭","我不吃了饭","我吃没饭"],"B"),
mcq("Verb + 过 (guo) expresses:",["Commands","Ability","Having ever done something","Future plans"],"C"),
mcq("'昨天' (zuótiān) means:",["Tomorrow","Today","Last year","Yesterday"],"D")]}}
]);
