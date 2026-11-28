const PI=Math.PI;
const sumSides=(points)=>points.reduce((total,p,i)=>{const n=points[(i+1)%points.length];return total+Math.hypot(n.x-p.x,n.y-p.y)},0);
const polygonArea=(points)=>Math.abs(points.reduce((total,p,i)=>{const n=points[(i+1)%points.length];return total+p.x*n.y-n.x*p.y},0)/2);
function simpson(fn,a,b,n=200){if(n%2)n++;const h=(b-a)/n;let s=fn(a)+fn(b);for(let i=1;i<n;i++)s+=(i%2?4:2)*fn(a+i*h);return s*h/3}

export function calculateGeometry(shape,dims={},points=[]){
  const d=(key,fallback=1)=>Math.max(0,Number(dims[key]??fallback)||0);
  if(shape==='Triangle')return {area:polygonArea(points.slice(0,3)),perimeter:sumSides(points.slice(0,3)),formula:'Area = 1/2 |shoelace sum|; perimeter = sum of side lengths',kind:'2d'};
  if(shape==='Quadrilateral')return {area:polygonArea(points.slice(0,4)),perimeter:sumSides(points.slice(0,4)),formula:'Area = 1/2 |shoelace sum|; perimeter = sum of four side lengths',kind:'2d'};
  if(shape==='Circle'){const r=d('radius',2);return {area:PI*r*r,perimeter:2*PI*r,formula:'Area = pi r^2; circumference = 2 pi r',kind:'2d'};}
  if(shape==='Ellipse'){const a=d('semiMajor',3),b=d('semiMinor',2);return {area:PI*a*b,perimeter:PI*(3*(a+b)-Math.sqrt((3*a+b)*(a+3*b))),formula:'Area = pi a b; perimeter uses Ramanujan approximation',kind:'2d'};}
  if(shape==='Parabola'){const p=d('focalLength',2),w=d('segmentWidth',4),area=w**3/(12*p),arc=simpson(x=>Math.sqrt(1+(x/(2*p))**2),0,w);return {area,perimeter:w+(w*w/(4*p))+arc,formula:'Bounded parabolic region: y = x^2/(4p), 0 <= x <= w; area = w^3/(12p)',kind:'2d'};}
  if(shape==='Hyperbola')return {area:null,perimeter:null,formula:'A complete hyperbola is open and unbounded, so it has no finite enclosed area or perimeter.',kind:'2d'};
  if(shape==='Cube'){const a=d('side',3);return {volume:a**3,tsa:6*a*a,formula:'Volume = a^3; total surface area = 6a^2',kind:'3d'};}
  if(shape==='Cuboid'){const l=d('length',4),w=d('width',3),h=d('height',2);return {volume:l*w*h,tsa:2*(l*w+l*h+w*h),formula:'Volume = l w h; total surface area = 2(lw + lh + wh)',kind:'3d'};}
  if(shape==='Sphere'){const r=d('radius',2);return {volume:4*PI*r**3/3,tsa:4*PI*r*r,formula:'Volume = 4 pi r^3/3; total surface area = 4 pi r^2',kind:'3d'};}
  if(shape==='Cone'){const r=d('radius',2),h=d('height',4),s=Math.hypot(r,h);return {volume:PI*r*r*h/3,tsa:PI*r*(r+s),formula:'Volume = pi r^2 h/3; total surface area = pi r(r + slant height)',kind:'3d'};}
  if(shape==='Cylinder'){const r=d('radius',2),h=d('height',4);return {volume:PI*r*r*h,tsa:2*PI*r*(r+h),formula:'Volume = pi r^2 h; total surface area = 2 pi r(r + h)',kind:'3d'};}
  if(shape==='Pyramid'){const a=d('baseSide',3),h=d('height',4),s=Math.hypot(h,a/2),base=a*a;return {volume:base*h/3,tsa:base+2*a*s,formula:'Square pyramid: volume = a^2 h/3; total surface area = a^2 + 2a(slant height)',kind:'3d'};}
  return {area:null,perimeter:null,volume:null,tsa:null,formula:'Choose a supported shape.',kind:'unknown'};
}
