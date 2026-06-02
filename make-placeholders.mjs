import sharp from "sharp";

const W = 900, H = 675;
const cards = [
  { bg1: "#1d212b", bg2: "#0f1115", accent: "#ff3019", n: 1 },
  { bg1: "#1b2620", bg2: "#0f1115", accent: "#03ac51", n: 2 },
  { bg1: "#26221b", bg2: "#0f1115", accent: "#ffd21f", n: 3 },
];

for (const c of cards) {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${c.bg1}"/><stop offset="1" stop-color="${c.bg2}"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <g opacity="0.06" fill="#ffffff">
    ${Array.from({ length: 9 }, (_, i) =>
      Array.from({ length: 7 }, (_, j) =>
        (i + j) % 2 ? `<rect x="${i * 100}" y="${j * 100}" width="100" height="100"/>` : ""
      ).join("")).join("")}
  </g>
  <!-- simple taxi -->
  <g transform="translate(${W / 2 - 150} ${H / 2 - 95})">
    <rect x="20" y="70" width="260" height="70" rx="14" fill="${c.accent}"/>
    <path d="M70 70 L100 30 L210 30 L245 70 Z" fill="${c.accent}" opacity="0.85"/>
    <rect x="112" y="38" width="80" height="28" rx="5" fill="${c.bg2}" opacity="0.6"/>
    <rect x="120" y="14" width="64" height="20" rx="4" fill="#ffd21f"/>
    <circle cx="78" cy="146" r="26" fill="#0f1115" stroke="#3a3f4d" stroke-width="6"/>
    <circle cx="222" cy="146" r="26" fill="#0f1115" stroke="#3a3f4d" stroke-width="6"/>
  </g>
  <text x="${W / 2}" y="${H - 110}" text-anchor="middle"
        font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="800"
        fill="#f4f5f7">SEI PRONTO TAXI</text>
  <text x="${W / 2}" y="${H - 64}" text-anchor="middle"
        font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="600"
        fill="#aeb4c2">Replace images/taxi-${c.n}.jpg with your photo</text>
</svg>`;
  await sharp(Buffer.from(svg)).jpeg({ quality: 82 }).toFile(`./images/taxi-${c.n}.jpg`);
  console.log(`images/taxi-${c.n}.jpg`);
}
