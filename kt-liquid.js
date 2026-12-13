/* KT Original · liquid-glass · fixed material variant · no dependencies.
   Use once per document with defer. No content sampling, animation loop or input capture. */
(() => {
  'use strict';
  if (window.KTLiquid) return;
  const root = document.documentElement;
  const defaults = Object.freeze({speed:1, blur:1, color:'#A9B8DA', intensity:0.55, easing:'expo.out', distance:18});
  const large = matchMedia('(min-width:1024px)');
  const opaque = matchMedia('(prefers-reduced-transparency:reduce), (forced-colors:active), print');
  const clamp = (value, min, max, d) => Number.isFinite(+value) ? Math.min(max, Math.max(min, +value)) : d;
  const limited = () => navigator.connection?.saveData ||
    (navigator.deviceMemory || 8) <= 4 || (navigator.hardwareConcurrency || 8) <= 4;
  const usable = window.CSS && CSS.supports('backdrop-filter', 'url("#kt-surface-edge") blur(1px)') &&
    typeof SVGFEDisplacementMapElement !== 'undefined';
  let mode = root.dataset.ktQuality === 'lite' ? 'lite' : 'auto';
  let config = defaults, svg, signature = '';
  function node(parent, name, props) {
    const o = document.createElementNS('http://www.w3.org/2000/svg', name);
    for (const [key,val] of Object.entries(props)) o.setAttribute(key, String(val));
    parent.appendChild(o);
    return o;
  }
  // Two signed channels encode an inward normal at the rounded rim.
  // This small generated map contains only vectors. It never copies the page or its images.
  function normalMap(w,h,depth) {
    const map = document.createElement('canvas');
    map.width = Math.ceil(w/3);
    map.height = Math.ceil(h/2);
    const ctx = map.getContext('2d');
    if (!ctx) throw new Error('No map support');
    const pixels = ctx.createImageData(map.width,map.height), r = h/2;
    for (let j=0;j<map.height;j++) {
      for (let i=0;i<map.width;i++) {
        const x = (i+.5)*w/map.width, y = (j+.5)*h/map.height;
        const dx = Math.max(r,Math.min(w-r,x))-x, dy = r-y;
        const len = Math.hypot(dx,dy), dist = Math.max(0, r-len);
        const f = Math.max(0,1-dist/Math.min(depth,r)) ** 2;
        const k = 4*(j*map.width+i), n = 123*f/Math.max(.001,len);
        pixels.data[k] = 127.5+dx*n;
        pixels.data[k+1] = 127.5+dy*n;
        pixels.data[k+2] = 128;
        pixels.data[k+3] = 255;
      }
    }
    ctx.putImageData(pixels,0,0);
    return map.toDataURL('image/png');
  }
  function clearMap() {
    delete root.dataset.ktRim;
    root.style.removeProperty('--lg-map');
    if (svg) svg.remove();
    svg = null;
    signature = '';
  }
  function refresh() {
    const lite = mode === 'lite' || !large.matches || opaque.matches || limited() || !usable;
    root.dataset.ktQuality = lite ? 'lite' : 'full';
    if (lite || !config.intensity || root.dataset.ktLiquid !== 'on') {
      clearMap();
      return;
    }
    const rect = document.querySelector('main > .band')?.getBoundingClientRect();
    if (!rect) {clearMap(); return;}
    const w = Math.round(rect.width), h = Math.round(rect.height);
    if (w < 100 || w > 1600 || h < 30 || h > 100) {clearMap();return;}
    const key = [w,h,config.distance,config.intensity].join('/');
    if (key === signature) return;
    clearMap();
    try {
      const map = normalMap(w,h,config.distance);
      if (!map.startsWith('data:image/png')) return;
      svg = node(document.body,'svg',{width:0,height:0,'aria-hidden':'true',focusable:'false','data-kt-static':''});
      svg.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;overflow:hidden;';
      const filter = node(node(svg,'defs',{}),'filter',{id:'kt-surface-edge',x:0,y:0,width:'100%',height:'100%','color-interpolation-filters':'sRGB'});
      const img = node(filter,'feImage',{x:0,y:0,width:'100%',height:'100%',preserveAspectRatio:'none',result:'rim'});
      img.addEventListener('error', () => {if(svg && svg.contains(img)) clearMap();},{once:true});
      img.setAttribute('href',map);
      node(filter,'feDisplacementMap',{in:'SourceGraphic',in2:'rim',xChannelSelector:'R',yChannelSelector:'G',scale:40*config.intensity/.55});
      // Defined in this document to work with external stylesheets under a Pages subpath.
      root.style.setProperty('--lg-map','url("#kt-surface-edge")');
      root.dataset.ktRim = 'ready';
      signature = key;
    } catch (_) {clearMap();}
  }
  function configure(values={}) {
    const p = Object.assign({},config,values);
    config=Object.freeze({
      speed:clamp(p.speed,.2,3,1),blur:clamp(p.blur,0,12,1),
      color:/^#[a-f\d]{6}$/i.test(p.color) ? p.color : defaults.color,
      intensity:clamp(p.intensity,0,1,.55),distance:clamp(p.distance,4,40,18),
      easing:p.easing === 'linear' ? 'linear' : 'expo.out'
    });
    root.style.setProperty('--lg-speed',String(config.speed));
    root.style.setProperty('--lg-blur',config.blur+'px');
    root.style.setProperty('--lg-color',config.color.slice(1).match(/../g).map(v=>parseInt(v,16)).join(','));
    root.style.setProperty('--lg-ease',config.easing==='linear'?'linear':'cubic-bezier(.16,1,.3,1)');
    refresh();
    return config;
  }
  function setMode(next) {
    mode = next === 'lite' ? 'lite' : 'auto';
    refresh();
  }
  for(const q of [large,opaque]) {
    if(q.addEventListener) q.addEventListener('change',refresh);
    else if(q.addListener) q.addListener(refresh);
  }
  let pending;
  const resize = () => {
    if(!large.matches || mode==='lite') return;
    clearTimeout(pending);
    pending=setTimeout(refresh,160);
  };
  window.addEventListener('resize',resize,{passive:true});
  window.KTLiquid=Object.freeze({defaults,configure,setMode,refresh});
  configure();
})();
