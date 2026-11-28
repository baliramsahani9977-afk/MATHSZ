export const chapters = [
  { class: 9, title: 'Number Systems', topics: 'Real numbers · Rationalisation' },
  { class: 9, title: 'Polynomials', topics: 'Identities · Factorisation' },
  { class: 10, title: 'Pair of Linear Equations', topics: 'Algebraic · Graphical methods' },
  { class: 10, title: 'Triangles', topics: 'Similarity · Pythagoras theorem' },
  { class: 11, title: 'Straight Lines', topics: 'Slope · Equation of a line' },
  { class: 11, title: 'Limits and Derivatives', topics: 'Limits · First principles' },
  { class: 12, title: 'Integrals', topics: 'Antiderivatives · Definite integrals' },
  { class: 12, title: 'Vectors', topics: 'Direction · Dot and cross products' }
];
// Import policy and source registry live here; content records remain independent of UI.
export const ncertContent = [];
export const practiceQuestions = [
  { id:'p1',class:9,chapter:'Number Systems',topic:'Rational numbers',difficulty:'Easy',type:'mcq',question:'Which of these is irrational?',options:['0.25','√2','−7','3/4'],answer:'√2',explanation:'√2 cannot be written as a ratio of two integers; its decimal expansion is non-terminating and non-repeating.' },
  { id:'p2',class:10,chapter:'Pair of Linear Equations',topic:'Linear equations',difficulty:'Easy',type:'numerical',question:'If x + y = 10 and x − y = 2, what is x?',answer:'6',explanation:'Add the equations: 2x = 12, so x = 6.' },
  { id:'p3',class:11,chapter:'Straight Lines',topic:'Slope',difficulty:'Medium',type:'numerical',question:'Find the slope of the line through (1, 2) and (3, 8).',answer:'3',explanation:'m = (8 − 2) / (3 − 1) = 6 / 2 = 3.' },
  { id:'p4',class:12,chapter:'Integrals',topic:'Antiderivatives',difficulty:'Medium',type:'numerical',question:'Evaluate ∫ 2x dx.',answer:'x^2',explanation:'Using the power rule, ∫2x dx = x² + C. Enter the antiderivative without the constant.' },
  { id:'p5',class:10,chapter:'Triangles',topic:'Pythagoras theorem',difficulty:'Easy',type:'numerical',question:'A right triangle has legs 3 and 4. Find the hypotenuse.',answer:'5',explanation:'By Pythagoras, c = √(3² + 4²) = √25 = 5.' },
  { id:'p6',class:11,chapter:'Limits and Derivatives',topic:'Limits',difficulty:'Hard',type:'numerical',question:'Evaluate limₓ→₂ (x² − 4)/(x − 2).',answer:'4',explanation:'Factor x² − 4 = (x − 2)(x + 2). The limit becomes x + 2, which approaches 4.' }
];
export const formulas = [
  {id:'f1',class:9,chapter:'Polynomials',category:'Algebra',name:'Difference of squares',latex:'a^2-b^2=(a-b)(a+b)',plain:'a² − b² = (a − b)(a + b)',symbols:'a, b: real numbers',related:'Factorisation · Polynomial identities',example:'49 − 9 = (7 − 3)(7 + 3) = 40',favorite:false},
  {id:'f2',class:10,chapter:'Triangles',category:'Geometry',name:'Pythagoras theorem',latex:'a^2+b^2=c^2',plain:'a² + b² = c²',symbols:'a, b: legs; c: hypotenuse',related:'Right triangles · Distance formula',example:'For legs 3 and 4: c = √(9 + 16) = 5',favorite:false},
  {id:'f3',class:10,chapter:'Coordinate Geometry',category:'Coordinate geometry',name:'Distance formula',latex:'d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}',plain:'d = √((x₂ − x₁)² + (y₂ − y₁)²)',symbols:'(x₁,y₁), (x₂,y₂): endpoints',related:'Pythagoras theorem · Midpoint',example:'Between (0,0) and (3,4), d = 5',favorite:false},
  {id:'f4',class:11,chapter:'Trigonometric Functions',category:'Trigonometry',name:'Pythagorean identity',latex:'\\sin^2 x+\\cos^2 x=1',plain:'sin²x + cos²x = 1',symbols:'x: angle in radians or degrees',related:'Unit circle · Trigonometric ratios',example:'If sin x = 3/5, then cos²x = 16/25',favorite:false},
  {id:'f5',class:11,chapter:'Limits and Derivatives',category:'Calculus',name:'Power rule',latex:'\\frac{d}{dx}x^n=nx^{n-1}',plain:'d(xⁿ)/dx = nxⁿ⁻¹',symbols:'n: real constant',related:'Derivative · Tangent slope',example:'d(x³)/dx = 3x²',favorite:false},
  {id:'f6',class:12,chapter:'Integrals',category:'Calculus',name:'Power rule for integration',latex:'\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C',plain:'∫xⁿ dx = xⁿ⁺¹/(n+1) + C',symbols:'n ≠ −1; C: constant',related:'Antiderivatives · Definite integrals',example:'∫x² dx = x³/3 + C',favorite:false},
  {id:'f7',class:12,chapter:'Matrices',category:'Matrices and determinants',name:'2 × 2 determinant',latex:'\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=ad-bc',plain:'|a b; c d| = ad − bc',symbols:'a, b, c, d: matrix entries',related:'Inverse matrix · Linear systems',example:'|1 2; 3 4| = 4 − 6 = −2',favorite:false},
  {id:'f8',class:12,chapter:'Probability',category:'Probability',name:'Probability of an event',latex:'P(A)=\\frac{n(A)}{n(S)}',plain:'P(A) = n(A) / n(S)',symbols:'n(A): favourable outcomes; n(S): total outcomes',related:'Sample space · Complementary events',example:'Fair coin: P(heads) = 1/2',favorite:false},
  {id:'f9',class:11,chapter:'Statistics',category:'Statistics',name:'Mean of grouped data',latex:'\\bar{x}=\\frac{\\sum f_i x_i}{\\sum f_i}',plain:'x̄ = Σfᵢxᵢ / Σfᵢ',symbols:'xᵢ: class mark; fᵢ: frequency',related:'Frequency distribution · Median',example:'Weighted average of class marks',favorite:false},
  {id:'f10',class:12,chapter:'Vectors',category:'Vectors',name:'Dot product',latex:'\\vec a\\cdot\\vec b=|\\vec a||\\vec b|\\cos\\theta',plain:'a⃗ · b⃗ = |a⃗||b⃗| cos θ',symbols:'θ: angle between vectors',related:'Projection · Perpendicular vectors',example:'If a⃗ ⟂ b⃗, their dot product is 0',favorite:false},
  {id:'f11',class:12,chapter:'Three Dimensional Geometry',category:'Three-dimensional geometry',name:'Distance in 3D',latex:'d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}',plain:'d = √(Δx² + Δy² + Δz²)',symbols:'(x₁,y₁,z₁), (x₂,y₂,z₂): endpoints',related:'Coordinate geometry · Sphere',example:'From origin to (1,2,2): d = 3',favorite:false},
  {id:'f12',class:11,chapter:'Sequences and Series',category:'Sequences and series',name:'Arithmetic series sum',latex:'S_n=\\frac{n}{2}[2a+(n-1)d]',plain:'Sₙ = n/2 [2a + (n − 1)d]',symbols:'a: first term; d: common difference',related:'Arithmetic progression · Sequences',example:'1 + 3 + 5 + 7 = 4/2[2 + 3·2] = 16',favorite:false}
];
