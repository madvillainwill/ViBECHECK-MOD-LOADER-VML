'use strict';
const byId = id => document.getElementById(id);
const tabs = Array.from(document.querySelectorAll('#tabs button'));
const compact = matchMedia('(max-width:820px) and (min-height:546px), (orientation:portrait) and (max-width:820px)');
const art = byId('art'), scene = byId('scene'), hint = byId('hint');
const frames = [
  ['convoy', 'Three drivers, one route. The radar tracks the white GReddy Nissan behind you on the right.'],
  ['route', 'A wide map under the compass shows the next turn without taking your eyes far from the road.'],
  ['drift', 'The skill chain sits on the left. Your drift zone score builds separately on the right.'],
  ['cruise', 'Just the map and gauges. The road stays in view.']
];
const info = {
  1: ['Compass', 'Check your heading across the top of the screen.'],
  2: ['Convoy', 'Three of twelve slots are filled. The star marks the leader.'],
  3: ['VIBELINK + COMMS', 'Set a GPS route or open quick chat.'],
  4: ['Minimap', 'Follow the cyan route. The white arrow marks your car, and the two dots mark your convoy.'],
  5: ['Drift radar', 'The teal arrow shows imstarchaser closing in behind you on the right.'],
  6: ['Gauges', 'Speed, gear and RPM sit together in the lower-right corner.'],
  7: ['Name tags', 'JosheyJenkins leads into the turn. The white GReddy Nissan on the right is imstarchaser.'],
  8: ['Skill feed', 'Violet and teal sparks light up the running score. The multiplier sits under your latest skill.'],
  9: ['Rear proximity', 'The arc lights up on the side of the approaching car. It brightens as the gap closes.'],
  10:['Drift zone', 'The zone total stays separate from your skill chain.']
};
// Each rectangle uses coordinates from the full-size composition.
const areas = {
  1:[669,9,604,36,50,154], 2:[11,264,213,118,108,50],
  3:[11,388,213,67,108,50], 4:[11,461,257,338,107,49],
  5:[1794,462,138,138,58,-12,'circle'], 6:[1770,637,162,162,-9,85,'circle'],
  7:[519,279,182,62,50,-25], 8:[12,16,358,135,105,50],
  9:[998,702,212,100,-9,52,'arc'], 10:[1664,23,252,96,-8,50]
};
const layouts = [
  [1,2,3,4,5,6,7,8,9],
  [1,3,4,5,6,7,9],
  [1,4,5,6,7,8,9,10],
  [4,6]
];
const changes = [
  {},
  {1:[669,9,604,36,-3,50],3:[17,706,243,71,107,50],4:[746,59,450,150,104,50]},
  {4:[21,516,202,267,110,50]},
  {4:[14,581,164,213,111,50],6:[1791,658,142,142,-12,72,'circle']}
];
let index = 0, pinned = null, active = null, labels = true, touch = null;
function coordinates(n) { return changes[index][n] || areas[n] }
function link(n) {
  const hash = '#' + frames[index][0] + (n ? '-' + n : '');
  if (location.hash !== hash) {
    try { history.replaceState(null,'',hash) } catch { /* Local file previews may restrict history. */ }
  }
}
function dismiss() {
  active = null;
  hint.hidden = true;
  document.querySelectorAll('.on').forEach(b => b.classList.remove('on'));
  document.querySelectorAll('[aria-describedby="hint"]').forEach(b => b.removeAttribute('aria-describedby'));
}
function inspect(n) {
  if (!n) return dismiss();
  active = n;
  const [x,y,w,h] = n===7 ? [1389,387,180,62] : coordinates(n);
  byId('what').textContent = n + '  /  ' + info[n][0];
  byId('how').textContent = info[n][1];
  hint.hidden = false;
  const mobile = compact.matches;
  const area = scene.getBoundingClientRect();
  const W = hint.offsetWidth, H = hint.offsetHeight;
  const left = x * area.width / 1942, right = (x+w) * area.width / 1942;
  const center = (y+h/2) * area.height / 809;
  const place = right + W + 34 < area.width ? right+29 : left-W-29;
  const clamp = (v,min,max) => Math.max(min,Math.min(v,max));
  hint.style.left = mobile ? '' : clamp(place,6,area.width-W-6)+'px';
  hint.style.top = mobile ? '' : clamp(center-H/2,6,area.height-H-6)+'px';
  const detail = byId('detail'), width = detail.offsetWidth, height = detail.offsetHeight;
  if (width && height) {
    const [dx,dy,dw,dh] = n===7 ? [1235,511,350,166] : [x,y,w,h];
    const cx = dx+dw/2, cy = dy+dh/2;
    const zoom = Math.max(width/1942,height/809,Math.min(width/(dw*.95),height/(dh*.91),1.7));
    detail.style.backgroundImage = 'url("'+art.src+'")';
    detail.style.backgroundSize = (1942*zoom)+'px '+(809*zoom)+'px';
    detail.style.backgroundPosition = clamp(width/2-cx*zoom,width-1942*zoom,0)+'px '+clamp(height/2-cy*zoom,height-809*zoom,0)+'px';
  }
  document.querySelectorAll('[data-area]').forEach(b=>{
    const on = Number(b.dataset.area)===n;
    b.classList.toggle('on',on);
    if(on) b.setAttribute('aria-describedby','hint');
    else b.removeAttribute('aria-describedby');
  });
}
function toggle(n) {
  pinned = pinned === n ? null : n;
  inspect(pinned);
  link(pinned);
}
function makeSpot(n,legend=false,secondary=false) {
  const b=document.createElement('button');
  const [x,y,w,h,px,py,type] = secondary ? [1389,387,180,62,50,-25,'tag'] : coordinates(n);
  b.dataset.area=n;
  b.setAttribute('aria-label', n+' '+info[n][0]);
  const number = document.createElement('b');
  number.textContent=n;
  if(!secondary) b.append(number);
  else b.setAttribute('aria-label','7 · imstarchaser and the GReddy livery');
  if(legend) b.append(info[n][0]);
  else {
    b.className=type || '';
    Object.assign(b.style, {left:x/1942*100+'%',top:y/809*100+'%',width:w/1942*100+'%',height:h/809*100+'%'});
    b.style.setProperty('--x',px+'%');
    b.style.setProperty('--y',py+'%');
    b.onpointerenter=e=>{if(e.pointerType==='mouse' && !compact.matches) inspect(n)};
    b.onpointerleave=e=>{if(e.pointerType==='mouse' && !compact.matches) inspect(pinned)};
  }
  b.onfocus=()=>{if(b.matches(':focus-visible')) inspect(n)};
  b.onblur=()=>inspect(pinned);
  b.onclick=()=>toggle(n);
  return b;
}
function setLabels(on) {
  labels=on;
  byId('pins').setAttribute('aria-pressed',String(on));
  byId('spots').hidden=!on;
  byId('legend').hidden=!on;
  document.querySelectorAll('.pointer,.touch').forEach(el=>el.hidden=!on);
  if(!on) {pinned=null;dismiss();link(null)}
}
function show(i,n=null) {
  index=(i+frames.length)%frames.length;
  pinned=null;
  dismiss();
  const [name,desc] = frames[index];
  art.src='assets/'+name+'.jpg';
  byId('full').href=art.src;
  byId('caption').textContent=desc;
  tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(index===j)));
  const ids=layouts[index];
  byId('sparks').hidden=!ids.includes(8);
  byId('spots').replaceChildren(...ids.map(num=>makeSpot(num)));
  if(ids.includes(7)) byId('spots').append(makeSpot(7,false,true));
  byId('legend').replaceChildren(...ids.map(num=>makeSpot(num,true)));
  if(ids.includes(n)){setLabels(true);toggle(n)}
  else link(null);
}
function fromURL() {
  const [name,n]=location.hash.slice(1).split('-');
  show(Math.max(0,frames.findIndex(f=>f[0]===name)),Number(n));
}
tabs.forEach((b,i)=>b.onclick=()=>show(i));
byId('prev').onclick=()=>show(index-1);
byId('next').onclick=()=>show(index+1);
byId('pins').onclick=()=>setLabels(!labels);
byId('expand').hidden=!document.fullscreenEnabled;
byId('expand').onclick=async()=>{
  try {
    if(document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch { byId('expand').hidden=true }
};
document.addEventListener('fullscreenchange',()=>{
  const label=document.fullscreenElement?'Exit fullscreen':'Enter fullscreen';
  byId('expand').setAttribute('aria-label',label);
  byId('expand').title=label;
});
document.addEventListener('click',e=>{
  if(!e.target.closest('button,a') && pinned){pinned=null;dismiss();link(null)}
});
document.addEventListener('keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey)return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();
    show(index+(e.key==='ArrowLeft'?-1:1));
  }else if(e.key==='Escape'){
    pinned=null;dismiss();link(null);
  }else if(/^[1-9]$/.test(e.key)&&layouts[index].includes(+e.key)){
    setLabels(true);toggle(+e.key);
  }
});
scene.addEventListener('touchstart',e=>{
  touch=e.touches.length===1 ? e.touches[0] : null;
},{passive:true});
scene.addEventListener('touchend',e=>{
  if(!touch)return;
  const dx=e.changedTouches[0].clientX-touch.clientX;
  const dy=e.changedTouches[0].clientY-touch.clientY;
  if(Math.abs(dx)>44 && Math.abs(dx)>Math.abs(dy)*1.4)show(index+(dx<0?1:-1));
  touch=null;
},{passive:true});
scene.addEventListener('touchcancel',()=>{touch=null});
window.addEventListener('resize',()=>{if(active)inspect(active)});
window.addEventListener('hashchange',fromURL);
for(let i=0;i<15;i++){
  const spark=document.createElement('i');
  Object.assign(spark.style,{left:(2+i*3.51%13.3)+'%',top:(9+(i*2.7)%8)+'%',width:(i%3===0?1.2:.25)+'%',color:['#b46bff','#2ef0dc','#fff'][i%3],animationDelay:-(i*0.107)+'s'});
  byId('sparks').append(spark);
}
fromURL();

