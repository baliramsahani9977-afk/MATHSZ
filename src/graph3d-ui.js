const degrees=r=>Math.round(r*180/Math.PI);

export function graph3dControls(state){
  const rot=state.rotation||{x:-.45,y:.65},zoom=state.zoom3d||1;
  return `<div class="orbit-panel"><div class="orbit-title"><span>VIEW CONTROLS</span><span class="orbit-live" id="orbit-readout">Tilt ${degrees(rot.x)}° · Spin ${degrees(rot.y)}°</span></div>
  <div class="orbit-presets"><button class="btn soft" data-view-preset="front">Front</button><button class="btn soft" data-view-preset="top">Top</button><button class="btn soft" data-view-preset="iso">Isometric</button></div>
  <button class="btn soft reset-view" data-view-preset="reset">Reset view</button>
  <label class="field-label orbit-label">Spin around vertical axis <output id="orbit-y-value">${degrees(rot.y)}°</output></label><input class="orbit-slider" type="range" min="-180" max="180" step="1" value="${degrees(rot.y)}" data-orbit-axis="y">
  <label class="field-label orbit-label">Tilt the viewing angle <output id="orbit-x-value">${degrees(rot.x)}°</output></label><input class="orbit-slider" type="range" min="-85" max="85" step="1" value="${degrees(rot.x)}" data-orbit-axis="x">
  <div class="orbit-buttons"><button class="btn soft" data-orbit-y="-15" aria-label="Rotate left">Rotate left</button><button class="btn soft" data-orbit-y="15" aria-label="Rotate right">Rotate right</button></div>
  <div class="orbit-buttons"><button class="btn soft" data-orbit-x="-10">Tilt up</button><button class="btn soft" data-orbit-x="10">Tilt down</button></div>
  <label class="field-label orbit-label">Zoom <output id="orbit-zoom-value">${zoom.toFixed(1)}x</output></label><div class="orbit-buttons zoom-buttons"><button class="btn soft" data-zoom-step="-0.1" aria-label="Zoom out">−</button><input class="orbit-slider" type="range" min="0.5" max="2.5" step="0.1" value="${zoom}" data-orbit-zoom><button class="btn soft" data-zoom-step="0.1" aria-label="Zoom in">+</button></div>
  <p class="orbit-tip"><b>Mouse or touch:</b> drag the graph to orbit; scroll or pinch to zoom. Horizontal drag spins; vertical drag tilts.</p></div>`;
}
