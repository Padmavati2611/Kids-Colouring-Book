import fs from 'fs';
import path from 'path';

const outDir = path.resolve('public/illustrations');
const refDir = path.resolve('public/illustrations/references');
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(refDir, { recursive: true });

const W = 800;
const H = 800;
const stroke = '#2C2C2C';
const sw = 5;

function svgWrap(inner, bg='#FFFFFF') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="${bg}"/>
  <g fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">
${inner}
  </g>
</svg>`;
}
function svgWrapColored(inner, fills, bg='#FFFDFB') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="${bg}"/>
  <g stroke="none">
${fills}
  </g>
  <g fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">
${inner}
  </g>
</svg>`;
}

const circle = (cx,cy,r) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
const ellipse = (cx,cy,rx,ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
const rect = (x,y,w,h,rx=0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
const line = (x1,y1,x2,y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
const pth = (d) => `<path d="${d}"/>`;
const poly = (pts) => `<polygon points="${pts}"/>`;

function star(cx,cy,outer,inner,points=5){
  let pts=[];
  for(let i=0;i<points*2;i++){
    const r=i%2===0?outer:inner;
    const a=(Math.PI/points)*i - Math.PI/2;
    pts.push(`${(cx+Math.cos(a)*r).toFixed(1)},${(cy+Math.sin(a)*r).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}"/>`;
}
function heart(cx,cy,size){
  const s=size;
  return pth(`M ${cx} ${cy+s*0.35} C ${cx} ${cy-s*0.1} ${cx-s*0.5} ${cy-s*0.4} ${cx-s*0.5} ${cy-s*0.05} C ${cx-s*0.5} ${cy+s*0.25} ${cx-s*0.2} ${cy+s*0.5} ${cx} ${cy+s*0.8} C ${cx+s*0.2} ${cy+s*0.5} ${cx+s*0.5} ${cy+s*0.25} ${cx+s*0.5} ${cy-s*0.05} C ${cx+s*0.5} ${cy-s*0.4} ${cx} ${cy-s*0.1} ${cx} ${cy+s*0.35} Z`);
}
function cloud(cx,cy,s){
  return pth(`M ${cx-s*0.6} ${cy+s*0.2} C ${cx-s*0.9} ${cy+s*0.2} ${cx-s*0.9} ${cy-s*0.2} ${cx-s*0.55} ${cy-s*0.25} C ${cx-s*0.55} ${cy-s*0.6} ${cx-s*0.15} ${cy-s*0.7} ${cx} ${cy-s*0.45} C ${cx+s*0.15} ${cy-s*0.75} ${cx+s*0.6} ${cy-s*0.65} ${cx+s*0.6} ${cy-s*0.25} C ${cx+s*0.95} ${cy-s*0.25} ${cx+s*0.95} ${cy+s*0.2} ${cx+s*0.65} ${cy+s*0.2} Z`);
}
function flower(cx,cy,petalR,centerR,petals=6){
  let parts=[];
  for(let i=0;i<petals;i++){
    const a=(Math.PI*2/petals)*i;
    parts.push(circle(cx+Math.cos(a)*petalR*0.9, cy+Math.sin(a)*petalR*0.9, petalR));
  }
  parts.push(circle(cx,cy,centerR));
  return parts.join('\n');
}
function grass(y=720){
  let p=`M 40 ${y}`;
  for(let x=40;x<=760;x+=40){
    p+=` L ${x+10} ${y-35} L ${x+20} ${y} L ${x+30} ${y-25} L ${x+40} ${y}`;
  }
  p+=` L 760 780 L 40 780 Z`;
  return pth(p);
}
function ground(y=700){ return line(60,y,740,y); }
function sun(cx,cy,r){
  let parts=[circle(cx,cy,r)];
  for(let i=0;i<12;i++){
    const a=(Math.PI*2/12)*i;
    parts.push(line(cx+Math.cos(a)*(r+15), cy+Math.sin(a)*(r+15), cx+Math.cos(a)*(r+45), cy+Math.sin(a)*(r+45)));
  }
  return parts.join('\n');
}
function rainbow(cx,cy,r){
  let parts=[];
  for(let i=0;i<5;i++) parts.push(pth(`M ${cx-r+i*25} ${cy} A ${r-i*25} ${r-i*25} 0 0 1 ${cx+r-i*25} ${cy}`));
  return parts.join('\n');
}
function butterfly(cx,cy,s){
  return [
    pth(`M ${cx} ${cy-s*0.8} L ${cx} ${cy+s*0.8}`),
    ellipse(cx-s*0.55,cy-s*0.35,s*0.55,s*0.4),
    ellipse(cx+s*0.55,cy-s*0.35,s*0.55,s*0.4),
    ellipse(cx-s*0.45,cy+s*0.35,s*0.4,s*0.35),
    ellipse(cx+s*0.45,cy+s*0.35,s*0.4,s*0.35),
    circle(cx,cy-s*0.85,s*0.12),
    pth(`M ${cx-s*0.08} ${cy-s*0.95} Q ${cx-s*0.3} ${cy-s*1.25} ${cx-s*0.2} ${cy-s*1.35}`),
    pth(`M ${cx+s*0.08} ${cy-s*0.95} Q ${cx+s*0.3} ${cy-s*1.25} ${cx+s*0.2} ${cy-s*1.35}`),
    circle(cx-s*0.55,cy-s*0.35,s*0.15),
    circle(cx+s*0.55,cy-s*0.35,s*0.15),
  ].join('\n');
}
function fish(cx,cy,s,dir=1){
  const d=dir;
  return [
    pth(`M ${cx-d*s} ${cy} Q ${cx} ${cy-s*0.7} ${cx+d*s} ${cy} Q ${cx} ${cy+s*0.7} ${cx-d*s} ${cy} Z`),
    pth(`M ${cx-d*s} ${cy} L ${cx-d*s-d*s*0.45} ${cy-s*0.35} L ${cx-d*s-d*s*0.45} ${cy+s*0.35} Z`),
    circle(cx+d*s*0.45, cy-s*0.12, s*0.1),
    pth(`M ${cx+d*s*0.1} ${cy-s*0.15} Q ${cx+d*s*0.25} ${cy} ${cx+d*s*0.1} ${cy+s*0.15}`),
    pth(`M ${cx} ${cy-s*0.55} Q ${cx-d*s*0.2} ${cy-s*0.85} ${cx-d*s*0.1} ${cy-s*0.55}`),
  ].join('\n');
}
function balloon(cx,cy,r){
  return [
    ellipse(cx,cy,r,r*1.2),
    pth(`M ${cx} ${cy+r*1.2} L ${cx-r*0.1} ${cy+r*1.35} L ${cx+r*0.1} ${cy+r*1.35} Z`),
    pth(`M ${cx} ${cy+r*1.35} Q ${cx+10} ${cy+r*1.8} ${cx-5} ${cy+r*2.2}`),
    pth(`M ${cx-r*0.3} ${cy-r*0.4} Q ${cx-r*0.15} ${cy-r*0.7} ${cx} ${cy-r*0.75}`),
  ].join('\n');
}

// ---------- Scene builders (100 unique) ----------
// Each returns {outline, fills} 

function simpleFace(cx,cy,s){
  return [
    circle(cx-s*0.25,cy-s*0.1,s*0.08),
    circle(cx+s*0.25,cy-s*0.1,s*0.08),
    circle(cx-s*0.23,cy-s*0.12,s*0.03),
    circle(cx+s*0.27,cy-s*0.12,s*0.03),
    pth(`M ${cx-s*0.15} ${cy+s*0.2} Q ${cx} ${cy+s*0.35} ${cx+s*0.15} ${cy+s*0.2}`),
    circle(cx-s*0.35,cy+s*0.05,s*0.07),
    circle(cx+s*0.35,cy+s*0.05,s*0.07),
  ].join('\n');
}

const scenes = [];

// 1. Bunny with carrot
scenes.push({id:'animal-01', name:'Bunny with a Carrot', cat:'animals', outline: [
  ellipse(400,440,150,170),
  circle(400,260,120),
  ellipse(340,120,45,110), ellipse(460,120,45,110),
  ellipse(340,130,25,75), ellipse(460,130,25,75),
  simpleFace(400,250,120),
  ellipse(400,470,90,110),
  pth('M 280 420 Q 200 450 180 520 Q 220 540 280 500'),
  pth('M 520 420 Q 600 450 620 520 Q 580 540 520 500'),
  ellipse(340,600,60,40), ellipse(460,600,60,40),
  pth('M 560 520 L 640 620 L 600 640 L 530 540 Z'),
  pth('M 620 600 L 660 560 L 670 580 L 640 620'),
  pth('M 640 620 L 680 610 L 670 640 L 640 640'),
  pth('M 600 640 L 610 680 L 640 660'),
  pth('M 650 575 L 690 540 M 660 600 L 710 580 M 655 630 L 700 640'),
  ground(680),
].join('\n'), fills:[
  `<ellipse cx="400" cy="440" rx="150" ry="170" fill="#F3E5F5"/>`,
  `<circle cx="400" cy="260" r="120" fill="#F3E5F5"/>`,
  `<ellipse cx="340" cy="120" rx="45" ry="110" fill="#F3E5F5"/>`,
  `<ellipse cx="460" cy="120" rx="45" ry="110" fill="#F3E5F5"/>`,
  `<ellipse cx="340" cy="130" rx="25" ry="75" fill="#F8BBD0"/>`,
  `<ellipse cx="460" cy="130" rx="25" ry="75" fill="#F8BBD0"/>`,
  `<ellipse cx="400" cy="470" rx="90" ry="110" fill="#FCE4EC"/>`,
  `<path d="M 560 520 L 640 620 L 600 640 L 530 540 Z" fill="#FFCC80"/>`,
  `<path d="M 620 600 L 660 560 L 670 580 L 640 620 M 640 620 L 680 610 L 670 640 L 640 640 M 600 640 L 610 680 L 640 660" fill="#A5D6A7"/>`,
]});

// 2. Sleepy Cat
scenes.push({id:'animal-02', name:'Sleepy Kitten', cat:'animals', outline:[
  ellipse(400,470,200,140),
  circle(400,320,140),
  pth('M 290 220 L 240 100 L 350 190 Z'), pth('M 510 220 L 560 100 L 450 190 Z'),
  pth('M 300 210 L 270 130 L 340 195 Z'), pth('M 500 210 L 530 130 L 460 195 Z'),
  pth('M 340 310 Q 370 330 400 310 Q 430 330 460 310'),
  pth('M 385 340 L 400 355 L 415 340 Z'),
  pth('M 400 355 L 400 380 M 380 375 Q 400 395 420 375'),
  line(280,340,180,320), line(280,360,180,360), line(280,380,180,400),
  line(520,340,620,320), line(520,360,620,360), line(520,380,620,400),
  pth('M 600 470 Q 700 440 720 520 Q 700 580 620 560'),
  ellipse(300,600,70,35), ellipse(500,600,70,35),
  ground(660),
  star(150,150,30,14), star(650,120,22,10), circle(700,200,18),
].join('\n'), fills:[
  `<ellipse cx="400" cy="470" rx="200" ry="140" fill="#FFE0B2"/>`,
  `<circle cx="400" cy="320" r="140" fill="#FFE0B2"/>`,
  `<path d="M 290 220 L 240 100 L 350 190 Z" fill="#FFE0B2"/>`,
  `<path d="M 510 220 L 560 100 L 450 190 Z" fill="#FFE0B2"/>`,
  `<path d="M 300 210 L 270 130 L 340 195 Z" fill="#FFCCBC"/>`,
  `<path d="M 500 210 L 530 130 L 460 195 Z" fill="#FFCCBC"/>`,
  `<path d="M 600 470 Q 700 440 720 520 Q 700 580 620 560" fill="#FFE0B2"/>`,
]});

// 3. Puppy
scenes.push({id:'animal-03', name:'Playful Puppy', cat:'animals', outline:[
  circle(400,300,150),
  ellipse(260,300,70,110), ellipse(540,300,70,110),
  ellipse(260,310,45,80), ellipse(540,310,45,80),
  circle(360,280,18), circle(440,280,18),
  circle(365,275,6), circle(445,275,6),
  ellipse(400,340,45,35),
  circle(400,325,18),
  pth('M 400 343 L 400 375 M 375 385 Q 400 410 425 385'),
  pth('M 400 395 Q 400 430 385 430 Q 400 430 415 430 Q 400 430 400 395'),
  ellipse(400,520,160,130),
  pth('M 270 480 Q 200 520 210 590 Q 250 600 290 560'),
  pth('M 530 480 Q 600 520 590 590 Q 550 600 510 560'),
  ellipse(330,640,65,40), ellipse(470,640,65,40),
  pth('M 560 500 Q 650 450 660 380 Q 640 360 610 390'),
  circle(640,370,35),
  ground(690),
  pth('M 150 650 Q 150 600 180 580 Q 210 600 210 650 Z'), circle(180,560,30),
].join('\n'), fills:[
  `<circle cx="400" cy="300" r="150" fill="#D7CCC8"/>`,
  `<ellipse cx="260" cy="300" rx="70" ry="110" fill="#BCAAA4"/>`,
  `<ellipse cx="540" cy="300" rx="70" ry="110" fill="#BCAAA4"/>`,
  `<ellipse cx="400" cy="520" rx="160" ry="130" fill="#D7CCC8"/>`,
  `<ellipse cx="400" cy="560" rx="90" ry="70" fill="#EFEBE9"/>`,
  `<circle cx="640" cy="370" r="35" fill="#A5D6A7"/>`,
]});

// 4. Baby Elephant
scenes.push({id:'animal-04', name:'Baby Elephant', cat:'animals', outline:[
  circle(400,360,170),
  ellipse(240,330,100,120), ellipse(560,330,100,120),
  ellipse(240,340,70,85), ellipse(560,340,70,85),
  circle(350,330,16), circle(450,330,16),
  circle(354,326,5), circle(454,326,5),
  pth('M 400 360 Q 380 420 390 470 Q 400 490 420 480 Q 440 460 430 430'),
  pth('M 390 470 Q 370 500 390 510 Q 410 500 420 480'),
  pth('M 360 420 Q 400 450 440 420'),
  pth('M 280 520 Q 260 600 290 660 L 360 660 Q 370 600 360 520'),
  pth('M 520 520 Q 540 600 510 660 L 440 660 Q 430 600 440 520'),
  line(310,660,340,660), line(460,660,490,660),
  pth('M 280 560 Q 240 580 250 620'),
  pth('M 520 560 Q 560 580 550 620'),
  ground(690),
  cloud(150,140,70), cloud(650,160,60),
  pth('M 120 690 Q 120 640 160 620 Q 200 640 200 690 Z'),
].join('\n'), fills:[
  `<circle cx="400" cy="360" r="170" fill="#CFD8DC"/>`,
  `<ellipse cx="240" cy="330" rx="100" ry="120" fill="#B0BEC5"/>`,
  `<ellipse cx="560" cy="330" rx="100" ry="120" fill="#B0BEC5"/>`,
  `<ellipse cx="240" cy="340" rx="70" ry="85" fill="#F8BBD0"/>`,
  `<ellipse cx="560" cy="340" rx="70" ry="85" fill="#F8BBD0"/>`,
]});

// 5. Giraffe
scenes.push({id:'animal-05', name:'Tall Giraffe', cat:'animals', outline:[
  ellipse(400,560,140,110),
  pth('M 340 460 L 320 220 Q 320 180 360 170 L 440 170 Q 480 180 480 220 L 460 460'),
  circle(400,150,90),
  ellipse(340,70,18,45), ellipse(460,70,18,45),
  circle(340,40,18), circle(460,40,18),
  circle(370,140,12), circle(430,140,12),
  circle(373,137,4), circle(433,137,4),
  ellipse(400,185,45,30),
  circle(385,180,6), circle(415,180,6),
  pth('M 380 200 Q 400 215 420 200'),
  pth('M 320 600 L 310 720 L 350 720 L 360 620'),
  pth('M 440 620 L 450 720 L 490 720 L 480 600'),
  pth('M 540 560 Q 620 580 640 660'),
  pth('M 340 260 L 370 240 L 390 270 L 360 290 Z'),
  pth('M 420 320 L 450 300 L 470 330 L 440 350 Z'),
  pth('M 350 380 L 380 360 L 400 390 L 370 410 Z'),
  pth('M 430 440 L 460 420 L 470 450 L 440 470 Z'),
  circle(150,150,60), 
  ground(730),
].join('\n'), fills:[
  `<ellipse cx="400" cy="560" rx="140" ry="110" fill="#FFE082"/>`,
  `<path d="M 340 460 L 320 220 Q 320 180 360 170 L 440 170 Q 480 180 480 220 L 460 460 Z" fill="#FFE082"/>`,
  `<circle cx="400" cy="150" r="90" fill="#FFE082"/>`,
  `<path d="M 340 260 L 370 240 L 390 270 L 360 290 Z" fill="#D7A86E"/>`,
  `<path d="M 420 320 L 450 300 L 470 330 L 440 350 Z" fill="#D7A86E"/>`,
  `<path d="M 350 380 L 380 360 L 400 390 L 370 410 Z" fill="#D7A86E"/>`,
  `<circle cx="150" cy="150" r="60" fill="#FFF59D"/>`,
]});

// 6. Lion
scenes.push({id:'animal-06', name:'Happy Lion', cat:'animals', outline:[
  // mane
  ...Array.from({length:16},(_,i)=>{
    const a=(Math.PI*2/16)*i;
    const r1=170,r2=230;
    const x1=400+Math.cos(a)*r1, y1=340+Math.sin(a)*r1;
    const x2=400+Math.cos(a+Math.PI/16)*r2, y2=340+Math.sin(a+Math.PI/16)*r2;
    const x3=400+Math.cos(a+Math.PI/8)*r1, y3=340+Math.sin(a+Math.PI/8)*r1;
    return pth(`M ${x1} ${y1} Q ${x2} ${y2} ${x3} ${y3}`);
  }),
  circle(400,340,170),
  circle(360,310,16), circle(440,310,16),
  circle(364,306,5), circle(444,306,5),
  pth('M 385 350 L 400 370 L 415 350 Z'),
  pth('M 400 370 L 400 400 M 375 400 Q 400 425 425 400'),
  line(300,360,220,345), line(300,380,220,385), line(300,400,230,420),
  line(500,360,580,345), line(500,380,580,385), line(500,400,570,420),
  ellipse(400,560,150,110),
  pth('M 280 600 L 260 700 L 320 700 L 340 630'),
  pth('M 520 600 L 540 700 L 480 700 L 460 630'),
  pth('M 550 560 Q 640 540 660 600 Q 640 640 600 620'),
  pth('M 640 590 L 670 560 M 655 605 L 690 600 M 650 625 L 680 640'),
  ground(720),
].join('\n'), fills:[
  `<circle cx="400" cy="340" r="210" fill="#FFCC80"/>`,
  `<circle cx="400" cy="340" r="170" fill="#FFE0B2"/>`,
  `<ellipse cx="400" cy="560" rx="150" ry="110" fill="#FFE0B2"/>`,
  `<path d="M 385 350 L 400 370 L 415 350 Z" fill="#8D6E63"/>`,
]});

// 7. Monkey
scenes.push({id:'animal-07', name:'Cheeky Monkey', cat:'animals', outline:[
  circle(400,280,110),
  circle(280,280,50), circle(520,280,50),
  circle(280,280,32), circle(520,280,32),
  ellipse(400,310,80,70),
  circle(370,270,12), circle(430,270,12),
  circle(373,267,4), circle(433,267,4),
  ellipse(400,320,18,14),
  pth('M 370 350 Q 400 375 430 350'),
  ellipse(400,480,130,140),
  ellipse(400,490,80,95),
  pth('M 290 430 Q 200 380 160 450 Q 180 500 260 500'),
  pth('M 510 430 Q 600 380 640 450 Q 620 500 540 500'),
  pth('M 320 600 L 300 700 L 350 700 L 370 610'),
  pth('M 480 600 L 500 700 L 450 700 L 430 610'),
  pth('M 530 480 Q 640 520 660 450 Q 680 380 640 350'),
  ground(720),
  pth('M 120 700 L 120 450 L 160 450 L 160 700'),
  pth('M 120 450 Q 200 350 280 450'),
].join('\n'), fills:[
  `<circle cx="400" cy="280" r="110" fill="#A1887F"/>`,
  `<ellipse cx="400" cy="310" rx="80" ry="70" fill="#FFE0B2"/>`,
  `<circle cx="280" cy="280" r="50" fill="#A1887F"/>`,
  `<circle cx="520" cy="280" r="50" fill="#A1887F"/>`,
  `<circle cx="280" cy="280" r="32" fill="#FFE0B2"/>`,
  `<circle cx="520" cy="280" r="32" fill="#FFE0B2"/>`,
  `<ellipse cx="400" cy="480" rx="130" ry="140" fill="#A1887F"/>`,
  `<ellipse cx="400" cy="490" rx="80" ry="95" fill="#FFE0B2"/>`,
]});

// 8. Teddy Bear
scenes.push({id:'animal-08', name:'Cuddly Teddy Bear', cat:'animals', outline:[
  circle(400,320,150),
  circle(270,200,60), circle(530,200,60),
  circle(270,200,35), circle(530,200,35),
  circle(360,290,18), circle(440,290,18),
  circle(365,285,6), circle(445,285,6),
  ellipse(400,350,55,40),
  circle(400,335,16),
  pth('M 400 351 L 400 375 M 380 380 Q 400 400 420 380'),
  ellipse(400,520,160,150),
  ellipse(400,530,100,100),
  circle(260,480,60), circle(540,480,60),
  circle(320,640,65), circle(480,640,65),
  circle(320,640,35), circle(480,640,35),
  heart(400,510,45),
  ground(700),
].join('\n'), fills:[
  `<circle cx="400" cy="320" r="150" fill="#D7CCC8"/>`,
  `<circle cx="270" cy="200" r="60" fill="#D7CCC8"/>`,
  `<circle cx="530" cy="200" r="60" fill="#D7CCC8"/>`,
  `<circle cx="270" cy="200" r="35" fill="#F5E6D8"/>`,
  `<circle cx="530" cy="200" r="35" fill="#F5E6D8"/>`,
  `<ellipse cx="400" cy="520" rx="160" ry="150" fill="#D7CCC8"/>`,
  `<ellipse cx="400" cy="530" rx="100" ry="100" fill="#F5E6D8"/>`,
  `<path d="M 400 525 C 400 505 377 492 377 508 C 377 521 389 533 400 546 C 411 533 423 521 423 508 C 423 492 400 505 400 525 Z" fill="#F48FB1"/>`,
]});

// 9. Fox
scenes.push({id:'animal-09', name:'Friendly Fox', cat:'animals', outline:[
  circle(400,340,140),
  pth('M 290 250 L 200 120 L 360 200 Z'),
  pth('M 510 250 L 600 120 L 440 200 Z'),
  pth('M 300 240 L 240 150 L 350 210 Z'),
  pth('M 500 240 L 560 150 L 450 210 Z'),
  pth('M 280 380 Q 400 500 520 380 Q 480 320 400 320 Q 320 320 280 380 Z'),
  circle(365,310,14), circle(435,310,14),
  circle(369,307,5), circle(439,307,5),
  circle(400,370,18),
  pth('M 400 388 L 400 415 M 380 420 Q 400 440 420 420'),
  ellipse(400,560,150,120),
  pth('M 280 640 L 260 720 L 320 720 L 340 650'),
  pth('M 520 640 L 540 720 L 480 720 L 460 650'),
  pth('M 550 560 Q 660 520 700 600 Q 660 660 580 620'),
  pth('M 680 580 L 720 560 L 720 600 Z'),
  ground(730),
].join('\n'), fills:[
  `<circle cx="400" cy="340" r="140" fill="#FFCC80"/>`,
  `<path d="M 290 250 L 200 120 L 360 200 Z" fill="#FFCC80"/>`,
  `<path d="M 510 250 L 600 120 L 440 200 Z" fill="#FFCC80"/>`,
  `<path d="M 280 380 Q 400 500 520 380 Q 480 320 400 320 Q 320 320 280 380 Z" fill="#FFF8E1"/>`,
  `<ellipse cx="400" cy="560" rx="150" ry="120" fill="#FFCC80"/>`,
  `<path d="M 550 560 Q 660 520 700 600 Q 660 660 580 620 Z" fill="#FFCC80"/>`,
  `<path d="M 680 580 L 720 560 L 720 600 Z" fill="#FFF8E1"/>`,
]});

// 10. Panda
scenes.push({id:'animal-10', name:'Panda with Bamboo', cat:'animals', outline:[
  circle(400,330,150),
  circle(270,210,60), circle(530,210,60),
  ellipse(340,310,45,55), ellipse(460,310,45,55),
  circle(345,305,14), circle(455,305,14),
  circle(349,301,5), circle(459,301,5),
  ellipse(400,365,35,25),
  circle(400,355,12),
  pth('M 400 367 L 400 390 M 382 395 Q 400 412 418 395'),
  ellipse(400,540,160,140),
  ellipse(280,510,65,100), ellipse(520,510,65,100),
  ellipse(330,660,70,45), ellipse(470,660,70,45),
  pth('M 620 700 L 620 200'),
  pth('M 600 300 L 620 280 L 640 300 L 620 320 Z'),
  pth('M 600 450 L 620 430 L 640 450 L 620 470 Z'),
  pth('M 620 350 Q 670 320 690 340 Q 670 370 620 360'),
  pth('M 620 500 Q 570 470 550 490 Q 570 520 620 510'),
  ground(710),
].join('\n'), fills:[
  `<circle cx="400" cy="330" r="150" fill="#FAFAFA"/>`,
  `<circle cx="270" cy="210" r="60" fill="#424242"/>`,
  `<circle cx="530" cy="210" r="60" fill="#424242"/>`,
  `<ellipse cx="340" cy="310" rx="45" ry="55" fill="#424242"/>`,
  `<ellipse cx="460" cy="310" rx="45" ry="55" fill="#424242"/>`,
  `<ellipse cx="400" cy="540" rx="160" ry="140" fill="#FAFAFA"/>`,
  `<ellipse cx="280" cy="510" rx="65" ry="100" fill="#424242"/>`,
  `<ellipse cx="520" cy="510" rx="65" ry="100" fill="#424242"/>`,
  `<path d="M 620 700 L 620 200" stroke="#81C784" stroke-width="18" fill="none"/>`,
  `<path d="M 620 350 Q 670 320 690 340 Q 670 370 620 360" fill="#A5D6A7"/>`,
  `<path d="M 620 500 Q 570 470 550 490 Q 570 520 620 510" fill="#A5D6A7"/>`,
]});

// 11. Frog
scenes.push({id:'animal-11', name:'Smiling Frog', cat:'animals', outline:[
  ellipse(400,480,200,150),
  circle(320,320,90), circle(480,320,90),
  circle(320,300,55), circle(480,300,55),
  circle(320,300,25), circle(480,300,25),
  circle(328,293,10), circle(488,293,10),
  pth('M 300 420 Q 400 480 500 420'),
  pth('M 250 560 Q 180 620 160 700 L 240 700 Q 260 640 300 600'),
  pth('M 550 560 Q 620 620 640 700 L 560 700 Q 540 640 500 600'),
  pth('M 160 700 L 120 680 M 160 700 L 130 720 M 160 700 L 170 740'),
  pth('M 640 700 L 680 680 M 640 700 L 670 720 M 640 700 L 630 740'),
  ellipse(400,500,120,80),
  ground(740),
  pth('M 100 740 Q 200 700 300 740 Q 400 700 500 740 Q 600 700 700 740'),
  flower(120,620,25,12), flower(700,600,20,10),
].join('\n'), fills:[
  `<ellipse cx="400" cy="480" rx="200" ry="150" fill="#A5D6A7"/>`,
  `<circle cx="320" cy="320" r="90" fill="#A5D6A7"/>`,
  `<circle cx="480" cy="320" r="90" fill="#A5D6A7"/>`,
  `<circle cx="320" cy="300" r="55" fill="#FFFDE7"/>`,
  `<circle cx="480" cy="300" r="55" fill="#FFFDE7"/>`,
  `<ellipse cx="400" cy="500" rx="120" ry="80" fill="#C5E1A5"/>`,
]});

// 12. Koala
scenes.push({id:'animal-12', name:'Koala on a Branch', cat:'animals', outline:[
  circle(400,340,150),
  circle(250,260,80), circle(550,260,80),
  circle(250,260,55), circle(550,260,55),
  circle(360,320,16), circle(440,320,16),
  circle(364,316,5), circle(444,316,5),
  ellipse(400,380,55,45),
  circle(400,365,20),
  pth('M 400 385 L 400 410 M 380 415 Q 400 435 420 415'),
  ellipse(400,540,140,130),
  ellipse(400,550,85,85),
  pth('M 280 500 Q 200 520 180 600 Q 220 630 300 590'),
  pth('M 520 500 Q 600 520 620 600 Q 580 630 500 590'),
  pth('M 100 660 Q 400 620 700 660 Q 700 700 400 720 Q 100 700 100 660 Z'),
  pth('M 150 640 L 120 550 L 160 560'),
  pth('M 650 640 L 680 550 L 640 560'),
  pth('M 130 560 Q 100 530 120 500 Q 150 520 140 560'),
  pth('M 670 560 Q 700 530 680 500 Q 650 520 660 560'),
].join('\n'), fills:[
  `<circle cx="400" cy="340" r="150" fill="#BDBDBD"/>`,
  `<circle cx="250" cy="260" r="80" fill="#BDBDBD"/>`,
  `<circle cx="550" cy="260" r="80" fill="#BDBDBD"/>`,
  `<circle cx="250" cy="260" r="55" fill="#E0E0E0"/>`,
  `<circle cx="550" cy="260" r="55" fill="#E0E0E0"/>`,
  `<ellipse cx="400" cy="540" rx="140" ry="130" fill="#BDBDBD"/>`,
  `<ellipse cx="400" cy="550" rx="85" ry="85" fill="#E0E0E0"/>`,
  `<path d="M 100 660 Q 400 620 700 660 Q 700 700 400 720 Q 100 700 100 660 Z" fill="#A1887F"/>`,
]});

// 13. Pig
scenes.push({id:'animal-13', name:'Happy Piglet', cat:'animals', outline:[
  ellipse(400,450,200,160),
  circle(400,300,140),
  pth('M 290 200 L 260 120 L 340 170 Z'),
  pth('M 510 200 L 540 120 L 460 170 Z'),
  pth('M 300 195 L 280 145 L 335 180 Z'),
  pth('M 500 195 L 520 145 L 465 180 Z'),
  circle(360,280,14), circle(440,280,14),
  circle(364,276,5), circle(444,276,5),
  ellipse(400,340,70,50),
  circle(380,340,12), circle(420,340,12),
  pth('M 370 390 Q 400 415 430 390'),
  pth('M 260 560 L 240 660 L 300 660 L 320 580'),
  pth('M 540 560 L 560 660 L 500 660 L 480 580'),
  pth('M 600 450 Q 680 420 700 480 Q 680 520 640 500'),
  pth('M 680 470 Q 710 450 720 470 Q 700 490 680 490'),
  ground(690),
  cloud(150,130,60),
].join('\n'), fills:[
  `<ellipse cx="400" cy="450" rx="200" ry="160" fill="#F8BBD0"/>`,
  `<circle cx="400" cy="300" r="140" fill="#F8BBD0"/>`,
  `<ellipse cx="400" cy="340" rx="70" ry="50" fill="#F48FB1"/>`,
  `<path d="M 290 200 L 260 120 L 340 170 Z" fill="#F8BBD0"/>`,
  `<path d="M 510 200 L 540 120 L 460 170 Z" fill="#F8BBD0"/>`,
]});

// 14. Sheep
scenes.push({id:'animal-14', name:'Fluffy Sheep', cat:'animals', outline:[
  // fluffy body clouds
  ...[ [250,450,70],[320,400,70],[400,380,75],[480,400,70],[550,450,70],[560,530,65],[500,580,65],[400,600,70],[300,580,65],[240,530,65] ].map(p=>circle(p[0],p[1],p[2])),
  circle(400,300,90),
  ellipse(340,220,30,50), ellipse(460,220,30,50),
  circle(370,290,10), circle(430,290,10),
  pth('M 380 330 Q 400 345 420 330'),
  pth('M 300 620 L 290 720 L 340 720 L 350 620'),
  pth('M 450 620 L 460 720 L 510 720 L 500 620'),
  ground(730),
  cloud(650,150,60),
  star(150,120,25,11),
].join('\n'), fills:[
  `<circle cx="400" cy="480" r="160" fill="#F5F5F5"/>`,
  `<circle cx="400" cy="300" r="90" fill="#E0E0E0"/>`,
  `<circle cx="340" cy="300" r="25" fill="#F5F5F5"/>`,
  `<circle cx="460" cy="300" r="25" fill="#F5F5F5"/>`,
]});

// 15. Horse
scenes.push({id:'animal-15', name:'Little Pony', cat:'animals', outline:[
  ellipse(420,480,180,120),
  pth('M 320 400 L 260 220 Q 260 180 300 170 L 360 170 Q 390 180 400 220 L 420 380'),
  circle(320,170,80),
  pth('M 260 140 L 230 80 L 290 120 Z'),
  pth('M 360 130 L 390 70 L 390 130 Z'),
  circle(300,160,12), circle(304,157,4),
  ellipse(280,200,35,25),
  circle(270,195,6), circle(290,205,6),
  pth('M 260 220 Q 280 240 300 225'),
  pth('M 360 160 Q 420 120 440 180 Q 460 240 420 260 Q 400 220 380 200'),
  pth('M 300 560 L 280 700 L 330 700 L 350 580'),
  pth('M 380 580 L 370 700 L 420 700 L 430 590'),
  pth('M 500 580 L 500 700 L 550 700 L 540 580'),
  pth('M 560 560 L 580 700 L 630 700 L 600 560'),
  pth('M 600 460 Q 700 420 720 500 Q 700 560 640 540'),
  pth('M 700 480 L 740 450 M 710 510 L 750 500 M 700 540 L 730 560'),
  ground(720),
].join('\n'), fills:[
  `<ellipse cx="420" cy="480" rx="180" ry="120" fill="#D7CCC8"/>`,
  `<circle cx="320" cy="170" r="80" fill="#D7CCC8"/>`,
  `<path d="M 360 160 Q 420 120 440 180 Q 460 240 420 260 Q 400 220 380 200" fill="#B39DDB"/>`,
  `<path d="M 600 460 Q 700 420 720 500 Q 700 560 640 540" fill="#B39DDB"/>`,
]});

// 16. Duck
scenes.push({id:'animal-16', name:'Cute Duckling', cat:'animals', outline:[
  ellipse(420,500,200,140),
  circle(320,340,110),
  circle(290,320,14), circle(294,316,5),
  pth('M 220 360 L 140 380 L 220 410 Z'),
  pth('M 160 385 L 200 385'),
  ellipse(420,520,130,90),
  pth('M 350 620 Q 340 680 380 700 L 440 700 Q 430 660 440 620'),
  line(380,700,360,720), line(400,700,400,725), line(420,700,440,720),
  pth('M 560 440 Q 620 400 640 450 Q 610 480 570 470'),
  pth('M 100 740 Q 250 700 400 740 Q 550 700 700 740'),
  pth('M 150 740 L 150 680 M 130 700 L 150 680 L 170 700'),
  cloud(600,180,60), sun(150,150,45),
].join('\n'), fills:[
  `<ellipse cx="420" cy="500" rx="200" ry="140" fill="#FFF59D"/>`,
  `<circle cx="320" cy="340" r="110" fill="#FFF59D"/>`,
  `<path d="M 220 360 L 140 380 L 220 410 Z" fill="#FFCC80"/>`,
  `<ellipse cx="420" cy="520" rx="130" ry="90" fill="#FFF9C4"/>`,
]});

// 17. Owl
scenes.push({id:'animal-17', name:'Wise Little Owl', cat:'animals', outline:[
  ellipse(400,430,170,200),
  pth('M 260 260 L 220 160 L 330 230 Z'),
  pth('M 540 260 L 580 160 L 470 230 Z'),
  circle(340,340,70), circle(460,340,70),
  circle(340,340,45), circle(460,340,45),
  circle(340,340,20), circle(460,340,20),
  circle(346,334,7), circle(466,334,7),
  pth('M 380 390 L 400 430 L 420 390 Z'),
  ellipse(400,500,110,120),
  pth('M 320 480 Q 360 460 400 480 Q 440 460 480 480 Q 440 500 400 480 Q 360 500 320 480 Z'),
  pth('M 320 530 Q 360 510 400 530 Q 440 510 480 530 Q 440 550 400 530 Q 360 550 320 530 Z'),
  pth('M 300 620 L 260 700 M 300 620 L 300 700 M 300 620 L 340 700'),
  pth('M 500 620 L 460 700 M 500 620 L 500 700 M 500 620 L 540 700'),
  pth('M 120 700 Q 400 660 680 700'),
  star(150,150,25,11), star(650,120,18,8), circle(700,200,10),
].join('\n'), fills:[
  `<ellipse cx="400" cy="430" rx="170" ry="200" fill="#D7CCC8"/>`,
  `<circle cx="340" cy="340" r="70" fill="#FFF8E1"/>`,
  `<circle cx="460" cy="340" r="70" fill="#FFF8E1"/>`,
  `<ellipse cx="400" cy="500" rx="110" ry="120" fill="#EFEBE9"/>`,
  `<path d="M 380 390 L 400 430 L 420 390 Z" fill="#FFCC80"/>`,
]});

// 18. Mouse
scenes.push({id:'animal-18', name:'Tiny Mouse', cat:'animals', outline:[
  circle(400,420,160),
  circle(280,280,90), circle(520,280,90),
  circle(280,280,60), circle(520,280,60),
  circle(360,390,16), circle(440,390,16),
  circle(365,385,5), circle(445,385,5),
  circle(400,440,18),
  pth('M 400 458 L 400 480 M 380 485 Q 400 500 420 485'),
  line(320,450,220,430), line(320,465,220,465), line(320,480,220,500),
  line(480,450,580,430), line(480,465,580,465), line(480,480,580,500),
  ellipse(400,600,120,70),
  pth('M 520 600 Q 640 620 680 560 Q 700 520 660 500'),
  ground(700),
  pth('M 150 700 L 150 600 L 200 560 L 250 600 L 250 700 Z'),
  rect(185,630,30,40,4),
  circle(200,580,10),
].join('\n'), fills:[
  `<circle cx="400" cy="420" r="160" fill="#BDBDBD"/>`,
  `<circle cx="280" cy="280" r="90" fill="#BDBDBD"/>`,
  `<circle cx="520" cy="280" r="90" fill="#BDBDBD"/>`,
  `<circle cx="280" cy="280" r="60" fill="#F8BBD0"/>`,
  `<circle cx="520" cy="280" r="60" fill="#F8BBD0"/>`,
  `<ellipse cx="400" cy="600" rx="120" ry="70" fill="#BDBDBD"/>`,
]});

// 19. Turtle
scenes.push({id:'animal-19', name:'Happy Turtle', cat:'animals', outline:[
  pth('M 200 520 Q 200 320 400 300 Q 600 320 600 520 Z'),
  pth('M 200 520 Q 400 560 600 520'),
  pth('M 400 300 L 400 520'),
  pth('M 300 340 L 280 520'),
  pth('M 500 340 L 520 520'),
  pth('M 240 420 L 560 420'),
  circle(400,240,80),
  ...cuteFace(400,240,70),
  pth('M 220 480 Q 160 500 140 560 L 200 560 Q 220 530 240 520'),
  pth('M 580 480 Q 640 500 660 560 L 600 560 Q 580 530 560 520'),
  pth('M 260 540 Q 240 600 260 640 L 320 640 Q 320 590 320 550'),
  pth('M 540 540 Q 560 600 540 640 L 480 640 Q 480 590 480 550'),
  ground(680),
].join('\n'), fills:[
  `<path d="M 200 520 Q 200 320 400 300 Q 600 320 600 520 Z" fill="#A5D6A7"/>`,
  `<path d="M 200 520 Q 400 560 600 520 Z" fill="#C5E1A5"/>`,
  `<circle cx="400" cy="240" r="80" fill="#C5E1A5"/>`,
]});

// 20. Hedgehog
scenes.push({id:'animal-20', name:'Cute Hedgehog', cat:'animals', outline:[
  pth('M 200 520 Q 150 400 220 320 Q 300 240 400 240 Q 500 240 580 320 Q 650 400 600 520 Z'),
  pth('M 250 520 Q 280 580 400 590 Q 520 580 550 520'),
  circle(340,430,14), circle(340,426,5),
  ellipse(280,460,25,18),
  circle(275,455,6),
  pth('M 300 490 Q 320 505 340 490'),
  pth('M 320 590 L 300 660 L 350 660 L 360 590'),
  pth('M 480 590 L 500 660 L 450 660 L 440 590'),
  ground(680),
  pth('M 600 600 L 650 560 L 640 600 L 680 590 L 640 630 L 660 670 L 620 640 L 590 680 L 590 630 L 550 640 Z'),
].join('\n'), fills:[
  `<path d="M 200 520 Q 150 400 220 320 Q 300 240 400 240 Q 500 240 580 320 Q 650 400 600 520 Z" fill="#A1887F"/>`,
  `<path d="M 250 520 Q 280 580 400 590 Q 520 580 550 520 Z" fill="#FFE0B2"/>`,
]});

// ---- Programmatic builders for remaining 80 scenes ----
// To keep each illustration unique while maintaining consistent style,
// we define scene recipes. Each recipe draws a distinct subject.

function makeScene(id, name, cat, outlineParts, fillParts){
  scenes.push({id, name, cat, outline: outlineParts.join('\n'), fills: fillParts});
}

// Helper: cute face at cx,cy scale s
function cuteFace(cx,cy,s){
  return [
    circle(cx-s*0.28,cy-s*0.1,s*0.07),
    circle(cx+s*0.28,cy-s*0.1,s*0.07),
    circle(cx-s*0.26,cy-s*0.12,s*0.025),
    circle(cx+s*0.30,cy-s*0.12,s*0.025),
    pth(`M ${cx-s*0.12} ${cy+s*0.18} Q ${cx} ${cy+s*0.32} ${cx+s*0.12} ${cy+s*0.18}`),
    circle(cx-s*0.42,cy+s*0.05,s*0.07),
    circle(cx+s*0.42,cy+s*0.05,s*0.07),
  ];
}

function apple(cx,cy,r){
  return [
    pth(`M ${cx} ${cy-r*0.8} Q ${cx-r*1.1} ${cy-r*0.8} ${cx-r*1.0} ${cy} Q ${cx-r*0.9} ${cy+r*0.9} ${cx} ${cy+r*1.0} Q ${cx+r*0.9} ${cy+r*0.9} ${cx+r*1.0} ${cy} Q ${cx+r*1.1} ${cy-r*0.8} ${cx} ${cy-r*0.8} Z`),
    pth(`M ${cx} ${cy-r*0.8} Q ${cx+10} ${cy-r*1.3} ${cx+30} ${cy-r*1.2}`),
    pth(`M ${cx+10} ${cy-r*1.05} Q ${cx+40} ${cy-r*1.3} ${cx+45} ${cy-r*0.9} Q ${cx+25} ${cy-r*0.85} ${cx+10} ${cy-r*1.05} Z`),
  ];
}
function pear(cx,cy,r){
  return [
    pth(`M ${cx} ${cy-r*1.2} Q ${cx-r*0.5} ${cy-r*1.1} ${cx-r*0.55} ${cy-r*0.5} Q ${cx-r*1.1} ${cy-r*0.2} ${cx-r*1.0} ${cy+r*0.4} Q ${cx-r*0.8} ${cy+r*1.0} ${cx} ${cy+r*1.05} Q ${cx+r*0.8} ${cy+r*1.0} ${cx+r*1.0} ${cy+r*0.4} Q ${cx+r*1.1} ${cy-r*0.2} ${cx+r*0.55} ${cy-r*0.5} Q ${cx+r*0.5} ${cy-r*1.1} ${cx} ${cy-r*1.2} Z`),
    pth(`M ${cx} ${cy-r*1.2} L ${cx} ${cy-r*1.6}`),
    pth(`M ${cx} ${cy-r*1.45} Q ${cx+30} ${cy-r*1.7} ${cx+35} ${cy-r*1.35} Q ${cx+15} ${cy-r*1.3} ${cx} ${cy-r*1.45} Z`),
  ];
}
function strawberry(cx,cy,r){
  let seeds=[];
  for(let row=0;row<4;row++){
    for(let col=0;col<3-row%2;col++){
      const sx=cx-r*0.35+col*r*0.35+(row%2)*r*0.17;
      const sy=cy-r*0.2+row*r*0.35;
      seeds.push(ellipse(sx,sy,6,9));
    }
  }
  return [
    pth(`M ${cx-r*0.9} ${cy-r*0.2} Q ${cx-r*0.9} ${cy-r*0.8} ${cx} ${cy-r*0.6} Q ${cx+r*0.9} ${cy-r*0.8} ${cx+r*0.9} ${cy-r*0.2} Q ${cx+r*0.7} ${cy+r*0.9} ${cx} ${cy+r*1.1} Q ${cx-r*0.7} ${cy+r*0.9} ${cx-r*0.9} ${cy-r*0.2} Z`),
    pth(`M ${cx-r*0.6} ${cy-r*0.6} L ${cx-r*0.2} ${cy-r*1.0} L ${cx} ${cy-r*0.7} L ${cx+r*0.2} ${cy-r*1.0} L ${cx+r*0.6} ${cy-r*0.6}`),
    ...seeds
  ];
}
function orange(cx,cy,r){
  return [
    circle(cx,cy,r),
    circle(cx,cy,r*0.15),
    ...Array.from({length:8},(_,i)=>{const a=(Math.PI*2/8)*i; return line(cx+Math.cos(a)*r*0.15,cy+Math.sin(a)*r*0.15,cx+Math.cos(a)*r,cy+Math.sin(a)*r);}),
    pth(`M ${cx} ${cy-r} Q ${cx+10} ${cy-r-30} ${cx+30} ${cy-r-20}`),
    pth(`M ${cx+5} ${cy-r-10} Q ${cx+35} ${cy-r-35} ${cx+45} ${cy-r-10} Q ${cx+25} ${cy-r-5} ${cx+5} ${cy-r-10} Z`),
  ];
}
function banana(cx,cy,s){
  return [
    pth(`M ${cx-s} ${cy-s*0.2} Q ${cx-s*0.2} ${cy+s*0.8} ${cx+s} ${cy-s*0.1} Q ${cx+s*0.2} ${cy+s*0.2} ${cx-s} ${cy-s*0.2} Z`),
    pth(`M ${cx-s} ${cy-s*0.2} L ${cx-s-30} ${cy-s*0.35} L ${cx-s-20} ${cy-s*0.1} Z`),
    pth(`M ${cx+s} ${cy-s*0.1} L ${cx+s+20} ${cy-s*0.25}`),
    pth(`M ${cx-s*0.3} ${cy+s*0.1} Q ${cx} ${cy+s*0.35} ${cx+s*0.4} ${cy+s*0.0}`),
  ];
}
function grapes(cx,cy,r){
  let g=[];
  const rows=[[0,0],[ -1,1],[1,1],[ -2,2],[0,2],[2,2],[ -1,3],[1,3],[0,4]];
  rows.forEach(([ox,oy])=>g.push(circle(cx+ox*r*0.9, cy+oy*r*0.85, r)));
  g.push(pth(`M ${cx} ${cy-r} L ${cx} ${cy-r*2.2}`));
  g.push(pth(`M ${cx} ${cy-r*1.8} Q ${cx+40} ${cy-r*2.4} ${cx+50} ${cy-r*1.8} Q ${cx+25} ${cy-r*1.6} ${cx} ${cy-r*1.8} Z`));
  return g;
}
function watermelon(cx,cy,r){
  return [
    pth(`M ${cx-r} ${cy} A ${r} ${r} 0 0 0 ${cx+r} ${cy} Z`),
    pth(`M ${cx-r-15} ${cy} A ${r+15} ${r+15} 0 0 0 ${cx+r+15} ${cy} Z`),
    line(cx-r-15,cy,cx+r+15,cy),
    ...[[-0.5,-0.4],[0,-0.55],[0.5,-0.4],[-0.25,-0.2],[0.25,-0.2],[0,-0.75]].map(([ox,oy])=>ellipse(cx+ox*r,cy+oy*r,8,12)),
  ];
}
function pineapple(cx,cy,r){
  let lines=[];
  for(let i=-3;i<=3;i++) lines.push(pth(`M ${cx-r+i*20} ${cy-r*0.2} Q ${cx+i*20} ${cy+r*0.8} ${cx-r+i*20+40} ${cy+r*1.2}`));
  for(let i=-2;i<=3;i++) lines.push(pth(`M ${cx-r*0.8} ${cy-r*0.2+i*35} Q ${cx} ${cy+i*35} ${cx+r*0.8} ${cy-r*0.2+i*35}`));
  return [
    ellipse(cx,cy+r*0.2,r*0.85,r*1.1),
    ...lines,
    pth(`M ${cx-40} ${cy-r*0.9} Q ${cx-70} ${cy-r*1.8} ${cx-30} ${cy-r*1.6} Q ${cx-10} ${cy-r*1.9} ${cx} ${cy-r*1.5} Q ${cx+10} ${cy-r*1.9} ${cx+30} ${cy-r*1.6} Q ${cx+70} ${cy-r*1.8} ${cx+40} ${cy-r*0.9}`),
  ];
}
function carrot(cx,cy,s){
  return [
    pth(`M ${cx} ${cy-s} Q ${cx+s*0.5} ${cy-s*0.5} ${cx+s*0.35} ${cy+s*0.8} L ${cx} ${cy+s} L ${cx-s*0.35} ${cy+s*0.8} Q ${cx-s*0.5} ${cy-s*0.5} ${cx} ${cy-s} Z`),
    pth(`M ${cx-15} ${cy-s} L ${cx-40} ${cy-s-80} M ${cx} ${cy-s} L ${cx} ${cy-s-100} M ${cx+15} ${cy-s} L ${cx+40} ${cy-s-80}`),
    line(cx-s*0.25,cy-s*0.3,cx+s*0.1,cy-s*0.2),
    line(cx-s*0.2,cy, cx+s*0.25,cy+0.1*s),
    line(cx-s*0.15,cy+s*0.3,cx+s*0.15,cy+s*0.4),
  ];
}
function mushroom(cx,cy,s){
  return [
    pth(`M ${cx-s} ${cy} Q ${cx-s} ${cy-s} ${cx} ${cy-s*1.1} Q ${cx+s} ${cy-s} ${cx+s} ${cy} Z`),
    pth(`M ${cx-s*0.45} ${cy} L ${cx-s*0.55} ${cy+s*0.9} Q ${cx} ${cy+s*1.1} ${cx+s*0.55} ${cy+s*0.9} L ${cx+s*0.45} ${cy} Z`),
    circle(cx-s*0.35,cy-s*0.45,s*0.18), circle(cx+s*0.2,cy-s*0.6,s*0.15), circle(cx+s*0.45,cy-s*0.25,s*0.12),
    line(cx-s,cy,cx+s,cy),
  ];
}

// FRUITS & VEGETABLES (10) - IDs fruit-01..10
makeScene('fruit-01','Happy Apple','fruits',
  [...apple(400,420,160), ...cuteFace(400,420,140), ground(680)],
  [`<path d="M 400 292 Q 224 292 240 420 Q 256 564 400 580 Q 544 564 560 420 Q 576 292 400 292 Z" fill="#FFCDD2"/>`,
   `<path d="M 410 315 Q 440 285 445 305 Q 425 315 410 315 Z" fill="#A5D6A7"/>`]
);
makeScene('fruit-02','Sweet Strawberry','fruits',
  [...strawberry(400,440,180), ...cuteFace(400,430,140), ground(700)],
  [`<path d="M 238 404 Q 238 296 400 332 Q 562 296 562 404 Q 526 602 400 638 Q 274 602 238 404 Z" fill="#F48FB1"/>`]
);
makeScene('fruit-03','Sunny Orange','fruits',
  [...orange(400,420,170), ...cuteFace(400,450,120), ground(680)],
  [`<circle cx="400" cy="420" r="170" fill="#FFE0B2"/>`]
);
makeScene('fruit-04','Bunch of Grapes','fruits',
  [...grapes(400,380,55), ...cuteFace(380,450,80), ground(700)],
  [`<circle cx="400" cy="380" r="55" fill="#CE93D8"/><circle cx="350" cy="425" r="55" fill="#CE93D8"/><circle cx="450" cy="425" r="55" fill="#CE93D8"/><circle cx="300" cy="470" r="55" fill="#CE93D8"/><circle cx="400" cy="470" r="55" fill="#CE93D8"/><circle cx="500" cy="470" r="55" fill="#CE93D8"/><circle cx="350" cy="515" r="55" fill="#CE93D8"/><circle cx="450" cy="515" r="55" fill="#CE93D8"/><circle cx="400" cy="560" r="55" fill="#CE93D8"/>`]
);
makeScene('fruit-05','Smiling Banana','fruits',
  [...banana(400,420,200), ...cuteFace(380,420,120), ground(680)],
  [`<path d="M 200 380 Q 360 580 600 400 Q 440 460 200 380 Z" fill="#FFF59D"/>`]
);
makeScene('fruit-06','Juicy Watermelon','fruits',
  [...watermelon(400,480,220), ...cuteFace(400,420,100), ground(700)],
  [`<path d="M 180 480 A 220 220 0 0 0 620 480 Z" fill="#EF9A9A"/>`,
   `<path d="M 165 480 A 235 235 0 0 0 635 480 Z" fill="#A5D6A7"/>`]
);
makeScene('fruit-07','Tropical Pineapple','fruits',
  [...pineapple(400,440,150), ...cuteFace(400,470,120), ground(700)],
  [`<ellipse cx="400" cy="470" rx="128" ry="165" fill="#FFE082"/>`]
);
makeScene('fruit-08','Crunchy Carrot','fruits',
  [...carrot(400,450,160), ...cuteFace(400,480,100), ground(700)],
  [`<path d="M 400 290 Q 480 370 456 578 L 400 610 L 344 578 Q 320 370 400 290 Z" fill="#FFCC80"/>`,
   `<path d="M 385 290 L 360 210 M 400 290 L 400 190 M 415 290 L 440 210" stroke="#81C784" stroke-width="10" fill="none"/>`]
);
makeScene('fruit-09','Happy Pear','fruits',
  [...pear(400,420,150), ...cuteFace(400,450,120), ground(700)],
  [`<path d="M 400 240 Q 325 255 317 345 Q 235 390 250 480 Q 280 570 400 578 Q 520 570 550 480 Q 565 390 482 345 Q 475 255 400 240 Z" fill="#C5E1A5"/>`]
);
makeScene('fruit-10','Garden Mushroom','fruits',
  [cloud(180,140,60), cloud(620,160,50),
   ...mushroom(400,420,180), ...cuteFace(400,500,90),
   circle(320,330,35), circle(440,290,28), circle(480,380,22),
   ground(700), grass(700)],
  [`<path d="M 220 420 Q 220 240 400 222 Q 580 240 580 420 Z" fill="#EF9A9A"/>`,
   `<path d="M 319 420 L 301 582 Q 400 618 499 582 L 481 420 Z" fill="#FFF8E1"/>`,
   `<circle cx="320" cy="330" r="35" fill="#FFFDE7"/>`,
   `<circle cx="440" cy="290" r="28" fill="#FFFDE7"/>`,
   `<circle cx="480" cy="380" r="22" fill="#FFFDE7"/>`]
);

// FLOWERS & NATURE (10) nature-01..10
makeScene('nature-01','Flower Garden','nature',
  [sun(650,130,55), cloud(180,120,60),
   ...flower(250,450,55,28), pth('M 250 478 L 250 700'),
   ...flower(400,400,60,30), pth('M 400 430 L 400 700'),
   ...flower(550,460,50,26), pth('M 550 486 L 550 700'),
   pth('M 250 580 Q 200 560 180 590 Q 210 610 250 590'),
   pth('M 400 560 Q 350 540 330 570 Q 360 590 400 570'),
   pth('M 550 600 Q 600 580 620 610 Q 590 630 550 610'),
   grass(700)],
  [`<circle cx="650" cy="130" r="55" fill="#FFF59D"/>`,
   `<circle cx="250" cy="400" r="28" fill="#FFF59D"/>`,
   `<circle cx="400" cy="340" r="30" fill="#FFF59D"/>`,
   `<circle cx="550" cy="410" r="26" fill="#FFF59D"/>`]
);
makeScene('nature-02','Big Tree with Swing','nature',
  [sun(620,130,50), cloud(180,120,70),
   rect(360,380,80,320,10),
   circle(300,280,100), circle(400,220,110), circle(500,280,100), circle(350,340,90), circle(460,340,90),
   line(330,340,330,560), line(430,340,430,560),
   rect(300,560,160,20,6),
   grass(700),
   flower(150,620,30,15), flower(680,640,25,12)],
  [`<rect x="360" y="380" width="80" height="320" rx="10" fill="#BCAAA4"/>`,
   `<circle cx="300" cy="280" r="100" fill="#A5D6A7"/>`,
   `<circle cx="400" cy="220" r="110" fill="#81C784"/>`,
   `<circle cx="500" cy="280" r="100" fill="#A5D6A7"/>`,
   `<rect x="300" y="560" width="160" height="20" rx="6" fill="#D7CCC8"/>`]
);
makeScene('nature-03','Rainbow and Clouds','nature',
  [...rainbow(400,520,320),
   cloud(150,560,80), cloud(650,560,80),
   cloud(250,180,60), cloud(550,140,50),
   ...Array.from({length:8},(_,i)=>star(100+i*85, 680, 18,8)).join('\n'),
   grass(700)],
  [`<path d="M 80 520 A 320 320 0 0 1 720 520 L 695 520 A 295 295 0 0 0 105 520 Z" fill="#F8BBD0" opacity="0.5"/>`,
   `<path d="M 130 520 A 270 270 0 0 1 670 520 L 645 520 A 245 245 0 0 0 155 520 Z" fill="#FFF59D" opacity="0.5"/>`,
   `<path d="M 180 520 A 220 220 0 0 1 620 520 L 595 520 A 195 195 0 0 0 205 520 Z" fill="#A5D6A7" opacity="0.5"/>`]
);
makeScene('nature-04','Cute Cactus','nature',
  [sun(620,140,50), cloud(180,130,55),
   pth('M 330 650 L 330 350 Q 330 280 400 280 Q 470 280 470 350 L 470 650 Z'),
   pth('M 330 450 L 260 450 Q 220 450 220 400 L 220 340 Q 220 300 260 300 Q 300 300 300 340 L 300 400 L 330 400'),
   pth('M 470 500 L 540 500 Q 580 500 580 450 L 580 390 Q 580 350 540 350 Q 500 350 500 390 L 500 450 L 470 450'),
   ...Array.from({length:6},(_,i)=>line(360,320+i*50,440,320+i*50)).join('\n'),
   ...Array.from({length:5},(_,i)=>line(350,345+i*50,450,345+i*50)).join('\n'),
   rect(280,650,240,60,10), rect(260,700,280,30,10),
   ...cuteFace(400,420,100),
   ground(740)],
  [`<path d="M 330 650 L 330 350 Q 330 280 400 280 Q 470 280 470 350 L 470 650 Z" fill="#A5D6A7"/>`,
   `<path d="M 330 450 L 260 450 Q 220 450 220 400 L 220 340 Q 220 300 260 300 Q 300 300 300 340 L 300 400 L 330 400 Z" fill="#A5D6A7"/>`,
   `<path d="M 470 500 L 540 500 Q 580 500 580 450 L 580 390 Q 580 350 540 350 Q 500 350 500 390 L 500 450 L 470 450 Z" fill="#A5D6A7"/>`,
   `<rect x="280" y="650" width="240" height="60" rx="10" fill="#FFCCBC"/>`]
);
makeScene('nature-05','Butterfly Garden','nature',
  [sun(120,120,45), cloud(600,120,70),
   ...butterfly(300,300,90), ...butterfly(550,420,70),
   flower(180,600,45,22), pth('M 180 622 L 180 720'),
   flower(400,580,50,25), pth('M 400 605 L 400 720'),
   flower(620,610,40,20), pth('M 620 630 L 620 720'),
   grass(700)],
  [`<circle cx="120" cy="120" r="45" fill="#FFF59D"/>`]
);
makeScene('nature-06','Mushroom House','nature',
  [cloud(150,120,60), cloud(620,100,50), sun(680,140,40),
   ...mushroom(400,380,200),
   rect(360,460,80,120,40),
   circle(340,280,35), circle(460,260,30), circle(500,360,25), circle(300,350,28),
   rect(250,580,300,30,8),
   flower(150,620,30,15), flower(650,640,28,14),
   grass(700)],
  [`<path d="M 200 380 Q 200 160 400 138 Q 600 160 600 380 Z" fill="#EF9A9A"/>`,
   `<path d="M 310 380 L 290 560 Q 400 600 510 560 L 490 380 Z" fill="#FFF8E1"/>`,
   `<rect x="360" y="460" width="80" height="120" rx="40" fill="#B3E5FC"/>`]
);
makeScene('nature-07','Happy Sunflower','nature',
  [cloud(150,130,60), cloud(600,100,55),
   ...Array.from({length:12},(_,i)=>{const a=(Math.PI*2/12)*i; return ellipse(400+Math.cos(a)*110,380+Math.sin(a)*110,45,70);}).join('\n'),
   circle(400,380,80),
   ...cuteFace(400,380,70),
   pth('M 400 460 L 400 720'),
   pth('M 400 560 Q 330 530 300 560 Q 330 600 400 580'),
   pth('M 400 620 Q 470 590 500 620 Q 470 660 400 640'),
   grass(720)],
  [`<circle cx="400" cy="380" r="80" fill="#8D6E63"/>`]
);
makeScene('nature-08','Ladybug on a Leaf','nature',
  [sun(620,130,50), cloud(180,120,60),
   pth('M 150 550 Q 400 250 650 450 Q 600 650 400 680 Q 200 650 150 550 Z'),
   pth('M 180 540 Q 400 350 620 480'),
   pth('M 400 680 L 400 320'),
   circle(420,480,70),
   pth('M 420 410 L 420 550'),
   line(420,480,350,480), line(420,480,490,480),
   circle(390,445,12), circle(450,445,12), circle(385,515,12), circle(455,515,12), circle(420,430,10),
   circle(420,390,35),
   circle(408,382,6), circle(432,382,6),
   line(405,360,390,335), line(435,360,450,335),
   grass(720)],
  [`<path d="M 150 550 Q 400 250 650 450 Q 600 650 400 680 Q 200 650 150 550 Z" fill="#A5D6A7"/>`,
   `<circle cx="420" cy="480" r="70" fill="#EF9A9A"/>`,
   `<circle cx="420" cy="390" r="35" fill="#424242"/>`]
);
makeScene('nature-09','Snail in the Garden','nature',
  [sun(150,130,45), cloud(600,120,70),
   pth('M 200 600 Q 200 350 400 320 Q 600 350 580 560 Q 560 640 450 640 L 250 640 Q 180 640 200 600 Z'),
   pth('M 400 640 Q 400 400 400 320'),
   circle(400,480,50), circle(400,480,100), circle(400,480,140),
   pth('M 580 560 Q 680 540 700 580 Q 680 620 620 620'),
   circle(680,560,30),
   circle(670,552,5), circle(690,552,5),
   pth('M 675 575 Q 685 585 695 575'),
   line(665,535,650,500), line(695,535,710,500),
   circle(650,500,8), circle(710,500,8),
   flower(150,620,30,15), grass(700)],
  [`<path d="M 200 600 Q 200 350 400 320 Q 600 350 580 560 Q 560 640 450 640 L 250 640 Q 180 640 200 600 Z" fill="#FFE0B2"/>`,
   `<circle cx="400" cy="480" r="140" fill="#BCAAA4"/>`]
);
makeScene('nature-10','Tulip Bouquet','nature',
  [cloud(200,120,60), cloud(600,140,50),
   ...[250,400,550].map((x,i)=>[
     pth(`M ${x} 350 Q ${x-40} 280 ${x} 220 Q ${x+40} 280 ${x} 350 Z`),
     pth(`M ${x} 350 L ${x} 700`),
     pth(`M ${x} 500 Q ${x-60} 470 ${x-80} 510 Q ${x-50} 540 ${x} 520`),
   ].join('\n')).join('\n'),
   pth('M 250 650 Q 400 700 550 650 L 520 740 L 280 740 Z'),
   pth('M 300 680 L 350 740 M 500 680 L 450 740'),
   grass(740)],
  [`<path d="M 250 350 Q 210 280 250 220 Q 290 280 250 350 Z" fill="#F8BBD0"/>`,
   `<path d="M 400 350 Q 360 280 400 220 Q 440 280 400 350 Z" fill="#CE93D8"/>`,
   `<path d="M 550 350 Q 510 280 550 220 Q 590 280 550 350 Z" fill="#FFCC80"/>`,
   `<path d="M 250 650 Q 400 700 550 650 L 520 740 L 280 740 Z" fill="#E1BEE7" opacity="0.5"/>`]
);

// FANTASY & MAGICAL (10) fantasy-01..10
makeScene('fantasy-01','Magical Unicorn','fantasy',
  [cloud(150,140,60), cloud(650,120,55), star(100,300,20,9), star(700,280,16,7),
   ellipse(420,480,170,120),
   pth('M 320 420 L 260 240 Q 260 200 300 190 L 360 190 Q 390 200 400 240 L 430 400'),
   circle(320,190,80),
   pth('M 260 160 L 230 100 L 290 140 Z'),
   pth('M 360 150 L 390 90 L 390 150 Z'),
   pth('M 320 110 L 320 30 L 340 100 Z'),
   circle(300,180,12), circle(304,177,4),
   ellipse(280,220,35,25),
   pth('M 360 180 Q 430 130 460 200 Q 480 270 430 290 Q 400 240 380 220'),
   pth('M 300 560 L 280 700 L 330 700 L 350 580'),
   pth('M 500 560 L 500 700 L 550 700 L 540 580'),
   pth('M 590 460 Q 680 420 700 500 Q 680 560 620 540'),
   pth('M 700 480 L 740 450 M 710 510 L 750 500'),
   star(550,200,25,11), star(620,350,18,8),
   ground(720)],
  [`<ellipse cx="420" cy="480" rx="170" ry="120" fill="#F3E5F5"/>`,
   `<circle cx="320" cy="190" r="80" fill="#F3E5F5"/>`,
   `<path d="M 320 110 L 320 30 L 340 100 Z" fill="#FFD54F"/>`,
   `<path d="M 360 180 Q 430 130 460 200 Q 480 270 430 290 Q 400 240 380 220" fill="#F8BBD0"/>`]
);
makeScene('fantasy-02','Fairy Princess','fantasy',
  [star(120,120,25,11), star(680,100,20,9), star(650,300,15,7),
   circle(400,220,90),
   pth('M 330 180 Q 400 120 470 180 Q 480 240 400 260 Q 320 240 330 180 Z'),
   ...cuteFace(400,230,80),
   pth('M 340 310 L 300 600 L 500 600 L 460 310 Z'),
   pth('M 300 600 Q 250 680 200 720 L 600 720 Q 550 680 500 600 Z'),
   pth('M 340 310 Q 280 350 260 420 Q 300 400 340 380'),
   pth('M 460 310 Q 520 350 540 420 Q 500 400 460 380'),
   pth('M 260 420 Q 180 380 120 320 Q 160 400 260 450'),
   pth('M 540 420 Q 620 380 680 320 Q 640 400 540 450'),
   line(400,120,400,70), star(400,55,20,9),
   pth('M 350 450 L 400 500 L 450 450 L 400 400 Z')],
  [`<circle cx="400" cy="220" r="90" fill="#FFE0B2"/>`,
   `<path d="M 340 310 L 300 600 L 500 600 L 460 310 Z" fill="#F8BBD0"/>`,
   `<path d="M 300 600 Q 250 680 200 720 L 600 720 Q 550 680 500 600 Z" fill="#E1BEE7"/>`,
   `<path d="M 260 420 Q 180 380 120 320 Q 160 400 260 450 Z" fill="#B3E5FC" opacity="0.6"/>`,
   `<path d="M 540 420 Q 620 380 680 320 Q 640 400 540 450 Z" fill="#B3E5FC" opacity="0.6"/>`]
);
makeScene('fantasy-03','Magic Castle','fantasy',
  [cloud(150,120,60), cloud(600,100,55), star(400,60,25,11),
   rect(280,350,240,350,0),
   rect(180,420,120,280,0), rect(500,420,120,280,0),
   pth('M 160 420 L 240 300 L 320 420 Z'),
   pth('M 480 420 L 560 300 L 640 420 Z'),
   pth('M 260 350 L 400 180 L 540 350 Z'),
   rect(360,560,80,140,40),
   rect(200,480,60,80,30), rect(540,480,60,80,30),
   rect(340,400,40,60,20), rect(420,400,40,60,20),
   line(240,300,240,260), pth('M 240 260 L 280 280 L 240 300'),
   line(560,300,560,260), pth('M 560 260 L 600 280 L 560 300'),
   line(400,180,400,130), pth('M 400 130 L 450 150 L 400 170'),
   ground(700)],
  [`<rect x="280" y="350" width="240" height="350" fill="#E1BEE7"/>`,
   `<rect x="180" y="420" width="120" height="280" fill="#D1C4E9"/>`,
   `<rect x="500" y="420" width="120" height="280" fill="#D1C4E9"/>`,
   `<path d="M 260 350 L 400 180 L 540 350 Z" fill="#F8BBD0"/>`,
   `<path d="M 160 420 L 240 300 L 320 420 Z" fill="#F8BBD0"/>`,
   `<path d="M 480 420 L 560 300 L 640 420 Z" fill="#F8BBD0"/>`]
);
makeScene('fantasy-04','Friendly Dragon','fantasy',
  [cloud(150,120,60), star(650,120,22,10), star(100,300,15,7),
   ellipse(400,450,170,130),
   circle(300,320,100),
   pth('M 230 260 L 180 180 L 260 230 Z'),
   pth('M 370 260 L 420 180 L 340 230 Z'),
   circle(270,300,14), circle(274,296,5),
   ellipse(260,350,30,20),
   pth('M 240 370 Q 260 390 280 370'),
   pth('M 560 420 Q 660 380 700 450 Q 680 500 620 490'),
   pth('M 680 430 L 720 400 M 690 460 L 730 460'),
   pth('M 280 540 L 250 660 L 310 660 L 340 560'),
   pth('M 460 560 L 480 660 L 540 660 L 520 540'),
   pth('M 420 340 Q 500 260 560 280 Q 520 340 470 380'),
   pth('M 350 350 Q 400 280 460 300 Q 430 350 390 390'),
   // wings
   pth('M 480 380 Q 600 280 640 340 Q 600 420 500 450'),
   ground(700)],
  [`<ellipse cx="400" cy="450" rx="170" ry="130" fill="#C5E1A5"/>`,
   `<circle cx="300" cy="320" r="100" fill="#C5E1A5"/>`,
   `<path d="M 480 380 Q 600 280 640 340 Q 600 420 500 450 Z" fill="#A5D6A7"/>`]
);
makeScene('fantasy-05','Mermaid','fantasy',
  [cloud(150,100,55), star(650,120,20,9),
   circle(400,220,90),
   pth('M 330 180 Q 400 100 470 180 Q 500 260 400 280 Q 300 260 330 180 Z'),
   ...cuteFace(400,230,80),
   pth('M 350 310 L 330 480 Q 400 520 470 480 L 450 310 Z'),
   pth('M 330 480 Q 280 560 260 640 Q 320 680 400 660 Q 480 680 540 640 Q 520 560 470 480 Z'),
   pth('M 260 640 L 200 700 L 280 680 M 540 640 L 600 700 L 520 680'),
   pth('M 280 620 Q 320 590 360 610 Q 320 640 280 620 Z'),
   pth('M 520 620 Q 480 590 440 610 Q 480 640 520 620 Z'),
   circle(340,380,10), circle(460,380,10),
   star(200,350,18,8), star(600,400,15,7),
   pth('M 100 740 Q 250 700 400 740 Q 550 700 700 740')],
  [`<circle cx="400" cy="220" r="90" fill="#FFE0B2"/>`,
   `<path d="M 330 180 Q 400 100 470 180 Q 500 260 400 280 Q 300 260 330 180 Z" fill="#F48FB1"/>`,
   `<path d="M 350 310 L 330 480 Q 400 520 470 480 L 450 310 Z" fill="#FFE0B2"/>`,
   `<path d="M 330 480 Q 280 560 260 640 Q 320 680 400 660 Q 480 680 540 640 Q 520 560 470 480 Z" fill="#80DEEA"/>`]
);

makeScene('fantasy-06','Magic Wand and Stars','fantasy',
  [star(400,200,90,40,5),
   star(180,350,50,22,5),
   star(620,320,45,20,5),
   star(250,580,35,16,5),
   star(580,560,40,18,5),
   star(400,650,30,14,5),
   pth('M 380 300 L 420 300 L 430 700 L 370 700 Z'),
   rect(360,680,80,30,8),
   ...Array.from({length:12},(_,i)=>{const a=(Math.PI*2/12)*i; return line(400+Math.cos(a)*110,200+Math.sin(a)*110,400+Math.cos(a)*150,200+Math.sin(a)*150);}).join('\n'),
   circle(150,150,20), circle(680,180,15), circle(100,600,18)],
  [`<polygon points="400,110 430,170 495,175 445,220 460,285 400,245 340,285 355,220 305,175 370,170" fill="#FFF59D"/>`,
   `<rect x="380" y="300" width="40" height="400" fill="#D7CCC8"/>`,
   `<rect x="360" y="680" width="80" height="30" rx="8" fill="#F8BBD0"/>`]
);
makeScene('fantasy-07','Crown and Jewels','fantasy',
  [pth('M 150 550 L 150 350 L 250 450 L 400 250 L 550 450 L 650 350 L 650 550 Z'),
   rect(150,550,500,80,10),
   circle(150,340,30), circle(400,240,35), circle(650,340,30),
   circle(250,450,20), circle(550,450,20),
   rect(200,580,60,30,6), rect(370,580,60,30,6), rect(540,580,60,30,6),
   ...Array.from({length:5},(_,i)=>star(200+i*100, 150, 18,8)).join('\n'),
   heart(200,700,40), heart(400,700,40), heart(600,700,40)],
  [`<path d="M 150 550 L 150 350 L 250 450 L 400 250 L 550 450 L 650 350 L 650 550 Z" fill="#FFE082"/>`,
   `<rect x="150" y="550" width="500" height="80" rx="10" fill="#FFD54F"/>`,
   `<circle cx="400" cy="240" r="35" fill="#F48FB1"/>`,
   `<circle cx="150" cy="340" r="30" fill="#90CAF9"/>`,
   `<circle cx="650" cy="340" r="30" fill="#A5D6A7"/>`]
);
makeScene('fantasy-08','Fairy Mushroom House','fantasy',
  [cloud(150,120,60), star(650,100,20,9), star(580,180,12,5),
   pth('M 200 450 Q 200 200 400 170 Q 600 200 600 450 Z'),
   pth('M 320 450 L 300 650 Q 400 680 500 650 L 480 450 Z'),
   rect(365,520,70,130,35),
   circle(320,320,40), circle(480,300,35), circle(420,400,25),
   pth('M 300 650 Q 400 700 500 650 L 520 700 L 280 700 Z'),
   flower(150,640,30,15), flower(650,650,28,14),
   pth('M 600 500 Q 660 460 700 500 Q 660 540 620 530'),
   butterfly(650,350,60),
   grass(720)],
  [`<path d="M 200 450 Q 200 200 400 170 Q 600 200 600 450 Z" fill="#CE93D8"/>`,
   `<path d="M 320 450 L 300 650 Q 400 680 500 650 L 480 450 Z" fill="#FFF8E1"/>`,
   `<circle cx="320" cy="320" r="40" fill="#FFF59D"/>`,
   `<circle cx="480" cy="300" r="35" fill="#FFF59D"/>`]
);
makeScene('fantasy-09','Wizard Hat','fantasy',
  [star(150,150,25,11), star(650,120,20,9), star(500,200,15,7), star(250,250,18,8),
   pth('M 250 600 L 400 150 L 550 600 Z'),
   ellipse(400,620,220,60),
   ellipse(400,600,160,40),
   star(400,350,35,16,5),
   star(320,480,25,11,5),
   star(480,450,22,10,5),
   circle(400,520,18), circle(330,560,15), circle(470,550,15),
   pth('M 380 200 Q 400 160 420 200'),
   ...Array.from({length:8},(_,i)=>circle(100+i*85,700,8)).join('\n')],
  [`<path d="M 250 600 L 400 150 L 550 600 Z" fill="#B39DDB"/>`,
   `<ellipse cx="400" cy="620" rx="220" ry="60" fill="#9575CD"/>`,
   `<polygon points="400,315 410,340 437,340 415,356 424,382 400,365 376,382 385,356 363,340 390,340" fill="#FFF59D"/>`]
);
makeScene('fantasy-10','Magic Potion Bottles','fantasy',
  [star(150,120,20,9), star(650,150,18,8),
   // bottle 1
   pth('M 180 350 L 180 280 L 160 260 L 160 220 L 240 220 L 240 260 L 220 280 L 220 350 Q 200 380 180 350 Z'),
   rect(160,200,80,25,6),
   pth('M 180 320 Q 200 340 220 320 L 220 350 Q 200 380 180 350 Z'),
   // bottle 2
   pth('M 350 450 L 350 350 L 320 320 L 320 270 L 440 270 L 440 320 L 410 350 L 410 450 Q 380 490 350 450 Z'),
   rect(320,245,120,30,8),
   pth('M 350 400 Q 380 430 410 400 L 410 450 Q 380 490 350 450 Z'),
   circle(380,380,15), circle(370,420,10), circle(395,440,8),
   // bottle 3
   pth('M 540 380 L 540 300 L 520 280 L 520 240 L 600 240 L 600 280 L 580 300 L 580 380 Q 560 410 540 380 Z'),
   rect(520,220,80,25,6),
   pth('M 540 340 Q 560 360 580 340 L 580 380 Q 560 410 540 380 Z'),
   ground(700),
   ...Array.from({length:6},(_,i)=>circle(120+i*110,680,10)).join('\n')],
  [`<rect x="160" y="200" width="80" height="25" rx="6" fill="#D7CCC8"/>`,
   `<path d="M 180 320 Q 200 340 220 320 L 220 350 Q 200 380 180 350 Z" fill="#F8BBD0"/>`,
   `<rect x="320" y="245" width="120" height="30" rx="8" fill="#D7CCC8"/>`,
   `<path d="M 350 400 Q 380 430 410 400 L 410 450 Q 380 490 350 450 Z" fill="#B39DDB"/>`,
   `<rect x="520" y="220" width="80" height="25" rx="6" fill="#D7CCC8"/>`,
   `<path d="M 540 340 Q 560 360 580 340 L 580 380 Q 560 410 540 380 Z" fill="#80DEEA"/>`]
);

// VEHICLES (10) vehicle-01..10
makeScene('vehicle-01','Happy Car','vehicles',
  [cloud(180,140,60), cloud(600,120,50), sun(680,130,45),
   pth('M 120 480 L 120 400 Q 120 360 160 360 L 280 360 L 340 280 L 540 280 L 600 360 L 660 360 Q 700 360 700 400 L 700 480 Z'),
   rect(350,300,90,60,8), rect(460,300,90,60,8),
   circle(240,480,70), circle(580,480,70),
   circle(240,480,35), circle(580,480,35),
   rect(120,440,580,50,10),
   circle(660,420,20),
   pth('M 120 400 L 160 400'),
   ground(560), pth('M 60 700 L 740 700')],
  [`<path d="M 120 480 L 120 400 Q 120 360 160 360 L 280 360 L 340 280 L 540 280 L 600 360 L 660 360 Q 700 360 700 400 L 700 480 Z" fill="#FFCDD2"/>`,
   `<circle cx="240" cy="480" r="70" fill="#BDBDBD"/>`,
   `<circle cx="580" cy="480" r="70" fill="#BDBDBD"/>`,
   `<rect x="350" y="300" width="90" height="60" rx="8" fill="#B3E5FC"/>`,
   `<rect x="460" y="300" width="90" height="60" rx="8" fill="#B3E5FC"/>`]
);
makeScene('vehicle-02','School Bus','vehicles',
  [cloud(150,120,60), sun(650,120,45),
   rect(100,280,600,260,20),
   rect(130,320,80,90,10), rect(240,320,80,90,10), rect(350,320,80,90,10), rect(460,320,80,90,10), rect(570,320,90,160,10),
   circle(220,540,70), circle(580,540,70),
   circle(220,540,35), circle(580,540,35),
   rect(320,240,160,50,10),
   pth('M 340 255 L 360 255 L 360 275 L 340 275 Z M 380 255 L 420 255 L 420 275 L 380 275 Z M 440 255 L 460 255 L 460 275 L 440 275 Z'),
   ground(620)],
  [`<rect x="100" y="280" width="600" height="260" rx="20" fill="#FFF59D"/>`,
   `<rect x="570" y="320" width="90" height="160" rx="10" fill="#B3E5FC"/>`,
   `<circle cx="220" cy="540" r="70" fill="#BDBDBD"/>`,
   `<circle cx="580" cy="540" r="70" fill="#BDBDBD"/>`]
);
makeScene('vehicle-03','Sailing Boat','vehicles',
  [sun(620,130,50), cloud(180,120,60),
   pth('M 150 520 L 250 640 L 600 640 L 680 520 Z'),
   line(400,520,400,200),
   pth('M 400 220 L 400 500 L 600 500 Z'),
   pth('M 400 240 L 400 480 L 250 480 Z'),
   pth('M 380 200 L 420 200 L 400 160 Z'),
   pth('M 80 680 Q 200 650 320 680 Q 440 650 560 680 Q 640 660 720 680'),
   pth('M 80 720 Q 200 690 320 720 Q 440 690 560 720 Q 640 700 720 720')],
  [`<path d="M 150 520 L 250 640 L 600 640 L 680 520 Z" fill="#BCAAA4"/>`,
   `<path d="M 400 220 L 400 500 L 600 500 Z" fill="#FFCDD2"/>`,
   `<path d="M 400 240 L 400 480 L 250 480 Z" fill="#B3E5FC"/>`]
);
makeScene('vehicle-04','Rocket Ship','vehicles',
  [star(120,120,20,9), star(680,100,18,8), star(150,600,15,7), star(650,550,22,10), star(300,150,12,5),
   pth('M 400 120 L 500 300 L 500 580 L 300 580 L 300 300 Z'),
   circle(400,300,60),
   circle(400,300,35),
   pth('M 300 450 L 220 580 L 300 580 Z'),
   pth('M 500 450 L 580 580 L 500 580 Z'),
   pth('M 340 580 Q 400 660 460 580'),
   pth('M 360 620 Q 400 700 440 620'),
   rect(360,420,80,40,10),
   circle(400,440,10)],
  [`<path d="M 400 120 L 500 300 L 500 580 L 300 580 L 300 300 Z" fill="#E1BEE7"/>`,
   `<circle cx="400" cy="300" r="60" fill="#B3E5FC"/>`,
   `<path d="M 300 450 L 220 580 L 300 580 Z" fill="#F8BBD0"/>`,
   `<path d="M 500 450 L 580 580 L 500 580 Z" fill="#F8BBD0"/>`,
   `<path d="M 340 580 Q 400 660 460 580" fill="#FFE082"/>`]
);
makeScene('vehicle-05','Airplane','vehicles',
  [cloud(150,500,70), cloud(600,550,60), cloud(350,150,50), sun(650,120,45),
   pth('M 150 380 L 350 340 L 550 200 L 600 220 L 480 360 L 650 420 L 630 460 L 440 420 L 350 500 L 380 560 L 340 580 L 280 480 L 160 440 Z'),
   circle(520,340,20), circle(560,360,20), circle(600,380,20),
   pth('M 200 400 L 250 390')],
  [`<path d="M 150 380 L 350 340 L 550 200 L 600 220 L 480 360 L 650 420 L 630 460 L 440 420 L 350 500 L 380 560 L 340 580 L 280 480 L 160 440 Z" fill="#B3E5FC"/>`]
);
makeScene('vehicle-06','Train Engine','vehicles',
  [cloud(180,120,60), cloud(550,100,50),
   rect(250,300,350,220,15),
   rect(150,380,120,140,10),
   rect(130,340,160,50,10),
   circle(260,520,70), circle(480,520,70),
   circle(260,520,35), circle(480,520,35),
   rect(420,200,120,120,10),
   pth('M 400 160 L 560 160 L 540 200 L 420 200 Z'),
   circle(480,130,25), circle(500,90,20), circle(530,60,15),
   rect(300,340,70,70,8), rect(150,420,70,60,8),
   ground(600), line(80,620,720,620), line(80,650,720,650)],
  [`<rect x="250" y="300" width="350" height="220" rx="15" fill="#90CAF9"/>`,
   `<rect x="150" y="380" width="120" height="140" rx="10" fill="#64B5F6"/>`,
   `<rect x="420" y="200" width="120" height="120" rx="10" fill="#FFCDD2"/>`,
   `<circle cx="260" cy="520" r="70" fill="#BDBDBD"/>`,
   `<circle cx="480" cy="520" r="70" fill="#BDBDBD"/>`]
);
makeScene('vehicle-07','Fire Truck','vehicles',
  [cloud(150,120,60), sun(650,110,45),
   rect(100,320,450,220,15),
   rect(520,260,180,280,15),
   rect(540,290,80,80,10),
   circle(220,540,70), circle(580,540,70),
   circle(220,540,35), circle(580,540,35),
   rect(100,280,200,50,8),
   pth('M 130 280 L 150 240 L 270 240 L 290 280 Z'),
   line(200,380,200,480), line(150,430,450,430),
   rect(350,360,60,60,8),
   pth('M 600 260 L 640 200 L 700 200 L 700 260'),
   ground(620)],
  [`<rect x="100" y="320" width="450" height="220" rx="15" fill="#EF9A9A"/>`,
   `<rect x="520" y="260" width="180" height="280" rx="15" fill="#FFCDD2"/>`,
   `<rect x="100" y="280" width="200" height="50" rx="8" fill="#EF5350"/>`,
   `<circle cx="220" cy="540" r="70" fill="#BDBDBD"/>`,
   `<circle cx="580" cy="540" r="70" fill="#BDBDBD"/>`]
);
makeScene('vehicle-08','Police Car','vehicles',
  [cloud(180,130,60), sun(620,120,45),
   pth('M 120 480 L 120 400 Q 120 360 160 360 L 280 360 L 340 280 L 540 280 L 600 360 L 660 360 Q 700 360 700 400 L 700 480 Z'),
   rect(350,300,90,60,8), rect(460,300,90,60,8),
   circle(240,480,70), circle(580,480,70),
   circle(240,480,35), circle(580,480,35),
   rect(380,240,50,40,6), rect(430,240,50,40,6),
   star(400,420,30,14),
   ground(560)],
  [`<path d="M 120 480 L 120 400 Q 120 360 160 360 L 280 360 L 340 280 L 540 280 L 600 360 L 660 360 Q 700 360 700 400 L 700 480 Z" fill="#E3F2FD"/>`,
   `<rect x="380" y="240" width="50" height="40" rx="6" fill="#EF9A9A"/>`,
   `<rect x="430" y="240" width="50" height="40" rx="6" fill="#90CAF9"/>`,
   `<circle cx="240" cy="480" r="70" fill="#BDBDBD"/>`,
   `<circle cx="580" cy="480" r="70" fill="#BDBDBD"/>`]
);
makeScene('vehicle-09','Helicopter','vehicles',
  [cloud(150,550,70), cloud(600,580,60), sun(150,130,45),
   ellipse(400,380,180,100),
   pth('M 580 380 L 700 340 L 720 360 L 720 400 L 700 420 L 580 400'),
   line(400,280,400,200),
   rect(200,190,400,20,10),
   pth('M 300 460 L 260 540 L 540 540 L 500 460'),
   line(280,540,280,580), line(520,540,520,580),
   line(240,580,560,580),
   rect(320,340,80,70,15),
   circle(250,380,20)],
  [`<ellipse cx="400" cy="380" rx="180" ry="100" fill="#B3E5FC"/>`,
   `<path d="M 580 380 L 700 340 L 720 360 L 720 400 L 700 420 L 580 400 Z" fill="#90CAF9"/>`,
   `<rect x="200" y="190" width="400" height="20" rx="10" fill="#BDBDBD"/>`]
);
makeScene('vehicle-10','Hot Air Balloon','vehicles',
  [cloud(120,600,70), cloud(650,620,60),
   circle(400,280,180),
   line(280,420,340,560), line(520,420,460,560),
   line(400,100,400,460), line(260,160,360,560), line(540,160,440,560),
   rect(330,560,140,100,10),
   rect(340,580,50,40,6), rect(410,580,50,40,6),
   star(100,120,15,7), star(250,100,12,5), star(600,120,15,7), star(700,200,12,5)],
  [`<circle cx="400" cy="280" r="180" fill="#F8BBD0"/>`,
   `<path d="M 400 100 A 180 180 0 0 1 560 200 L 400 280 Z" fill="#CE93D8" opacity="0.6"/>`,
   `<path d="M 400 100 A 180 180 0 0 0 240 200 L 400 280 Z" fill="#B3E5FC" opacity="0.6"/>`,
   `<rect x="330" y="560" width="140" height="100" rx="10" fill="#D7CCC8"/>`]
);

// TOYS batch

// TOYS & PLAYTIME (10) toys-01..10
makeScene('toys-01','Teddy with Balloons','toys',
  [ ...balloon(200,220,60), ...balloon(350,160,55), ...balloon(500,200,60), ...balloon(620,260,50),
    circle(400,450,120),
    circle(310,360,50), circle(490,360,50),
    circle(310,360,30), circle(490,360,30),
    ...cuteFace(400,450,100),
    ellipse(400,600,110,100),
    heart(400,590,35),
    pth('M 310 560 Q 260 600 260 660'),
    pth('M 490 560 Q 540 600 540 660'),
    line(400,280,400,350)],
  [`<ellipse cx="200" cy="220" rx="60" ry="72" fill="#F8BBD0"/>`,
   `<ellipse cx="350" cy="160" rx="55" ry="66" fill="#B3E5FC"/>`,
   `<ellipse cx="500" cy="200" rx="60" ry="72" fill="#FFF59D"/>`,
   `<ellipse cx="620" cy="260" rx="50" ry="60" fill="#C5E1A5"/>`,
   `<circle cx="400" cy="450" r="120" fill="#D7CCC8"/>`,
   `<ellipse cx="400" cy="600" rx="110" ry="100" fill="#D7CCC8"/>`]
);
makeScene('toys-02','Rocking Horse','toys',
  [pth('M 250 450 L 200 280 Q 200 240 240 230 L 300 230 Q 330 240 340 280 L 360 400'),
   circle(260,230,70),
   pth('M 210 200 L 180 140 L 240 180 Z'),
   pth('M 300 190 L 330 130 L 330 190 Z'),
   circle(245,220,10), circle(248,217,4),
   pth('M 300 220 Q 350 190 360 240 Q 370 290 340 300'),
   ellipse(420,420,160,100),
   pth('M 320 500 L 320 580 L 360 580 L 360 510'),
   pth('M 500 500 L 500 580 L 540 580 L 540 500'),
   pth('M 560 400 Q 620 380 640 430'),
   pth('M 150 580 Q 400 660 650 580'),
   rect(200,580,30,60,6), rect(570,580,30,60,6),
   ground(660)],
  [`<ellipse cx="420" cy="420" rx="160" ry="100" fill="#FFCC80"/>`,
   `<circle cx="260" cy="230" r="70" fill="#FFCC80"/>`,
   `<path d="M 150 580 Q 400 660 650 580 L 650 610 Q 400 690 150 610 Z" fill="#CE93D8"/>`]
);
makeScene('toys-03','Toy Robot','toys',
  [rect(320,180,160,140,20),
   rect(350,220,40,30,6), rect(410,220,40,30,6),
   circle(370,235,8), circle(430,235,8),
   rect(380,280,40,20,6),
   line(400,180,400,130), circle(400,120,15),
   rect(280,320,240,200,20),
   rect(320,360,60,60,10), rect(420,360,60,60,10),
   rect(220,350,60,120,15), rect(520,350,60,120,15),
   circle(250,490,25), circle(550,490,25),
   rect(320,520,60,120,15), rect(420,520,60,120,15),
   rect(300,640,100,40,10), rect(400,640,100,40,10),
   ground(700)],
  [`<rect x="320" y="180" width="160" height="140" rx="20" fill="#B3E5FC"/>`,
   `<rect x="280" y="320" width="240" height="200" rx="20" fill="#90CAF9"/>`]
);
makeScene('toys-04','Building Blocks','toys',
  [rect(200,500,120,120,10), rect(320,500,120,120,10), rect(440,500,120,120,10),
   rect(260,380,120,120,10), rect(380,380,120,120,10),
   rect(320,260,120,120,10),
   circle(230,500,15), circle(290,500,15), circle(350,500,15), circle(410,500,15), circle(470,500,15), circle(530,500,15),
   circle(290,380,15), circle(350,380,15), circle(410,380,15), circle(470,380,15),
   circle(350,260,15), circle(410,260,15),
   pth('M 245 575 L 260 535 L 275 575 M 250 560 L 270 560'),
   pth('M 365 535 L 365 575 L 395 575 Q 410 555 395 555 Q 410 535 395 535 Z'),
   pth('M 500 575 Q 470 575 470 555 Q 470 535 500 535'),
   star(320,440,20,9), heart(440,440,25), circle(380,320,20),
   ground(640)],
  [`<rect x="200" y="500" width="120" height="120" rx="10" fill="#FFCDD2"/>`,
   `<rect x="320" y="500" width="120" height="120" rx="10" fill="#B3E5FC"/>`,
   `<rect x="440" y="500" width="120" height="120" rx="10" fill="#C5E1A5"/>`,
   `<rect x="260" y="380" width="120" height="120" rx="10" fill="#FFF59D"/>`,
   `<rect x="380" y="380" width="120" height="120" rx="10" fill="#CE93D8"/>`,
   `<rect x="320" y="260" width="120" height="120" rx="10" fill="#FFCC80"/>`]
);
makeScene('toys-05','Kite in the Sky','toys',
  [cloud(150,500,80), cloud(600,550,70),
   pth('M 400 180 L 520 320 L 400 500 L 280 320 Z'),
   line(400,180,400,500), line(280,320,520,320),
   pth('M 400 500 L 360 560 L 400 600 L 440 560 Z'),
   pth('M 400 600 Q 380 650 420 700 Q 380 740 420 780'),
   sun(650,140,50),
   star(120,150,12,5), star(200,180,12,5), star(280,140,10,4)],
  [`<path d="M 400 180 L 520 320 L 400 320 Z" fill="#F8BBD0"/>`,
   `<path d="M 520 320 L 400 500 L 400 320 Z" fill="#B3E5FC"/>`,
   `<path d="M 400 500 L 280 320 L 400 320 Z" fill="#FFF59D"/>`,
   `<path d="M 280 320 L 400 180 L 400 320 Z" fill="#C5E1A5"/>`]
);
makeScene('toys-06','Toy Drum','toys',
  [ellipse(400,300,200,70),
   pth('M 200 300 L 200 550 Q 400 620 600 550 L 600 300'),
   ellipse(400,550,200,70),
   line(200,300,200,550), line(600,300,600,550),
   pth('M 200 350 L 600 500 M 600 350 L 200 500'),
   line(320,200,260,320), line(480,200,540,320),
   circle(320,190,18), circle(480,190,18),
   star(400,420,35,16),
   ground(680)],
  [`<ellipse cx="400" cy="300" rx="200" ry="70" fill="#FFE0B2"/>`,
   `<path d="M 200 300 L 200 550 Q 400 620 600 550 L 600 300 Q 400 370 200 300 Z" fill="#EF9A9A"/>`]
);
makeScene('toys-07','Beach Ball','toys',
  [circle(400,400,200),
   pth('M 400 200 Q 500 300 500 400 Q 500 500 400 600'),
   pth('M 400 200 Q 300 300 300 400 Q 300 500 400 600'),
   pth('M 220 320 Q 400 280 580 320'),
   pth('M 220 480 Q 400 520 580 480'),
   circle(400,400,45),
   star(150,180,25,11), cloud(600,150,60),
   ground(650)],
  [`<circle cx="400" cy="400" r="200" fill="#FFF9C4"/>`,
   `<path d="M 400 200 Q 500 300 500 400 Q 500 500 400 600 L 400 200 Z" fill="#FFCDD2"/>`,
   `<path d="M 400 200 Q 300 300 300 400 Q 300 500 400 600 L 400 200 Z" fill="#B3E5FC"/>`]
);
makeScene('toys-08','Toy Sailboat','toys',
  [cloud(200,130,60), sun(620,120,50),
   pth('M 180 480 L 260 620 L 580 620 L 660 480 Z'),
   rect(380,300,40,180,5),
   pth('M 420 320 L 420 470 L 580 470 Z'),
   pth('M 380 340 L 380 460 L 260 460 Z'),
   circle(300,550,20), circle(400,550,20), circle(500,550,20),
   pth('M 100 680 Q 250 650 400 680 Q 550 650 700 680')],
  [`<path d="M 180 480 L 260 620 L 580 620 L 660 480 Z" fill="#FFCC80"/>`,
   `<path d="M 420 320 L 420 470 L 580 470 Z" fill="#F8BBD0"/>`,
   `<path d="M 380 340 L 380 460 L 260 460 Z" fill="#B3E5FC"/>`]
);
makeScene('toys-09','Doll House','toys',
  [cloud(150,100,55), sun(650,100,45),
   pth('M 150 350 L 400 150 L 650 350 Z'),
   rect(180,350,440,350,0),
   rect(350,520,100,180,50),
   rect(220,400,90,90,10), rect(490,400,90,90,10),
   line(265,400,265,490), line(220,445,310,445),
   line(535,400,535,490), line(490,445,580,445),
   rect(350,400,100,80,50),
   circle(430,610,8),
   ground(720), flower(120,660,25,12), flower(700,670,22,10)],
  [`<path d="M 150 350 L 400 150 L 650 350 Z" fill="#F8BBD0"/>`,
   `<rect x="180" y="350" width="440" height="350" fill="#FFF8E1"/>`,
   `<rect x="350" y="520" width="100" height="180" rx="50" fill="#D7CCC8"/>`,
   `<rect x="220" y="400" width="90" height="90" rx="10" fill="#B3E5FC"/>`,
   `<rect x="490" y="400" width="90" height="90" rx="10" fill="#B3E5FC"/>`]
);
makeScene('toys-10','Jump Rope Fun','toys',
  [cloud(180,130,60), sun(620,120,50),
   circle(400,220,70),
   pth('M 340 180 Q 400 140 460 180 Q 470 240 400 260 Q 330 240 340 180 Z'),
   ...cuteFace(400,225,60),
   pth('M 370 290 L 350 450 L 450 450 L 430 290 Z'),
   pth('M 370 320 Q 300 360 260 420'),
   pth('M 430 320 Q 500 360 540 420'),
   pth('M 350 450 L 320 600 L 360 600 L 390 460'),
   pth('M 450 450 L 480 600 L 440 600 L 410 460'),
   pth('M 260 420 Q 400 750 540 420'),
   circle(260,420,12), circle(540,420,12),
   ground(650)],
  [`<circle cx="400" cy="220" r="70" fill="#FFE0B2"/>`,
   `<path d="M 370 290 L 350 450 L 450 450 L 430 290 Z" fill="#F8BBD0"/>`]
);

// UNDERWATER (10) sea-01..10
makeScene('sea-01','Tropical Fish','sea',
  [pth('M 100 100 Q 400 60 700 100 L 700 700 L 100 700 Z'),
   fish(400,380,160,1),
   ...cuteFace(440,360,120),
   fish(180,220,70,-1), fish(620,560,60,1),
   circle(200,600,20), circle(240,640,12), circle(600,200,18),
   pth('M 100 700 Q 150 620 120 560 Q 160 600 180 700'),
   pth('M 650 700 Q 620 600 660 540 Q 680 620 700 700'),
   star(120,450,15,7), star(700,350,12,5)],
  [`<path d="M 100 100 Q 400 60 700 100 L 700 700 L 100 700 Z" fill="#E1F5FE"/>`,
   `<path d="M 240 380 Q 400 268 560 380 Q 400 492 240 380 Z" fill="#FFCC80"/>`,
   `<path d="M 240 380 L 168 324 L 168 436 Z" fill="#FFB74D"/>`]
);
makeScene('sea-02','Octopus Friend','sea',
  [circle(400,320,150),
   ...cuteFace(400,320,120),
   ...[0,1,2,3,4,5,6,7].map(i=>{const x=260+i*40; return pth(`M ${x} 450 Q ${x-30} 520 ${x} 580 Q ${x+30} 640 ${x} 700`);}).join('\n'),
   fish(650,250,50,1), fish(150,550,40,-1),
   circle(120,200,15), circle(680,500,18), circle(600,150,10)],
  [`<circle cx="400" cy="320" r="150" fill="#CE93D8"/>`,
   `<path d="M 260 450 Q 230 520 260 580 Q 290 640 260 700" stroke="none" fill="none"/>`]
);
makeScene('sea-03','Sea Turtle','sea',
  [ellipse(400,420,180,130),
   pth('M 400 290 L 400 550'),
   pth('M 280 340 L 250 520'),
   pth('M 520 340 L 550 520'),
   pth('M 240 420 L 560 420'),
   circle(400,260,70),
   ...cuteFace(400,260,60),
   pth('M 240 380 Q 160 360 130 420 L 200 450'),
   pth('M 560 380 Q 640 360 670 420 L 600 450'),
   pth('M 280 530 Q 240 600 260 650 L 330 640'),
   pth('M 520 530 Q 560 600 540 650 L 470 640'),
   fish(150,200,50,-1), fish(650,600,45,1),
   circle(180,620,12), circle(620,180,15)],
  [`<ellipse cx="400" cy="420" rx="180" ry="130" fill="#A5D6A7"/>`,
   `<circle cx="400" cy="260" r="70" fill="#C5E1A5"/>`]
);
makeScene('sea-04','Starfish and Shells','sea',
  [star(400,350,180,80,5),
   ...cuteFace(400,350,100),
   circle(180,600,60), pth('M 120 600 Q 180 540 240 600 Q 180 660 120 600 Z'),
   pth('M 600 580 Q 650 520 700 580 Q 680 640 640 660 Q 600 640 600 580 Z'),
   line(620,590,680,620), line(610,610,670,640),
   fish(650,200,50,1), fish(150,180,45,-1),
   circle(300,650,10), circle(500,680,8)],
  [`<polygon points="400,170 445,290 571,290 470,365 508,485 400,410 292,485 330,365 229,290 355,290" fill="#FFCC80"/>`]
);
makeScene('sea-05','Jellyfish','sea',
  [pth('M 220 350 Q 220 180 400 160 Q 580 180 580 350 Q 500 320 400 350 Q 300 320 220 350 Z'),
   ...Array.from({length:8},(_,i)=>pth(`M ${240+i*45} 340 Q ${220+i*45} 450 ${250+i*45} 550 Q ${280+i*45} 650 ${260+i*45} 720`)).join('\n'),
   ...cuteFace(400,280,100),
   circle(200,600,15), circle(650,200,18), fish(650,550,50,1)],
  [`<path d="M 220 350 Q 220 180 400 160 Q 580 180 580 350 Q 500 320 400 350 Q 300 320 220 350 Z" fill="#CE93D8" opacity="0.8"/>`]
);
makeScene('sea-06','Seahorse','sea',
  [pth('M 420 180 Q 500 180 520 260 Q 540 340 500 400 Q 460 460 480 520 Q 500 580 460 620 Q 420 660 400 700 Q 380 660 400 620 Q 420 580 400 540 Q 360 580 320 560 Q 280 540 300 480 Q 320 420 360 400 Q 320 360 320 300 Q 320 220 400 180 Z'),
   circle(420,240,50),
   circle(435,230,10), circle(438,227,4),
   pth('M 460 260 Q 500 270 490 290 Q 460 290 450 270'),
   pth('M 340 300 L 280 280 L 290 320 Z'),
   pth('M 340 360 L 270 360 L 290 400 Z'),
   pth('M 350 430 L 290 450 L 320 470 Z'),
   circle(400,400,15), circle(420,460,12), circle(430,340,10),
   fish(150,300,50,-1), fish(650,500,45,1),
   pth('M 100 700 Q 150 620 120 560 Q 160 600 180 700')],
  [`<path d="M 420 180 Q 500 180 520 260 Q 540 340 500 400 Q 460 460 480 520 Q 500 580 460 620 Q 420 660 400 700 Q 380 660 400 620 Q 420 580 400 540 Q 360 580 320 560 Q 280 540 300 480 Q 320 420 360 400 Q 320 360 320 300 Q 320 220 400 180 Z" fill="#FFE082"/>`]
);
makeScene('sea-07','Crab on the Beach','sea',
  [ellipse(400,450,160,110),
   ...cuteFace(400,440,120),
   pth('M 240 420 L 160 380 L 120 420 L 160 440'),
   pth('M 560 420 L 640 380 L 680 420 L 640 440'),
   pth('M 260 500 L 180 560 M 280 520 L 200 600 M 320 540 L 260 620'),
   pth('M 540 500 L 620 560 M 520 520 L 600 600 M 480 540 L 540 620'),
   line(360,340,340,260), line(440,340,460,260),
   circle(340,250,15), circle(460,250,15),
   sun(620,130,50), cloud(180,120,60),
   pth('M 50 700 Q 200 660 400 700 Q 600 660 750 700 L 750 780 L 50 780 Z')],
  [`<ellipse cx="400" cy="450" rx="160" ry="110" fill="#FFAB91"/>`,
   `<path d="M 50 700 Q 200 660 400 700 Q 600 660 750 700 L 750 780 L 50 780 Z" fill="#FFF59D"/>`]
);
makeScene('sea-08','Dolphin Jumping','sea',
  [sun(620,130,50), cloud(200,150,60),
   pth('M 150 500 Q 250 350 400 350 Q 550 350 620 450 Q 660 500 700 480 L 680 520 Q 620 560 550 540 Q 450 520 350 540 Q 250 560 180 520 Z'),
   pth('M 620 450 L 700 420 L 680 480 Z'),
   pth('M 400 350 L 380 280 L 430 340 Z'),
   circle(560,420,15), circle(564,416,5),
   pth('M 580 460 Q 600 470 610 455'),
   pth('M 80 600 Q 200 560 350 600 Q 500 560 650 600 Q 720 580 780 600 L 780 780 L 80 780 Z'),
   fish(200,660,40,1), fish(500,700,35,-1)],
  [`<path d="M 150 500 Q 250 350 400 350 Q 550 350 620 450 Q 660 500 700 480 L 680 520 Q 620 560 550 540 Q 450 520 350 540 Q 250 560 180 520 Z" fill="#B3E5FC"/>`,
   `<path d="M 80 600 Q 200 560 350 600 Q 500 560 650 600 Q 720 580 780 600 L 780 780 L 80 780 Z" fill="#81D4FA" opacity="0.5"/>`]
);
makeScene('sea-09','Whale','sea',
  [cloud(180,120,60), cloud(600,100,50),
   pth('M 120 450 Q 200 300 400 300 Q 600 300 660 420 Q 700 480 740 450 L 720 500 Q 660 560 560 560 Q 450 580 320 560 Q 180 540 120 450 Z'),
   pth('M 660 420 L 740 380 L 720 450 Z'),
   pth('M 660 460 L 740 520 L 720 500 Z'),
   circle(280,420,18), circle(285,415,6),
   pth('M 200 480 Q 260 520 320 480'),
   pth('M 400 300 Q 420 240 400 200 Q 380 240 400 300'),
   pth('M 420 310 Q 450 250 440 210 Q 410 250 420 310'),
   pth('M 80 620 Q 250 580 400 620 Q 550 580 720 620 L 720 780 L 80 780 Z'),
   fish(200,680,35,1)],
  [`<path d="M 120 450 Q 200 300 400 300 Q 600 300 660 420 Q 700 480 740 450 L 720 500 Q 660 560 560 560 Q 450 580 320 560 Q 180 540 120 450 Z" fill="#90CAF9"/>`,
   `<path d="M 80 620 Q 250 580 400 620 Q 550 580 720 620 L 720 780 L 80 780 Z" fill="#81D4FA" opacity="0.5"/>`]
);
makeScene('sea-10','Submarine','sea',
  [circle(150,150,15), circle(650,200,12), circle(300,120,10),
   ellipse(400,420,220,120),
   rect(320,260,160,80,20),
   rect(360,200,40,70,10),
   circle(420,200,15),
   circle(280,420,50), circle(400,420,50), circle(520,420,50),
   circle(280,420,25), circle(400,420,25), circle(520,420,25),
   pth('M 620 420 L 700 380 L 700 460 Z'),
   pth('M 660 400 L 700 360 M 660 440 L 700 480'),
   ...[150,250,550,650].map((x,i)=>circle(x,600+i*20,10)).join('\n'),
   fish(150,550,45,-1), fish(650,620,40,1),
   pth('M 100 700 Q 150 650 120 600 Q 160 640 180 700')],
  [`<ellipse cx="400" cy="420" rx="220" ry="120" fill="#FFF59D"/>`,
   `<rect x="320" y="260" width="160" height="80" rx="20" fill="#FFE082"/>`,
   `<circle cx="280" cy="420" r="50" fill="#B3E5FC"/>`,
   `<circle cx="400" cy="420" r="50" fill="#B3E5FC"/>`,
   `<circle cx="520" cy="420" r="50" fill="#B3E5FC"/>`]
);

// BIRDS & INSECTS (10) bugs-01..10
makeScene('bugs-01','Cute Butterfly','bugs',
  [sun(120,120,45), cloud(620,120,60),
   ...butterfly(400,380,160),
   flower(180,620,40,20), flower(620,640,35,18),
   pth('M 180 640 L 180 740'), pth('M 620 658 L 620 740'),
   grass(720)],
  [`<ellipse cx="312" cy="324" rx="88" ry="64" fill="#F8BBD0"/>`,
   `<ellipse cx="488" cy="324" rx="88" ry="64" fill="#F8BBD0"/>`,
   `<ellipse cx="328" cy="436" rx="64" ry="56" fill="#CE93D8"/>`,
   `<ellipse cx="472" cy="436" rx="64" ry="56" fill="#CE93D8"/>`]
);
makeScene('bugs-02','Busy Bee','bugs',
  [sun(620,120,50), cloud(180,130,60),
   ellipse(400,400,160,120),
   ...Array.from({length:5},(_,i)=>pth(`M ${280+i*60} 320 Q ${260+i*60} 400 ${280+i*60} 480`)).join('\n'),
   circle(560,360,80),
   circle(540,340,12), circle(544,336,4),
   pth('M 560 390 Q 580 400 590 385'),
   pth('M 580 300 L 620 240 M 560 290 L 540 230'),
   ellipse(350,280,70,100), ellipse(450,280,70,100),
   pth('M 240 400 L 180 420 L 200 450'),
   flower(200,620,40,20), flower(600,640,35,18),
   grass(720)],
  [`<ellipse cx="400" cy="400" rx="160" ry="120" fill="#FFF59D"/>`,
   `<circle cx="560" cy="360" r="80" fill="#FFE082"/>`,
   `<ellipse cx="350" cy="280" rx="70" ry="100" fill="#E1F5FE" opacity="0.7"/>`,
   `<ellipse cx="450" cy="280" rx="70" ry="100" fill="#E1F5FE" opacity="0.7"/>`]
);
makeScene('bugs-03','Ladybug','bugs',
  [sun(150,130,45), cloud(600,120,60),
   circle(400,420,170),
   line(400,250,400,590),
   circle(400,260,80),
   circle(375,245,12), circle(425,245,12),
   line(380,190,350,140), line(420,190,450,140),
   circle(350,140,10), circle(450,140,10),
   ...[[320,350],[480,350],[300,450],[500,450],[350,530],[450,530]].map(([x,y])=>circle(x,y,25)).join('\n'),
   pth('M 150 650 Q 400 500 650 600 Q 600 720 400 730 Q 200 700 150 650 Z'),
   grass(740)],
  [`<circle cx="400" cy="420" r="170" fill="#EF9A9A"/>`,
   `<circle cx="400" cy="260" r="80" fill="#424242"/>`]
);
makeScene('bugs-04','Cute Caterpillar','bugs',
  [...Array.from({length:6},(_,i)=>circle(200+i*90,450-i*20,60)).join('\n'),
   ...cuteFace(200,430,60),
   line(180,390,160,340), line(220,390,240,340),
   circle(160,335,8), circle(240,335,8),
   ...Array.from({length:5},(_,i)=>[pth(`M ${230+i*90} ${500-i*20} L ${220+i*90} ${560-i*10}`), pth(`M ${260+i*90} ${500-i*20} L ${270+i*90} ${560-i*10}`)].join('\n')).join('\n'),
   pth('M 100 650 Q 400 600 700 650 L 700 750 L 100 750 Z'),
   flower(620,580,30,15), sun(620,130,45)],
  [`<circle cx="200" cy="450" r="60" fill="#A5D6A7"/>`,
   `<circle cx="290" cy="430" r="60" fill="#C5E1A5"/>`,
   `<circle cx="380" cy="410" r="60" fill="#A5D6A7"/>`,
   `<circle cx="470" cy="390" r="60" fill="#C5E1A5"/>`,
   `<circle cx="560" cy="370" r="60" fill="#A5D6A7"/>`,
   `<circle cx="650" cy="350" r="60" fill="#C5E1A5"/>`]
);
makeScene('bugs-05','Little Bird','bugs',
  [cloud(180,130,70), sun(620,120,50),
   ellipse(400,450,170,130),
   circle(300,340,100),
   circle(270,320,14), circle(274,316,5),
   pth('M 200 350 L 130 370 L 200 390 Z'),
   pth('M 560 430 Q 640 400 660 450 Q 630 480 580 470'),
   pth('M 350 560 L 330 660 L 370 660 M 330 660 L 300 680 M 330 660 L 360 680'),
   pth('M 450 560 L 470 660 L 430 660 M 470 660 L 440 680 M 470 660 L 500 680'),
   ellipse(380,470,100,70),
   pth('M 120 700 Q 200 660 280 700 L 280 740 L 120 740 Z'),
   flower(620,640,30,15), grass(720)],
  [`<ellipse cx="400" cy="450" rx="170" ry="130" fill="#90CAF9"/>`,
   `<circle cx="300" cy="340" r="100" fill="#90CAF9"/>`,
   `<ellipse cx="380" cy="470" rx="100" ry="70" fill="#E3F2FD"/>`,
   `<path d="M 200 350 L 130 370 L 200 390 Z" fill="#FFCC80"/>`]
);
makeScene('bugs-06','Owl on Branch','bugs',
  [star(150,120,20,9), star(650,100,18,8), circle(700,200,25),
   ellipse(400,400,160,190),
   circle(340,320,65), circle(460,320,65),
   circle(340,320,40), circle(460,320,40),
   circle(340,320,18), circle(460,320,18),
   circle(345,314,6), circle(465,314,6),
   pth('M 385 370 L 400 405 L 415 370 Z'),
   pth('M 260 260 L 220 170 L 320 240 Z'),
   pth('M 540 260 L 580 170 L 480 240 Z'),
   ellipse(400,470,100,110),
   pth('M 320 580 L 280 660 M 320 580 L 320 660 M 320 580 L 360 660'),
   pth('M 480 580 L 440 660 M 480 580 L 480 660 M 480 580 L 520 660'),
   pth('M 100 680 Q 400 640 700 680 L 700 720 Q 400 740 100 720 Z')],
  [`<ellipse cx="400" cy="400" rx="160" ry="190" fill="#D7CCC8"/>`,
   `<circle cx="340" cy="320" r="65" fill="#FFF8E1"/>`,
   `<circle cx="460" cy="320" r="65" fill="#FFF8E1"/>`,
   `<path d="M 385 370 L 400 405 L 415 370 Z" fill="#FFCC80"/>`]
);
makeScene('bugs-07','Parrot','bugs',
  [cloud(180,130,60), sun(620,120,45),
   ellipse(420,420,140,180),
   circle(350,260,90),
   circle(325,245,14), circle(329,241,5),
   pth('M 260 270 Q 220 290 240 330 Q 270 320 290 290 Z'),
   pth('M 260 290 Q 230 300 245 320'),
   pth('M 350 340 Q 400 380 450 340 Q 430 420 400 460 Q 370 420 350 340 Z'),
   pth('M 560 450 Q 640 480 660 560 Q 620 580 560 540'),
   pth('M 370 590 L 350 700 M 370 590 L 390 700 M 350 700 L 320 720 M 350 700 L 380 720'),
   pth('M 450 590 L 430 700 M 450 590 L 470 700 M 430 700 L 400 720 M 430 700 L 460 720'),
   pth('M 100 700 L 700 700'),
   pth('M 150 700 L 150 500 L 200 500 L 200 700')],
  [`<ellipse cx="420" cy="420" rx="140" ry="180" fill="#A5D6A7"/>`,
   `<circle cx="350" cy="260" r="90" fill="#EF9A9A"/>`,
   `<path d="M 350 340 Q 400 380 450 340 Q 430 420 400 460 Q 370 420 350 340 Z" fill="#FFF59D"/>`]
);
makeScene('bugs-08','Dragonfly','bugs',
  [cloud(180,120,60), sun(620,120,50),
   ellipse(400,420,40,160),
   circle(400,260,45),
   circle(385,250,10), circle(415,250,10),
   circle(388,247,4), circle(418,247,4),
   pth('M 385 280 Q 400 295 415 280'),
   ellipse(280,340,120,50), ellipse(520,340,120,50),
   ellipse(290,440,110,45), ellipse(510,440,110,45),
   line(400,300,280,340), line(400,300,520,340),
   line(400,380,290,440), line(400,380,510,440),
   flower(180,620,35,18), flower(620,640,30,15),
   grass(720)],
  [`<ellipse cx="400" cy="420" rx="40" ry="160" fill="#80DEEA"/>`,
   `<circle cx="400" cy="260" r="45" fill="#4DD0E1"/>`,
   `<ellipse cx="280" cy="340" rx="120" ry="50" fill="#E1F5FE" opacity="0.7"/>`,
   `<ellipse cx="520" cy="340" rx="120" ry="50" fill="#E1F5FE" opacity="0.7"/>`]
);
makeScene('bugs-09','Swan','bugs',
  [cloud(180,130,60), sun(620,120,45),
   pth('M 500 520 Q 600 500 640 420 Q 660 360 620 320 Q 580 300 560 340 Q 540 380 560 420 Q 520 380 480 380 Q 380 380 320 440 Q 260 500 300 560 Q 360 600 460 580 Q 520 560 500 520 Z'),
   circle(620,300,40),
   circle(630,290,8), circle(633,287,3),
   pth('M 655 305 L 700 320 L 655 325 Z'),
   pth('M 120 640 Q 250 600 400 640 Q 550 600 700 640 L 700 760 L 120 760 Z'),
   pth('M 200 700 Q 220 680 240 700'), pth('M 500 720 Q 520 700 540 720')],
  [`<path d="M 500 520 Q 600 500 640 420 Q 660 360 620 320 Q 580 300 560 340 Q 540 380 560 420 Q 520 380 480 380 Q 380 380 320 440 Q 260 500 300 560 Q 360 600 460 580 Q 520 560 500 520 Z" fill="#F5F5F5"/>`,
   `<path d="M 120 640 Q 250 600 400 640 Q 550 600 700 640 L 700 760 L 120 760 Z" fill="#B3E5FC" opacity="0.5"/>`]
);
makeScene('bugs-10','Hummingbird and Flower','bugs',
  [sun(150,120,45), cloud(600,100,60),
   flower(450,520,70,35), pth('M 450 555 L 450 740'),
   pth('M 450 620 Q 390 590 360 630 Q 400 660 450 640'),
   ellipse(300,350,80,55),
   circle(230,330,45),
   pth('M 185 330 L 130 340 L 185 350 Z'),
   circle(240,320,8), circle(242,318,3),
   pth('M 360 330 L 440 280 L 420 340 Z'),
   pth('M 330 390 L 360 450 L 300 420 Z'),
   pth('M 100 740 Q 250 700 400 740 Q 550 700 700 740')],
  [`<ellipse cx="300" cy="350" rx="80" ry="55" fill="#A5D6A7"/>`,
   `<circle cx="230" cy="330" r="45" fill="#81C784"/>`,
   `<path d="M 360 330 L 440 280 L 420 340 Z" fill="#CE93D8"/>`]
);

// FOOD & SWEETS (5) food-01..05
makeScene('food-01','Cupcake','food',
  [pth('M 250 450 L 300 650 L 500 650 L 550 450 Z'),
   ...Array.from({length:8},(_,i)=>line(275+i*30,450,305+i*30,650)).join('\n'),
   pth('M 230 450 Q 230 350 320 330 Q 350 280 400 280 Q 450 280 480 330 Q 570 350 570 450 Q 400 480 230 450 Z'),
   circle(400,280,35),
   circle(400,280,15),
   pth('M 430 250 Q 450 230 440 210'),
   star(180,200,20,9), star(620,180,18,8), star(120,500,15,7)],
  [`<path d="M 250 450 L 300 650 L 500 650 L 550 450 Z" fill="#FFCCBC"/>`,
   `<path d="M 230 450 Q 230 350 320 330 Q 350 280 400 280 Q 450 280 480 330 Q 570 350 570 450 Q 400 480 230 450 Z" fill="#F8BBD0"/>`,
   `<circle cx="400" cy="280" r="35" fill="#EF5350"/>`]
);
makeScene('food-02','Ice Cream Cone','food',
  [pth('M 300 350 L 400 700 L 500 350 Z'),
   ...Array.from({length:10},(_,i)=>line(310+i*20,350,340+i*12,650)).join('\n'),
   ...Array.from({length:8},(_,i)=>line(300+i*25,380+i*30,500-i*10,380+i*30)).join('\n'),
   circle(350,300,80), circle(450,300,80), circle(400,240,85),
   ...cuteFace(400,250,70),
   star(180,180,20,9), star(620,200,18,8)],
  [`<path d="M 300 350 L 400 700 L 500 350 Z" fill="#FFE0B2"/>`,
   `<circle cx="350" cy="300" r="80" fill="#F8BBD0"/>`,
   `<circle cx="450" cy="300" r="80" fill="#B3E5FC"/>`,
   `<circle cx="400" cy="240" r="85" fill="#FFF59D"/>`]
);
makeScene('food-03','Birthday Cake','food',
  [ellipse(400,580,220,60),
   rect(180,420,440,160,0),
   ellipse(400,420,220,60),
   rect(240,300,320,120,0),
   ellipse(400,300,160,50),
   ellipse(400,580,220,60),
   ...[300,400,500].map(x=>[rect(x-10,220,20,80,5), pth(`M ${x} 220 Q ${x-15} 190 ${x} 170 Q ${x+15} 190 ${x} 220`)].join('\n')).join('\n'),
   ...[250,350,450,550].map((x,i)=>circle(x,500-i*10,15)).join('\n'),
   star(150,150,20,9), star(650,150,18,8)],
  [`<ellipse cx="400" cy="580" rx="220" ry="60" fill="#FFE0B2"/>`,
   `<rect x="180" y="420" width="440" height="160" fill="#F8BBD0"/>`,
   `<ellipse cx="400" cy="420" rx="220" ry="60" fill="#FFCDD2"/>`,
   `<rect x="240" y="300" width="320" height="120" fill="#B3E5FC"/>`,
   `<ellipse cx="400" cy="300" rx="160" ry="50" fill="#BBDEFB"/>`]
);
makeScene('food-04','Donut','food',
  [circle(400,400,200),
   circle(400,400,80),
   ...Array.from({length:20},(_,i)=>{const a=Math.random()*Math.PI*2; const r=120+Math.random()*50; return rect(400+Math.cos(a)*r-10,400+Math.sin(a)*r-5,20,10,4);}).join('\n'),
   pth('M 220 340 Q 300 280 400 300 Q 500 280 580 340'),
   star(150,150,20,9), star(650,180,18,8)],
  [`<circle cx="400" cy="400" r="200" fill="#D7CCC8"/>`,
   `<circle cx="400" cy="400" r="80" fill="#FFF9F5"/>`,
   `<path d="M 200 400 Q 200 200 400 200 Q 600 200 600 400 Q 560 340 500 360 Q 440 320 400 340 Q 360 320 300 360 Q 240 340 200 400 Z" fill="#F8BBD0"/>`]
);
makeScene('food-05','Fruit Basket','food',
  [pth('M 150 450 L 220 650 L 580 650 L 650 450 Z'),
   pth('M 130 450 Q 400 500 670 450 Q 400 420 130 450 Z'),
   line(200,450,260,650), line(300,460,340,650), line(400,465,400,650), line(500,460,460,650), line(600,450,540,650),
   ...apple(300,360,70),
   ...orange(460,370,65),
   pth('M 380 300 Q 360 250 380 200 Q 400 250 420 200 Q 440 250 420 300'),
   circle(560,340,50),
   pth('M 560 290 Q 570 270 590 280'),
   star(150,150,20,9), star(650,180,18,8)],
  [`<path d="M 150 450 L 220 650 L 580 650 L 650 450 Z" fill="#D7CCC8"/>`,
   `<circle cx="300" cy="360" r="70" fill="#EF9A9A"/>`,
   `<circle cx="460" cy="370" r="65" fill="#FFE0B2"/>`,
   `<circle cx="560" cy="340" r="50" fill="#CE93D8"/>`]
);

// SPACE & ADVENTURE (5) space-01..05
makeScene('space-01','Astronaut','space',
  [star(100,120,20,9), star(680,100,18,8), star(150,650,15,7), star(650,600,22,10), star(300,100,12,5),
   circle(400,280,110),
   circle(400,280,80),
   ...cuteFace(400,280,70),
   rect(300,380,200,220,30),
   rect(330,420,60,60,10), rect(410,420,60,60,10),
   rect(270,400,40,120,15), rect(490,400,40,120,15),
   circle(290,540,25), circle(510,540,25),
   rect(330,600,55,100,15), rect(415,600,55,100,15),
   rect(320,700,80,35,10), rect(400,700,80,35,10),
   rect(360,360,80,30,10)],
  [`<circle cx="400" cy="280" r="110" fill="#E0E0E0"/>`,
   `<circle cx="400" cy="280" r="80" fill="#B3E5FC"/>`,
   `<rect x="300" y="380" width="200" height="220" rx="30" fill="#E0E0E0"/>`]
);
makeScene('space-02','Planets and Stars','space',
  [circle(400,400,120),
   pth('M 260 400 Q 400 340 540 400 Q 400 460 260 400'),
   ellipse(400,400,200,50),
   circle(180,200,60), pth('M 130 200 Q 180 170 230 200'),
   circle(620,580,80),
   circle(580,560,15), circle(640,620,20),
   star(120,500,30,14), star(680,200,25,12), star(600,100,18,8),
   star(200,650,20,9), star(500,150,15,7),
   circle(300,600,10), circle(700,450,8), circle(100,350,12)],
  [`<circle cx="400" cy="400" r="120" fill="#FFCC80"/>`,
   `<ellipse cx="400" cy="400" rx="200" ry="50" fill="none" stroke="#D7CCC8"/>`,
   `<circle cx="180" cy="200" r="60" fill="#B3E5FC"/>`,
   `<circle cx="620" cy="580" r="80" fill="#CE93D8"/>`]
);
makeScene('space-03','Alien Friend','space',
  [star(120,120,20,9), star(680,100,18,8), star(150,600,15,7),
   ellipse(400,320,140,160),
   ellipse(340,300,40,55), ellipse(460,300,40,55),
   circle(345,305,18), circle(465,305,18),
   circle(350,300,7), circle(470,300,7),
   pth('M 370 380 Q 400 400 430 380'),
   line(340,170,300,100), line(460,170,500,100),
   circle(300,95,20), circle(500,95,20),
   ellipse(400,540,120,140),
   pth('M 300 500 Q 240 540 240 600'),
   pth('M 500 500 Q 560 540 560 600'),
   pth('M 340 660 L 320 740 L 370 740'),
   pth('M 460 660 L 480 740 L 430 740')],
  [`<ellipse cx="400" cy="320" rx="140" ry="160" fill="#C5E1A5"/>`,
   `<ellipse cx="400" cy="540" rx="120" ry="140" fill="#C5E1A5"/>`,
   `<circle cx="300" cy="95" r="20" fill="#A5D6A7"/>`,
   `<circle cx="500" cy="95" r="20" fill="#A5D6A7"/>`]
);
makeScene('space-04','Treasure Map','space',
  [pth('M 100 150 Q 120 120 400 130 Q 680 120 700 150 L 700 650 Q 680 680 400 670 Q 120 680 100 650 Z'),
   pth('M 150 200 L 650 200 M 150 620 L 650 620'),
   pth('M 200 550 Q 250 500 300 520 Q 350 450 400 480 Q 450 400 500 420 Q 550 350 600 300'),
   pth('M 580 280 L 600 300 L 620 280 M 600 300 L 600 260'),
   circle(250,350,30), pth('M 235 350 L 265 350 M 250 335 L 250 365'),
   pth('M 500 550 L 540 500 L 580 550 Z'),
   rect(520,550,40,50,0),
   star(180,280,25,11),
   pth('M 150 500 Q 180 480 200 500 Q 180 520 150 500 Z'),
   circle(650,500,40), circle(650,500,25), circle(650,500,10)],
  [`<path d="M 100 150 Q 120 120 400 130 Q 680 120 700 150 L 700 650 Q 680 680 400 670 Q 120 680 100 650 Z" fill="#FFF8E1"/>`]
);
makeScene('space-05','Pirate Ship','space',
  [cloud(150,120,60), sun(650,100,45),
   pth('M 150 500 L 250 640 L 600 640 L 700 500 Z'),
   rect(390,200,20,300,5),
   pth('M 410 220 L 410 480 L 620 480 Z'),
   pth('M 390 240 L 390 460 L 220 460 Z'),
   rect(250,500,60,60,5), circle(280,530,15),
   pth('M 400 150 L 430 200 L 370 200 Z'),
   star(400,175,15,7),
   pth('M 80 680 Q 200 650 350 680 Q 500 650 650 680 Q 720 660 760 680'),
   pth('M 80 720 Q 200 690 350 720 Q 500 690 650 720 Q 720 700 760 720'),
   circle(150,550,10), circle(650,560,10)],
  [`<path d="M 150 500 L 250 640 L 600 640 L 700 500 Z" fill="#BCAAA4"/>`,
   `<path d="M 410 220 L 410 480 L 620 480 Z" fill="#F5F5F5"/>`,
   `<path d="M 390 240 L 390 460 L 220 460 Z" fill="#F5F5F5"/>`]
);


// ---- Output ----
const manifest = [];
for (const sc of scenes) {
  const outlineSvg = svgWrap(sc.outline);
  const refSvg = svgWrapColored(sc.outline, sc.fills.join('\n'));
  const outName = `${sc.id}.svg`;
  const refName = `${sc.id}.svg`;
  fs.writeFileSync(path.join(outDir, outName), outlineSvg);
  fs.writeFileSync(path.join(refDir, refName), refSvg);
  manifest.push({id: sc.id, name: sc.name, category: sc.cat, file: `/illustrations/${outName}`, reference: `/illustrations/references/${refName}`});
}
fs.writeFileSync(path.resolve('src/data/manifest.json'), JSON.stringify(manifest, null, 2));
console.log('Generated', manifest.length, 'illustrations');
console.log('Categories:', manifest.reduce((a,m)=>{a[m.category]=(a[m.category]||0)+1; return a;},{}));
