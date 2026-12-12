// Tom's World · © 2026 Joel Eaton
{
const $ = (id)=>document.getElementById(id);
const cv = $('cv'), ctx = cv.getContext('2d');
_c = ctx;
const MAX = 6;
const KEY = 'tomsworld.endings.v1';

let st, node, nodeId, typing = null, mode = 'title';

// ── save of found endings (just this browser) ──
function allFound(){ try{ return JSON.parse(localStorage.getItem(KEY)) || []; }catch(e){ return []; } }
function found(){ return allFound().filter(x=>x!=='__song'); }
function addFound(id){ try{ const f = allFound(); if(!f.includes(id)){ f.push(id); localStorage.setItem(KEY, JSON.stringify(f)); } }catch(e){} }

// ── sound: tiny chiptune bleeps ──
let ac = null, muted = false;
try{ muted = localStorage.getItem('tomsworld.muted') === '1'; }catch(e){}
function audio(){ if(!ac){ try{ ac = new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} } if(ac && ac.state==='suspended') ac.resume(); return ac; }
function beep(f, d=0.06, type='square', vol=0.04, when=0){
  if(muted || !ac) return;
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + when;
  o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t+d);
  o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t+d+0.02);
}
function jingle(){ // jingle bells, jingle bells, jingle all the way
  const E=659,G=784,C=523,D=587, n=[E,E,E,0,E,E,E,0,E,G,C,D,E];
  n.forEach((f,i)=> f && beep(f, .16, 'square', .05, i*.15));
}
const song = new Audio('music/ending.mp3'); song.preload = 'none';
function playSong(){ song.currentTime = 0; song.muted = muted; song.play().then(updSong).catch(()=>{}); updSong(); }
function stopSong(){ song.pause(); updSong(); }
function updSong(){ $('song').textContent = song.paused ? '♪ PLAY THE SONG' : '■ STOP THE SONG'; }
song.onended = updSong;
function updMute(){ $('mute').textContent = muted ? '♪ OFF' : '♪ ON'; }
$('mute').onclick = ()=>{ muted = !muted; try{ localStorage.setItem('tomsworld.muted', muted?'1':'0'); }catch(e){} updMute(); song.muted = muted; audio(); beep(880); };
updMute();

// ── state ──
function fresh(){ return {dad:3, cool:3, mem:0, moby:0, looks:[], booked:[], flags:{}}; }
const val = (v)=> typeof v === 'function' ? v(st) : v;

function applyFx(fx){
  if(!fx) return;
  const msgs = [];
  for(const k of ['dad','cool','mem']){
    if(fx[k]){
      const before = st[k];
      st[k] = Math.max(0, Math.min(MAX, st[k] + fx[k]));
      const diff = st[k] - before;
      if(diff) msgs.push([(diff>0?'+':'')+diff+' '+{dad:'DAD',cool:'COOL',mem:'BRAIN'}[k], diff>0]);
    }
  }
  if(fx.moby){ st.moby += fx.moby; msgs.push(['MOBY SIGHTING #'+st.moby, true]); }
  if(fx.look && !st.looks.includes(fx.look)){ st.looks.push(fx.look); }
  if(fx.booked){ st.booked.push(fx.booked); }
  if(fx.set) Object.assign(st.flags, fx.set);
  msgs.forEach((m,i)=> setTimeout(()=>toast(m[0], m[1]), i*350));
}
function toast(txt, good){
  const s = document.createElement('span');
  s.textContent = txt; s.style.color = good ? '#9dff6a' : '#ff6a6a';
  $('toast').appendChild(s); setTimeout(()=>s.remove(), 2000);
  good ? (beep(988,.07), beep(1319,.09,'square',.04,.07)) : (beep(330,.1), beep(220,.14,'square',.04,.09));
}
function pips(n){ let h=''; for(let i=0;i<MAX;i++) h += '<i class="'+(i<n?'on':'')+'"></i>'; return h; }
function hud(){
  $('s-dad').innerHTML = pips(st.dad); $('s-cool').innerHTML = pips(st.cool); $('s-mem').innerHTML = pips(st.mem);
  $('clock').textContent = node ? val(node.time) || '' : '';
}

// ── story flow ──
function go(id){
  nodeId = id; node = STORY[id];
  if(!node){ console.error('Missing node', id); return; }
  applyFx(node.fx);
  hud();
  const text = val(node.text);
  $('choices').innerHTML = '';
  typeText(text, ()=> node.ending ? showEndButton() : showChoices());
}

function typeText(text, done){
  const el = $('text');
  if(typing) clearInterval(typing.iv);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.textContent = ''; el.classList.add('typing');
  let i = 0;
  const chars = Array.from(text);
  const finish = ()=>{ clearInterval(typing && typing.iv); typing = null; el.textContent = text; el.classList.remove('typing'); done(); };
  if(reduce){ typing = {finish}; finish(); return; }
  hint('Press Space or click the text to skip', 'Tap the text to skip');
  typing = { finish, iv: setInterval(()=>{
    i += 2; el.textContent = chars.slice(0,i).join('');
    if(i % 6 === 0 && chars[i] && chars[i] !== ' ') beep(520 + (i%5)*40, .02, 'square', .015);
    if(i >= chars.length) finish();
  }, 22)};
}
const touch = matchMedia('(pointer: coarse)').matches;
function hint(key, tap){ $('foot').textContent = touch ? tap : key; }
function skip(){ if(typing){ typing.finish(); return true; } return false; }
$('text').onclick = skip;

function button(label, n, cls, fn){
  const b = document.createElement('button');
  b.innerHTML = '<span class="k">'+n+'</span><span></span>';
  b.lastChild.textContent = label;
  if(cls) b.className = cls;
  b.onclick = ()=>{ audio(); beep(660,.05); beep(990,.06,'square',.04,.05); fn(); };
  $('choices').appendChild(b);
  return b;
}
function showChoices(){
  const list = (node.choices||[]).filter(c => !c.if || c.if(st));
  hint(list.length > 1 ? 'Press 1–' + list.length + ' or click to choose' : 'Press 1 or click to continue', list.length > 1 ? 'Tap a choice' : 'Tap to continue');
  list.forEach((c, i)=> button(c.t, i+1, list.length===1?'next':'', ()=>{ applyFx(c.fx); go(val(c.to)); }));
}
function showEndButton(){
  hint('Press 1 or click to see your ending', 'Tap to see your ending');
  addFound(node.ending.id);
  button('See your ending…', 1, 'next', showEnd);
}

function rating(){
  const n = Math.min(5, Math.max(1, st.dad));
  return '★'.repeat(n) + '☆'.repeat(5 - n);
}
function showEnd(){
  hint('', '');
  mode = 'end';
  const f = found();
  const all = allFound();
  if(!all.includes('__song')){ playSong(); try{ localStorage.setItem(KEY, JSON.stringify(all.concat('__song'))); }catch(e){} } else jingle();
  $('end-title').textContent = node.ending.title;
  const rows = [
    ['Dad rating', rating()],
    ['Cool points', st.cool + ' / ' + MAX],
    ['Times mistaken for Moby', String(st.moby)],
    ['Also mistaken for', st.looks.length ? st.looks.join(', ') : 'nobody (suspicious)'],
    ['Things double-booked', st.booked.length ? st.booked.length + ' (' + st.booked.join(', ') + ')' : '0 (a Christmas miracle)'],
    ['Endings found', f.length + ' / ' + ENDINGS.length],
  ];
  $('end-stats').innerHTML = rows.map(()=>'<li></li>').join('');
  [...$('end-stats').children].forEach((li,i)=>{ li.textContent = rows[i][0] + ': '; const b=document.createElement('b'); b.textContent = rows[i][1]; li.appendChild(b); });
  const epi = {
    knee:'Meanwhile: your knee appointment has been moved to Christmas Eve. You have already double-booked it.',
    sam:'Meanwhile: Sam did the LA call in your glasses. They called him Moby.',
  }[st.flags.clash] || (node.ending.id==='forgot' ? 'Meanwhile: you also missed your knee appointment and a call with LA. Big day for missing things.' : '');
  $('epi').textContent = epi; $('epi').hidden = !epi;
  $('gift').textContent = GIFT.message;
  $('end').classList.remove('hidden');
}

function showGallery(){
  const f = found();
  $('gal-list').innerHTML = ENDINGS.map(()=>'<li></li>').join('');
  [...$('gal-list').children].forEach((li,i)=>{
    const e = ENDINGS[i], got = f.includes(e.id);
    li.textContent = got ? e.title : '??? (hint: ' + e.hint + ')';
    if(!got) li.className = 'locked';
  });
  $('gallery').classList.remove('hidden');
}

function titleScreen(){
  hint('Press Enter to start', 'Tap Press Start to begin');
  mode = 'title';
  st = fresh(); node = null; hud(); $('clock').textContent = '--:--';
  const f = found();
  $('found').textContent = f.length ? 'ENDINGS FOUND: ' + f.length + ' / ' + ENDINGS.length : '';
  $('title').classList.remove('hidden'); $('end').classList.add('hidden'); $('gallery').classList.add('hidden');
  $('text').textContent = "Meet Tom. Gamer. Runner (bad knee). Dad. Husband of a high flyer (literally). Creative director. Pop-punk survivor. Owner of one (1) legendary flannel shirt. No calendar.\n\nHe is not Moby.\n\nToday, Tom has to remember THE THING.";
  $('choices').innerHTML = '';
  button('Press start', '▶', 'next', start);
}
function start(){
  stopSong(); audio(); jingle();
  st = fresh(); mode = 'play';
  $('title').classList.add('hidden'); $('end').classList.add('hidden'); $('gallery').classList.add('hidden');
  go('start');
}
$('start').onclick = start;
$('again').onclick = start;
$('gallery-btn').onclick = showGallery;
$('song').onclick = ()=> song.paused ? playSong() : stopSong();
$('gal-close').onclick = ()=> $('gallery').classList.add('hidden');

document.addEventListener('keydown', e=>{
  if(e.key === ' ' || e.key === 'Enter'){
    if(skip()){ e.preventDefault(); return; }
    if(mode === 'title' && e.key === 'Enter'){ e.preventDefault(); start(); return; }
  }
  const n = parseInt(e.key, 10);
  if(n >= 1 && n <= 9){
    if(skip()) return;
    const b = $('choices').querySelectorAll('button')[n-1];
    if(b){ e.preventDefault(); b.click(); }
  }
});

// ── renderer ──
function drawCast(t){
  const sc = SCENES[mode==='title' ? 'title' : val(node.scene)];
  const cast = mode==='title'
    ? [{s:'tom', x:100, big:true}, {s:'jack', x:134, big:true}, {s:'anna', x:156, big:true}]
    : (val(node.cast) || []);
  for(const [i, c] of cast.entries()){
    let spr = SPRITES[c.s]; if(!spr) continue;
    let map = spr.map;
    const isTom = c.s.startsWith('tom');
    if(spr.alt && Math.floor(t*7) % 2) map = spr.alt;
    let pal = spr.pal || null;
    if(isTom){
      const outfit = c.outfit || (st.flags.shirt === 'off' ? 'tee' : null);
      if(outfit) pal = OUTFITS[outfit];
    }
    const w = map[0].length, h = map.length;
    const running = !!spr.alt;
    const bob = running ? (Math.floor(t*7)%2) : (Math.floor(t*1.6 + i*0.7) % 2);
    let y = c.y != null ? c.y : sc.floor - h;
    if(c.big){
      ctx.save(); ctx.translate(c.x, sc.floor - h*2 - 2 + bob); ctx.scale(2,2);
      drawMap(ctx, map, 0, 0, pal, c.flip); ctx.restore();
      continue;
    }
    y += c.s === 'tomHead' ? 0 : -bob;
    // blink (Tom's eyes behind glasses)
    drawMap(ctx, map, c.x, y, pal, c.flip);
    if(isTom && c.s !== 'tomHead' && (Math.floor(t*10) % 37 === 0)){ ctx.fillStyle = PAL.S; ctx.fillRect(c.x+5, y+5, 1, 1); ctx.fillRect(c.x+10, y+5, 1, 1); }
    if(c.phone){ ctx.fillStyle='#111'; ctx.fillRect(c.x+5, y+17, 6, 4); ctx.fillStyle = (Math.floor(t*3)%2)?'#7fd8ff':'#bff0ff'; ctx.fillRect(c.x+6, y+18, 4, 2); ctx.fillStyle=PAL.S; ctx.fillRect(c.x+4,y+19,1,2); ctx.fillRect(c.x+11,y+19,1,2); }
    if(c.emote) emote(c.emote, c.x + w - 3, y - 10, t);
  }
}
function emote(ch, x, y, t){
  const g = GLYPH[ch]; if(!g) return;
  y += Math.round(Math.sin(t*4)) ;
  ctx.fillStyle = '#000'; ctx.fillRect(x-1, y-1, 9, 10);
  ctx.fillStyle = '#fff'; ctx.fillRect(x, y, 7, 8); ctx.fillRect(x+1, y+8, 2, 2);
  drawMap(ctx, g, x+1, y+1, {K: ch==='♥' ? '#e8413a' : '#111'});
}
function frame(ms){
  const t = ms/1000;
  const sc = SCENES[mode==='title' ? 'title' : (node ? val(node.scene) : 'title')];
  ctx.clearRect(0,0,W,H);
  sc.draw(t, st);
  if(node || mode==='title') drawCast(t);
  if(sc.fg) sc.fg(t, st);
  requestAnimationFrame(frame);
}

titleScreen();
requestAnimationFrame(frame);
}
