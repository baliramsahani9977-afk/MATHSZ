// Outbound solution links; MATHS displays metadata and sends readers to the source.
const origin = 'https://www.tiwariacademy.com/ncert-solutions';
const old9 = [
  'Number Systems','Polynomials','Coordinate Geometry','Linear Equations in Two Variables',
  'Introduction to Euclid’s Geometry','Lines and Angles','Triangles','Quadrilaterals',
  'Circles','Heron’s Formula','Surface Areas and Volumes','Statistics'
].map((title,i)=>({title,url:`${origin}/class-9/maths/chapter-${i+1}/`}));
const new9 = [
  'Orienting Yourself: The Use of Coordinates','Introduction to Linear Polynomials','The World of Numbers',
  'Exploring Algebraic Identities','I’m Up and Down, and Round and Round','Measuring Space: Perimeter and Area',
  'The Mathematics of Maybe: Introduction to Probability','Predicting What Comes Next?: Exploring Sequences and Progressions',
  'Propositions and their Converses','How Quantities Combine: Understanding Data','The World of Algorithms',
  'Quadrilaterals','Two Variables, One Line','Math of Space: Surface Area and Volume'
].map((title,i)=>({title,url:`${origin}/class-9/maths/ganita-manjari-chapter-${i+1}/`}));
const titles10 = ['Real Numbers','Polynomials','Pair of Linear Equations in Two Variables','Quadratic Equations','Arithmetic Progressions','Triangles','Coordinate Geometry','Introduction to Trigonometry','Some Applications of Trigonometry','Circles','Areas Related to Circles','Surface Areas and Volumes','Statistics','Probability'];
const titles11 = ['Sets','Relations and Functions','Trigonometric Functions','Complex Numbers and Quadratic Equations','Linear Inequalities','Permutations and Combinations','Binomial Theorem','Sequences and Series','Straight Lines','Conic Sections','Introduction to Three Dimensional Geometry','Limits and Derivatives','Statistics','Probability'];
const titles12 = ['Relations and Functions','Inverse Trigonometric Functions','Matrices','Determinants','Continuity and Differentiability','Application of Derivatives','Integrals','Application of Integrals','Differential Equations','Vector Algebra','Three Dimensional Geometry','Linear Programming','Probability'];
const makeChapters=(classNo,titles,fragment=false)=>titles.map((title,i)=>({title,url:fragment?`${origin}/class-${classNo}/maths/#chapter-${i+1}`:`${origin}/class-${classNo}/maths/chapter-${i+1}/`}));
export const ncertSources = {
  9:{editions:[
    {id:'new',label:'Ganita Manjari · 2026–27',page:`${origin}/class-9/maths/`,chapters:new9},
    {id:'old',label:'Previous textbook',page:`${origin}/class-9/maths/`,chapters:old9}
  ]},
  10:{page:`${origin}/class-10/maths/`,label:'2026–27 textbook',chapters:makeChapters(10,titles10)},
  11:{page:`${origin}/class-11/maths/`,label:'Chapter-wise solutions',chapters:makeChapters(11,titles11)},
  12:{page:`${origin}/class-12/maths/`,label:'Chapter-wise solutions',chapters:makeChapters(12,titles12)}
};
