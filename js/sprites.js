// Tom's World · © 2026 Joel Eaton
// Pixel sprites. Each sprite is rows of characters; each character is a palette key, '.' = transparent.
// Tweak PAL to change colours (e.g. Jack's hair is 'h').
const PAL = {
  K:'#1b1b22', // outline
  S:'#f1c3a5', s:'#d99c7f', // skin / shadow
  H:'#b08a5e', // Tom's (retreating) hair
  B:'#a0704a', // Tom's stubble
  G:'#121216', W:'#bfe4ff', E:'#2b2b33', // glasses, lens glint, eye
  R:'#5c2233', N:'#262640', r:'#a8404f', // the legendary plaid flannel
  T:'#9b9ca3', // grey tee
  J:'#2d3a57', O:'#3a2a20', // jeans, shoes
  h:'#cfa96a', P:'#d8473a', p:'#f3e3c0', // Jack: hair, jumper, stripe
  w:'#f7f7f2', v:'#d6d6cc', e:'#f0a8a8', // sheep wool, wool shade, ears
  c:'#3f7a4a', C:'#2f5f38', // generic coat / shade
  b:'#c62f2f', d:'#8f1f1f', // hats
  y:'#f2c14e', g:'#9aa0a6', L:'#5a3a22',
  a:'#f4d77e', A:'#d9b455', n:'#2c3e6e', u:'#f4f4f4', k:'#24242c' // Anna
};

const TOM_HEAD = [
  '....KKKKKKKK....',
  '...KHSHSSHSHK...',
  '..KHSSSSSSSSHK..',
  '..KSSSSSSSSSSK..',
  '..KGGGGSSGGGGK..',
  '..sGWEGGGGEWGs..',
  '..KGGGGSSGGGGK..',
  '...KSSSssSSSK...',
  '...KBSSSSSSBK...',
  '...KBBSKKSBBK...',
  '....KBBBBBBK....',
  '.....KSSSSK.....',
];
const TOM_BODY = [ // skinny Tom
  '...KRNrTTrNRK...',
  '..KRNRrTTrRNRK..',
  '..KNRNRTTRNRNK..',
  '..KrRrNTTNrRrK..',
  '..KRNRrTTrRNRK..',
  '..KNRNRTTRNRNK..',
  '..KrRrNTTNrRrK..',
  '..KRNRrTTrRNRK..',
  '..KSKNRTTRNKSK..',
];
const TOM_LEGS = [
  '....KJJJJJJK....',
  '....KJJKKJJK....',
  '....KJK..KJK....',
  '....KJK..KJK....',
  '....KJK..KJK....',
  '....KJK..KJK....',
  '....KJK..KJK....',
  '....KJK..KJK....',
  '...KOOK..KOOK...',
  '...KKKK..KKKK...',
];
const LEGS_STAND = [
  '...KJJJJJJJJK...',
  '...KJJJKKJJJK...',
  '...KJJK..KJJK...',
  '...KJJK..KJJK...',
  '...KJJK..KJJK...',
  '...KJJK..KJJK...',
  '...KJJK..KJJK...',
  '...KJJK..KJJK...',
  '..KOOOK..KOOOK..',
  '..KKKKK..KKKKK..',
];
const LEGS_RUN = [
  '....KJJJJJJK....',
  '...KJJKKKJJK....',
  '...KJK...KJJK...',
  '..KJK.....KJK...',
  '..KJK......KJK..',
  '.KJK.......KJK..',
  '.KOOK......KOOK.',
  '.KKKK......KKKK.',
  '................',
  '................',
];

// Generic adult builder so side characters share Tom's proportions.
const FACE = [
  '..KSSSSSSSSSSK..',
  '..KSSESSSSESSK..',
  '..KSSSSSSSSSSK..',
  '...KSSSssSSSK...',
  '...KSSSSSSSSK...',
  '...KSSSKKSSSK...',
  '....KSSSSSSK....',
  '.....KSSSSK.....',
];
const HATS = {
  beanie:['....KKKKKKKK....','...KbbbbbbbbK...','..KbbbbbbbbbbK..','..KddddddddddK..'],
  bobble:['.......KK.......','......KwwK......','...KKKbbbbKKK...','..KbwbwbwbwbwK..'],
  long:  ['....KKKKKKKK....','...KhhhhhhhhK...','..KhhhhhhhhhhK..','..KhhhhhhhhhhK..'],
  short: ['....KKKKKKKK....','...KhhhhhhhhK...','..KhhhhhhhhhhK..','..KhSSSSSSSShK..'],
};
function person(hat, longHair){
  const head = HATS[hat].concat(FACE).map((r,i)=>{
    if(longHair && i>=4 && i<=10){ r = r.split(''); r[1]='h'; r[14]='h'; return r.join(''); }
    return r;
  });
  const body = [
    '...KccccccccK...',
    '.KcCccccccccCcK.','.KcCccccccccCcK.','.KcCccccccccCcK.','.KcCccccccccCcK.',
    '.KcCccccccccCcK.','.KcCccccccccCcK.','.KcCccccccccCcK.',
    '.KSKccccccccKSK.',
  ];
  return head.concat(body, LEGS_STAND);
}

const JACK = [
  '..h..h.h..',
  '.KhhhhhhK.',
  'KhhhhhhhhK',
  'KhSShSShhK',
  'KSSESSESSK',
  'KSSSSSSSSK',
  '.KSSKKSSK.',
  '..KKSSKK..',
  '..KPPPPK..',
  '.KPpPPpPK.',
  '.KPPPPPPK.',
  '.KSppppSK.',
  '..KPPPPK..',
  '..KJJJJK..',
  '..KJKKJK..',
  '..KJKKJK..',
  '.KOOKKOOK.',
  '.KKK..KKK.',
];
// Anna: short, smiley, blonde, exec blazer
const ANNA = [
  '....KKKKKKKK....',
  '...KaaaaaaaaK...',
  '..KaaaaaaaaaaK..',
  '..KaaaaSSSSSaK..',
  '.KaSSSSSSSSSSaK.',
  '.KaSSESSSSESSaK.',
  '.KaSSSSSSSSSSaK.',
  '.KaSeSSssSSeSaK.',
  '.KaSKSSSSSSKSaK.',
  '.KAaSKwwwwKSaAK.',
  '..KaKSSSSSSKaK..',
  '.....KSSSSK.....',
  '...KnnuuuunnK...',
  '..KnnnuuuunnnK..',
  '.KnnnnuuuunnnnK.',
  '.KnnnnnuunnnnnK.',
  '.KnnnnnnnnnnnnK.',
  '.KSKnnnnnnnnKSK.',
  '...KkkkkkkkkK...',
  '...KkkK..KkkK...',
  '...KkkK..KkkK...',
  '...KkkK..KkkK...',
  '..KOOOK..KOOOK..',
  '..KKKKK..KKKKK..',
];
const SHEEP_HEAD = [
  '..KK.KK.KK..',
  '.KwwKwwKwwK.',
  'KwwwwwwwwwwK',
  'eKwwwwwwwwKe',
  'eKwSSSSSSwKe',
  '.KwSESSESwK.',
  '.KwSSSSSSwK.',
  '.KwSSKKSSwK.',
  '..KwSSSSwK..',
];
const SHEEP_LEGS = ['..KEK..KEK..','..KEK..KEK..','..KKK..KKK..'];
const JACK_SHEEP = SHEEP_HEAD.concat([
  '.KwwwwwwwwK.',
  'KwwvwwwwvwwK',
  'KwwwwvwwwwwK',
  'KwvwwwwwvwwK',
  'KwwwwwvwwwwK',
  '.KwwwwwwwwK.',
], SHEEP_LEGS);
const JACK_LUMBER = SHEEP_HEAD.concat([
  '.KwRNRRNRwK.',
  'KwRNRrRNRrwK',
  'KwNRNRNRNRwK',
  'KwRNRrRNRrwK',
  'KwNRNRNRNRwK',
  '.KwwwwwwwwK.',
], SHEEP_LEGS);

const GULL = [
  ['W.......W','.W.....W.','..WWWWWy.','...WWW...'],
  ['.........','..WWWWWy.','.W.WWW.W.','W.......W'],
];

const GLYPH = {
  '?':['.KKK.','K...K','...K.','..K..','.....','..K..'],
  '!':['..K..','..K..','..K..','..K..','.....','..K..'],
  '♥':['.....','KK.KK','KKKKK','.KKK.','..K..','.....'],
  'z':['.....','KKKK.','..K..','.K...','KKKK.','.....'],
  '♪':['..KKK','..K.K','..K..','KKK..','KKK..','.....'],
};

// Character registry: map + palette overrides.
const SPRITES = {
  tom:      { map: TOM_HEAD.concat(TOM_BODY, TOM_LEGS) },
  tomRun:   { map: TOM_HEAD.concat(TOM_BODY, LEGS_RUN),   alt: TOM_HEAD.concat(TOM_BODY, TOM_LEGS) },
  tomHead:  { map: TOM_HEAD.slice(0,11) },
  jack:     { map: JACK },
  anna:     { map: ANNA },
  jackSheep:{ map: JACK_SHEEP },
  jackLumber:{ map: JACK_LUMBER },
  girl:     { map: JACK, pal:{h:'#3a2414',P:'#e46aa8',p:'#ffffff'} },
  sam:      { map: person('beanie'), pal:{b:'#2f8f6f',d:'#1f6a52',c:'#ff8a3d',C:'#d96a22',J:'#3a3a44'} },
  fan:      { map: person('bobble'), pal:{c:'#3f7a4a',C:'#2f5f38',J:'#4a4a52'} },
  teacher:  { map: person('long', true), pal:{h:'#5a3a22',c:'#b7d36b',C:'#8fae48',J:'#6a4a8a'} },
  dad:      { map: person('short'), pal:{h:'#2a2a2a',c:'#4a6aa8',C:'#3a5590'} },
};
// Outfit palette swaps for Tom
const OUTFITS = {
  run:  {R:'#ff7a1a',N:'#e8650c',r:'#ff9b50',T:'#ff7a1a',J:'#202028'},
  tee:  {R:'#9b9ca3',N:'#8f9097',r:'#a5a6ad'},
};

function drawMap(ctx, map, x, y, pal, flip){
  const w = map[0].length;
  for(let j=0;j<map.length;j++){
    const row = map[j];
    for(let i=0;i<w;i++){
      const ch = row[i];
      if(ch==='.'||ch===' ') continue;
      ctx.fillStyle = (pal&&pal[ch]) || PAL[ch] || '#f0f';
      ctx.fillRect(Math.round(x + (flip ? w-1-i : i)), Math.round(y+j), 1, 1);
    }
  }
}
function spriteSize(name){ const m = SPRITES[name].map; return {w:m[0].length, h:m.length}; }
