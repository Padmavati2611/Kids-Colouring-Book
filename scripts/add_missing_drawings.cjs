const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', 'public', 'illustrations');
const refDir = path.join(outDir, 'references');
fs.mkdirSync(refDir, { recursive: true });

const W = 1000, H = 1000;
const bg = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<rect width="100%" height="100%" fill="white"/>
${inner}
</svg>`;

const s = (extra='') => `fill="white" stroke="#1f1f1f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" ${extra}`;
const sThin = (extra='') => `fill="white" stroke="#1f1f1f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" ${extra}`;
const sFill = (fill, extra='') => `fill="${fill}" stroke="#1f1f1f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" ${extra}`;

function write(id, name, outline, reference) {
  fs.writeFileSync(path.join(outDir, `${id}.svg`), outline.trim());
  fs.writeFileSync(path.join(refDir, `${id}.svg`), reference.trim());
  console.log('wrote', id, name);
}

// nature-11 Roses
{
  const outline = bg(`
  <g ${s()}>
    <rect x="70" y="760" width="860" height="120" rx="20"/>
    <path d="M500 760 L500 420"/>
    <path d="M500 560 C430 520 380 540 340 500 C390 470 450 490 500 520"/>
    <path d="M500 600 C570 560 630 580 660 540 C610 510 550 530 500 560"/>
    <path d="M350 760 L350 470"/>
    <path d="M350 590 C300 560 260 570 230 540 C270 520 320 530 350 560"/>
    <path d="M650 760 L650 470"/>
    <path d="M650 590 C700 560 740 570 770 540 C730 520 680 530 650 560"/>
    <!-- rose 1 center -->
    <circle cx="500" cy="330" r="95"/>
    <path d="M455 330 C470 300 500 285 530 300 C560 320 560 360 530 380 C500 395 465 380 455 355"/>
    <path d="M480 330 C490 315 510 310 525 320 C540 335 535 355 520 365 C500 375 480 365 475 345"/>
    <circle cx="505" cy="335" r="18"/>
    <path d="M430 390 C450 360 470 350 500 355 C530 350 555 365 570 390 C540 410 510 420 500 420 C480 420 450 410 430 390 Z"/>
    <!-- rose 2 left -->
    <circle cx="350" cy="390" r="75"/>
    <path d="M315 390 C325 365 350 355 375 365 C400 380 400 410 375 425 C350 438 320 425 315 405"/>
    <path d="M335 390 C342 378 358 374 370 382 C382 392 378 408 365 415 C350 422 335 415 332 400"/>
    <circle cx="352" cy="392" r="14"/>
    <path d="M295 438 C312 414 332 405 350 408 C372 405 392 418 405 438 C382 454 360 462 350 462 C335 462 312 452 295 438 Z"/>
    <!-- rose 3 right -->
    <circle cx="650" cy="390" r="75"/>
    <path d="M615 390 C625 365 650 355 675 365 C700 380 700 410 675 425 C650 438 620 425 615 405"/>
    <path d="M635 390 C642 378 658 374 670 382 C682 392 678 408 665 415 C650 422 635 415 632 400"/>
    <circle cx="652" cy="392" r="14"/>
    <path d="M595 438 C612 414 632 405 650 408 C672 405 692 418 705 438 C682 454 660 462 650 462 C635 462 612 452 595 438 Z"/>
    <!-- leaves around -->
    <path d="M250 660 C280 620 330 610 360 630 C330 660 290 680 250 660 Z"/>
    <path d="M750 660 C720 620 670 610 640 630 C670 660 710 680 750 660 Z"/>
    <path d="M430 700 C460 660 500 655 530 675 C500 705 460 720 430 700 Z"/>
    <path d="M570 700 C540 660 500 655 470 675 C500 705 540 720 570 700 Z"/>
    <circle cx="150" cy="170" r="50"/>
    <path d="M820 120 L840 170 L895 170 L850 205 L867 260 L820 225 L773 260 L790 205 L745 170 L800 170 Z"/>
  </g>
  <text x="500" y="945" font-family="Arial, sans-serif" font-size="34" text-anchor="middle" fill="#333">Beautiful Roses</text>
  `);
  const reference = bg(`
  <defs><linearGradient id="sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#dff3ff"/><stop offset="100%" stop-color="#fff7fb"/></linearGradient></defs>
  <rect width="100%" height="100%" fill="url(#sky)"/>
  <g ${s()}>
    <rect x="70" y="760" width="860" height="120" rx="20" fill="#c98b5d"/>
    <path d="M500 760 L500 420" fill="none"/>
    <path d="M500 560 C430 520 380 540 340 500 C390 470 450 490 500 520" fill="#66bb6a"/>
    <path d="M500 600 C570 560 630 580 660 540 C610 510 550 530 500 560" fill="#66bb6a"/>
    <path d="M350 760 L350 470" fill="none"/>
    <path d="M350 590 C300 560 260 570 230 540 C270 520 320 530 350 560" fill="#7ed081"/>
    <path d="M650 760 L650 470" fill="none"/>
    <path d="M650 590 C700 560 740 570 770 540 C730 520 680 530 650 560" fill="#7ed081"/>
    <circle cx="500" cy="330" r="95" fill="#ff6f91"/>
    <path d="M455 330 C470 300 500 285 530 300 C560 320 560 360 530 380 C500 395 465 380 455 355" fill="#ff8fb0"/>
    <path d="M480 330 C490 315 510 310 525 320 C540 335 535 355 520 365 C500 375 480 365 475 345" fill="#ffb3c7"/>
    <circle cx="505" cy="335" r="18" fill="#ff5f85"/>
    <path d="M430 390 C450 360 470 350 500 355 C530 350 555 365 570 390 C540 410 510 420 500 420 C480 420 450 410 430 390 Z" fill="#5fb86a"/>
    <circle cx="350" cy="390" r="75" fill="#ff7fa2"/>
    <path d="M315 390 C325 365 350 355 375 365 C400 380 400 410 375 425 C350 438 320 425 315 405" fill="#ffa1bc"/>
    <path d="M335 390 C342 378 358 374 370 382 C382 392 378 408 365 415 C350 422 335 415 332 400" fill="#ffc0d3"/>
    <circle cx="352" cy="392" r="14" fill="#ff6f91"/>
    <path d="M295 438 C312 414 332 405 350 408 C372 405 392 418 405 438 C382 454 360 462 350 462 C335 462 312 452 295 438 Z" fill="#5fb86a"/>
    <circle cx="650" cy="390" r="75" fill="#ff7fa2"/>
    <path d="M615 390 C625 365 650 355 675 365 C700 380 700 410 675 425 C650 438 620 425 615 405" fill="#ffa1bc"/>
    <path d="M635 390 C642 378 658 374 670 382 C682 392 678 408 665 415 C650 422 635 415 632 400" fill="#ffc0d3"/>
    <circle cx="652" cy="392" r="14" fill="#ff6f91"/>
    <path d="M595 438 C612 414 632 405 650 408 C672 405 692 418 705 438 C682 454 660 462 650 462 C635 462 612 452 595 438 Z" fill="#5fb86a"/>
    <path d="M250 660 C280 620 330 610 360 630 C330 660 290 680 250 660 Z" fill="#7ed081"/>
    <path d="M750 660 C720 620 670 610 640 630 C670 660 710 680 750 660 Z" fill="#7ed081"/>
    <path d="M430 700 C460 660 500 655 530 675 C500 705 460 720 430 700 Z" fill="#66bb6a"/>
    <path d="M570 700 C540 660 500 655 470 675 C500 705 540 720 570 700 Z" fill="#66bb6a"/>
    <circle cx="150" cy="170" r="50" fill="#ffd86b"/>
    <path d="M820 120 L840 170 L895 170 L850 205 L867 260 L820 225 L773 260 L790 205 L745 170 L800 170 Z" fill="#fff08a"/>
  </g>
  <text x="500" y="945" font-family="Arial, sans-serif" font-size="34" text-anchor="middle" fill="#6b4a6e">Beautiful Roses</text>
  `);
  write('nature-11', 'Beautiful Roses', outline, reference);
}
