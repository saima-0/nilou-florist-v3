// ===== Pieces data =====
// cats: cactus, mini, orchid, occasion. Prices marked P(...) are PLACEHOLDERS.
const P = n => n;
const allPieces = [
  // Cactus & succulents
  { name: "Bunny Ear Cactus Garden", img: "bunny-ear-cactus-garden", cats: ["cactus","mini","occasion"], occasion: "Easter", price: P(140), badge: "New", desc: "A little world of bunny ear cacti with tiny daisies and bunnies.", made: ["Bunny ear cacti (opuntia)", "Moss and mini daisies", "Black gravel", "Textured celadon bowl", "Bunny figurines"] },
  { name: "Barrel Cactus Garden", img: "barrel-cactus-white-pebbles", cats: ["cactus","mini"], price: P(95), desc: "A golden barrel cactus surrounded by rosettes and moss.", made: ["Golden barrel cactus", "Sempervivum rosettes", "Air plant", "Reindeer moss", "White pebbles"] },
  { name: "Desert Dish Garden", img: "desert-dish-garden", cats: ["cactus","mini"], price: P(110), desc: "A calm, sandy desert scene in a glazed ceramic dish.", made: ["Moon cactus and haworthia", "Echeveria rosettes", "Golden sand and stones", "Woven rattan ball"] },
  { name: "Echeveria & Christmas Cactus", img: "echeveria-christmas-cactus", cats: ["cactus","occasion"], occasion: "Holidays", price: P(85), desc: "A giant echeveria crowned with a blooming Christmas cactus.", made: ["Large echeveria", "Christmas cactus in bloom", "White pebbles", "Ceramic dish"] },
  { name: "Little Lamb Garden", img: "cactus-lamb-garden", cats: ["cactus","mini"], price: P(120), desc: "A playful cactus garden full of texture and colour.", made: ["Red moon cactus and snake plant", "Air plants and moss", "River stones", "Lamb figurine"] },
  { name: "White Orchids & Moon Cactus", img: "white-orchids-moon-cactus", cats: ["cactus","orchid"], price: P(180), desc: "Elegant white orchids grounded with a bright moon cactus.", made: ["White phalaenopsis orchids", "Yellow moon cactus", "Spanish moss", "Driftwood"] },
  { name: "Zebra Haworthia", img: "zebra-haworthia", cats: ["cactus"], price: P(25), desc: "Striped little succulents that thrive with almost no care.", made: ["Zebra haworthia", "Gritty soil", "White bowl"] },
  // Miniature living gardens
  { name: "Lovely Garden", img: "lovely-garden-urn", cats: ["mini","cactus"], price: 250, badge: "Signature", desc: "A whole storybook garden in a classic stone urn.", made: ["Succulents and a small cactus", "Moss and flowering sedum", "Bird bath and gardener figurines"] },
  { name: "Glass Globe Terrarium", img: "glass-globe-terrarium", cats: ["mini","cactus"], price: P(95), desc: "A little green world inside a glass globe.", made: ["Jade and mixed succulents", "Pebbles and white stones", "Tiny figurines"] },
  { name: "Swan Garden", img: "swan-succulent-garden", cats: ["mini","cactus"], price: P(130), desc: "Rosette succulents around a quiet pond of white pebbles.", made: ["Sempervivum rosettes", "Moon cactus", "White and black pebbles", "Swan figurine"] },
  { name: "Alocasia Garden", img: "alocasia-violet-garden", cats: ["mini"], price: P(120), desc: "Bold leaves, violets and peppers in a glossy black bowl.", made: ["Alocasia", "African violets", "Ornamental peppers", "Cholla wood and a red bird"] },
  { name: "Autumn Gourd Garden", img: "autumn-gourd-garden", cats: ["mini","occasion"], occasion: "Fall", price: P(110), badge: "Seasonal", desc: "A harvest garden of begonias, croton and gourds.", made: ["Begonias and croton", "African violets", "Decorative gourds", "Pine and textured bowl"] },
  { name: "Spring Hen Garden", img: "spring-hen-garden", cats: ["mini","occasion"], occasion: "Easter", price: P(95), badge: "Seasonal", desc: "Azaleas and hyacinths around a ceramic hen.", made: ["Azaleas", "Hyacinths and daffodils", "Moss", "Ceramic hen"] },
  { name: "Golden Orchid Garden", img: "golden-orchid-bird-garden", cats: ["mini","orchid"], price: P(190), desc: "Yellow and pink orchids rising above a mossy woodland floor.", made: ["Mini phalaenopsis orchids", "Fern and moss", "Driftwood", "Red bird figurine", "Glass bowl"] },
  { name: "Easter Bunny Terrarium", img: "easter-cactus-terrarium", cats: ["mini","cactus","occasion"], occasion: "Easter", price: P(75), desc: "A cactus terrarium with a bunny and carrot.", made: ["Flowering cacti", "Air plant", "Pebbles and moss", "Bunny figurine"] },
  { name: "Holiday Basket", img: "holiday-basket", cats: ["mini","occasion"], occasion: "Holidays", price: P(120), badge: "Seasonal", desc: "Living plants that last well past the holidays.", made: ["Lemon cypress and kalanchoe", "Trailing pilea", "Lantern with LED candle", "Tartan ribbon"] },
  // Orchids
  { name: "Grand Orchid Bowl", img: "grand-orchid-bowl", cats: ["orchid"], price: P(260), badge: "Signature", desc: "A dramatic cascade of magenta, pink and white orchids.", made: ["Phalaenopsis in three colours", "Succulents and moss", "Driftwood", "Bird figurines", "Textured white bowl"] },
  { name: "Classic Driftwood Orchid", img: "classic-driftwood-orchid", cats: ["orchid"], price: P(95), desc: "A timeless white orchid with a sculptural driftwood accent.", made: ["White phalaenopsis", "Driftwood", "Moss and pinecones", "White ribbed pot"] },
  { name: "Orchid Pair", img: "orchid-pair-white-pot", cats: ["orchid"], price: P(150), desc: "Magenta and lime orchids with fresh greenery.", made: ["Phalaenopsis orchids", "Myrtle greenery", "Moss", "White ceramic pot"] },
  { name: "Orchids in Silver", img: "orchids-silver-bowl", cats: ["orchid"], price: P(170), desc: "A soft mix of orchid colours in a brushed silver bowl.", made: ["Mini phalaenopsis orchids", "Curly willow", "Moss and stones", "Silver bowl"] },
  { name: "White Orchids, Stone Bowl", img: "white-orchids-stone-bowl", cats: ["orchid"], price: P(160), desc: "Calm white orchids with violets at their feet.", made: ["White phalaenopsis", "African violets", "Red dogwood stems", "Stone bowl"] },
  { name: "White Orchid Globe", img: "white-orchid-globe", cats: ["orchid","bouquet","occasion"], occasion: "Wedding / Event", price: P(240), desc: "A full globe of white orchids on a silver urn.", made: ["White phalaenopsis", "Curly willow", "Silver urn"] },
  { name: "Lovely Grace", img: "lovely-grace", lowres: true, cats: ["orchid","mini"], price: 80, desc: "Orchids and an air plant in a glass terrarium.", made: ["Pink cymbidium orchids", "Air plant", "Reindeer moss", "Pink gravel"] },
  { name: "Orchid Succulent Garden", img: "orchid-succulent-garden", cats: ["orchid","mini"], price: P(140), desc: "Purple orchids rising above a bed of succulents.", made: ["Phalaenopsis orchids", "Haworthia and sempervivum", "Granite stone", "Glass bowl"] },
  { name: "Berry Orchid Teacup", img: "berry-orchid-teacup", cats: ["orchid","occasion"], occasion: "Mother's Day", price: P(60), desc: "Orchids, berries and wax flower in a classic teacup.", made: ["Dendrobium orchids", "Brunia and hypericum", "Wax flower", "Teacup and saucer"] },
  // Bouquets & centrepieces
  { name: "Pink Rose Tiered Vase", img: "pink-rose-tiered-vase", cats: ["bouquet"], price: P(150), desc: "Two tiers of pink roses suspended inside a tall glass vase.", made: ["Garden and spray roses", "Lisianthus", "Calla lilies", "Orchid", "Tall glass cylinder"] },
  { name: "Blue Hydrangea Celebration", img: "blue-hydrangea-celebration", cats: ["bouquet","occasion"], occasion: "Celebration", price: P(130), desc: "Cool blues and greens made for a baby shower table.", made: ["Blue hydrangea", "Green carnations", "Agapanthus and lavender", "White orchids"] },
  { name: "Fireside Nest", img: "fireside-rose-lily-nest", cats: ["bouquet"], price: P(110), desc: "Roses, lilies and orchids in a soft sisal nest.", made: ["Red and white roses", "Lilies and cymbidium", "Baby's breath", "Sisal nest"] },
  { name: "Gorgeous Bouquet", img: "gorgeous-bouquet", lowres: true, cats: ["bouquet","orchid"], price: 100, desc: "Roses and orchids in a leaf-lined bowl.", made: ["Cymbidium orchids and roses", "Wax flower and brunia", "Leaf lining", "Ceramic bowl"] },
  { name: "Rose & Orchid Bowl", img: "rose-orchid-bowl", cats: ["bouquet","orchid","occasion"], occasion: "Anniversary", price: P(120), desc: "Deep red roses meet blush cymbidium orchids.", made: ["Red roses", "Cymbidium orchids", "Baby's breath", "White bowl"] },
  { name: "Red Rose Shell", img: "red-rose-shell", cats: ["bouquet","occasion"], occasion: "Mother's Day", price: P(90), desc: "A tight dome of red roses in a pearly shell vase.", made: ["Red roses", "Ceramic shell vase"] },
  { name: "Lovely Ava", img: "lovely-ava", lowres: true, cats: ["bouquet","occasion"], occasion: "Birthday", price: 100, desc: "A bright, garden-style basket.", made: ["Orange roses", "Liatris and wax flower", "Greenery", "Wicker tray basket"] },
  { name: "Lovely Noora", img: "lovely-noora", lowres: true, cats: ["bouquet","occasion"], occasion: "Thank You", price: 80, desc: "Lilies and seasonal blooms in a woven tote.", made: ["White lilies", "Seasonal blooms", "Woven seagrass basket"] },
  // Occasions
  { name: "Lovely Amy", img: "lovely-amy", cats: ["occasion","bouquet"], occasion: "Valentine's", price: 70, desc: "Pink roses and chocolates in a round wicker basket.", made: ["Pink roses", "Baby's breath and wax flower", "Chocolates", "Wicker basket"] },
  { name: "Valentine Orchid Box", img: "valentine-orchid-box", lowres: true, cats: ["occasion","bouquet","orchid"], occasion: "Valentine's", price: P(95), desc: "Orchids and blooms tucked into a keepsake box.", made: ["Cymbidium orchids", "Roses and berries", "Straw nest", "Gift box"] },
  { name: "Valentine Rose Wrap", img: "valentine-rose-wrap", lowres: true, cats: ["occasion","bouquet"], occasion: "Valentine's", price: P(85), desc: "Spray roses and wax flower in a woven wrap.", made: ["Red spray roses", "Wax flower", "Moss", "Woven wrap"] },
  { name: "Teddy & Bouquet", img: "valentine-teddy-bouquet", lowres: true, cats: ["occasion","bouquet"], occasion: "Valentine's", price: P(90), desc: "A teddy bear holding a bouquet of blooms and chocolates.", made: ["Gerberas and baby's breath", "Chocolates", "Teddy bear"] },
  { name: "Spring Primrose", img: "easter-primrose-garden", cats: ["occasion"], occasion: "Easter", price: P(65), desc: "Primroses in a ceramic urn with porcelain bunnies.", made: ["Red and white primroses", "Spanish moss", "Ceramic urn", "Porcelain bunnies"] },
];

// Bouquets & centrepieces removed: drop that category and its bouquet-only pieces
const pieces = allPieces
  .filter(p => p.img !== "gorgeous-bouquet")
  .map(p => ({ ...p, cats: p.cats.filter(c => c !== "bouquet") }))
  .filter(p => p.cats.length);
const byName = n => pieces.find(p => p.name === n);
const $ = id => document.getElementById(id);

// ===== Categories + their arrangement breakdowns (shown in the studio) =====
// x / y = dot position on the photo in %. SAMPLE notes: confirm with Azadeh.
const categories = [
  { key: "cactus", name: "Cacti", note: "Hardy, sculptural and nearly care-free little desert scenes.", piece: "Bunny Ear Cactus Garden", parts: [
    { x: 55, y: 36, t: "Bunny ear cacti", d: "Fuzzy pads that look soft but need almost no care." },
    { x: 32, y: 53, t: "Bunnies & mini daisies", d: "A sweet storytelling touch with tiny pops of pink." },
    { x: 84, y: 52, t: "Black gravel", d: "Makes the green stand out and helps drainage." },
    { x: 42, y: 70, t: "Celadon bowl", d: "Glossy pebble texture that echoes the stones." } ] },
  { key: "mini", name: "Miniature Gardens", note: "Whole tiny worlds with moss, stones and figures. A gift that keeps growing.", piece: "Lovely Garden", parts: [
    { x: 55, y: 22, t: "Zebra haworthia", d: "Spiky stripes create a tall focal point." },
    { x: 41, y: 51, t: "Bird bath", d: "Miniature props turn the planter into a story." },
    { x: 74, y: 50, t: "Gardener figurine", d: "The little character who 'tends' the garden." },
    { x: 36, y: 72, t: "Moss lawn", d: "A soft green ground that ties it together." },
    { x: 55, y: 90, t: "Stone urn", d: "A classic carved urn, like a garden statue." } ] },
  { key: "orchid", name: "Orchids", note: "Elegant orchids with moss, driftwood and succulents that bloom for weeks.", piece: "Grand Orchid Bowl", parts: [
    { x: 45, y: 9, t: "Magenta orchids", d: "Tall stems give height and a bold crown of colour." },
    { x: 36, y: 31, t: "Pink orchids", d: "A softer middle layer of colour." },
    { x: 58, y: 46, t: "White orchids", d: "Bright whites up front draw the eye in." },
    { x: 30, y: 72, t: "Moss & succulents", d: "Cover the soil for a finished base." },
    { x: 55, y: 88, t: "Textured bowl", d: "Heavy enough to keep tall stems steady." } ] },
  { key: "occasion", name: "Occasions", note: "Holidays, Valentine's, Easter, Mother's Day and every moment worth marking.", piece: "Spring Hen Garden", parts: [
    { x: 40, y: 16, t: "White hyacinths", d: "Tall, fragrant spikes that say spring is here." },
    { x: 46, y: 31, t: "Paperwhite daffodils", d: "Soft white blooms that brighten the centre." },
    { x: 14, y: 50, t: "Red azaleas", d: "A bold pop of colour that frames the left side." },
    { x: 80, y: 40, t: "Pink azaleas", d: "A softer pink that balances the red." },
    { x: 55, y: 70, t: "Ceramic hen", d: "A playful Easter story nestled in the moss." },
    { x: 55, y: 92, t: "White bowl", d: "Clean and simple so the flowers lead." } ] }
];
const catByKey = Object.fromEntries(categories.map(c => [c.key, c]));
const label = p => p.occasion || catByKey[p.cats[0]].name;
const count = key => pieces.filter(p => p.cats.includes(key)).length;

// ===== Scroll fade in AND fade out =====
const io = new IntersectionObserver(entries => entries.forEach(e => e.target.classList.toggle("in", e.isIntersecting)),
  { threshold: 0.15, rootMargin: "-5% 0px -5% 0px" });

// ===== Seasons: flowers in bloom (notebook + strip) =====
// SAMPLE meanings and seasons: confirm with Azadeh.
const seasons = [
  { months: [10, 11, 0, 1], name: "winter", flowers: [
    { f: "Orchid", latin: "Phalaenopsis", meaning: "Love, beauty and quiet strength.", when: "Blooms all winter indoors", piece: "Grand Orchid Bowl" },
    { f: "Christmas Cactus", latin: "Schlumbergera", meaning: "Joy and warmth. It flowers when the days are shortest.", when: "November – January", piece: "Echeveria & Christmas Cactus" },
    { f: "Rose", latin: "Rosa", meaning: "Pink says thank you; red says I love you.", when: "All season, peak for Valentine's", piece: "Lovely Amy" },
    { f: "Kalanchoe", latin: "Kalanchoe blossfeldiana", meaning: "Lasting affection and good luck for the new year.", when: "December – March", piece: "Holiday Basket" } ] },
  { months: [2, 3, 4], name: "spring", flowers: [
    { f: "Primrose", latin: "Primula", meaning: "Young love and new beginnings.", when: "March – May", piece: "Spring Primrose" },
    { f: "Azalea", latin: "Rhododendron", meaning: "Take care of yourself, for me.", when: "April – May", piece: "Spring Hen Garden" },
    { f: "Daisy", latin: "Bellis", meaning: "Innocence and fresh starts.", when: "Spring", piece: "Bunny Ear Cactus Garden" },
    { f: "Orchid", latin: "Dendrobium", meaning: "Refinement and thoughtfulness.", when: "Spring", piece: "Berry Orchid Teacup" } ] },
  { months: [5, 6, 7], name: "summer", flowers: [
    { f: "Cactus Flower", latin: "Cactaceae", meaning: "Endurance and warmth.", when: "June – August", piece: "Barrel Cactus Garden" },
    { f: "Echeveria", latin: "Echeveria", meaning: "Strength that grows slowly and lasts.", when: "Summer", piece: "Swan Garden" },
    { f: "Jade", latin: "Crassula ovata", meaning: "Good fortune and friendship.", when: "All summer", piece: "Glass Globe Terrarium" },
    { f: "Golden Orchid", latin: "Phalaenopsis", meaning: "Joy and new friendship.", when: "Summer", piece: "Golden Orchid Garden" } ] },
  { months: [8, 9], name: "fall", flowers: [
    { f: "African Violet", latin: "Saintpaulia", meaning: "Faithfulness and devotion.", when: "September – October", piece: "Alocasia Garden" },
    { f: "Begonia", latin: "Begonia", meaning: "Warm, harvest colours for cozy homes.", when: "Fall", piece: "Autumn Gourd Garden" },
    { f: "Orchid", latin: "Phalaenopsis", meaning: "Love, beauty and quiet strength.", when: "All year indoors", piece: "Grand Orchid Bowl" },
    { f: "Echeveria", latin: "Echeveria", meaning: "Enduring care.", when: "Fall", piece: "Desert Dish Garden" } ] }
];
const season = seasons.find(s => s.months.includes(new Date().getMonth()));
$("sc-season").textContent = season.name[0].toUpperCase() + season.name.slice(1);
$("sc-thumbs").innerHTML = season.flowers.map(f => { const p = byName(f.piece); return p ? `<div class="sc-thumb"><img src="images/${p.img}.jpg" alt="${f.f}"><span>${f.f}</span></div>` : ""; }).join("");

// ===== The studio: a real photo turned into// ===== The studio: her past pieces standing on the worktable =====
// x = centre across the drawing (%), w = width (% of the drawing), parts = annotated breakdown
// (x / y of each pin are % of the original photo). SAMPLE notes: confirm with Azadeh.
const TABLE_TOP = 67.2;   // where the pots touch the tabletop (% from the top of the drawing)
const studioPieces = [
  { key: "cactus", piece: "Bunny Ear Cactus Garden", cat: "Cacti", x: 28.3, w: 10.6, s: 7, parts: catByKey.cactus.parts },
  { key: "mini", piece: "Lovely Garden", cat: "Miniature Gardens", x: 39.4, w: 10, s: 8, parts: catByKey.mini.parts },
  { key: "orchid", piece: "Grand Orchid Bowl", cat: "Orchids", x: 51, w: 11.6, s: 5.5, parts: catByKey.orchid.parts },
  { key: "roses", piece: "Red Rose Shell", cat: "Occasions · Mother's Day", x: 62.6, w: 10.2, s: 6.5, parts: [
    { x: 48, y: 33, t: "Red garden roses", d: "Packed tightly into a low dome so every bloom shows." },
    { x: 24, y: 56, t: "Half-open buds", d: "Tucked around the edge to soften the shape." },
    { x: 80, y: 47, t: "Green sepals left on", d: "A little texture and a fresh, just-cut look." },
    { x: 62, y: 80, t: "Pearly shell vase", d: "A keepsake vase she can use again." } ] },
  { key: "occasion", piece: "Spring Hen Garden", cat: "Occasions · Easter", x: 73, w: 9.6, s: 6, parts: catByKey.occasion.parts }
];
$("st-pieces").innerHTML = studioPieces.map((p, i) => `
  <button class="st-piece" style="left:${p.x}%;top:${TABLE_TOP}%;width:${p.w}%;--dl:${200 + i * 150}ms" data-i="${i}" aria-label="${p.piece}: open its page">
    <span class="st-lift"><span class="st-sway" style="--s:${p.s}s;--del:-${i * 1.4}s"><img src="images/piece-${p.key}.png" alt="" draggable="false"></span></span>
    <span class="st-dot"></span><span class="st-tag">${p.piece}</span>
  </button>`).join("");
const stStage = $("st-stage");
new IntersectionObserver(([e]) => stStage.classList.toggle("in", e.isIntersecting), { threshold: .2 }).observe(stStage);
$("st-pieces").addEventListener("click", e => { const b = e.target.closest(".st-piece"); if (b) openStudioBook(+b.dataset.i); });

// dust drifting in the light
(function dust() {
  const c = $("st-dust"), ctx = c.getContext("2d"); if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let W = 0, H = 0, run = false; const motes = [];
  const size = () => { W = c.width = stStage.clientWidth * devicePixelRatio; H = c.height = stStage.clientHeight * devicePixelRatio; };
  size(); addEventListener("resize", size);
  for (let i = 0; i < 38; i++) motes.push({ x: Math.random(), y: Math.random() * .7, r: .6 + Math.random() * 1.6, v: .0002 + Math.random() * .0005, p: Math.random() * 6 });
  function draw(t) {
    if (!run) return;
    ctx.clearRect(0, 0, W, H);
    for (const m of motes) {
      m.y -= m.v; m.x += Math.sin(t / 2000 + m.p) * .0003; if (m.y < .05) { m.y = .7; m.x = Math.random(); }
      ctx.beginPath(); ctx.fillStyle = `rgba(255,244,215,${.35 + .3 * Math.sin(t / 900 + m.p)})`;
      ctx.arc(m.x * W, m.y * H, m.r * devicePixelRatio, 0, 7); ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  new IntersectionObserver(([e]) => { const was = run; run = e.isIntersecting; if (run && !was) requestAnimationFrame(draw); }).observe(stStage);
})();

// ===== The notebook (one engine for the studio pages and the six shelf books) =====
// A book is a list of spreads [{ left, right }]. Leaves turn in real 3D like a paper notebook.
const nb = $("nb"), nbook = $("nbook");
let nbLeaves = [], nbTurned = 0, nbHasCover = false, nbOnClose = null;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const frame = (html, cls = "") => `<div class="pg ${cls}"><span class="pg-frame"></span>${html}</div>`;
function openBook({ spreads, cover = null, color = "#2f4a3a", start = 0, onClose = null }) {
  nbOnClose = onClose; nbHasCover = !!cover;
  nbook.style.setProperty("--bc", color);
  let baseLeft, leaves = [], baseRight = spreads[spreads.length - 1].right;
  if (cover) {
    baseLeft = `<div class="page-base left endpaper"></div>`;
    leaves.push([`<div class="face front cover">${cover}</div>`, `<div class="face back">${spreads[0].left}</div>`]);
    for (let k = 1; k < spreads.length; k++) leaves.push([`<div class="face front">${spreads[k - 1].right}</div>`, `<div class="face back">${spreads[k].left}</div>`]);
  } else {
    baseLeft = `<div class="page-base left">${spreads[0].left}</div>`;
    for (let k = 0; k < spreads.length - 1; k++) leaves.push([`<div class="face front">${spreads[k].right}</div>`, `<div class="face back">${spreads[k + 1].left}</div>`]);
  }
  nbook.innerHTML = baseLeft + `<div class="page-base right">${baseRight}</div>` +
    leaves.map(([f, b], i) => `<div class="leaf" data-i="${i}">${f}${b}</div>`).join("");
  nbLeaves = [...nbook.querySelectorAll(".leaf")];
  nbTurned = cover ? 0 : start;
  nbook.classList.toggle("closed", !!cover);
  nbook.style.animation = "none"; void nbook.offsetWidth; nbook.style.animation = "";
  layoutNb(true);
  nb.hidden = false; document.body.classList.add("lock");
  wirePins();
  if (cover) setTimeout(() => nbTurn(1), 650);        // the cover swings open
  $("nb-close").focus({ preventScroll: true });
}
function layoutNb(instant) {
  nbLeaves.forEach((l, i) => {
    if (instant) l.style.transition = "none";
    l.classList.toggle("flipped", i < nbTurned);
    l.style.zIndex = i < nbTurned ? 10 + i : 10 + nbLeaves.length - i;
    if (instant) { void l.offsetWidth; l.style.transition = ""; }
  });
  nbook.classList.toggle("closed", nbHasCover && nbTurned === 0);
  $("nb-prev").disabled = nbTurned === (nbHasCover ? 1 : 0) || nbTurned === 0;
  $("nb-next").disabled = nbTurned === nbLeaves.length;
}
function nbTurn(dir) {
  const n = nbTurned + dir;
  if (n < 0 || n > nbLeaves.length || (nbHasCover && n === 0)) return;
  const moving = nbLeaves[dir > 0 ? nbTurned : nbTurned - 1];
  moving.style.zIndex = 60;
  nbTurned = n;
  moving.classList.toggle("flipped", dir > 0);
  nbook.classList.toggle("closed", nbHasCover && nbTurned === 0);
  $("nb-prev").disabled = nbTurned === (nbHasCover ? 1 : 0);
  $("nb-next").disabled = nbTurned === nbLeaves.length;
  setTimeout(() => layoutNb(false), 650);
}
// jump to a page: the leaves in between flip over quickly, one after another
function nbGoTo(target) {
  target = Math.max(nbHasCover ? 1 : 0, Math.min(nbLeaves.length, target));
  const dir = target > nbTurned ? 1 : -1;
  let n = 0;
  (function step() {
    if (nbTurned === target) { setTimeout(() => layoutNb(false), 1100); return; }
    const moving = nbLeaves[dir > 0 ? nbTurned : nbTurned - 1];
    moving.style.zIndex = 60 + n++;
    nbTurned += dir;
    moving.classList.toggle("flipped", dir > 0);
    $("nb-prev").disabled = nbTurned === (nbHasCover ? 1 : 0);
    $("nb-next").disabled = nbTurned === nbLeaves.length;
    setTimeout(step, 70);
  })();
}
function closeNb() {
  if (nb.hidden) return;
  nb.hidden = true; document.body.classList.remove("lock");
  if (nbOnClose) nbOnClose();
}
$("nb-next").onclick = () => nbTurn(1);
$("nb-prev").onclick = () => nbTurn(-1);
$("nb-close").onclick = closeNb;
nb.addEventListener("click", e => { if (e.target === nb) closeNb(); });
nbook.addEventListener("click", e => {
  const buy = e.target.closest("[data-buy]");
  if (buy) { e.stopPropagation(); return buyNow(byName(buy.dataset.buy)); }
  if (e.target.closest("[data-custom]")) { e.stopPropagation(); return buyNow(null); }
  const go = e.target.closest("[data-go]");
  if (go) { e.stopPropagation(); return nbGoTo(+go.dataset.go); }
  if (e.target.closest("a, button, .pin, li")) return;
  const leaf = e.target.closest(".leaf"); if (!leaf) return;
  nbTurn(leaf.classList.contains("flipped") ? -1 : 1);
});
let nbx = null;
nbook.addEventListener("pointerdown", e => (nbx = e.clientX));
nbook.addEventListener("pointerup", e => { if (nbx !== null && Math.abs(e.clientX - nbx) > 50) nbTurn(e.clientX < nbx ? 1 : -1); nbx = null; });
// hovering a breakdown line lights up its pin on the photo (and the other way round)
function wirePins() {
  nbook.querySelectorAll("[data-pins]").forEach(sp => {
    const id = sp.dataset.pins;
    const all = () => nbook.querySelectorAll(`[data-pin^="${id}-"]`);
    sp.addEventListener("mouseover", e => { const t = e.target.closest("[data-pin]"); if (!t) return; all().forEach(x => x.classList.toggle("on", x.dataset.pin === t.dataset.pin)); });
    sp.addEventListener("mouseleave", () => all().forEach(x => x.classList.remove("on")));
  });
}
// "Buy now": attach the piece to the order form and go there
function buyNow(p) {
  closeNb(); closeModal(); closeCat();
  setInspiration(p || null); show(0);
  setTimeout(() => $("vision").scrollIntoView({ behavior: "smooth" }), 300);
}

// ---- studio pages: piece + annotated breakdown
function photoPage(p, pins = null, id = "") {
  return frame(`<figure class="pg-photo"><div class="ph"><img src="images/${p.img}.jpg" alt="${esc(p.name)}">
    ${pins ? pins.map((s, k) => `<span class="pin" data-pin="${id}-${k}" style="left:${s.x}%;top:${s.y}%">${k + 1}</span>`).join("") : ""}</div>
    <figcaption>${esc(p.name)}</figcaption></figure>`);
}
function openStudioBook(i) {
  const spreads = studioPieces.map((sp, k) => {
    const p = byName(sp.piece), id = "s" + k;
    return {
      left: `<div data-pins="${id}" style="position:absolute;inset:0">` + frame(`<p class="pg-num">FROM THE WORKTABLE · ${String(k + 1).padStart(2, "0")} / ${String(studioPieces.length).padStart(2, "0")}</p>
        <p class="pg-flower">${esc(p.name)}</p><p class="pg-latin">${esc(sp.cat)}</p>
        <p class="pg-text">${esc(p.desc)}</p>
        <p class="pg-label">The breakdown</p>
        <ol class="pg-list">${sp.parts.map((s, n) => `<li data-pin="${id}-${n}"><span><b>${esc(s.t)}</b>${esc(s.d)}</span></li>`).join("")}</ol>
        <button class="btn pg-buy" data-buy="${esc(p.name)}">Order one like this</button>`, "sprig") + `</div>`,
      right: `<div data-pins="${id}" style="position:absolute;inset:0">` + photoPage(p, sp.parts, id) + `</div>`
    };
  });
  openBook({ spreads, start: i, color: "#2f4a3a" });
}

// ===== The bookshelf: six notebooks =====
// SAMPLE meanings: confirm with Azadeh.
function meaningOf(p) {
  const t = (p.name + " " + p.made.join(" ")).toLowerCase();
  const m = [["orchid", "Love, beauty and quiet strength."], ["rose", "Love and gratitude, said simply."], ["primrose", "Young love and new beginnings."],
    ["azalea", "Take care of yourself, for me."], ["hyacinth", "Joy and a fresh start."], ["lil", "Purity and renewal."], ["violet", "Faithfulness and devotion."],
    ["begonia", "Warm wishes and harmony."], ["christmas cactus", "Joy that blooms in the darkest days."], ["cact", "Endurance, warmth and protection."],
    ["echeveria", "Lasting love that keeps growing."], ["succulent", "Lasting love that keeps growing."], ["haworthia", "Strength that grows slowly and lasts."],
    ["jade", "Good fortune and friendship."], ["alocasia", "A bold, growing heart."], ["kalanchoe", "Lasting affection and good luck."]];
  return (m.find(([k]) => t.includes(k)) || [0, "Made to say what words can't."])[1];
}
const shelfBooks = [
  { key: "cactus", title: "Cacti", color: "#9c5a3c", w: 92, h: 392 },
  { key: "mini", title: "Miniature Gardens", color: "#66764a", w: 104, h: 418 },
  { key: "orchid", title: "Orchids", color: "#7b2d3b", w: 90, h: 404 },
  { key: "occasion", title: "Occasions", color: "#b0843a", w: 96, h: 380 },
  { key: "seasonal", title: "Seasonal", color: "#7f977c", w: 88, h: 410 },
  { key: "custom", title: "Custom Order", color: "#2f4a3a", w: 100, h: 396 }
];
$("shelf-row").innerHTML =
  `<svg class="decor" width="86" height="120" viewBox="0 0 86 120" aria-hidden="true"><path d="M43 70 C40 45 30 30 18 18 M43 70 C46 40 55 24 70 12 M43 70 C43 50 44 30 43 8" stroke="#6e8466" stroke-width="3" fill="none"/>
    <g fill="#8fa486"><ellipse cx="18" cy="18" rx="10" ry="5" transform="rotate(-40 18 18)"/><ellipse cx="70" cy="12" rx="10" ry="5" transform="rotate(30 70 12)"/><ellipse cx="43" cy="8" rx="5" ry="9"/><ellipse cx="30" cy="40" rx="9" ry="4" transform="rotate(-30 30 40)"/><ellipse cx="57" cy="36" rx="9" ry="4" transform="rotate(30 57 36)"/></g>
    <path d="M20 70 H66 L60 118 H26 Z" fill="#b3674a"/><rect x="16" y="66" width="54" height="10" rx="3" fill="#9c5a3c"/></svg>` +
  shelfBooks.map((b, i) => `<button class="bk-spine" data-i="${i}" style="--c:${b.color};--w:${b.w}px;--h:${b.h}px" aria-label="Open the ${b.title} notebook">
    <span class="bk-num">No.${i + 1}</span><span class="bk-title">${b.title}</span><span class="bk-mono">N·F</span><span class="bk-tip">Open ${b.title}</span></button>`).join("") +
  `<div class="decor decor-stack" aria-hidden="true"><span style="width:120px;background:#8a6a4c"></span><span style="width:104px;background:#c9b48f;margin-left:8px"></span><span style="width:114px;background:#5c463a;margin-left:2px"></span></div>`;
const cover = (b, kicker) => `<span class="cv-frame"></span><div><p class="cv-kicker">${kicker}</p><p class="cv-title">${b.title}</p><div class="cv-sprig"></div><p class="cv-kicker" style="margin-top:2cqw">NILOU FLORIST</p></div>`;
const piecePages = (p, n, total, extra = "") => ({
  left: frame(`<p class="pg-num">${String(n).padStart(2, "0")} / ${String(total).padStart(2, "0")}</p>
    <p class="pg-flower">${esc(p.name)}</p><p class="pg-latin">${esc(label(p))}</p>
    ${extra}
    <p class="pg-label">What it means</p><p class="pg-meaning">${esc(p.meaning || meaningOf(p))}</p>
    <p class="pg-label">What's inside</p><p class="pg-text">${esc(p.made.join(" · "))}</p>
    <p class="pg-price">from $${p.price}<small>made fresh for you</small></p>
    <button class="btn pg-buy" data-buy="${esc(p.name)}">Buy now</button>`, "sprig"),
  right: photoPage(p).replace('<figure class="pg-photo">', '<span class="pg-sticker">One of<br>a kind</span><figure class="pg-photo">')
});
// contents page: small photos with names; each one jumps straight to its page
const thumbGrid = items => `<div class="pg-grid ${items.length > 12 ? "lots" : items.length > 9 ? "many" : ""}">${items.map((p, k) =>
  `<button class="pg-thumb" data-go="${k + 2}"><img src="images/${p.img}.jpg" alt="" loading="lazy"><span>${esc(p.name)}</span></button>`).join("")}</div>`;
function bookSpreads(b) {
  if (b.key === "custom") return [
    { left: frame(`<p class="pg-num">CUSTOM ORDER</p><p class="pg-flower">Made for one person</p>
        <p class="pg-text">Tell me about them: who they are, what they love, the moment you're celebrating. I'll design a piece that has never existed before, using the freshest blooms of the season.</p>
        <p class="pg-note">~ Azadeh</p>`, "sprig"),
      right: frame(`<p class="pg-label">How it works</p><ol class="pg-steps">
        <li><i>1</i><span><b>Share your story</b>The occasion, your budget and a little about them.</span></li>
        <li><i>2</i><span><b>I design it</b>I confirm the details and price within 24 hours.</span></li>
        <li><i>3</i><span><b>See it first</b>You get a photo of the finished piece before it's delivered.</span></li></ol>`) },
    { left: frame(`<p class="pg-label">What I'll ask you</p><ol class="pg-steps">
        <li><i>✿</i><span><b>The occasion</b>Birthday, thank you, Mother's Day, just because…</span></li>
        <li><i>✿</i><span><b>Who it's for</b>Their name, your relationship and what they're like.</span></li>
        <li><i>✿</i><span><b>Colours they love</b>Or leave it to me.</span></li>
        <li><i>✿</i><span><b>When and where</b>Delivery in North &amp; West Vancouver, or pickup.</span></li></ol>`),
      right: frame(`<p class="pg-flower">Ready when you are</p><p class="pg-text">Most pieces are $60–$250.</p>
        <p class="pg-pill" style="align-self:center">Every piece is one of a kind</p>
        <button class="btn pg-buy" style="align-self:center" data-custom="1">Start my custom order</button>`, "center sprig") }
  ];
  if (b.key === "seasonal") {
    const fl = season.flowers.map(f => ({ ...f, p: byName(f.piece) })).filter(f => f.p);
    return [
      { left: frame(`<p class="pg-num">SEASONAL · ${season.name.toUpperCase()}</p><p class="pg-flower">What's in bloom</p>
          <p class="pg-text">The flowers at their best right now, and a piece each one inspired. Order now and yours will be made with this season's freshest blooms.</p>`, "sprig"),
        right: frame(`<p class="pg-label">In this notebook · tap one to open it</p>${thumbGrid(fl.map(f => ({ img: f.p.img, name: f.f })))}`) },
      ...fl.map((f, k) => piecePages({ ...f.p, meaning: f.meaning }, k + 1, fl.length,
        `<p class="pg-pill">In season · ${esc(f.when)}</p><p class="pg-label" style="margin-top:1.6cqw">The flower</p><p class="pg-text"><b>${esc(f.f)}</b> <i>(${esc(f.latin)})</i></p>`))
    ];
  }
  const c = catByKey[b.key], list = pieces.filter(p => p.cats.includes(b.key));
  return [
    { left: frame(`<p class="pg-num">${list.length} PIECES</p><p class="pg-flower">${esc(c.name)}</p><p class="pg-text">${esc(c.note)}</p>
        <p class="pg-note">pick a piece ✿</p>`, "sprig"),
      right: frame(`<p class="pg-label">In this notebook · tap one to open it</p>${thumbGrid(list)}`) },
    ...list.map((p, k) => piecePages(p, k + 1, list.length))
  ];
}
function openShelfBook(i) {
  const b = shelfBooks[i], spine = document.querySelector(`.bk-spine[data-i="${i}"]`);
  spine.classList.add("pulled");                               // the book slides forward off the shelf
  setTimeout(() => openBook({ spreads: bookSpreads(b), color: b.color,
    cover: cover(b, b.key === "custom" ? "MADE FOR YOU" : b.key === "seasonal" ? season.name.toUpperCase() : "A NOTEBOOK OF"),
    onClose: () => spine.classList.remove("pulled") }), 420);
}
$("shelf-row").addEventListener("click", e => { const b = e.target.closest(".bk-spine"); if (b) openShelfBook(+b.dataset.i); });
// the in-season card in the hero opens the Seasonal notebook
$("season-card").addEventListener("click", e => {
  e.preventDefault(); $("shelf").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => openShelfBook(4), 800);
});

nnerHTML = categories.map(c =>
  `<li><button data-cat="${c.key}">${c.name} <small>${count(c.key)} pieces →</small></button></li>`).join("");
$("browse-list").addEventListener("click", e => { const b = e.target.closest("button"); if (b) openCat(b.dataset.cat); });

// ===== Full-screen category page =====
const catpage = $("catpage"), price = $("price");
let currentCat = "cactus";
$("cp-tabs").innerHTML = categories.map(c => `<button class="cp-tab" data-tab="${c.key}">${c.name}</button>`).join("");
$("cp-tabs").addEventListener("click", e => { const t = e.target.closest(".cp-tab"); if (t) { currentCat = t.dataset.tab; renderCat(); } });
price.addEventListener("input", renderCat);
function openCat(key) {
  closeNb();
  currentCat = key; price.value = 270;
  catpage.classList.add("open"); catpage.setAttribute("aria-hidden", "false");
  document.body.classList.add("lock"); catpage.scrollTop = 0;
  renderCat(); setTimeout(() => $("cp-back").focus(), 300);
}
function closeCat() {
  catpage.classList.remove("open"); catpage.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lock");
}
$("cp-back").onclick = closeCat;
function renderCat() {
  const c = catByKey[currentCat], max = +price.value;
  document.querySelectorAll(".cp-tab").forEach(t => t.classList.toggle("active", t.dataset.tab === currentCat));
  $("cp-title").textContent = c.name;
  $("cp-intro").textContent = c.note;
  $("price-out").textContent = max >= 270 ? "Any" : `$${max}`;
  const list = pieces.filter(p => p.cats.includes(currentCat) && p.price <= max);
  $("cp-grid").innerHTML = list.map((p, i) => `
    <button class="piece" data-i="${pieces.indexOf(p)}" style="animation-delay:${Math.min(i, 12) * 45}ms">
      <div class="piece-img"><img src="images/${p.img}.jpg" alt="${p.name}" loading="lazy">${p.badge ? `<span class="badge">${p.badge}</span>` : ""}</div>
      <span class="num">${String(i + 1).padStart(2, "0")} — ${p.occasion || c.name}</span>
      <h3>${p.name}</h3>
      <span class="price">from $${p.price}</span>
    </button>`).join("");
  $("empty").hidden = list.length > 0;
}
$("cp-grid").addEventListener("click", e => { const b = e.target.closest(".piece"); if (b) openPiece(pieces[b.dataset.i]); });
document.querySelector(".to-brief").addEventListener("click", closeCat);

// ===== Piece detail =====
const modal = $("modal");
let current = null;
function openPiece(p) {
  current = p;
  $("m-img").src = `images/${p.img}.jpg`; $("m-img").alt = p.name;
  $("m-cat").textContent = label(p);
  $("m-name").textContent = p.name;
  $("m-price").textContent = `Similar pieces from $${p.price}`;
  $("m-desc").textContent = p.desc;
  $("m-list").innerHTML = p.made.map(x => `<li>${x}</li>`).join("");
  modal.hidden = false; $("close").focus();
}
const closeModal = () => (modal.hidden = true);
$("close").onclick = closeModal;
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { if (!modal.hidden) closeModal(); else if (!nb.hidden) closeNb(); else if (catpage.classList.contains("open")) closeCat(); }
  if (!nb.hidden) { if (e.key === "ArrowRight") nbTurn(1); if (e.key === "ArrowLeft") nbTurn(-1); }
});
function isInView(el) { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }

// ===== Creative brief =====
const form = $("brief-form");
const steps = [...document.querySelectorAll(".step")];
const stepLabels = [...document.querySelectorAll("#stepper li")];
const back = $("back"), next = $("next"), err = $("error");
const budget = $("budget"), budgetOut = $("budget-out");
let step = 0, inspiration = null;
budget.addEventListener("input", () => (budgetOut.textContent = `$${budget.value}`));
const minDate = new Date(); minDate.setDate(minDate.getDate() + 2);
$("date").min = minDate.toISOString().slice(0, 10);
form.addEventListener("change", e => { if (e.target.name === "method") $("address-field").hidden = e.target.value === "Pickup"; });
const val = n => form.elements[n]?.value?.trim() || "";
const checked = n => form.querySelector(`[name=${n}]:checked`)?.value;
function show(n) {
  step = n;
  steps.forEach((s, i) => s.classList.toggle("active", i === n));
  stepLabels.forEach((l, i) => { l.classList.toggle("active", i === n); l.classList.toggle("done", i < n); });
  back.hidden = n === 0; next.textContent = n === 3 ? "Send request" : "Next"; err.hidden = true;
  if (n === 3) buildReview();
}
function validate() {
  const msg = [
    () => checked("occasion") ? "" : "Please choose an occasion.",
    () => val("rname") ? "" : "Please add the recipient's name.",
    () => !val("date") ? "Please pick a date." :
      checked("method") === "Delivery" && !val("address") ? "Please add a delivery address." :
      !val("yname") || !val("ycontact") ? "Please add your name and contact." : "",
    () => ""
  ][step]();
  err.textContent = msg; err.hidden = !msg; return !msg;
}
function buildReview() {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const colours = [...form.querySelectorAll("[name=colours]:checked")].map(c => c.value).join(", ") || "Azadeh's choice";
  const m = checked("method");
  const rows = [
    ["Occasion", checked("occasion")], ["Budget", `$${budget.value}`],
    inspiration && ["Inspired by", inspiration.name],
    ["For", val("rname") + (val("relation") ? ` (${val("relation")})` : "")],
    ["Colours", colours], val("about") && ["About them", val("about")],
    ["Delivery", `${m} on ${val("date")}${m === "Delivery" ? ` to ${val("address")}` : ""}`],
    val("message") && ["Card message", `"${val("message")}"`],
    ["Your contact", `${val("yname")} · ${val("ycontact")}`]
  ].filter(Boolean);
  $("review").innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
}
next.onclick = () => {
  if (!validate()) return;
  if (step < 3) return show(step + 1);
  form.hidden = true; $("stepper").hidden = true; $("confirm").hidden = false;
};
back.onclick = () => show(step - 1);
$("restart").onclick = () => {
  form.reset(); setInspiration(null); budgetOut.textContent = "$100"; $("address-field").hidden = false;
  form.hidden = false; $("stepper").hidden = false; $("confirm").hidden = true; show(0);
};
function setInspiration(p) {
  inspiration = p; $("inspo").hidden = !p;
  if (!p) return;
  $("inspo-img").src = `images/${p.img}.jpg`; $("inspo-name").textContent = p.name;
  budget.value = Math.max(60, p.price); budgetOut.textContent = `$${budget.value}`;
  const occ = p.occasion && [...form.querySelectorAll("[name=occasion]")].find(r => p.occasion.includes(r.value));
  if (occ) occ.checked = true;
}
$("inspo-clear").onclick = () => setInspiration(null);
$("m-inspo").onclick = () => {
  setInspiration(current); closeModal(); closeCat(); show(0);
  setTimeout(() => $("vision").scrollIntoView({ behavior: "smooth" }), 350);
};

document.querySelectorAll(".reveal").forEach(el => io.observe(el));
