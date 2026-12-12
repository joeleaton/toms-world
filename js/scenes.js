// Tom's World · © 2026 Joel Eaton
// Backgrounds, drawn with rectangles on a 192x108 canvas. t = seconds since start.
const W = 192, H = 108;
let _c;
const R = (x,y,w,h,col)=>{ _c.fillStyle=col; _c.fillRect(Math.round(x),Math.round(y),w,h); };
const rnd = (i)=>{ const s=Math.sin(i*127.1)*43758.5453; return s-Math.floor(s); };

function sky(top, bottom, y0, y1){
  const n = 6;
  for(let i=0;i<n;i++){
    const a = i/(n-1);
    R(0, y0 + (y1-y0)*i/n, W, Math.ceil((y1-y0)/n)+1, mix(top,bottom,a));
  }
}
function mix(a,b,t){
  const pa=parseInt(a.slice(1),16), pb=parseInt(b.slice(1),16);
  const ch=(s)=>Math.round(((pa>>s)&255)*(1-t)+((pb>>s)&255)*t);
  return '#'+[16,8,0].map(s=>ch(s).toString(16).padStart(2,'0')).join('');
}
function fairyLights(t, y, x0=0, x1=W){
  const cols=['#ff4a4a','#ffd54a','#4aff8a','#4ac8ff','#ff7af0'];
  R(x0,y,x1-x0,1,'#2a2a2a');
  for(let x=x0+3,i=0;x<x1;x+=8,i++){
    const on = (Math.floor(t*2)+i)%3!==0;
    R(x, y+1+(i%2), 2, 2, on?cols[i%5]:'#333');
  }
}
function gulls(t, n, yBase){
  for(let i=0;i<n;i++){
    const x = ((t*(10+i*4) + i*70) % (W+30)) - 15;
    const y = yBase + i*7 + Math.sin(t*2+i)*2;
    drawMap(_c, GULL[Math.floor(t*4+i)%2], x, y, {W:'#f4f4f4',y:'#f2b632'});
  }
}
function snow(t, n=40){
  for(let i=0;i<n;i++){
    const x = (rnd(i)*W + Math.sin(t+i)*4) % W;
    const y = (rnd(i+99)*H + t*(8+rnd(i+7)*10)) % H;
    R(x,y,1,1,'#ffffff');
  }
}
function rain(t){
  for(let i=0;i<45;i++){
    const x = (rnd(i)*W*1.3 - (t*90)%40 + i) % (W+20);
    const y = (rnd(i+3)*H + t*140) % H;
    R(x,y,1,3,'#9fb6d6');
  }
}

function seafront(t, night){
  if(night){ sky('#0d0b2a','#3a2a6a',0,52); for(let i=0;i<30;i++) R(rnd(i)*W, rnd(i+5)*44, 1,1, (Math.floor(t*3+i)%7)?'#fff':'#665'); }
  else sky('#6fb0e0','#d6ecf6',0,52);
  // clouds
  if(!night) for(let i=0;i<4;i++){ const x=((t*3+i*60)%(W+50))-40, y=6+i*7; R(x,y,24,4,'#fff'); R(x+5,y-3,12,4,'#fff'); }
  // tall observation tower with moving pod
  R(24,6,3,60,night?'#8a8aa0':'#e6e6ee'); const py=20+Math.sin(t*0.4)*14; R(18,py,15,4,night?'#6fd':'#8fd3e0'); R(18,py+4,15,1,'#333');
  // sea
  R(0,52,W,16,night?'#1a2a5a':'#2f6f9a');
  for(let i=0;i<22;i++){ const x=(rnd(i)*W + t*6*(i%3+1))%W, y=53+rnd(i+11)*13; R(x,y,3,1,night?'#4a5a9a':'#cfe9f5'); }
  // the pier
  R(118,47,74,3,'#5a3d2a'); for(let x=120;x<192;x+=6) R(x,50,2,18,'#3a2a20');
  for(let k=0;k<3;k++){ const bx=128+k*20; R(bx,38,14,9,'#f2f2f2'); R(bx+3,34,8,4,'#f2f2f2'); R(bx+6,31,2,3,'#d33'); R(bx+2,41,3,3,'#3a7ad0'); R(bx+9,41,3,3,'#3a7ad0'); }
  for(let x=120;x<192;x+=5) R(x,46,1,1, (Math.floor(t*3)+x)%2 ? '#ffd54a' : '#f55');
  // pebbles
  R(0,68,W,8,'#8a7f74'); for(let i=0;i<90;i++) R(rnd(i)*W, 68+rnd(i+1)*8, 2,1, ['#a39789','#6f665d','#c2b6a6'][i%3]);
  // turquoise railings
  R(0,76,W,2,'#3fb0a0'); R(0,82,W,1,'#3fb0a0'); for(let x=2;x<W;x+=8) R(x,76,2,10,'#2f9080');
  // promenade
  R(0,86,W,22,'#c8b89a'); for(let x=0;x<W;x+=16) R(x,86,1,22,'#b5a587'); R(0,97,W,1,'#b5a587');
  if(!night) gulls(t,3,10);
}

const SCENES = {
  title: { floor:100, draw:(t)=>{ seafront(t,true); snow(t,60); } },

  bedroom: { floor:100, draw:(t)=>{
    R(0,0,W,H,'#33406a'); R(0,80,W,28,'#6b4a32'); for(let x=0;x<W;x+=24) R(x,80,1,28,'#5a3d28');
    // window with dawn
    R(18,12,44,32,'#222');
    for(let i=0;i<5;i++) R(20,14+i*6,40,6, mix('#2a2a6a','#ff9a6a',i/4));
    R(39,12,2,32,'#222'); R(18,27,44,2,'#222');
    // retro game poster
    R(76,14,22,28,'#ffcf3f'); R(78,16,18,24,'#e8413a'); R(81,22,12,7,'#222'); R(83,24,2,2,'#fff'); R(89,24,2,2,'#fff');
    // bed
    R(104,62,84,22,'#7a5030'); R(104,54,6,30,'#5a3a20'); R(182,58,6,26,'#5a3a20');
    R(110,64,72,14,'#c9d6e8'); R(110,64,72,2,'#a9b6c8'); R(112,58,22,8,'#fff');
    // bedside & clock
    R(84,72,16,14,'#5a3a20'); R(86,66,12,6,'#111'); R(87,67,10,4,(Math.floor(t*2)%2)?'#f33':'#911');
  }},

  kitchen: { floor:104, draw:(t)=>{
    R(0,0,W,H,'#f1e3c6');
    for(let y=48;y<62;y+=4) for(let x=0;x<W;x+=6) R(x+((y/4)%2)*3,y,5,3,'#dfe8ef');
    // window to the sea
    R(20,12,46,30,'#333'); R(22,14,42,14,'#8fc6ea'); R(22,28,42,12,'#2f6f9a'); R(42,12,2,30,'#333');
    R(0,62,W,4,'#6b4a32'); R(0,66,W,26,'#4f7c6a'); for(let x=4;x<150;x+=24){ R(x,68,22,22,'#5a8a76'); R(x+18,76,2,5,'#ddd'); }
    // kettle
    R(78,52,12,10,'#c33'); R(80,50,8,2,'#a22'); R(90,54,3,2,'#a22');
    // fridge + post-it
    R(150,14,34,78,'#e8eef0'); R(150,14,34,1,'#999'); R(150,44,34,1,'#bbb'); R(152,30,2,10,'#999');
    R(160,22,9,8,(Math.floor(t*2)%2)?'#ffe15a':'#ffd23a'); R(161,24,7,1,'#a88'); R(161,26,5,1,'#a88');
    R(172,50,6,6,'#4ac8ff'); R(162,60,8,8,'#ff7a1a'); // magnets / child art
    R(0,92,W,16,'#d9d0c0'); for(let x=0;x<W;x+=8) for(let y=92;y<H;y+=8) if(((x+y)/8)%2) R(x,y,8,8,'#b5a990');
    fairyLights(t,4);
  }},

  hallway: { floor:104, draw:(t)=>{
    R(0,0,W,60,'#7f9c8c'); R(0,60,W,3,'#f2ebdc'); R(0,63,W,29,'#e7dccb');
    // front door with stained glass
    R(130,22,32,70,'#26446f'); R(130,22,32,2,'#111');
    const glass=['#e8413a','#ffcf3f','#3fb0a0','#7a5ad0','#ffcf3f'];
    for(let i=0;i<5;i++) R(132+i*6,12,6,10,glass[i]); R(130,10,32,2,'#111');
    R(136,30,20,24,'#1f3a60'); R(136,58,20,26,'#1f3a60'); R(156,58,3,3,'#ffcf3f');
    // calendar
    R(36,22,22,28,'#fff'); R(36,22,22,5,'#e8413a');
    for(let i=0;i<4;i++) for(let j=0;j<5;j++) R(38+j*4,29+i*5,3,4,'#eee');
    R(50,39,3,4,'#fff'); R(49,38,5,1,(Math.floor(t*2)%2)?'#e8413a':'#fff');
    // wellies + big blue bag w/ fluff
    R(92,80,16,14,'#1f5fbf'); R(92,80,16,2,'#ffcf3f'); R(95,74,9,7,'#f7f7f2'); R(96,72,2,2,'#f0a8a8'); R(101,72,2,2,'#f0a8a8');
    R(70,86,5,8,'#e8413a'); R(76,88,5,6,'#ffcf3f'); R(82,86,5,8,'#3fb0a0'); R(110,88,6,6,'#e8413a');
    // tiles
    R(0,92,W,16,'#c8a07a'); for(let x=0;x<W;x+=6) for(let y=92;y<H;y+=6) if(((x+y)/6)%2) R(x,y,6,6,'#2a2a2a');
    fairyLights(t,2,0,120);
  }},

  street: { floor:100, draw:(t)=>{
    sky('#8a9aae','#c8d2dc',0,40);
    const cols=['#f4c6c6','#bfe0d8','#f6e3a1','#c9c3e8','#f4c6c6'];
    for(let i=0;i<5;i++){
      const x=i*40-4; R(x,14,40,74,cols[i]); R(x,12,40,3,'#fff'); R(x,14,1,74,'#0002');
      R(x+5,24,14,14,'#fff'); R(x+7,26,10,10,'#5a7a9a'); R(x+5,48,16,22,'#fff'); R(x+7,50,12,18,'#5a7a9a');
      R(x+26,52,10,22,['#26446f','#c33','#2f8f6f','#222','#7a5ad0'][i]); R(x+24,74,14,2,'#ddd');
    }
    // nursery rainbow sign
    for(let i=0;i<5;i++) R(86+i*4,40,4,5,['#e8413a','#ffcf3f','#4ac86a','#4ac8ff','#7a5ad0'][i]);
    R(0,76,W,1,'#111'); for(let x=0;x<W;x+=4) R(x,76,1,12,'#111');
    R(0,88,W,14,'#9a9a9a'); for(let x=0;x<W;x+=12) R(x,88,1,14,'#8a8a8a');
    R(0,102,W,6,'#444');
    rain(t);
  }},

  seafront: { floor:100, draw:(t)=>seafront(t,false) },

  bus: { floor:100, draw:(t)=>{
    R(0,0,W,H,'#2b2b36');
    // windscreen with scrolling town
    R(8,8,176,52,'#8fbfe0');
    for(let i=0;i<8;i++){
      const x = ((i*34 - t*30) % 272 + 272) % 272 - 40;
      const h = 18 + (i*13)%22;
      R(x+8,60-h,30,h,['#f4c6c6','#bfe0d8','#f6e3a1','#c9c3e8','#e8eef0'][i%5]);
      R(x+12,60-h+4,5,5,'#5a7a9a'); R(x+24,60-h+4,5,5,'#5a7a9a');
    }
    R(8,54,176,6,'#555');
    R(0,0,W,8,'#1b1b22'); R(0,60,W,4,'#1b1b22'); R(94,8,4,52,'#1b1b22'); R(0,8,8,56,'#1b1b22'); R(184,8,8,56,'#1b1b22');
    R(0,64,W,44,'#3a3a48');
  }, fg:(t)=>{
    for(let k=0;k<2;k++){ const x=k?104:6; R(x,84,82,24,'#b8323a'); R(x,84,82,3,'#d84a52'); for(let i=0;i<20;i++) R(x+rnd(i+k*30)*80, 88+rnd(i+5)*18, 2,2, ['#ffcf3f','#2a6fd0','#9a1a22'][i%3]); }
  }},

  studio: { floor:104, draw:(t, st)=>{
    R(0,0,W,H,'#c8352e'); R(0,0,W,6,'#a52a24');
    // glass lift pod (left)
    R(6,10,36,84,'#cfe3ea'); _c.globalAlpha=.55; R(8,12,32,80,'#7a1f1a'); _c.globalAlpha=1;
    R(6,10,36,3,'#eee'); R(6,90,36,4,'#d6b85a'); R(12,14,2,72,'#fff8');
    // big screen with the pitch slide
    R(56,14,80,46,'#111'); R(58,16,76,42,'#7ac0ff'); R(58,42,76,16,'#5aa84a');
    if(st && st.flags.pitch==='sheep'){ drawMap(_c, JACK_SHEEP, 90, 30, null); }
    else if(st && st.flags.pitch==='dog'){ R(88,36,14,7,'#a86a3a'); R(98,32,7,6,'#a86a3a'); R(103,34,2,2,'#111'); R(88,43,2,4,'#a86a3a'); R(99,43,2,4,'#a86a3a'); R(86,35,3,2,'#a86a3a'); }
    else { R(92,36,10,9,'#9a4ab0'); R(94,32,2,5,'#4ac84a'); R(98,31,2,6,'#4ac84a'); R(94,38,2,2,'#fff'); if(st && st.flags.pitch==='souls'){ R(102,30,2,14,'#ddd'); R(100,40,6,2,'#a85'); } }
    // black cage dome pod (right)
    R(150,30,38,64,'#2a1212'); for(let i=0;i<5;i++) R(152+i*8,18+Math.abs(2-i)*3,2,14,'#111'); R(150,28,38,3,'#d6b85a'); R(150,18,38,2,'#111');
    // desk + monitors
    R(44,74,104,4,'#ddd'); R(48,78,3,16,'#999'); R(140,78,3,16,'#999');
    for(let k=0;k<3;k++){ R(54+k*30,60,22,14,'#111'); R(56+k*30,62,18,10, (Math.floor(t*2)+k)%3 ? '#2a3a6a' : '#3a5a9a'); }
    // grey sofa
    R(150,82,40,14,'#55555e'); R(150,76,40,8,'#4a4a52');
    R(0,94,W,14,'#a2643a'); for(let x=0;x<W;x+=20) R(x,94,1,14,'#8a5230');
    // plant
    R(10,88,10,6,'#444'); R(12,78,2,10,'#3a8a3a'); R(16,80,2,8,'#3a8a3a'); R(14,76,2,12,'#4aa84a');
  }},

  playtest: { floor:104, draw:(t)=>{
    R(0,0,W,H,'#151522');
    R(40,10,112,62,'#000'); R(43,13,106,56,'#2a8a4a');
    // T-posing farmer in a wall, glitching
    const gx = 90 + (Math.floor(t*6)%2);
    R(gx,30,6,6,'#f1c3a5'); R(gx-8,37,22,3,'#4a6aa8'); R(gx+1,37,4,14,'#4a6aa8'); R(gx+1,51,1,8,'#333'); R(gx+4,51,1,8,'#333');
    R(110,20,8,46,'#8a8a8a');
    _c.globalAlpha=.15; R(0,0,W,H,'#4af'); _c.globalAlpha=1;
    // energy cans
    for(let i=0;i<5;i++) R(20+i*7,80,4,7,['#4ac8ff','#ff4a4a','#4aff8a'][i%3]);
    R(0,94,W,14,'#222230');
    // clock
    R(160,10,24,10,'#111'); R(162,12,20,6,(Math.floor(t*2)%2)?'#f33':'#911');
  }},

  nativity: { floor:104, draw:(t, st)=>{
    R(0,0,W,H,'#e9d9a8');
    // stage
    R(26,74,140,10,'#7a4a2a'); R(26,74,140,2,'#9a6a3a');
    R(40,20,112,54,'#2a2050');
    // stable
    R(64,46,64,28,'#8a5a32'); R(60,42,72,5,'#6a4022'); R(72,54,14,20,'#3a2414');
    // star
    const tw = Math.floor(t*3)%2;
    R(94,22,4,4,'#ffcf3f'); R(95,20+tw,2,8-2*tw,'#fff3a0'); R(92+tw,23,8-2*tw,2,'#fff3a0');
    // curtains
    for(let k=0;k<2;k++){ const x=k?152:26; R(x,8,14,66,'#a3212a'); for(let i=0;i<3;i++) R(x+2+i*4,8,1,66,'#7a1820'); }
    R(26,6,140,6,'#a3212a');
    // tinsel
    for(let x=0;x<W;x+=2) R(x, 2+Math.abs(((x/2)%12)-6)/2, 2,1, (x+Math.floor(t*4))%6<3?'#ffcf3f':'#e8e8f0');
    if(!(st && st.flags.lateHall)) for(let i=0;i<4;i++) R(30+i*34,80,2,2,'#e8413a');
  }, fg:(t, st)=>{
    if(st && st.flags.lateHall){ R(0,100,W,8,'#c8b890'); return; }
    // audience heads with phones up
    for(let i=0;i<12;i++){
      const x = 28+i*14 + (i%2)*3;
      R(x,96,10,12,['#3a2414','#a87a4a','#222','#d8b060'][i%4]);
      if(i%3!==1){ R(x+2,88,5,8,'#111'); R(x+3,89,3,6,(Math.floor(t*2)+i)%4?'#9fd8ff':'#fff'); }
    }
  }},

  livingroom: { floor:104, draw:(t)=>{
    R(0,0,W,H,'#3e3456');
    // window with night sea + stars
    R(120,12,52,34,'#111'); R(122,14,48,18,'#1a1840'); R(122,32,48,12,'#1a2a5a');
    for(let i=0;i<8;i++) R(124+rnd(i)*44,16+rnd(i+3)*14,1,1,(Math.floor(t*2+i)%3)?'#fff':'#557');
    R(145,12,2,34,'#111');
    // tree
    R(24,86,6,8,'#5a3a20');
    for(let i=0;i<5;i++) R(27-(4+i*4),38+i*10,(4+i*4)*2,10,'#2f7a3a');
    R(25,32,4,4,'#ffcf3f');
    for(let i=0;i<14;i++) R(14+rnd(i)*26, 44+rnd(i+9)*40, 2,2, (Math.floor(t*2)+i)%3 ? ['#f44','#ff4','#4cf'][i%3] : '#123');
    // sofa
    R(70,72,96,22,'#8a6a9a'); R(66,66,104,10,'#7a5a8a'); R(66,72,6,22,'#6a4a7a'); R(164,72,6,22,'#6a4a7a');
    // lamp & TV glow
    R(176,48,10,8,'#ffcf3f'); R(180,56,2,38,'#888');
    R(0,94,W,14,'#5a4a3a');
    fairyLights(t,4);
  }},
};
