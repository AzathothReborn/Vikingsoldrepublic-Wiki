{
const V = window.VOR;
let D = null;
let lang = 'es';
try { const s = localStorage.getItem('vor-lang'); if (s === 'es' || s === 'en') lang = s; else if (!/^es/i.test(navigator.language || '')) lang = 'en'; } catch (e) {}

const S = {
  search: ['Buscar armas, mobs, planetas…', 'Search weapons, mobs, planets…'],
  home: ['Inicio', 'Home'], paths: ['Caminos', 'Paths'], forms: ['Formas de sable', 'Saber forms'], weapons: ['Armas', 'Weapons'],
  armor: ['Armaduras', 'Armor'], ships: ['Naves', 'Ships'], mobs: ['Criaturas', 'Creatures'], planets: ['Planetas', 'Planets'],
  profs: ['Profesiones', 'Professions'], mech: ['Mecánicas', 'Mechanics'], games: ['Minijuegos', 'Minigames'], build: ['Construcción', 'Building'],
  items: ['Objetos', 'Items'], dl: ['Descargas', 'Downloads'],
  heroLead: ['Star Wars en Valheim: elige uno de siete caminos, forja tu sable kyber, pilota naves de verdad y salta por el hiperespacio a 32 planetas llenos de criaturas, jefes y personajes.',
             'Star Wars in Valheim: pick one of seven paths, forge your kyber saber, fly real ships and jump through hyperspace to 32 planets full of creatures, bosses and characters.'],
  download: ['Descargar los mods', 'Download the mods'], choose: ['Elige tu camino', 'Choose your path'],
  kPaths: ['caminos', 'paths'], kForms: ['formas de sable', 'saber forms'], kItems: ['objetos', 'items'], kMobs: ['criaturas y personajes', 'creatures and characters'],
  kShips: ['naves y vehículos', 'ships and vehicles'], kPlanets: ['planetas', 'planets'],
  pathsTitle: ['Siete caminos', 'Seven paths'], pathsLead: ['Tu primera elección es gratis (tecla K). Cada camino trae sus poderes, sus bonos de habilidad y rangos que suben con cada jefe que vences.', 'Your first choice is free (K key). Each path brings its powers, skill bonuses and ranks that rise with every boss you defeat.'],
  modsTitle: ['Los mods', 'The mods'],
  modsLead: ['Cada mod funciona solo, pero para una inmersión completa se recomienda usarlos todos juntos. Todos están en español e inglés.', 'Each mod works on its own, but for full immersion we recommend using them all together. All of them are in Spanish and English.'],
  live: ['Publicado', 'Released'], soon: ['Próximamente', 'Coming soon'], ver: ['versión', 'version'],
  clipsTitle: ['En el juego', 'In game'], clipsLead: ['Clips reales del mod.', 'Real clips from the mod.'],
  galaxyTitle: ['La galaxia', 'The galaxy'], galaxyLead: ['32 planetas más allá del borde de Valheim.', '32 planets beyond the edge of Valheim.'],
  seeAll: ['Ver todos', 'See all'], back: ['Volver', 'Back'],
  abilities: ['Habilidades', 'Abilities'], passives: ['Pasivas', 'Passives'], ranks: ['Rangos', 'Ranks'], ranksLead: ['Suben con los jefes que has vencido (0, 1, 3, 5 y 7).', 'They rise with the bosses you have defeated (0, 1, 3, 5 and 7).'],
  bonus: ['Bonos de habilidad', 'Skill bonuses'], bonusLead: ['+5 niveles a cada una, y +5 más por cada jefe vencido.', '+5 levels to each, and +5 more for every boss defeated.'],
  ownSkills: ['Habilidades propias', 'Own skills'], gift: ['Regalo inicial', 'Starting gift'], clips: ['Clips', 'Clips'],
  formsLead: ['Solo Jedi y Sith, con un sable de luz en la mano. Se elige en el panel de caminos (K) y se puede cambiar cada 10 s. Cada forma tiene su cadena de 3 golpes y un especial con clic central (cuesta 10 de Fuerza); los golpes te hacen avanzar.', 'Jedi and Sith only, with a lightsaber in hand. Chosen in the path panel (K), it can be changed every 10 s. Each form has its own 3-hit chain and a middle-click special (costs 10 Force); attacks move you forward.'],
  onlySith: ['Solo Sith', 'Sith only'], onlyJedi: ['Solo Jedi', 'Jedi only'],
  all: ['Todas', 'All'], allm: ['Todos', 'All'], saber: ['Sables de luz', 'Lightsabers'], rifle: ['Rifles', 'Rifles'], pistol: ['Pistolas', 'Pistols'], heavy: ['Pesadas', 'Heavy'],
  melee: ['Cuerpo a cuerpo', 'Melee'], explosive: ['Explosivos', 'Explosives'], shield: ['Escudos', 'Shields'], ammo: ['Munición', 'Ammo'],
  filter: ['Filtrar por nombre…', 'Filter by name…'], none: ['No hay nada con ese filtro.', 'Nothing matches that filter.'],
  dmgTotal: ['Daño', 'Damage'], perLvl: ['por nivel', 'per level'], station: ['Estación', 'Station'], lvl: ['nivel', 'level'],
  recipe: ['Receta', 'Recipe'], upgrade: ['Mejora (por nivel)', 'Upgrade (per level)'], parts: ['Piezas (mod de construcción)', 'Parts (building mod)'],
  armorV: ['Armadura', 'Armor'], dur: ['Durabilidad', 'Durability'], weight: ['Peso', 'Weight'], move: ['Movimiento', 'Movement'], block: ['Bloqueo', 'Block'],
  stam: ['Aguante por ataque', 'Stamina per attack'], knock: ['Empuje', 'Knockback'], maxq: ['Calidad máx.', 'Max quality'], res: ['Resistencias', 'Resistances'],
  food: ['Comida', 'Food'], hp: ['Vida', 'Health'], st: ['Aguante', 'Stamina'], eitr: ['Eitr', 'Eitr'], dura: ['Duración', 'Duration'], regen: ['Regen.', 'Regen'],
  clone: ['Línea clon (Kamino)', 'Clone line (Kamino)'], imperial: ['Línea imperial', 'Imperial line'], beskar: ['Fragua de Beskar', 'Beskar Forge'], unique: ['Única en el servidor', 'One per server'],
  cortosis: ['Cortosis', 'Cortosis'], dropBy: ['La suelta', 'Dropped by'],
  armorLead: ['Agrupadas por set. Las de clon se hacen en Kamino, las imperiales en la línea imperial y las de beskar en Mandalore; las de personajes famosos son únicas.', 'Grouped by set. Clone armor is made on Kamino, Imperial armor on the Imperial line and beskar armor on Mandalore; famous character pieces are unique.'],
  capes: ['Capas, jetpacks y accesorios', 'Capes, jetpacks and accessories'], pieces: ['piezas', 'pieces'],
  shipsLead: ['Se construyen con el martillo Star Wars. Con el mod de construcción la receta usa piezas de nave (casco, motor, cables, baterías y circuitos).', 'Built with the Star Wars hammer. With the building mod the recipe uses ship parts (hull, engine, cables, batteries and circuits).'],
  ship: ['Nave', 'Ship'], walker: ['Caminante', 'Walker'], tank: ['Tanque', 'Tank'], speeder: ['Moto', 'Speeder'], defense: ['Defensa', 'Defense'], droid: ['Droides', 'Droids'],
  speed: ['Velocidad', 'Speed'], boost: ['Turbo', 'Boost'], weaponsS: ['Armas', 'Weapons'], cannons: ['cañones láser', 'laser cannons'], missiles: ['misiles', 'missiles'],
  bombs: ['bombas', 'bombs'], ram: ['embestida', 'ramming'], quad: ['torretas cuádruples', 'quad turrets'], rear: ['torreta trasera', 'rear turret'], seats: ['asientos de pasajero', 'passenger seats'], seat1: ['asiento de pasajero', 'passenger seat'], beams: ['torretas de rayo', 'beam turrets'], roll: ['giro de 360°', '360° roll'],
  newShips: ['Galería', 'Gallery'], newShipsLead: ['Todas las naves del mod. Toca una para ver su ficha.', 'Every ship in the mod. Tap one to see its details.'],
  flightKeys: ['Controles de vuelo', 'Flight controls'], flightKeysLead: ['Son los mismos en todas las naves. Varias teclas se pueden cambiar en la configuración del mod principal.', 'They are the same on every ship. Several keys can be changed in the core mod settings.'],
  bosses: ['Jefes', 'Bosses'], creatures: ['Criaturas', 'Creatures'], chars: ['Personajes', 'Characters'], people: ['Especies', 'Species'], beast: ['Bestias', 'Beasts'], droids: ['Droides', 'Droids'],
  mobsLead: ['Del mod de criaturas. Los mobs que matan otros mobs no sueltan botín. Los personajes son "clones" del jugador con su armadura y su arma.', 'From the creatures mod. Mobs killed by other mobs drop no loot. Characters are player "clones" with their own armor and weapon.'],
  where: ['Dónde', 'Where'], weapon: ['Arma', 'Weapon'], boss: ['Jefe', 'Boss'], copy: ['Copiar', 'Copy'], bossBeasts: ['Bestias, monstruos y droides', 'Beasts, monsters and droids'], bossChars: ['Personajes', 'Characters'], canonBoss: ['Jefe canon', 'Canon boss'], hpW: ['vida', 'health'], dmgW: ['daño', 'damage'], bossBar: ['barra de jefe', 'boss bar'], canonLead: ['Los jefes canon tienen barra de jefe, más vida y más daño (la vida que se muestra ya trae el aumento) y cuesta unas 3 veces más aturdirlos. Los personajes famosos van rotando: cada tantos días del juego están en otro de sus lugares.', 'Canon bosses have a boss bar, more health and more damage (the health shown already includes the boost) and take about 3 times more to stagger. Famous characters rotate: every few in-game days they are at another of their places.'], hasVideo: ['Video', 'Video'], copied: ['¡Copiado!', 'Copied!'], copyFail: ['Selecciónalo y cópialo', 'Select it and copy'], spawnHint: ['Para spawnear en la consola (devcommands)', 'To spawn it in the console (devcommands)'],
  planetsLead: ['Del mod de planetas. Cada uno con su bioma, clima, minerales, fauna y lugares con guarnición.', 'From the planets mod. Each one with its biome, weather, ores, wildlife and garrisoned places.'],
  biome: ['Bioma', 'Biome'], weather: ['Clima', 'Weather'], ores: ['Minerales', 'Ores'], wild: ['Fauna', 'Wildlife'], places: ['Lugares', 'Places'],
  dungeon: ['mazmorra', 'dungeon'], garrison: ['Guarnición', 'Garrison'], senate: ['En venta para el Senado', 'For sale to the Senate'], price: ['precio', 'price'], income: ['ingreso diario', 'daily income'], upkeep: ['mantención semanal', 'weekly upkeep'],
  storm: ['tormenta cada', 'storm every'], min: ['min', 'min'], radius: ['radio', 'radius'],
  profsLead: ['Opcionales: el servidor las activa en la config. Cada jugador elige una con la tecla P (la primera gratis, cambiar cuesta 500 monedas). Sin la profesión adecuada no puedes construir sus piezas.', 'Optional: the server turns them on in the config. Each player picks one with the P key (the first is free, changing costs 500 coins). Without the right profession you cannot build its pieces.'],
  mechLead: ['Cómo funciona todo lo demás.', 'How everything else works.'],
  gamesLead: ['Pequeños juegos dentro del juego: choques de sables y de Fuerza, cargamentos contrarreloj, cazas en carbonita y más.', 'Small games inside the game: saber and Force clashes, timed cargo runs, carbonite hunts and more.'],
  buildLead: ['Del mod de construcción. Se construyen con el martillo Star Wars en la Forja Estelar; muchas cuestan créditos.', 'From the building mod. Built with the Star Wars hammer at the Star Forge; many cost credits.'],
  itemsLead: ['Materiales, munición, comida y trofeos.', 'Materials, ammo, food and trophies.'],
  material: ['Materiales', 'Materials'], shipparts: ['Piezas de nave', 'Ship parts'], credit: ['Créditos', 'Credits'], crystal: ['Cristales', 'Crystals'], ore: ['Minerales', 'Ores'],
  foods: ['Comida y pociones', 'Food and potions'], trophy: ['Trofeos', 'Trophies'], meat: ['Carnes y cueros', 'Meat and hides'], tool: ['Herramientas', 'Tools'],
  dlLead: ['Instálalos con un gestor de mods (r2modman, Thunderstore o Gale) o a mano en BepInEx/plugins. Todos los jugadores y el servidor deben tener las mismas versiones.', 'Install them with a mod manager (r2modman, Thunderstore or Gale) or by hand in BepInEx/plugins. All players and the server must run the same versions.'],
  together: ['Cada mod se puede usar por separado, pero juntos se potencian: los mobs llenan los planetas, los créditos pagan a Jabba, las piezas de nave construyen naves…', 'Each mod can be used on its own, but together they boost each other: mobs fill the planets, credits pay Jabba, ship parts build ships…'],
  results: ['Resultados para', 'Results for'], nores: ['Sin resultados.', 'No results.'],
  footNote: ['Proyecto de fans sin relación con Lucasfilm, Disney, Iron Gate ni Coffee Stain. Datos tomados de la configuración por defecto de cada mod.', 'Fan project not affiliated with Lucasfilm, Disney, Iron Gate or Coffee Stain. Data taken from each mod\'s default configuration.'],
  supp: ['¿Te gusta el mod? Apóyalo en Ko-fi o únete al Discord para ver las novedades.', 'Enjoying the mod? Support it on Ko-fi or join the Discord for updates.'],
  dual: ['Dobles', 'Dual'], gift: ['Regalo del camino', 'Path gift'], level: ['Nivel', 'Level'], runspd: ['Velocidad', 'Run speed'], attacks: ['Ataques', 'Attacks'],
  drops: ['Botín', 'Drops'], chance: ['prob.', 'chance'], implants: ['Implantes por zona', 'Implants by zone'], laws: ['Leyes del planeta', 'Planet laws'],
  bmTitle: ['Mercado negro (contrabandistas, con Jabba)', 'Black market (smugglers, at Jabba)'], minBoss: ['jefes mín.', 'min. bosses'], priceC: ['Precio', 'Price'],
  bounties: ['Capturas posibles', 'Possible bounties'], fetches: ['Encargos posibles', 'Possible jobs'], reward: ['Recompensa', 'Reward'], after: ['tras', 'after'],
  dropFrom: ['Lo sueltan', 'Dropped by'], forage: ['Se recolecta en', 'Forage on'], foodN: ['Comida', 'Food'], dishes: ['Platos', 'Dishes'], potions: ['Pociones', 'Potions'],
  spices: ['Especias y hierbas', 'Spices and herbs'], foodLead: ['Del mod de criaturas: platos con su vida, aguante, eitr, regeneración y duración (min), y de dónde sale cada ingrediente.', 'From the creatures mod: dishes with their health, stamina, eitr, regen and duration (min), and where every ingredient comes from.'],
  trophyLead: ['Cuélgalos en un soporte de objetos. Caen con 10 % de probabilidad (el del gorax y el del mitosaurio siempre) solo si los mata un jugador.', 'Hang them on an item stand. They drop with a 10% chance (the gorax and mythosaur ones always) only when a player kills the mob.'],
  of: ['de', 'of'], prev: ['Anterior', 'Previous'], next: ['Siguiente', 'Next'], close: ['Cerrar', 'Close'], mod: ['Mod', 'Mod'], from: ['de', 'from']
};
const t = k => (S[k] ? S[k][lang === 'es' ? 0 : 1] : k);
const L = o => (o == null ? '' : typeof o === 'string' ? o : (o[lang] ?? o.es ?? ''));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const modOf = id => V.mods.find(m => m.id === id);
const badge = id => { const m = modOf(id); return m ? `<span class="badge" style="--bc:${m.color}" title="${esc(m.pkg)}">${esc(L(m.n))}</span>` : ''; };
const soonTag = o => (o && o.soon ? `<span class="tag gold">${esc(t('soon'))}</span>` : '');
const nm = id => (D && D.names[id] ? L(D.names[id]) : id);
const iconOf = id => (D && D.icons[id]) || null;
const ico = (src, alt, cls = '') => `<div class="ico ${cls}">${src ? `<img src="${esc(src)}" alt="" loading="lazy">` : `<span class="gl">${esc((alt || '?').trim()[0] || '?')}</span>`}</div>`;
const fmt = n => (n == null ? '—' : Number(n).toLocaleString(lang === 'es' ? 'es-CL' : 'en-US'));
const shots = list => `<div class="gal shots">${list.map(([k, cap]) => `<figure class="clip shot"><a href="assets/media/${k}.webp" target="_blank" rel="noopener"><img src="assets/media/${k}.webp" alt="${esc(L(cap))}" loading="lazy"></a><figcaption>${esc(L(cap))}</figcaption></figure>`).join('')}</div>`;
const clip = (k, cap) => `<figure class="clip"><video muted loop playsinline preload="none" poster="assets/media/${k}.jpg"><source src="assets/media/${k}.mp4" type="video/mp4"></video><figcaption>${esc(cap || L(V.clips[k]))}</figcaption></figure>`;

const pathIco = (p, cls = '') => `<div class="ico ring ${cls}" style="--c:${p.color}">${p.emblem ? `<img src="${p.emblem}" alt="">` : ''}</div>`;
const NAV = [['inicio', 'home'], ['caminos', 'paths'], ['formas', 'forms'], ['armas', 'weapons'], ['armaduras', 'armor'], ['naves', 'ships'], ['criaturas', 'mobs'], ['comida', 'foodN'],
  ['planetas', 'planets'], ['profesiones', 'profs'], ['mecanicas', 'mech'], ['minijuegos', 'games'], ['construccion', 'build'], ['objetos', 'items'], ['descargas', 'dl']];

const app = document.getElementById('app');
const state = { wsub: 'all', aline: 'all', mtab: 'bosses', bcat: null, ocat: 'material', f: '', q: '' };

function head(title, lead, extra = '') {
  return `<div class="sechead"><div><h1>${esc(title)}</h1>${lead ? `<p>${esc(lead)}</p>` : ''}</div>${extra}</div>`;
}
function chips(list, cur, key) {
  return `<div class="chips" role="group">${list.map(([v, label]) => `<button type="button" class="chip" data-chip="${key}" data-v="${esc(v)}" aria-pressed="${v === cur}">${esc(label)}</button>`).join('')}</div>`;
}
const KEY_EN = [['(mantener)', '(hold)'], ['(toque)', '(tap)'], ['(pilotando)', '(flying)'], ['(con jetpack)', '(with jetpack)'], ['Bloq. Mayús + Saltar', 'Caps Lock + Jump'], ['Clic izq. + central', 'Left + middle click'], ['Bloquear', 'Block']];
function keyL(k) { return lang === 'en' ? KEY_EN.reduce((a, [e, n]) => a.replace(e, n), k) : k; }
function filterBox() { return `<input class="filter" id="flt" type="search" placeholder="${esc(t('filter'))}" value="${esc(state.f)}">`; }
const match = (o) => !state.f || ((o.n.es || '') + ' ' + (o.n.en || '') + ' ' + o.id).toLowerCase().includes(state.f.toLowerCase());

// ---------------- páginas ----------------
function pHome() {
  const c = D;
  const kp = [[V.paths.length, 'kPaths'], [V.forms.length, 'kForms'], [c.items.length + c.pieces.length, 'kItems'], [c.mobs.length + c.chars.length, 'kMobs'], [c.ships.length, 'kShips'], [c.planets.length, 'kPlanets']];
  return `
  <section class="hero">
    <video autoplay muted loop playsinline poster="assets/media/saber-form.jpg"><source src="assets/media/saber-form.mp4" type="video/mp4"></video>
    <div class="in">
      <h1>Vikings Old Republic</h1>
      <p class="lead">${esc(t('heroLead'))}</p>
      <div class="btns"><a class="btn primary" href="#descargas">${esc(t('download'))}</a><a class="btn" href="#caminos">${esc(t('choose'))}</a></div>
      <div class="kpis">${kp.map(([n, k]) => `<div><b>${fmt(n)}</b><span>${esc(t(k))}</span></div>`).join('')}</div>
    </div>
  </section>
  <section class="band"><div class="wrap">
    ${head(t('pathsTitle'), t('pathsLead'), `<a class="btn" href="#caminos">${esc(t('seeAll'))}</a>`)}
    <div class="grid">${V.paths.map(pathCard).join('')}</div>
  </div></section>
  <section class="band alt"><div class="wrap">
    ${head(t('modsTitle'), t('modsLead'))}
    <div class="grid lg">${V.mods.map(modCard).join('')}</div>
  </div></section>
  <section class="band"><div class="wrap">
    ${head(t('clipsTitle'), t('clipsLead'), `<div class="carnav"><button type="button" data-car="-1" aria-label="${esc(t('prev'))}">‹</button><button type="button" data-car="1" aria-label="${esc(t('next'))}">›</button></div>`)}
    <div class="clips" id="car">${Object.keys(V.clips).filter(k => !k.startsWith('form-')).map(k => clip(k)).join('')}</div>
  </div></section>
  <section class="band alt"><div class="wrap">
    ${head(t('galaxyTitle'), t('galaxyLead'), `<a class="btn" href="#planetas">${esc(t('seeAll'))}</a>`)}
    <div class="strip">${c.planets.map(p => `<a href="#planeta-${p.id}"><img src="${p.img}" alt="" loading="lazy">${esc(p.n)}</a>`).join('')}</div>
  </div></section>`;
}
function pathCard(p) {
  return `<a class="card" href="#camino-${p.id}"><div class="row">${pathIco(p)}<div><h3>${esc(L(p.n))}</h3><p>${esc(L(p.tag))}</p></div></div></a>`;
}
function modCard(m) {
  const links = (m.links || []).map(([a, h]) => `<a href="${esc(h)}" target="_blank" rel="noopener">${esc(a)}</a>`).join('');
  return `<div class="card mod"><div class="row" style="justify-content:space-between"><span class="badge" style="--bc:${m.color}">${esc(m.pkg)}</span><span class="st">${esc(m.status === 'live' ? t('live') + ' · ' + t('ver') + ' ' + m.ver : t('soon'))}</span></div>
    <h3>${esc(L(m.n))}</h3><p>${esc(L(m.d))}</p>${links ? `<div class="dl">${links}</div>` : ''}</div>`;
}

function pPaths() {
  return `<section class="band"><div class="wrap">${head(t('paths'), t('pathsLead'))}<div class="grid">${V.paths.map(pathCard).join('')}</div></div></section>`;
}
function pPath(id) {
  const p = V.paths.find(x => x.id === id); if (!p) return pNotFound();
  const skills = p.skills.split(',').map(s => `<span class="tag">${esc(s.trim())}</span>`).join('');
  const own = (p.custom || []).map(k => V.skills[k]).map(s => `<li class="sk">${s.icon ? `<img src="${s.icon}" alt="">` : ''}<span><b>${esc(L(s.n))}</b> — ${esc(L(s.d))}</span></li>`).join('');
  const forms = (id === 'jedi' || id === 'sith') ? `<p style="margin-top:14px"><a class="btn" href="#formas">${esc(t('forms'))} →</a></p>` : '';
  return `<section class="band"><div class="wrap">
    <p><a href="#caminos">← ${esc(t('back'))}</a></p>
    <div class="pathhead">${pathIco(p, 'lg')}<div><h1 style="color:${p.color}">${esc(L(p.n))}</h1><p class="mute" style="font-size:18px;margin:0 0 10px">${esc(L(p.tag))}</p><div class="tags">${p.mods.map(badge).join('')}</div></div></div>
  </div></section>
  <section class="band alt"><div class="wrap cols">
    <div><h2>${esc(t('abilities'))}</h2><div class="abil">${p.abil.map(([k, n, d, c]) => `<div class="ab"><div><span class="key">${esc(keyL(k))}</span></div><div><h4>${esc(L(n))}</h4><p>${esc(L(d))}</p>${c ? `<div style="margin-top:10px;max-width:420px">${clip(c)}</div>` : ''}</div></div>`).join('')}</div></div>
    <div><h2>${esc(t('passives'))}</h2><ul class="clean">${p.pass.map(x => `<li>${esc(L(x))}</li>`).join('')}</ul>
      ${p.gift ? `<h3 style="margin-top:20px">${esc(t('gift'))}</h3><p class="mute">${esc(L(p.gift))}</p>` : ''}
      <h3 style="margin-top:20px">${esc(t('bonus'))}</h3><p class="mute small">${esc(t('bonusLead'))}</p><div class="tags">${skills}</div>
      <h3 style="margin-top:20px">${esc(t('ownSkills'))}</h3><ul class="clean small">${own}</ul>${forms}</div>
  </div></section>
  <section class="band"><div class="wrap">
    <h2>${esc(t('ranks'))}</h2><p class="mute">${esc(t('ranksLead'))}</p>
    <div class="ranks">${p.ranks.map((r, i) => `<div><b>${esc(lang === 'es' ? r[0] : r[1])}</b><span>${[0, 1, 3, 5, 7][i]} ${esc(t('bosses').toLowerCase())}</span></div>`).join('')}</div>
    ${p.clips.length ? `<h2 style="margin-top:30px">${esc(t('clips'))}</h2><div class="gal">${p.clips.map(k => clip(k)).join('')}</div>` : ''}
  </div></section>`;
}

function pForms() {
  return `<section class="band"><div class="wrap">${head(t('forms'), t('formsLead'))}
    <div class="grid wide">${V.forms.map(f => `<div class="card">${f.clip ? clip(f.clip, lang === 'es' ? 'En el juego' : 'In game') : ''}<div class="row" style="justify-content:space-between"><span class="big" style="color:var(--kyber)">${esc(f.num)}</span>${f.only ? `<span class="tag ${f.only === 'sith' ? 'red' : 'blue'}">${esc(t(f.only === 'sith' ? 'onlySith' : 'onlyJedi'))}</span>` : ''}</div><h3>${esc(f.n)}</h3><p class="small">${esc(f.who)}</p><p>${esc(L(f.d))}</p></div>`).join('')}</div>
    <h2 style="margin-top:34px">${esc(t('clips'))}</h2><div class="gal">${['saber-form', 'double-saber', 'saber-clash', 'sith-corridor'].map(k => clip(k)).join('')}</div>
  </div></section>`;
}

function dmgSum(it) { const d = it.s && it.s.dmg; return d ? Object.entries(d).filter(([k]) => k !== 'chop' && k !== 'pickaxe').reduce((a, [, v]) => a + v, 0) : 0; }
function dmgTags(it) {
  const d = (it.s && it.s.dmg) || {}; const NM = { slash: ['Corte', 'Slash'], pierce: ['Perforación', 'Pierce'], blunt: ['Contundente', 'Blunt'], fire: ['Fuego', 'Fire'], lightning: ['Rayo', 'Lightning'], frost: ['Hielo', 'Frost'], poison: ['Veneno', 'Poison'], spirit: ['Espíritu', 'Spirit'], chop: ['Tala', 'Chop'], pickaxe: ['Pico', 'Pickaxe'], true: ['Verdadero', 'True'] };
  return Object.entries(d).map(([k, v]) => `<span>${esc((NM[k] || [k, k])[lang === 'es' ? 0 : 1])} ${fmt(v)}</span>`).join('');
}
const pfId = id => `<code class="pfid">${esc(id)}</code>`;
const pfLine = id => `<p class="pf"><span class="pfl">Prefab</span><code class="pfc" title="${esc(t('spawnHint'))}">${esc(id)}</code><button type="button" class="pfcopy" data-copy="${esc(id)}">${esc(t('copy'))}</button></p>`;
const itemClipList = id => [...((V.shipClips || {})[id] || []), ...((V.itemClips || {})[id] || [])];
function itemCard(it) {
  const tg = (it.tags || []).map(x => `<span class="tag ${x === 'unique' ? 'gold' : x === 'beskar' ? 'red' : x === 'clone' ? 'blue' : x === 'gift' ? 'green' : ''}">${esc(t(x))}</span>`).join('');
  let info = '';
  if (it.cat === 'weapon' && it.s && it.s.dmg) info = `<div class="row" style="gap:8px;align-items:baseline"><span class="big">${fmt(dmgSum(it))}</span><span class="mute small">${esc(t('dmgTotal'))}</span></div><div class="dmg">${dmgTags(it)}</div>`;
  else if (it.s && it.s.armor) info = `<div class="row" style="gap:8px;align-items:baseline"><span class="big">${fmt(it.s.armor)}</span><span class="mute small">${esc(t('armorV'))}${it.s.armorLvl ? ` (+${fmt(it.s.armorLvl)} ${esc(t('perLvl'))})` : ''}</span></div>`;
  if (!info && it.from && it.from.length) info = `<p class="small" style="margin:0">${esc(t('dropFrom'))}: ${esc(it.from.slice(0, 3).map(([m]) => nm(m)).join(', '))}${it.from.length > 3 ? '…' : ''}</p>`;
  if (it.s && it.s.food) info = `<div class="dmg"><span>${esc(t('hp'))} ${fmt(it.s.food[0])}</span><span>${esc(t('st'))} ${fmt(it.s.food[1])}</span>${it.s.food[2] ? `<span>${esc(t('eitr'))} ${fmt(it.s.food[2])}</span>` : ''}</div>`;
  return `<button type="button" class="card" data-item="${esc(it.id)}"><div class="row">${ico(it.icon, L(it.n))}<div><h3>${esc(L(it.n))}</h3>${badge(it.mod)}${pfId(it.id)}</div></div>${info}${itemClipList(it.id).length ? `<span class="tag vid">▶ ${esc(t('hasVideo'))}</span>` : ''}${tg ? `<div class="tags">${tg}</div>` : ''}</button>`;
}
function pWeapons() {
  const subs = [['all', t('all')], ['saber', t('saber')], ['rifle', t('rifle')], ['pistol', t('pistol')], ['dual', t('dual')], ['heavy', t('heavy')], ['melee', t('melee')], ['explosive', t('explosive')], ['shield', t('shield')]];
  const list = D.items.filter(i => i.cat === 'weapon' && (state.wsub === 'all' || i.sub === state.wsub) && match(i)).sort((a, b) => dmgSum(b) - dmgSum(a));
  return `<section class="band"><div class="wrap">${head(t('weapons'), lang === 'es' ? 'Daño base en calidad 1 (sin munición). Los blásters suman el daño del cartucho Tibanna.' : 'Base damage at quality 1 (without ammo). Blasters add the damage of the Tibanna cartridge.', filterBox())}
    ${chips(subs, state.wsub, 'wsub')}
    <div class="grid" id="list">${list.map(itemCard).join('') || `<p class="empty">${esc(t('none'))}</p>`}</div></div></section>`;
}
function pArmor() {
  const lines = [['all', t('allm')], ['clone', t('clone')], ['imperial', t('imperial')], ['beskar', t('beskar')], ['unique', t('unique')], ['capes', t('capes')]];
  const arm = D.items.filter(i => i.cat === 'armor');
  let body = '';
  if (state.aline === 'capes') {
    const list = arm.filter(i => !i.set && match(i));
    body = `<div class="grid">${list.map(itemCard).join('') || `<p class="empty">${esc(t('none'))}</p>`}</div>`;
  } else {
    const sets = {};
    for (const i of arm) if (i.set) (sets[i.set] = sets[i.set] || []).push(i);
    const order = { helmet: 0, chest: 1, legs: 2 };
    const ok = Object.entries(sets).filter(([k, ps]) => (state.aline === 'all' || ps.some(p => (p.tags || []).includes(state.aline))) &&
      (!state.f || (k + ' ' + (D.setn[k] ? D.setn[k].es + ' ' + D.setn[k].en : '') + ' ' + ps.map(p => p.n.es + ' ' + p.n.en + ' ' + (p.d ? p.d.es + ' ' + p.d.en : '')).join(' ')).toLowerCase().includes(state.f.toLowerCase())));
    body = `<div class="grid lg">${ok.map(([k, ps]) => {
      ps.sort((a, b) => (order[a.sub] ?? 9) - (order[b.sub] ?? 9));
      const best = {}; for (const p of ps) best[p.sub] = Math.max(best[p.sub] || 0, (p.s && p.s.armor) || 0);
      const tot = Object.values(best).reduce((a, x) => a + x, 0);
      const tags = [...new Set(ps.flatMap(p => p.tags || []))].map(x => `<span class="tag ${x === 'unique' ? 'gold' : x === 'beskar' ? 'red' : x === 'clone' ? 'blue' : ''}">${esc(t(x))}</span>`).join('');
      const sn = D.setn[k] ? L(D.setn[k]) : k;
      return `<div class="card"><div class="row" style="justify-content:space-between"><h3>${esc(sn)}</h3>${badge(ps[0].mod)}</div>
        <div class="icorow">${ps.map(p => `<button type="button" class="ico" data-item="${esc(p.id)}" title="${esc(L(p.n) + ' · ' + p.id)}" style="cursor:pointer;padding:0">${p.icon ? `<img src="${esc(p.icon)}" alt="${esc(L(p.n))}" loading="lazy">` : '?'}</button>`).join('')}</div>
        <div class="pfids">${ps.map(p => pfId(p.id)).join('')}</div>
        <div class="row" style="gap:8px;align-items:baseline"><span class="big">${fmt(tot)}</span><span class="mute small">${esc(t('armorV'))} · ${ps.length} ${esc(t('pieces'))}</span></div>${tags ? `<div class="tags">${tags}</div>` : ''}</div>`;
    }).join('') || `<p class="empty">${esc(t('none'))}</p>`}</div>`;
  }
  return `<section class="band"><div class="wrap">${head(t('armor'), t('armorLead'), filterBox())}${chips(lines, state.aline, 'aline')}${body}</div></section>`;
}
function bars(rows, max, col) {
  return `<div class="bars">${rows.map(([l, v]) => `<div><span>${esc(l)}</span><i style="--w:${Math.min(100, (v / max) * 100)}%;--bcol:${col}"></i><em>${fmt(v)}</em></div>`).join('')}</div>`;
}
function pShips() {
  const kinds = ['ship', 'speeder', 'walker', 'tank', 'defense', 'droid'];
  const by = k => D.ships.filter(s => s.kind === k);
  const fotos = D.ships.filter(s => s.img);
  return `<section class="band"><div class="wrap">${head(t('ships'), t('shipsLead'))}
    ${fotos.length ? `<h2 style="margin-top:20px">${esc(t('newShips'))}</h2><p class="small">${esc(t('newShipsLead'))}</p><div class="clips" tabindex="0" role="group" aria-label="${esc(t('newShips'))}">${fotos.map(s => `<button type="button" class="foto" data-item="${esc(s.id)}"><img src="${esc(s.img)}" width="1200" height="675" loading="lazy" alt=""><span>${esc(L(s.n))}</span></button>`).join('')}</div>` : ''}
    <h2 style="margin-top:28px">${esc(t('flightKeys'))}</h2><p class="small">${esc(t('flightKeysLead'))}</p><div class="keys">${V.shipKeys.map(([k, d]) => `<div><span class="key">${esc(L(k))}</span><p>${esc(L(d))}</p></div>`).join('')}</div>
    ${kinds.map(k => by(k).length ? `<h2 style="margin-top:20px">${esc(t(k))}</h2><div class="grid">${by(k).map(s => {
      const w = (s.w || []).map(([a, n]) => `<span class="tag${a === 'roll' ? ' blue' : ''}">${n > 1 ? n + ' ' : ''}${esc(t(a === 'seats' && n === 1 ? 'seat1' : a))}</span>`).join('');
      const sp = s.fl ? bars([[t('speed'), s.fl.ForwardSpeed], [t('boost'), s.fl.ForwardBoostSpeed]], 140, '#5cc2ff') : '';
      return `<button type="button" class="card" data-item="${esc(s.id)}"><div class="row">${ico(s.icon, L(s.n), 'lg')}<div><h3>${esc(L(s.n))}</h3>${badge('ships')}${pfId(s.id)}</div></div>${s.soon ? `<div class="tags">${soonTag(s)}</div>` : ''}${sp}${(V.shipClips || {})[s.id] ? `<span class="tag vid">▶ ${esc(t('hasVideo'))}</span>` : ''}${w ? `<div class="tags">${w}</div>` : ''}</button>`;
    }).join('')}</div>` : '').join('')}
    <h2 style="margin-top:34px">${esc(t('clips'))}</h2><div class="gal">${[...new Set(Object.values(V.shipClips || {}).flat())].map(k => clip(k)).join('')}</div>
  </div></section>`;
}
const canonOf = id => (V.canonBoss || {})[id];
const hpOf = m => { const c = canonOf(m.id); return c ? Math.round(m.hp * c[0]) : m.hp; };
const canonTag = c => `×${fmt(c[0])} ${t('hpW')} · ×${fmt(c[1])} ${t('dmgW')} · ${t('bossBar')}`;
function mobCard(m, sub) {
  const ini = L(m.n).replace(/^(The|El|La|Los|Las)\s+/, '')[0];
  return `<button type="button" class="card mob" data-mob="${esc(m.id)}"><span class="av"${m.boss ? ' style="background:#3a1611;color:#ffb3a6"' : ''}>${esc(ini)}</span><div class="tx"><h3>${esc(L(m.n))}</h3><p>${sub}</p>${pfId(m.id)}</div><span class="hp">${fmt(hpOf(m))}</span></button>`;
}
function openMob(id) {
  const m = D.mobs.find(x => x.id === id) || D.chars.find(x => x.id === id); if (!m) return;
  const kv = [[t('hp'), fmt(hpOf(m))]];
  if (canonOf(m.id)) kv.push([t('canonBoss'), canonTag(canonOf(m.id))]);
  if (m.lv) kv.push([t('level'), m.lv]);
  if (m.spd) kv.push([t('runspd'), fmt(m.spd) + ' m/s']);
  if (m.f) kv.push([t('mod') === 'Mod' ? (lang === 'es' ? 'Facción' : 'Faction') : '', L(D.fac[m.f])]);
  if (m.wp) kv.push([t('weapon'), nm(m.wp)]);
  document.getElementById('mBody').innerHTML = `<div class="row" style="margin-right:44px"><span class="av" style="width:64px;height:64px;border-radius:14px;display:grid;place-items:center;font:700 28px var(--hd);background:#1d2430">${esc(L(m.n)[0])}</span><div><h2 id="mTitle" style="margin:0 0 6px">${esc(L(m.n))}</h2>${badge('mobs')}${m.boss ? ` <span class="tag red">${esc(t('boss'))}</span>` : ''}</div></div>${pfLine(m.id)}
    <div class="kv">${kv.map(([a, b]) => `<div><span>${esc(a)}</span><b>${esc(b)}</b></div>`).join('')}</div>
    ${m.atk ? `<h3>${esc(t('attacks'))}</h3><div class="dmg" style="margin-bottom:12px">${m.atk.map(([n, v]) => `<span>${esc(L(n))} ${fmt(v)}</span>`).join('')}</div>` : ''}
    ${m.drops ? `<h3>${esc(t('drops'))}</h3><div class="recipe" style="margin-bottom:12px">${m.drops.map(([d, c, q]) => `<span>${iconOf(d) ? `<img src="${esc(iconOf(d))}" alt="">` : '<i class="nx"></i>'}${esc(nm(d))}${q ? ` ×${esc(q)}` : ''} · ${c}%</span>`).join('')}</div>` : ''}
    <p class="small"><b>${esc(t('where'))}:</b> ${esc((m.w || []).join(' · ') || '—')}</p>`;
  const lo = (window.VOR_LORE || {})[m.id] || (m.f && (window.VOR_FACLORE || {})[m.f]);
  if (lo) document.getElementById('mBody').insertAdjacentHTML('beforeend', `<p style="color:#cfd6e1;border-left:3px solid var(--line);padding-left:12px;margin-top:10px">${esc(lo[lang === 'es' ? 0 : 1])}</p>`);
  document.getElementById('modal').hidden = false; document.getElementById('mClose').focus();
}
function srcLine(it) {
  let h = '';
  if (it.from && it.from.length) h += `<p class="small"><b>${esc(t('dropFrom'))}:</b> ${it.from.map(([m, c]) => `<a href="#" data-mob="${esc(m)}">${esc(nm(m))}</a> (${c}%)`).join(', ')}</p>`;
  if (it.forage) h += `<p class="small"><b>${esc(t('forage'))}:</b> ${it.forage.map(p => `<a href="#planeta-${esc(p.toLowerCase().replace(/ /g, '-'))}">${esc(p)}</a>`).join(', ')}</p>`;
  return h;
}
function mechExtra(id) {
  const X = D.xc;
  if (id === 'ciber') return `<h4 style="margin-top:8px">${esc(t('implants'))}</h4>` + X.zones.map((z, i) => {
    const l = X.implants.filter(im => im.z === i); if (!l.length) return '';
    return `<details><summary>${esc(L(z))} (${l.length})</summary><ul class="clean small">${l.map(im => `<li><b>${esc(L(im.n))}</b> — ${esc(L(im.d)).replace(/\n/g, ' ')}</li>`).join('')}</ul></details>`;
  }).join('');
  if (id === 'senado') return `<details><summary>${esc(t('laws'))} (${X.laws.length})</summary><ul class="clean small">${X.laws.map(l => `<li><b>${esc(L(l.n))}</b> — ${esc(L(l.d))}</li>`).join('')}</ul></details>`;
  if (id === 'jabba') {
    const rw = r => esc(r.replace(/Coins:/g, lang === 'es' ? 'monedas ' : 'coins ').replace(/Rep:/g, 'rep '));
    return `<details><summary>${esc(t('bounties'))} (${X.jabba.bounty.length})</summary><div class="tw"><table><thead><tr><th>${esc(t('mobs'))}</th><th>${esc(t('reward'))}</th></tr></thead><tbody>${X.jabba.bounty.map(b => `<tr><td>${esc(nm(b.t))}${b.n > 1 ? ' ×' + b.n : ''}${b.boss ? ` <span class="mute small">(${esc(t('after'))} ${esc(nm(b.boss))})</span>` : ''}</td><td>${rw(b.rw)}</td></tr>`).join('')}</tbody></table></div></details>
      <details><summary>${esc(t('fetches'))} (${X.jabba.fetch.length})</summary><div class="tw"><table><tbody>${X.jabba.fetch.map(b => `<tr><td>${esc(nm(b.t))} ×${b.n}</td><td>${rw(b.rw)}</td></tr>`).join('')}</tbody></table></div></details>
      <details><summary>${esc(t('bmTitle'))} (${X.bm.length})</summary><div class="tw"><table><thead><tr><th></th><th>${esc(t('priceC'))}</th><th>${esc(t('minBoss'))}</th></tr></thead><tbody>${X.bm.map(b => `<tr><td>${esc(nm(b.id))}${b.stack > 1 ? ' ×' + b.stack : ''}</td><td>${fmt(b.price)}</td><td>${b.boss}</td></tr>`).join('')}</tbody></table></div></details>`;
  }
  return '';
}
function pMobs() {
  const tabs = [['bosses', t('bosses')], ['creatures', t('creatures')], ['chars', t('chars')]];
  let body = '';
  if (state.mtab === 'bosses') {
    const bossCard = b => {
      const m = D.mobs.find(x => x.id === b.id) || D.chars.find(x => x.id === b.id), cb = canonOf(b.id);
      return `<div class="card"><div class="row" style="justify-content:space-between"><h3>${esc(nm(b.id))}</h3>${m && m.hp ? `<span class="hp">${fmt(hpOf(m))} ${esc(t('hp').toLowerCase())}</span>` : ''}</div><p class="small" style="color:var(--gold)">${esc(b.where)}</p>${pfId(b.id)}${cb ? `<p class="small canon">${esc(canonTag(cb))}</p>` : ''}<p>${esc(L(b.d))}</p>${b.clip ? clip(b.clip) : ''}${m ? `<button type="button" class="chip" data-mob="${esc(b.id)}" style="align-self:flex-start">${esc(lang === 'es' ? 'Ver ficha y botín' : 'Stats and loot')}</button>` : ''}</div>`;
    };
    body = `<h2 style="margin-top:18px">${esc(t('bossBeasts'))}</h2><div class="grid lg">${V.bosses.filter(b => b.g !== 'char').map(bossCard).join('')}</div>
      <h2 style="margin-top:28px">${esc(t('bossChars'))}</h2><p class="note" style="margin:8px 0 14px">${esc(t('canonLead'))}</p><div class="grid lg">${V.bosses.filter(b => b.g === 'char').map(bossCard).join('')}</div>`;
  } else if (state.mtab === 'creatures') {
    const g = [['people', t('people')], ['beast', t('beast')], ['droid', t('droids')]];
    body = g.map(([k, l]) => {
      const list = D.mobs.filter(m => m.g === k && match(m));
      return list.length ? `<h2 style="margin-top:18px">${esc(l)}</h2><div class="grid">${list.map(m => mobCard(m, esc(m.w.join(' · ') || '—'))).join('')}</div>` : '';
    }).join('') || `<p class="empty">${esc(t('none'))}</p>`;
  } else {
    const facs = Object.keys(D.fac);
    body = facs.map(f => {
      const list = D.chars.filter(c => c.f === f && match(c));
      return list.length ? `<h2 style="margin-top:18px">${esc(L(D.fac[f]))}</h2><div class="grid">${list.map(c => mobCard(c, esc([c.wp ? nm(c.wp) : '', c.w.join(' · ')].filter(Boolean).join(' — ') || '—'))).join('')}</div>` : '';
    }).join('') || `<p class="empty">${esc(t('none'))}</p>`;
  }
  return `<section class="band"><div class="wrap">${head(t('mobs'), t('mobsLead'), state.mtab === 'bosses' ? '' : filterBox())}${chips(tabs, state.mtab, 'mtab')}${body}</div></section>`;
}
function pPlanets() {
  return `<section class="band"><div class="wrap">${head(t('planets'), t('planetsLead'))}
    <div class="planets">${D.planets.map(p => `<a class="planet" href="#planeta-${p.id}"><img src="${p.img}" alt="" loading="lazy"><b>${esc(p.n)}</b><span>${esc(L({ es: p.b[0], en: p.b[1] }))}</span></a>`).join('')}</div></div></section>`;
}
function pPlanet(id) {
  const p = D.planets.find(x => x.id === id); if (!p) return pNotFound();
  const kv = [[t('biome'), L({ es: p.b[0], en: p.b[1] })], [t('weather'), p.weather.map(L).join(', ') || '—'], [t('radius'), fmt(p.r) + ' m']];
  if (p.storm) kv.push([t('storm'), p.storm + ' ' + t('min')]);
  const KIND = [['Cueva', 'Cave'], ['Arena', 'Arena'], ['Templo', 'Temple'], ['Fortaleza', 'Fortress'], ['Ciudad', 'City'], ['Aldea', 'Village'], ['Ruinas', 'Ruins'], ['Industria', 'Industry'], ['Naturaleza', 'Nature']];
  return `<section class="band"><div class="wrap">
    <p><a href="#planetas">← ${esc(t('back'))}</a></p>
    <div class="pathhead"><img src="${p.img}" alt="" style="width:150px;height:150px"><div><h1>${esc(p.n)}</h1><p class="mute" style="font-size:18px;max-width:720px">${esc(L(p.d))}</p><div class="tags">${badge('worlds')}</div></div></div>
    <div class="kv">${kv.map(([a, b]) => `<div><span>${esc(a)}</span><b>${esc(b)}</b></div>`).join('')}</div>
    ${(V.planetClips || {})[p.id] ? `<h2 style="margin-top:26px">${esc(t('clips'))}</h2><div class="gal">${V.planetClips[p.id].map(k => clip(k)).join('')}</div>` : ''}
    ${p.senate ? `<p class="note"><b>${esc(t('senate'))}:</b> ${esc(t('price'))} ${fmt(p.senate[0])} · ${esc(t('income'))} ${fmt(p.senate[1])} · ${esc(t('upkeep'))} ${fmt(p.senate[2])}</p>` : ''}
  </div></section>
  <section class="band alt"><div class="wrap cols">
    <div><h2>${esc(t('places'))}</h2>${p.places.length ? `<div class="grid lg">${p.places.map(pl => `<div class="place"><h4>${esc(L(pl.n))}</h4><div class="tags" style="margin-bottom:8px">${pl.k >= 0 ? `<span class="tag">${esc(KIND[pl.k][lang === 'es' ? 0 : 1])}</span>` : ''}${pl.dg ? `<span class="tag gold">${esc(t('dungeon'))}</span>` : ''}</div>${Object.keys(pl.g).length ? `<p class="small mute"><b style="color:var(--ink)">${esc(t('garrison'))}:</b> ${Object.entries(pl.g).map(([m, n]) => esc(nm(m)) + (n > 1 ? ' ×' + n : '')).join(', ')}</p>` : ''}</div>`).join('')}</div>` : '<p class="mute">—</p>'}</div>
    <div><h2>${esc(t('ores'))}</h2><div class="tags">${p.ores.map(o => `<span class="tag gold">${esc(L(o))}</span>`).join('') || '—'}</div>
      <h2 style="margin-top:22px">${esc(t('wild'))}</h2><div class="tags">${p.wild.map(w => `<span class="tag green">${esc(nm(w))}</span>`).join('') || '—'}</div></div>
  </div></section>`;
}
function pProfs() {
  return `<section class="band"><div class="wrap">${head(t('profs'), t('profsLead'))}
    <div class="grid lg">${V.professions.map(p => `<div class="card"><div class="row">${ico(iconOf(p.icon), L(p.n))}<h3>${esc(L(p.n))}</h3></div><p>${esc(L(p.d))}</p>${badge('core')}${p.clip ? clip(p.clip) : ''}</div>`).join('')}</div></div></section>`;
}
function pMech() {
  return `<section class="band"><div class="wrap">${head(t('mech'), t('mechLead'))}
    <div class="scroll" style="display:flex;gap:8px;margin-bottom:20px">${V.mech.map(m => `<a class="chip" style="display:inline-flex;align-items:center;flex:none" href="#m-${m.id}">${esc(L(m.n))}</a>`).join('')}</div>
    <div class="grid lg">${V.mech.map(m => `<article class="card" id="m-${m.id}"><div class="row" style="justify-content:space-between"><h3>${esc(L(m.n))}</h3>${badge(m.mod)}</div>${m.soon ? `<div class="tags" style="margin-bottom:8px">${soonTag(m)}</div>` : ''}${L(m.b).map(x => `<p>${esc(x)}</p>`).join('')}${mechExtra(m.id)}${m.clip ? clip(m.clip) : ''}${m.shots ? shots(m.shots) : ''}</article>`).join('')}</div></div></section>`;
}
function pGames() {
  return `<section class="band"><div class="wrap">${head(t('games'), t('gamesLead'))}
    <div class="grid lg">${V.games.map(g => `<article class="card"><h3>${esc(L(g.n))}</h3><p>${esc(L(g.d))}</p>${g.clip ? clip(g.clip) : ''}</article>`).join('')}</div></div></section>`;
}
function costRow(r) { return `<div class="recipe">${(r || []).map(([id, n]) => `<span>${iconOf(id) ? `<img src="${esc(iconOf(id))}" alt="">` : '<i class="nx"></i>'}${esc(nm(id))} ×${fmt(n)}</span>`).join('')}</div>`; }
function pBuild() {
  const cats = [...new Map(D.pieces.map(p => [p.c.en, p.c])).values()];
  const cur = state.bcat || cats[0].en;
  const list = D.pieces.filter(p => p.c.en === cur && match(p));
  return `<section class="band"><div class="wrap">${head(t('build'), t('buildLead'), filterBox())}
    ${chips(cats.map(c => [c.en, L(c)]), cur, 'bcat')}
    <div class="grid sm">${list.map(p => `<button type="button" class="card" data-item="${esc(p.id)}"><div class="row">${ico(p.icon, L(p.n))}<div><h3 style="font-size:16px">${esc(L(p.n))}</h3>${badge(p.mod)}${pfId(p.id)}</div></div></button>`).join('') || `<p class="empty">${esc(t('none'))}</p>`}</div></div></section>`;
}
function pItems() {
  const groups = [['material', t('material')], ['shipparts', t('shipparts')], ['ammo', t('ammo')], ['foods', t('foods')], ['meat', t('meat')], ['trophy', t('trophy')], ['credit', t('credit')]];
  const pick = i => state.ocat === 'material' ? (i.cat === 'material' && ['material', 'ore', 'crystal'].includes(i.sub)) || i.cat === 'tool' || (i.cat === 'food' && i.sub === 'material')
    : state.ocat === 'shipparts' ? i.sub === 'shipparts' : state.ocat === 'ammo' ? i.cat === 'ammo' : state.ocat === 'foods' ? (i.cat === 'food' && ['food', 'potion'].includes(i.sub)) || i.sub === 'food'
    : state.ocat === 'meat' ? i.cat === 'food' && i.sub === 'meat' : state.ocat === 'trophy' ? i.cat === 'trophy' : i.sub === 'credit';
  const list = D.items.filter(i => pick(i) && match(i));
  return `<section class="band"><div class="wrap">${head(t('items'), state.ocat === 'trophy' ? t('trophyLead') : t('itemsLead'), filterBox())}${chips(groups, state.ocat, 'ocat')}
    <div class="grid">${list.map(itemCard).join('') || `<p class="empty">${esc(t('none'))}</p>`}</div></div></section>`;
}
function pFood() {
  const g = [['food', t('dishes')], ['potion', t('potions')], ['meat', t('meat')], ['material', t('spices')]];
  const cur = state.fcat || 'food';
  const list = D.items.filter(i => i.cat === 'food' && i.sub === cur && match(i));
  if (cur === 'food') list.sort((a, b) => ((b.s && b.s.food && b.s.food[0] + b.s.food[1]) || 0) - ((a.s && a.s.food && a.s.food[0] + a.s.food[1]) || 0));
  return `<section class="band"><div class="wrap">${head(t('foodN'), t('foodLead'), filterBox())}${chips(g, cur, 'fcat')}
    <div class="grid">${list.map(itemCard).join('') || `<p class="empty">${esc(t('none'))}</p>`}</div></div></section>`;
}
function pDownloads() {
  return `<section class="band"><div class="wrap">${head(t('dl'), t('dlLead'))}<p class="note">${esc(t('together'))}</p>
    <div class="grid lg" style="margin-top:18px">${V.mods.map(modCard).join('')}</div>
    <p class="note" style="margin-top:22px">${esc(t('supp'))} <a href="${V.links.kofi}" target="_blank" rel="noopener">Ko-fi</a> · <a href="${V.links.discord}" target="_blank" rel="noopener">Discord</a></p></div></section>`;
}
function pSearch() {
  const q = state.q.trim().toLowerCase();
  if (!q) return `<section class="band"><div class="wrap"><p class="empty">${esc(t('nores'))}</p></div></section>`;
  const hit = o => (L(o.n) + ' ' + (o.n && o.n.en || '') + ' ' + (o.id || '')).toLowerCase().includes(q);
  const groups = [
    [t('paths'), V.paths.filter(hit).map(p => `<a class="card" href="#camino-${p.id}"><h3>${esc(L(p.n))}</h3></a>`)],
    [t('weapons') + ' / ' + t('armor') + ' / ' + t('items'), D.items.filter(hit).slice(0, 60).map(itemCard)],
    [t('ships'), D.ships.filter(hit).map(s => `<button type="button" class="card" data-item="${esc(s.id)}"><h3>${esc(L(s.n))}</h3></button>`)],
    [t('mobs'), [...D.mobs, ...D.chars].filter(hit).slice(0, 40).map(m => mobCard(m, esc((m.w || []).join(' · ') || '—')))],
    [t('planets'), D.planets.filter(p => p.n.toLowerCase().includes(q)).map(p => `<a class="planet" href="#planeta-${p.id}"><img src="${p.img}" alt=""><b>${esc(p.n)}</b></a>`)],
    [t('build'), D.pieces.filter(hit).slice(0, 40).map(p => `<button type="button" class="card" data-item="${esc(p.id)}"><div class="row">${ico(p.icon, L(p.n))}<h3 style="font-size:16px">${esc(L(p.n))}</h3></div></button>`)],
    [t('mech'), V.mech.filter(m => (L(m.n) + ' ' + L(m.b).join(' ')).toLowerCase().includes(q)).map(m => `<a class="card" href="#mecanicas"><h3>${esc(L(m.n))}</h3></a>`)]
  ].filter(g => g[1].length);
  return `<section class="band"><div class="wrap"><h1>${esc(t('results'))} “${esc(state.q)}”</h1>${groups.map(([h, l]) => `<h2 style="margin-top:22px">${esc(h)}</h2><div class="grid">${l.join('')}</div>`).join('') || `<p class="empty">${esc(t('nores'))}</p>`}</div></section>`;
}
function pNotFound() { return `<section class="band"><div class="wrap"><p class="empty">404</p></div></section>`; }

// ---------------- ficha (modal) ----------------
function openItem(id) {
  const it = D.items.find(x => x.id === id) || D.ships.find(x => x.id === id) || D.pieces.find(x => x.id === id);
  if (!it) return;
  const s = it.s || {};
  const kv = [];
  if (s.dmg) kv.push([t('dmgTotal'), fmt(dmgSum(it)) + (s.dmgLvl ? ` (+${fmt(Object.values(s.dmgLvl).reduce((a, b) => a + b, 0))} ${t('perLvl')})` : '')]);
  if (s.armor != null && s.armor !== 0) kv.push([t('armorV'), fmt(s.armor) + (s.armorLvl ? ` (+${fmt(s.armorLvl)})` : '')]);
  if (s.block) kv.push([t('block'), fmt(s.block)]);
  if (s.stam) kv.push([t('stam'), fmt(s.stam)]);
  if (s.knock) kv.push([t('knock'), fmt(s.knock)]);
  if (s.dur) kv.push([t('dur'), fmt(s.dur) + (s.durLvl ? ` (+${fmt(s.durLvl)})` : '')]);
  if (s.weight != null) kv.push([t('weight'), fmt(s.weight)]);
  if (s.move) kv.push([t('move'), (s.move > 0 ? '+' : '') + Math.round(s.move * 100) + '%']);
  if (s.maxq) kv.push([t('maxq'), fmt(s.maxq)]);
  if (s.food) { kv.push([t('hp'), fmt(s.food[0])], [t('st'), fmt(s.food[1])]); if (s.food[2]) kv.push([t('eitr'), fmt(s.food[2])]); if (s.food[3]) kv.push([t('regen'), fmt(s.food[3])]); if (s.food[4]) kv.push([t('dura'), fmt(s.food[4]) + ' min']); }
  if (it.fl) kv.push([t('speed'), fmt(it.fl.ForwardSpeed)], [t('boost'), fmt(it.fl.ForwardBoostSpeed)]);
  const res = s.res ? Object.entries(s.res).map(([k, v]) => `${k}: ${v}`).join(' · ') : '';
  const tags = (it.tags || []).map(x => `<span class="tag ${x === 'unique' ? 'gold' : x === 'beskar' ? 'red' : x === 'clone' ? 'blue' : ''}">${esc(t(x))}</span>`).join('');
  const st = it.st ? `<p class="small"><b>${esc(t('station'))}:</b> ${esc(L(it.st))}${it.st.lvl ? ` · ${esc(t('lvl'))} ${it.st.lvl}` : ''}</p>` : '';
  document.getElementById('mBody').innerHTML = `
    <div class="row" style="margin-right:44px">${ico(it.icon, L(it.n), 'lg')}<div><h2 id="mTitle" style="margin:0 0 6px">${esc(L(it.n))}</h2>${badge(it.mod)} ${soonTag(it)}</div></div>${pfLine(it.id)}
    ${it.img ? `<img class="mfoto" src="${esc(it.img)}" width="1200" height="675" alt="${esc(L(it.n))}">` : ''}
    ${L(it.d) ? `<p style="margin-top:14px;color:#cfd6e1">${esc(L(it.d))}</p>` : ''}
    ${s.dmg ? `<div class="dmg" style="margin:10px 0">${dmgTags(it)}</div>` : ''}
    ${kv.length ? `<div class="kv">${kv.map(([a, b]) => `<div><span>${esc(a)}</span><b>${esc(b)}</b></div>`).join('')}</div>` : ''}
    ${res ? `<p class="small"><b>${esc(t('res'))}:</b> ${esc(res)}</p>` : ''}
    ${tags ? `<div class="tags" style="margin:10px 0">${tags}</div>` : ''}
    ${it.dropBy ? `<p class="small"><b>${esc(t('dropBy'))}:</b> ${esc(it.dropBy.map(nm).join(', '))}</p>` : ''}
    ${srcLine(it)}
    ${st}
    ${it.r && it.r.length ? `<h3 style="margin-top:14px">${esc(t('recipe'))}</h3>${costRow(it.r)}` : ''}
    ${it.parts ? `<h3 style="margin-top:14px">${esc(t('parts'))}</h3>${costRow(it.parts)}` : ''}
    ${it.u && it.u.length ? `<h3 style="margin-top:14px">${esc(t('upgrade'))}</h3>${costRow(it.u)}` : ''}
    ${itemClipList(it.id).length ? `<h3 style="margin-top:14px">${esc(t('clips'))}</h3><div class="gal mgal">${itemClipList(it.id).map(k => clip(k)).join('')}</div>` : ''}`;
  const m = document.getElementById('modal'); m.hidden = false; document.getElementById('mClose').focus();
  wireVideos();
}
function closeModal() { document.querySelectorAll('#mBody video').forEach(v => { try { v.pause(); } catch (er) {} }); document.getElementById('modal').hidden = true; }

// ---------------- router ----------------
let lastRoute = null;
function route() {
  if (!D) return;
  const h = (location.hash || '#inicio').slice(1) || 'inicio';
  let html, navKey = h;
  if (h === 'inicio') html = pHome();
  else if (h === 'caminos') html = pPaths();
  else if (h.startsWith('camino-')) { html = pPath(h.slice(7)); navKey = 'caminos'; }
  else if (h === 'formas') html = pForms();
  else if (h === 'armas') html = pWeapons();
  else if (h === 'armaduras') html = pArmor();
  else if (h === 'naves') html = pShips();
  else if (h === 'criaturas') html = pMobs();
  else if (h === 'planetas') html = pPlanets();
  else if (h.startsWith('planeta-')) { html = pPlanet(h.slice(8)); navKey = 'planetas'; }
  else if (h === 'profesiones') html = pProfs();
  else if (h === 'mecanicas' || h.startsWith('m-')) { html = pMech(); navKey = 'mecanicas'; }
  else if (h === 'minijuegos') html = pGames();
  else if (h === 'construccion') html = pBuild();
  else if (h === 'objetos') html = pItems();
  else if (h === 'descargas') html = pDownloads();
  else if (h === 'comida') html = pFood();
  else if (h === 'buscar') html = pSearch();
  else html = pNotFound();
  if (navKey !== lastRoute) state.f = '';
  app.innerHTML = html;
  document.querySelectorAll('#nav a').forEach(a => a.setAttribute('aria-current', a.dataset.k === navKey ? 'page' : 'false'));
  if (h.startsWith('m-')) { const el = document.getElementById(h); if (el) el.scrollIntoView(); }
  else if (navKey !== lastRoute || h !== lastRoute) window.scrollTo(0, 0);
  lastRoute = h;
  wireVideos();
}
function rerender(keepFocus) {
  const pos = window.scrollY; const f = document.activeElement && document.activeElement.id === 'flt';
  const sel = f ? document.getElementById('flt').selectionStart : 0;
  lastRoute = (location.hash || '#inicio').slice(1) || 'inicio';
  const saved = state.f; route(); state.f = saved;
  window.scrollTo(0, pos);
  if (f) { const el = document.getElementById('flt'); if (el) { el.focus(); try { el.setSelectionRange(sel, sel); } catch (e) {} } }
}

// autoplay de clips cuando se ven
let vo = null;
function wireVideos() {
  if (vo) vo.disconnect();
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  vo = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting && !reduce) { v.play().catch(() => {}); } else v.pause(); }), { threshold: 0.35 });
  document.querySelectorAll('.clip video').forEach(v => vo.observe(v));
}

function applyLang() {
  document.documentElement.lang = lang;
  document.getElementById('lang-es').setAttribute('aria-pressed', lang === 'es');
  document.getElementById('lang-en').setAttribute('aria-pressed', lang === 'en');
  document.getElementById('q').placeholder = t('search');
  document.getElementById('nav').innerHTML = NAV.map(([h, k]) => `<a href="#${h}" data-k="${h}">${esc(t(k))}</a>`).join('');
  document.getElementById('footNote').textContent = t('footNote');
  document.getElementById('mClose').setAttribute('aria-label', t('close'));
  route();
}

function copyId(btn) {
  const v = btn.dataset.copy;
  const done = ok => { btn.textContent = t(ok ? 'copied' : 'copyFail'); btn.classList.toggle('ok', ok); clearTimeout(btn._t); btn._t = setTimeout(() => { btn.textContent = t('copy'); btn.classList.remove('ok'); }, 1600); };
  const fallback = () => {
    let ok = false;
    try { const ta = document.createElement('textarea'); ta.value = v; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.appendChild(ta); ta.select(); ok = document.execCommand('copy'); ta.remove(); } catch (er) { ok = false; }
    if (!ok) { const c = btn.parentNode.querySelector('.pfc'); if (c) { try { const r = document.createRange(); r.selectNodeContents(c); const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r); } catch (er) {} } }
    done(ok);
  };
  try { if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(v).then(() => done(true), fallback); else fallback(); } catch (er) { fallback(); }
}
document.addEventListener('click', e => {
  const fl = e.target.closest('.flag');
  if (fl) { lang = fl.dataset.lang; try { localStorage.setItem('vor-lang', lang); } catch (er) {} lastRoute = null; applyLang(); return; }
  const cp = e.target.closest('[data-copy]');
  if (cp) { copyId(cp); return; }
  const ch = e.target.closest('[data-chip]');
  if (ch) { state[ch.dataset.chip] = ch.dataset.v; rerender(); return; }
  const it = e.target.closest('[data-item]');
  if (it) { openItem(it.dataset.item); return; }
  const mb = e.target.closest('[data-mob]');
  if (mb) { e.preventDefault(); openMob(mb.dataset.mob); return; }
  const car = e.target.closest('[data-car]');
  if (car) { const c = document.getElementById('car'); c.scrollBy({ left: Number(car.dataset.car) * c.clientWidth * 0.8, behavior: 'smooth' }); return; }
  if (e.target.id === 'modal' || e.target.closest('#mClose')) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
  const c = document.getElementById('car');
  if (c && (e.key === 'ArrowLeft' || e.key === 'ArrowRight') && document.activeElement && document.activeElement.closest && document.activeElement.closest('.carnav')) c.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * c.clientWidth * 0.8, behavior: 'smooth' });
});
document.addEventListener('input', e => { if (e.target.id === 'flt') { state.f = e.target.value; rerender(); } });
document.getElementById('searchForm').addEventListener('submit', e => { e.preventDefault(); state.q = document.getElementById('q').value; if (location.hash === '#buscar') rerender(); else location.hash = 'buscar'; });
window.addEventListener('hashchange', route);

applyLang();
fetch('data.json').then(r => r.json()).then(d => { D = d; route(); }).catch(() => { app.innerHTML = '<p class="loading">No se pudo cargar data.json / Could not load data.json</p>'; });
}
