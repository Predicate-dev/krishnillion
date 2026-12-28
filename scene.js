// The Govardhan painting, drawn as SVG.
// setScene(points, day, sticks) lifts the hill, raises sticks and brings villagers in.
// setStorm(0 to 1) drives rain, darkness, lightning and the flood.
// climb(points, total, tick) is the reward: Krishna grows, the view pulls back, and the hill passes one sky after another.
// Each answer also brings a crowd in under the hill, and a rarer answer brings a bigger one: see CROWD.
{
let sd = 7; const R = () => (sd = sd * 16807 % 2147483647) / 2147483647, r = (a, b) => a + R() * (b - a);
const HALF = 235, BASE = 292;
// mound: rows of rounded Pahari-style rocks, back to front, in the sandstone colours of the real Govardhan with scrub growing between them
let rocks = "";
const stones = ["#b98d5f", "#a5784b", "#8e6640", "#c9a377", "#9b8468", "#7f6146"];
const scrub = (x, y, c) => `<path transform="translate(${x} ${y})" d="M-13 5Q-15-4-8-5Q-6-12 0-9Q6-13 9-5Q15-4 13 5z" fill="${c}"/>`;
const tree = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2 0Q0-14-1-24h3Q2-12 3 0z" fill="#4a3423"/><ellipse cy="-34" rx="15" ry="18" fill="${c}"/>${[[-7,-38],[0,-46],[7,-38],[-4,-29],[5,-28],[0,-37]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#9ccf6a"/>`).join("")}</g>`;
for (let row = 0; row < 6; row++) {
  const w = HALF * Math.sqrt((row + 1) / 6), y = BASE - 132 + row * 25, n = Math.ceil(w / 21);
  for (let i = 0; i <= n; i++) {
    const x = 600 - w + 2 * w * i / n + r(-6, 6), k = Math.abs(x - 600) / HALF, yy = y + k * k * 34 + r(-5, 5), W = r(20, 32), H = r(26, 40);
    if (R() < (row < 2 ? .55 : .32) && row < 5) rocks += tree(x.toFixed(), (yy - H * .55).toFixed(), r(.6, .95).toFixed(2), R() < .5 ? "#2f7a4d" : "#1f5f4a");
    const c = stones[Math.floor(R() * 6)];
    rocks += `<g transform="translate(${x.toFixed(1)} ${yy.toFixed(1)})"><path d="M${-W} 34Q${-W - 3} ${-H * .5} ${-W * .3} ${-H}Q${W * .6} ${-H * 1.05} ${W} ${-H * .2}Q${W + 4} 10 ${W} 34z" fill="${c}" stroke="#4d3521" stroke-width="1.5"/><path d="M${-W * .62} 10Q${-W * .6} ${-H * .45} ${-W * .1} ${-H * .72}" fill="none" stroke="#ecd6b4" stroke-width="2.5" stroke-linecap="round" opacity=".55"/><path d="M${W * .15} ${-H * .5}l${W * .22} ${H * .3}l${-W * .08} ${H * .3}" fill="none" stroke="#4d3521" stroke-width="1.2" stroke-linecap="round" opacity=".5"/></g>`;
    if (R() < .3) rocks += scrub((x + r(-14, 14)).toFixed(), (yy + r(0, 10)).toFixed(), ["#5f7d3a", "#7d8f45", "#3f6b3c"][Math.floor(R() * 3)]);
  }
}
// broken rock underside: the rocks are clipped to it, with a darker layer hanging just below
const edge = (dy, amp) => { let d = `M${600 - HALF + 6} 0V${BASE - 30}`; for (let i = 0; i <= 18; i++) { const x = 600 - HALF + 4 + i * (2 * HALF - 8) / 18, k = Math.abs(x - 600) / HALF; d += `L${x.toFixed()} ${(BASE + dy - k ** 4 * 22 + (i % 2 ? amp : -amp) * r(.4, 1)).toFixed()}`; } return d + `L${600 + HALF - 6} ${BASE - 30}V0z`; };
const lip = edge(-8, 5), under = edge(6, 7);
const stickX = [430, 474, 520, 676, 722, 768, 560];
const cow = (x, s, f, c = "#fff6df") => `<g transform="translate(${x} 402) scale(${s * f} ${s})"><path d="M-30-14V0M-22-14V0M16-14V0M24-14V0" stroke="${c}" stroke-width="6"/><path d="M-36-34Q-34-44-20-42Q0-38 14-43Q28-46 31-30Q32-12 20-11H-26Q-38-14-36-34z" fill="${c}"/><path d="M22-40Q32-60 44-58L55-47Q54-40 46-42L34-28z" fill="${c}"/><path d="M42-57Q38-68 45-73M47-57Q50-67 56-69" fill="none" stroke="#6d1746" stroke-width="3" stroke-linecap="round"/><path d="M40-54l-11-1q3 7 11 5z" fill="#e58fae"/><ellipse cx="45" cy="-51" rx="2.4" ry="1.7" fill="#2a1230"/><path d="M27-38Q34-28 40-34" fill="none" stroke="#c8346f" stroke-width="4"/><path d="M-36-34Q-45-24-41-8" fill="none" stroke="${c}" stroke-width="3"/><circle cx="-41" cy="-6" r="4" fill="#2a1230"/><path d="M-20-41Q-6-22 10-41z" fill="#c8346f"/><circle cx="-5" cy="-36" r="2" fill="#f6b91c"/></g>`;
const boy = (x, i) => { const c = ["#c8346f", "#12404a", "#2f7a4d", "#fff6df"][i % 4], t = ["#fff6df", "#c8346f", "#e2719c", "#12404a"][i % 4], f = x < 600 ? 1 : -1;
  return `<g transform="translate(${x - 12 * f} 404) scale(${f} 1)"><path d="M-5-26L-7 0M4-26L6 0" stroke="#8a4b34" stroke-width="5"/><path d="M-9-36H8L10-12Q0-8-11-12z" fill="${c}"/><path d="M-7-56H6L8-34H-9z" fill="#a35c3e"/><path d="M-6-54L7-36" stroke="${t}" stroke-width="4"/><circle cx="1" cy="-65" r="8" fill="#a35c3e"/><path d="M-8-66Q-8-77 2-76Q11-75 9-68Q0-71-8-66z" fill="${t}"/><circle cx="4" cy="-65" r="1.3" fill="#2a1230"/><path d="M4-52L12-66" stroke="#a35c3e" stroke-width="4.5" stroke-linecap="round"/></g>`; };
// Krishna: origin at His feet, little finger of the left hand at (31, -REACH). He scales up with the hill, so He always touches it.
const GROUND = 407, SIT = 45, REACH = GROUND - (BASE + 7 - SIT);
const B = "#4d89d8", D = "#23508f", G = "#f6b91c", O = "#8a4b10";
const limb = (d, w) => `<path d="${d}" stroke="${D}" stroke-width="${w + 1.6}"/><path d="${d}" stroke="${B}" stroke-width="${w}"/>`;
const flowers = (pts, r) => pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${["#fff6df", "#c8346f", "#fff6df", "#2f7a4d"][i % 4]}"/>`).join("");
const loop = (w, top, h, n) => Array.from({ length: n }, (_, i) => { const a = Math.PI * i / (n - 1), y = Math.sin(a); return [(-Math.cos(a) * w * (.55 + .45 * Math.sqrt(y))).toFixed(1), (top + h * y).toFixed(1)]; });
const krishna = `<g id="krishna"><g stroke-linecap="round" stroke-linejoin="round" fill="none">
<circle cx="-1" cy="-107" r="21" fill="#fff6df" opacity=".85"/><circle cx="-1" cy="-107" r="21" stroke="#e08a12" stroke-width="1"/>
<path d="M-11-88Q-30-70-26-42Q-32-36-27-26M12-86Q30-64 25-40Q31-32 25-24" stroke="#c8346f" stroke-width="5"/>
<path d="M-10-110Q-13-94-9-88Q-1-84 8-88Q12-96 9-110z" fill="#1c1430"/>
${limb("M9-7L-7-3", 5)}${limb("M-3-10L6-1.5L12-1", 5)}
<path d="M-10-62Q-15-40-9-12Q-6-7 1-9L4-24L6-10Q11-6 14-11Q17-40 11-62z" fill="#ffe066" stroke="${O}" stroke-width="1.2"/>
<path d="M0-60Q-5-34-4-10M4-60Q3-40 4-24M8-60Q12-38 11-10M-6-60Q-11-36-8-14" stroke="#d98d10" stroke-width="1"/>
<path d="M-9-13Q-4-8 1-10M6-11Q10-7 14-12" stroke="#c8346f" stroke-width="2.4"/>
${limb("M12-88L28-106L29-134", 6.4)}
<path d="M-14-90Q-8-95 0-94Q9-95 15-89Q13-76 10-70L11-61H-10L-9-70Q-13-78-14-90z" fill="${B}" stroke="${D}" stroke-width=".9"/>
<path d="M-4-97V-91Q0-88 4-91V-97z" fill="${B}"/>
<path d="M-11-64Q0-59 12-64L12-59Q0-54-11-59z" fill="#c8346f"/><path d="M-11-64Q0-59 12-64" stroke="${G}" stroke-width="2"/><path d="M1-59L-1-40L4-41L4-59z" fill="#c8346f"/>
<path d="M-19-69L13-55" stroke="${O}" stroke-width="3.4"/><path d="M-19-69L13-55" stroke="#e9c27a" stroke-width="2.2"/>
${limb("M-13-88L-24-73L-11-63", 6.2)}
<path d="M-20-82L-15-78M-17-71L-14-65M17-97L22-92M26-126H33M26-129.500H33" stroke="${G}" stroke-width="2.4"/>
<path d="M24-137Q24-143 29-143Q34-142 33-135Q30-131 26-132z" fill="${B}" stroke="${D}" stroke-width=".9"/><path d="M27-142V-136M30-142V-136" stroke="${D}" stroke-width=".7"/><path d="M32-140L31-${REACH - 1}" stroke="${D}" stroke-width="3.8"/><path d="M32-139L31-${REACH - 1}" stroke="${B}" stroke-width="2.6"/>
<path d="M-6-91Q0-82 7-91" stroke="${G}" stroke-width="1.8"/><circle cx=".5" cy="-85" r="1.9" fill="#c8346f" stroke="${G}" stroke-width=".8"/>
${flowers(loop(13, -91, 54, 45), 1.7)}
<path d="M-8.500-108Q-9-97-4-94Q0-91.500 4-94Q8.500-97 8-108Q7-115 0-115Q-8-115-8.500-108z" fill="${B}" stroke="${D}" stroke-width=".8"/>
<path d="M-6.200-105Q-3.600-107.200-1.300-104.600Q-3.800-103.200-6.200-105zM1.500-104.600Q3.800-107.200 6.300-105Q4-103.200 1.500-104.600z" fill="#fff"/><circle cx="-3.500" cy="-104.900" r="1.1" fill="#1c1430"/><circle cx="3.700" cy="-104.900" r="1.1" fill="#1c1430"/>
<path d="M-6.800-107.200Q-4-109.200-1.400-107.300M1.500-107.300Q4-109.200 6.900-107.200" stroke="#1c1430" stroke-width=".9"/><path d="M0-104Q-1-101 .6-100.700" stroke="${D}" stroke-width=".7"/><path d="M-2.700-98.300Q0-96.200 2.900-98.500" stroke="#a51f55" stroke-width="1.3"/>
<path d="M-1-111.500V-107.800Q0-106.600 1-107.800V-111.500" stroke="#fff6df" stroke-width=".8"/>
<circle cx="-9" cy="-100" r="2" stroke="${G}" stroke-width="1.3"/><circle cx="8.800" cy="-100" r="2" stroke="${G}" stroke-width="1.3"/>
<path d="M-9.500-110Q0-115.500 9.500-110L8.500-117Q4-116 3-122Q0-128-3-122Q-4-116-8.500-117z" fill="${G}" stroke="${O}" stroke-width=".9"/><circle cx="0" cy="-116" r="1.7" fill="#c8346f"/><circle cx="-5.500" cy="-113.500" r="1" fill="#fff6df"/><circle cx="5.500" cy="-113.500" r="1" fill="#fff6df"/>
<path d="M-2-121Q-6-133-13-137Q-15-128-9-122Q-6-119-2-121z" fill="#2f7a4d" stroke="#1f5f4a" stroke-width=".7"/><ellipse cx="-9.500" cy="-130" rx="2.900" ry="3.700" transform="rotate(-28 -9.500 -130)" fill="#e0a020"/><ellipse cx="-9.300" cy="-129.600" rx="1.700" ry="2.300" transform="rotate(-28 -9.300 -129.600)" fill="#173f8a"/>
</g></g>`;
// Villagers who come in for shelter. [kind, resting x, depth, day they arrive, colours]
const skin = ["#a35c3e", "#8a4b34", "#c07a52"];
const woman = (c, v, k, pot) => `<path d="M-8-44Q-13-20-12 0H11Q12-22 7-44z" fill="${c}"/><path d="M-11-6H11" stroke="${v}" stroke-width="3"/><path d="M-7-58Q0-62 7-58L8-40H-8z" fill="${v}"/><circle cy="-66" r="7.500" fill="${k}"/><path d="M-8-60Q-12-77 0-77Q11-77 8-62L10-38L5-40Q9-70 1-72Q-6-72-7-60z" fill="${v}"/><circle cx="2" cy="-66" r="1.1" fill="#2a1230"/><circle cx="1" cy="-70" r="1" fill="#c8346f"/><path d="M-5-54Q2-44 9-50" stroke="${k}" stroke-width="4" fill="none"/>${pot ? `<path d="M-7-80Q-9-92 0-92Q9-92 7-80Q0-76-7-80z" fill="#b8652f"/><path d="M-5-93H5" stroke="#7a3b1c" stroke-width="3"/>` : ""}`;
const elder = (c, v, k) => `<path d="M-9-40Q-12-14-9 0H8Q11-18 8-40z" fill="${c}"/><path d="M-9-60Q0-64 8-60L9-36H-10z" fill="${v}"/><circle cy="-68" r="7.500" fill="${k}"/><path d="M-6-65Q0-50 6-65Q0-61-6-65z" fill="#fff"/><path d="M-9-70Q-9-81 1-80Q11-79 9-70Q0-74-9-70z" fill="#fff6df"/><circle cx="3" cy="-69" r="1.100" fill="#2a1230"/><path d="M5-54L13-44" stroke="${k}" stroke-width="4"/><path d="M13-54V0" stroke="#7a3b1c" stroke-width="3"/>`;
const child = (c, k) => `<path d="M-4-14V0M4-14V0" stroke="${k}" stroke-width="4"/><path d="M-6-20H6L7-9H-7z" fill="${c}"/><path d="M-5-34H5L6-19H-6z" fill="${k}"/><circle cy="-41" r="7" fill="${k}"/><path d="M-7-41Q-8-50 0-49Q8-50 7-42Q0-46-7-41z" fill="#1c1430"/><circle cy="-51" r="2.500" fill="#1c1430"/><circle cx="2.500" cy="-40" r="1" fill="#2a1230"/><path d="M4-31L10-40" stroke="${k}" stroke-width="3.200"/>`;
const folk = [["w", 440, 0, 0, "#12404a", "#fff6df"], ["c", 708, 1, 0, "#c8346f"], ["e", 757, 0, 1, "#fff6df", "#c8346f"], ["w", 485, 0, 1, "#c8346f", "#f3e2b0", 1], ["c", 484, 1, 2, "#2f7a4d"], ["w", 711, 0, 2, "#2f7a4d", "#e2719c"], ["k", 540, 1, 2], ["w", 398, 0, 3, "#8d1f55", "#9ccf6a"], ["e", 664, 0, 3, "#e2719c", "#fff6df"], ["c", 758, 1, 3, "#12404a"], ["w", 796, 0, 4, "#c8346f", "#fff6df", 1], ["c", 440, 1, 4, "#c8346f"], ["w", 530, 0, 4, "#2f7a4d", "#fff6df"], ["e", 421, 0, 5, "#12404a", "#e2719c"], ["k", 672, 1, 5], ["w", 736, 0, 5, "#12404a", "#e2719c"], ["c", 398, 1, 5, "#12404a"], ["w", 780, 0, 6, "#8d1f55", "#fff6df", 1], ["w", 463, 0, 6, "#2f7a4d", "#e2719c"], ["c", 744, 1, 6, "#c8346f"], ["c", 462, 1, 6, "#8d1f55"]];
const person = ([t, x, front, day, c, v, pot], i) => { const f = x < 600 ? 1 : -1, k = skin[i % 3];
  const body = t === "w" ? woman(c, v, k, pot) : t === "e" ? elder(c, v, k) : t === "c" ? child(c, k) : cow(0, .5, 1, i % 2 ? "#fff6df" : "#e9c9a0").replace("translate(0 402)", "translate(0 0)");
  return `<g class="folk" data-day="${day}" style="--from:${f * -460}px"><g class="step"><g transform="translate(${x} ${front ? 409 : 396}) scale(${f * (front ? 1 : .94)} ${front ? 1 : .94})">${body}</g></g></g>`; };
// The crowd: up to 100 more people on a bank behind the others. How many run in for an answer worth this much:
const CROWD = { 0: 0, 10: 1, 15: 3, 30: 8, 60: 18, 85: 32, 100: 55 }, crowdOf = l => l.reduce((a, p) => a + (CROWD[p] || 0), 0);
const man = (c, v, k) => `<path d="M-8-38Q-10-14-8 0H8Q10-16 8-38z" fill="${c}"/><path d="M-8-60Q0-64 8-60L8-36H-8z" fill="${k}"/><path d="M-8-59L7-37" stroke="${v}" stroke-width="4"/><circle cy="-68" r="7.500" fill="${k}"/><path d="M-9-70Q-9-81 1-80Q11-79 9-70Q0-74-9-70z" fill="${v}"/><circle cx="3" cy="-69" r="1.100" fill="#2a1230"/><path d="M6-56L13-72" stroke="${k}" stroke-width="4" stroke-linecap="round"/>`;
const looks = [man("#fff6df", "#c8346f", skin[0]), woman("#c8346f", "#f6b91c", skin[1]), man("#12404a", "#fff6df", skin[2]), woman("#1b6478", "#e2719c", skin[0], 1), child("#f6b91c", skin[2]), elder("#fff6df", "#8d1f55", skin[1]), woman("#8d1f55", "#9ccf6a", skin[2]), man("#c8346f", "#f6b91c", skin[1]), woman("#f3e2b0", "#c8346f", skin[0]), child("#c8346f", skin[0]), man("#8d1f55", "#e2719c", skin[0]), woman("#12404a", "#fff6df", skin[1])];
const crowd = [[16, 359, .56], [19, 367, .63], [21, 375, .7], [22, 383, .77], [22, 391, .84]].flatMap(([n, y, k], row) => Array.from({ length: n }, (_, i) => ({ x: 392 + (i + .5) * 416 / n + r(-5, 5), y: y + r(-2, 2), k, row, look: Math.floor(R() * looks.length), rank: R() * 5 + (4 - row) * .8 })));
[...crowd].sort((a, b) => a.rank - b.rank).forEach((c, i) => c.rank = i);
const bank = `<path d="M340 400Q360 356 404 352H796Q840 356 860 400z" fill="#276a43"/>`;
// Rain: three sheets, near to far, each a tile that repeats across the whole screen and falls along its own slant
const drops = (n, len, w) => { let d = ""; for (let i = 0; i < n; i++) { const x = r(0, 300), y = r(0, 900); for (const a of [0, 300]) for (const b of [0, 900]) if ((!a || x < len / 3 + 4) && (!b || y > 900 - len - 4)) d += `M${(x + a).toFixed()} ${(y - b).toFixed()}l${(-len / 3).toFixed(1)} ${len}`; }
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="900"><path d="${d}" stroke="#b9dcdc" stroke-width="${w}" stroke-linecap="round" opacity=".5"/></svg>`)}")`; };
[[46, 24, 1.3], [30, 42, 2], [30, 64, 2.6]].forEach((a, i) => document.querySelectorAll(".rain")[i].style.backgroundImage = drops(...a));
const wave = (y, a, w) => { let d = `M-1800 ${y}`; for (let x = -1800; x < 3000; x += w) d += `q${w / 4} ${-a} ${w / 2} 0t${w / 2} 0`; return d + "V2400H-1800z"; };
const strike = i => `<g class="zap" style="animation-delay:${-(i * 1.05 % 3.5).toFixed(2)}s"><path d="M4 14L-12 46H1L-10 68L0 71L-16 98" stroke-width="3.2"/><path d="M1 46L15 58L10 72" stroke-width="2"/></g>`;
const storm = (x, y, s, i) => `<g transform="translate(${x} ${y}) scale(${s})">${strike(i)}</g>` + swirl(x, y, s);
const swirl = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-60 20Q-70-6-42-8Q-38-32-10-26Q8-42 28-24Q56-28 54 0Q74 10 58 22M-34 8Q-22-8-8 4Q-10 14-18 10M8 2Q22-12 34 2Q32 12 24 8" fill="#1d5663" stroke="#6fa9ae" stroke-width="2.5" stroke-linecap="round"/>`;
// How far a score carries the hill, and how far the view pulls back to keep it in sight
const height = p => 9.2 * p ** .98, zoom = lift => Math.min(1, 400 / (345 + lift));
// One sky per level. Each sits beside the hill at the height that level reaches, drawn larger the further back the view is.
const star = (x, y, r) => `<path d="M${x} ${y - r}l${r * .25} ${r * .75}l${r * .75} ${r * .25}l${-r * .75} ${r * .25}l${-r * .25} ${r * .75}l${-r * .25} ${-r * .75}l${-r * .75} ${-r * .25}l${r * .75} ${-r * .25}z" fill="#fff6df"/>`;
const art = {
  10: swirl(128, 10, .9) + swirl(-150, -26, .7),
  15: swirl(-128, 0, 1.1) + swirl(140, -30, 1) + `<path d="M96 28q8-9 14 0q8-9 14 0M126 12q6-7 11 0q6-7 11 0" stroke="#fff6df" stroke-width="3" fill="none"/>`,
  30: `<circle cx="126" cy="112" r="25" fill="#f6b91c"/><circle cx="126" cy="112" r="34" fill="none" stroke="#f6b91c" stroke-width="4" stroke-dasharray="4 7.300"/>`,
  60: `<path transform="translate(-20 6)" d="M-118-28A28 28 0 1 0-96 18A23 23 0 1 1-118-28z" fill="#fff6df"/>` + star(120, -20, 7) + star(146, 16, 5),
  85: [[-150, -30, 8], [-112, 14, 6], [-134, 46, 5], [110, -40, 10], [150, -4, 7], [122, 34, 6], [88, 4, 4], [-90, -52, 5], [60, -84, 6], [-40, -92, 5]].map(a => star(...a)).join(""),
  100: `<g opacity=".95">${Array.from({ length: 16 }, (_, i) => `<path d="M0-92Q13-126 0-158Q-13-126 0-92z" fill="${i % 2 ? "#e2719c" : "#f6b91c"}" transform="rotate(${i * 22.5})"/>`).join("")}</g><circle r="88" fill="none" stroke="#f6b91c" stroke-width="3"/>`
};
const skies = Object.entries(art).map(([p, d]) => { const h = height(+p), k = 1 / zoom(h), y = 292 - SIT - 60 - h;
  return `<g class="sky" data-p="${p}"><g transform="translate(600 ${y}) scale(${k})">${d}<g transform="translate(-160 82) scale(15)"><text>${p}</text></g><path d="M-160 88H-126" stroke="#fff6df" stroke-width="2"/></g></g>`; }).join("");
document.querySelectorAll("#sky .c").forEach((c, i) => c.insertAdjacentHTML("afterbegin", strike(i)));
document.getElementById("scene").innerHTML = `<style>
#krishna{transform-origin:0 0}.cam{transform-origin:600px 420px}#petals ellipse{animation:petal 3.2s linear infinite}@keyframes petal{from{transform:translate(0,-60px) rotate(0)}to{transform:translate(40px,480px) rotate(400deg)}}#petals{opacity:0;transition:opacity .4s}
#sun{transition:transform 2s,opacity 1.5s}.sky{opacity:0;transition:opacity .5s}.sky text{font:700 1px Mukta,sans-serif;fill:#fff6df}.stick{transition:transform .7s}
#flash{opacity:0}#flash.on{animation:flash .9s ease-out}@keyframes flash{0%{opacity:0}12%{opacity:.75}100%{opacity:0}}
.folk{transition:transform 2.6s cubic-bezier(.3,.2,.4,1),opacity .4s}.folk.out{transform:translateX(var(--from));opacity:0;transition:none}.folk.walk .step{animation:step .36s ease-in-out 7 alternate}@keyframes step{to{transform:translateY(-3px)}}
.more{transition:transform 1.5s cubic-bezier(.2,.6,.3,1),opacity .3s}.more.out{transform:translateX(var(--from));opacity:0;transition:none}
.sea{transition:transform .35s linear}.sea.drain{transition:transform 1.8s cubic-bezier(.4,0,.3,1)}.swell{animation:swell 3.4s linear infinite}.swell.b{animation-duration:5s;animation-direction:reverse}@keyframes swell{to{transform:translateX(120px)}}</style>
<g id="sun"><circle cx="745" cy="66" r="34" fill="#f6b91c"/><circle cx="745" cy="66" r="44" fill="none" stroke="#f6b91c" stroke-width="3" stroke-dasharray="4 9"/></g>
<g class="cam">${[[180,120,1.2],[360,70,.9],[850,90,1.1],[1040,140,1.3],[60,230,1],[1150,260,1]].map((a, i) => storm(...a, i + 4)).join("")}${skies}</g>
<g id="flash"><rect width="1200" height="420" fill="#d8efef" opacity=".35"/><path d="M345 40L318 118H338L306 206L322 214L282 316" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M880 20L902 96H884L922 190L906 196L934 290" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></g>
<g class="cam"><rect x="-1800" y="396" width="4800" height="2000" fill="#2f7a4d"/>
<g class="sea" data-k=".8"><g class="swell b"><path d="${wave(414, 6, 120)}" fill="#1d5f78"/></g></g>
<g id="hill"><g id="shelter"><path d="M${612 - HALF} ${BASE - 24}H${588 + HALF}V580H${612 - HALF}z" fill="#f6b91c"/>
${stickX.map(x => `<path class="stick" d="M${x} ${BASE}V${BASE + 165}" stroke="#7a3b1c" stroke-width="5" stroke-linecap="round"/>`).join("")}</g>
<clipPath id="lip"><path d="${lip}"/></clipPath><clipPath id="low"><path d="M0 ${BASE - 24}H1200V600H0z"/></clipPath><path d="${under}" clip-path="url(#low)" fill="#4a3423"/><g clip-path="url(#lip)">${rocks}</g></g>
<defs>${looks.map((l, i) => `<g id="look${i}">${l}</g>`).join("")}</defs>${bank}
${crowd.map(c => `<g class="more out" data-rank="${c.rank}" style="--from:${c.x < 600 ? -420 : 420}px"><use href="#look${c.look}" transform="translate(${c.x.toFixed(1)} ${c.y.toFixed(1)}) scale(${c.x < 600 ? c.k : -c.k} ${c.k})"/></g>`).join("")}
<rect x="-1800" y="399" width="4800" height="2000" fill="#2f7a4d"/>
${folk.map((p, i) => p[2] ? "" : person(p, i)).join("")}${stickX.map(boy).join("")}${cow(782, .75, -1, "#e9c9a0")}${cow(418, .75, 1)}
<g transform="translate(588 ${GROUND})">${krishna}</g>
${folk.map((p, i) => p[2] ? person(p, i) : "").join("")}
<path d="${Array.from({ length: 240 }, (_, i) => `M${i * 15 - 1196} 416l3-7 3 7`).join("")}" stroke="#9ccf6a" stroke-width="1.5" fill="none"/>
<g class="sea" data-k="1"><g class="swell"><path d="${wave(424, 5, 120)}" fill="#2b7f9c" opacity=".8"/><path d="${wave(424, 5, 120).replace(/V2400.*/, "")}" fill="none" stroke="#d8efef" stroke-width="2.5"/></g><g class="swell b"><path d="${wave(438, 4, 60).replace(/V2400.*/, "")}" fill="none" stroke="#8cc4d2" stroke-width="2"/></g></g></g>
<g id="petals">${Array.from({ length: 46 }, (_, i) => `<ellipse cx="${(i * 97 + 13) % 640 + 280}" cy="0" rx="4" ry="7" fill="${["#e2719c", "#fff6df", "#f6b91c"][i % 3]}" style="animation-delay:${-(i * .37 % 3.2).toFixed(2)}s"/>`).join("")}</g>`;
const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)], st = all(".stick"), people = all(".folk"), more = all(".more").sort((a, b) => a.dataset.rank - b.dataset.rank), falls = all(".rain"), seas = all(".sea");
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
people.forEach(p => p.classList.add("out"));
let here = 0; const gather = n => { n = Math.min(more.length, Math.round(n)); if (n === here) return; if (n > here) more[0].getBoundingClientRect(); more.forEach((e, i) => e.classList.toggle("out", i >= n)); here = n; };
const cams = all(".cam"), skyEls = all(".sky");
const hex = c => [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16)), mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
// sky colour at each level: storm, thinning cloud, daylight, dusk, night, Goloka
const TONE = [[0, "#12404a"], [10, "#17505c"], [15, "#1b6478"], [30, "#24709a"], [60, "#4d2c70"], [85, "#1d1645"], [100, "#8d1f55"]].map(([p, c]) => [p, hex(c)]);
const tone = p => { let i = 1; while (i < TONE.length - 1 && p > TONE[i][0]) i++; const [a, x] = TONE[i - 1], [b, y] = TONE[i]; return mix(x, y, Math.min(1, Math.max(0, (p - a) / (b - a)))); };
let clear = false, bolt = 0, gloom = 0, high = 0, lift = 0, run = 0;
// the page behind takes the same color, so the strip by the phone's clock is sky too
const paint = () => { document.body.style.background = $("#stage").style.background = `rgb(${mix(tone(high), [5, 22, 28], gloom * .75)})`; };
const place = l => { lift = l; const z = zoom(l < 60 ? 0 : l - Math.max(0, 60 - (l - 60) * .6));
  $("#hill").style.transform = `translateY(${-SIT - l}px)`; $("#krishna").style.transform = `scale(${(REACH + l) / REACH})`; $("#shelter").style.opacity = Math.max(0, Math.min(1, 1 - (l - 70) / 60)); cams.forEach(c => c.style.transform = `scale(${z})`); };
const tween = (ms, f) => new Promise(ok => { const id = ++run, t0 = performance.now(); if (calm) { f(1); return ok(true); }
  const go = t => { if (id !== run) return ok(false); const k = Math.min(1, Math.max(0, (t - t0) / ms)); f(k); k < 1 ? requestAnimationFrame(go) : ok(true); }; requestAnimationFrame(go); });
const soft = k => k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
const rest = pts => pts / 700 * 65;
place(0); paint();
const settle = (pts, ms = 900) => { const from = lift, h = high; skyEls.forEach(e => e.style.opacity = 0); $("#petals").style.opacity = 0;
  return tween(ms, k => { place(from + (rest(pts) - from) * soft(k)); high = h * (1 - soft(k)); paint(); }); };
// got: the points of each answer so far, for the crowd. hold: the last one is about to climb, so its people wait.
window.setScene = (pts, day, sticks, hold, got = []) => {
  gather(crowdOf(hold ? got.slice(0, -1) : got));
  clear = day > 6; $("#sun").style.opacity = clear ? 1 : 0; $("#sun").style.transform = clear ? "none" : "translateY(160px)";
  st.forEach((e, i) => e.style.transform = sticks[i] ? "none" : "translateY(300px)");
  // newcomers walk in from the storm; a new game sends everyone back out
  people.forEach((p, i) => { const here = +p.dataset.day <= day, out = p.classList.contains("out");
    if (here && out) { p.getBoundingClientRect(); p.style.transitionDelay = (i % 3) * .35 + "s"; p.classList.remove("out"); p.classList.add("walk"); setTimeout(() => p.classList.remove("walk"), 3300); }
    if (!here && !out) { p.style.transitionDelay = ""; p.classList.add("out"); } });
  if (!hold) settle(pts);
};
// pts: this answer. total: the score so far, where the hill comes to rest. tick(n) gets the running count.
window.climb = async (pts, total, tick) => {
  const from = lift, to = height(pts), were = here, join = CROWD[pts] || 0; let n = -1;
  const up = await tween(700 + pts * 26, k => { const p = pts * (1 - (1 - k) ** 1.7); high = p; paint(); gather(were + join * k); place(from + (to - from) * (pts ? height(p) / to : 0));
    skyEls.forEach(e => { const l = +e.dataset.p; e.style.opacity = p >= l * .72 && l <= pts ? 1 : 0; }); if (Math.floor(p) !== n) tick(n = Math.floor(p)); });
  if (!up) return;
  gather(were + join); tick(pts); if (pts >= 85) $("#petals").style.opacity = pts === 100 ? 1 : .45;
  if (await tween(pts >= 85 ? 1900 : 900, () => {})) settle(total, 700 + pts * 9);
};
// p: 0 light rain, 1 the full deluge. drain: the water runs off after an answer.
window.setStorm = (p, drain) => {
  const o = clear || drain && !p ? [clear ? 0 : .35, 0, 0] : [.55 + .45 * p, Math.min(1, p * 1.8), Math.max(0, p * 1.7 - .7)];
  falls.forEach((e, i) => { e.style.opacity = o[i]; const a = e.getAnimations?.()[0]; if (a) a.updatePlaybackRate(1 + i * .25 + p * 1.3); });
  gloom = clear ? 0 : p; paint();
  const rise = clear ? 0 : 56 * p ** 1.2;
  seas.forEach(e => { e.classList.toggle("drain", !!drain); e.style.transform = `translateY(${-rise * e.dataset.k}px)`; });
  $("#stage").classList.toggle("storming", !clear && p > 0);
  // at most one soft flash every three seconds
  if (p > .55 && !calm && Date.now() - bolt > 3000 + 1500 * (1 - p)) { bolt = Date.now(); const f = $("#flash"); f.classList.remove("on"); f.getBoundingClientRect(); f.classList.add("on"); }
};
// Keep the whole hill in view. On a wide, short space the view widens instead of cropping the top. room: extra sky above the hill
let room = 0; const scene = $("#scene"), fit = () => { const b = scene.getBoundingClientRect(); if (!b.height) return; const under = parseFloat(getComputedStyle($("#stage")).getPropertyValue("--under")) || 0, h = (420 + room) * b.height / Math.max(1, b.height - under), w = Math.max(1200, h * b.width / b.height); scene.setAttribute("viewBox", `${600 - w / 2} ${-room} ${w} ${h}`); };
window.frame = r => { room = r; fit(); };
new ResizeObserver(fit).observe(scene);
}
