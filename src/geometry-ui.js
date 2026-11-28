import { calculateGeometry } from './geometry-math.js';
import { formatNumber } from './math.js';

export function geometryView(state){
  state.geomDims ||= {radius:2,semiMajor:3,semiMinor:2,focalLength:2,segmentWidth:4,side:3,length:4,width:3,height:2,baseSide:3};
  const dims=state.geomDims;
  const fields={
    Circle:[['radius','Radius r']],Sphere:[['radius','Radius r']],
    Ellipse:[['semiMajor','Semi-major axis a'],['semiMinor','Semi-minor axis b']],
    Parabola:[['focalLength','Focal length p'],['segmentWidth','Bounded width w']],
    Hyperbola:[['semiMajor','Semi-major axis a'],['semiMinor','Semi-minor axis b']],
    Cube:[['side','Side a']],Cuboid:[['length','Length l'],['width','Width w'],['height','Height h']],
    Cone:[['radius','Radius r'],['height','Height h']],Cylinder:[['radius','Radius r'],['height','Height h']],
    Pyramid:[['baseSide','Square base side a'],['height','Vertical height h']]
  };
  const dimensions=fields[state.geomShape]
    ?`<div class="dimension-grid">${fields[state.geomShape].map(([key,label])=>`<label class="dimension-field"><span>${label}</span><input type="number" min="0.1" step="0.1" data-geom-dim="${key}" value="${dims[key]}"></label>`).join('')}</div>`
    :`<p class="help-text">Drag the labeled vertices on the board to update measurements.</p>`;
  const shapes=['Triangle','Quadrilateral','Circle','Ellipse','Parabola','Hyperbola','Cube','Cuboid','Sphere','Cone','Cylinder','Pyramid'];
  const movable=['Triangle','Quadrilateral'].includes(state.geomShape);
  return `<div class="view-header"><div><div class="eyebrow">SPATIAL MEASUREMENT</div><h1 class="page-heading">Geometry lab</h1><p class="subheading">Choose a figure, edit its dimensions, and see area, perimeter, volume, or total surface area.</p></div></div>
  <div class="geom-controls">${shapes.map(s=>`<button class="btn ${state.geomShape===s?'green':'soft'}" data-shape="${s}">${s}</button>`).join('')}</div>
  <div class="content-grid"><section class="panel"><h3 class="panel-title">Dimensions</h3><div id="geom-dimension-controls">${dimensions}</div><div id="geom-stats"></div>
  ${movable?`<label class="field-label">Transform points</label><div class="geom-controls"><button class="btn soft" data-transform="rotate">Rotate</button><button class="btn soft" data-transform="reflect">Reflect</button><button class="btn soft" data-transform="reset">Reset</button></div>`:''}
  <div class="katex-like" id="geom-formula"></div><p class="help-text" id="geom-hint"></p></section>
  <section class="panel canvas-panel"><div class="canvas-top"><span>CONSTRUCTION BOARD</span><span>${movable?'Drag vertices to update measurements':'Illustration of selected figure'}</span></div><canvas class="plot" id="geom-canvas"></canvas></section></div>`;
}

export function updateGeometryPanel(state){
  const stats=document.querySelector('#geom-stats'),formula=document.querySelector('#geom-formula'),hint=document.querySelector('#geom-hint');
  if(!stats)return;
  const result=calculateGeometry(state.geomShape,state.geomDims,state.points);
  const card=(label,value,unit)=>`<div class="stat"><strong>${value===null?'N/A':formatNumber(value)}</strong><span>${label}${unit?' ('+unit+')':''}</span></div>`;
  stats.innerHTML=result.kind==='3d'?`<div class="stats">${card('Volume',result.volume,'units^3')}${card('Total surface area',result.tsa,'units^2')}</div>`:`<div class="stats">${card('Area',result.area,'units^2')}${card('Perimeter',result.perimeter,'units')}</div>`;
  formula.textContent=result.formula;
  if(hint)hint.textContent=state.geomShape==='Hyperbola'?'A hyperbola is open, so its complete curve encloses no finite area.':state.geomShape==='Parabola'?'Measurements refer to the bounded region shown by the focal length and width controls.':'';
}
