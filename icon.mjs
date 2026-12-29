import sharp from 'sharp';
const line=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`,fill=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><radialGradient id="g" cx=".35" cy=".25" r="1"><stop offset="0" stop-color="#ffdc6a"/><stop offset="1" stop-color="#f9b624"/></radialGradient></defs><rect width="512" height="512" fill="url(#g)"/><g transform="translate(64 34) scale(1.48)">${
line('M104 256V286M104 286L88 292M104 286L122 292M150 256V286M150 286L134 292M150 286L168 292','#f58b2e',8)}${
fill('M30 172C10 152 0 126 10 114C34 136 62 142 92 138C112 130 122 110 118 84C110 36 150 10 186 22C218 32 222 68 208 94C196 116 200 138 214 168C234 224 190 268 126 268C66 268 34 224 30 172Z','#fff6e4')}${
line('M148 22C142 8 132 6 124 12M160 18C160 4 170 0 178 8','#c9925c',6)}${
fill('M204 56C224 52 250 62 252 76C240 92 216 94 200 88Z','#f58b2e')}${line('M210 76Q230 80 246 75','#a94f16',4)}
<circle cx="174" cy="86" r="14" fill="#f58a78"/><circle cx="180" cy="58" r="8" fill="#1c1720"/><circle cx="182.500" cy="55.500" r="2" fill="#fff"/>${
fill('M66 178C90 154 150 160 162 188C152 226 100 244 78 220C64 206 60 190 66 178Z','#f3cf9f')}${line('M92 184Q102 198 96 212M114 180Q126 196 118 216M136 182Q146 194 138 208','#c9925c',5)}${
fill('M116 110C146 126 182 126 204 108C212 116 212 126 208 132C180 146 146 146 116 134C110 126 110 116 116 110Z','#3b7cc4')}${line('M132 121V139M156 125V143M182 121V139','#fdeed2',6)}</g></svg>`;
for(const n of[180,512])await sharp(Buffer.from(svg)).resize(n,n).png().toFile(`public/icon-${n}.png`);
