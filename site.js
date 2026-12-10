// Everything Marek edits lives in SITE: the version, the patch notes, the links and the videos.
// Leave a link as '' and its button shows "coming soon" instead.
const SITE = {
	version: '0.3.0',
	stage: 'Beta',
	minecraft: 'Java Edition 26.2 (Fabric)',
	links: {
		youtube: 'https://www.youtube.com/@GoDu_v2',
		tiktok: 'https://www.tiktok.com/@godu_clips',
		kofi: 'https://ko-fi.com/mareklackowski',
		patreon: 'https://www.patreon.com/cw/GoDuuu',
		beta: 'https://www.patreon.com/posts/hellminers-beta-172140879', // the free beta post
	},
	// Patreon supporters, added by hand: { name, tier, avatar? (media/patrons/, 64 px) } with tier cadet / helldiver / veteran / super_citizen; each name
	// gets its rank icon (media/ranks/<tier>.svg), Super Citizens first and in yellow
	supporters: [
		{ name: 'Daniel', tier: 'helldiver', avatar: 'daniel.jpg' },
		{ name: 'Don Xaviv', tier: 'cadet', avatar: 'don_xaviv.jpg' },
		{ name: 'Jeffrey Haraway', tier: 'cadet', avatar: 'jeffrey_haraway.jpg' },
		{ name: 'Triston Ryan', tier: 'cadet', avatar: 'triston_ryan.jpg' },
	],
	// newest first; each video is media/videos/<id>.mp4 with <id>.jpg as its poster
	videos: [
		{ id: 'ep49', title: "What's coming in 0.4.0" },
		{ id: 'ep48', title: 'The Cyborg Hound' },
		{ id: 'ep47', title: 'Automatons, part 10' },
		{ id: 'ep46', title: 'Automatons, part 9' },
		{ id: 'ep45', title: 'Automatons, part 8' },
		{ id: 'ep44', title: 'Automatons, part 7' },
		{ id: 'ep43', title: 'Automatons, part 6' },
		{ id: 'ep42', title: 'Automatons, part 5' },
		{ id: 'ep41', title: 'Automatons, part 4' },
		{ id: 'ep40', title: 'Automatons, part 3' },
		{ id: 'ep39', title: 'Automatons, part 2' },
		{ id: 'ep38', title: 'Automatons, part 1' },
		{ id: 'ep37', title: 'Recoilless Rifle' },
		{ id: 'ep36', title: 'Orbital 380mm HE Barrage' },
		{ id: 'ep35', title: 'Shield Generator Relay' },
		{ id: 'ep34', title: 'Ragdolls' },
		{ id: 'ep33', title: 'Eagle Cluster Bomb' },
		{ id: 'ep32', title: 'Tesla Tower' },
		{ id: 'ep31', title: 'Flame Sentry' },
		{ id: 'ep29', title: 'SEAF Artillery' },
		{ id: 'ep28', title: 'LiDAR Tower' },
		{ id: 'ep27', title: 'Supply Pack' },
		{ id: 'ep26', title: 'Autocannon Sentry' },
		{ id: 'ep25', title: 'Eagle Rocket Pods' },
		{ id: 'ep24', title: 'Orbital Napalm Barrage' },
		{ id: 'ep23', title: 'Liberty Day special' },
		{ id: 'ep22', title: 'Warp Pack' },
		{ id: 'ep21', title: 'Orbital Laser' },
		{ id: 'ep20', title: 'Jump Pack' },
		{ id: 'ep19', title: 'Beta v0.3.0 – how to play' },
		{ id: 'ep18', title: 'Portable Hellbomb' },
		{ id: 'ep17', title: 'Orbital Precision Strike' },
		{ id: 'ep16', title: 'Guard Dog' },
		{ id: 'ep15', title: 'Eagle Napalm Airstrike' },
		{ id: 'ep14', title: 'Orbital Railcannon Strike' },
		{ id: 'ep13', title: 'Resupply' },
		{ id: 'ep12', title: 'Shrieker Nest' },
		{ id: 'ep11', title: 'Spore Spewer' },
		{ id: 'ep10', title: 'Eagle 500kg Bomb' },
		{ id: 'ep09', title: 'Bug Nests' },
		{ id: 'ep08', title: 'Minefields' },
		{ id: 'ep07', title: 'Terminids, part 3' },
		{ id: 'ep06', title: 'Terminids, part 2' },
		{ id: 'ep05', title: 'Terminids, part 1' },
		{ id: 'ep04', title: 'The Helldiver armour' },
		{ id: 'ep03', title: 'Machine Gun Sentry' },
		{ id: 'ep02', title: 'Eagle Airstrike' },
		{ id: 'ep01', title: 'I added Helldivers 2 to Minecraft' },
	],
	// newest first. Written the way games and mods write them (see README): sections, one short line per change,
	// 'Name: what changed', numbers as 'from X to Y', fixes as 'Fixed ...'. No selling, no explaining.
	patchNotes: [
		// draft: true: the version being built, collected as we go and not shown; node release.js publishes it.
		{ draft: true, date: '', title: 'Version 0.4.0', sections: [
			{ title: 'Added', items: [
				'Ragdoll',
				'Prone',
				'Dive (C)',
				'Over-the-shoulder third-person camera',
				'Switch Camera Side key (H)',
				'Super Destroyer: your own ship',
				'Galaxy map on the Super Destroyer’s war table',
				'Super Destroyers in the mission sky, one for each Helldiver',
			] },
			{ title: 'Changes', items: [
				'Explosions, Chargers, Stalkers, Pouncers, Brood Commanders, Bile Titans, Impalers and Devastator punches now ragdoll Helldivers.',
				'Explosions now throw ragdolled Helldivers away from the blast.',
				'Helldivers now ragdoll on death.',
				'Helldivers now end up prone after a ragdoll.',
				'Prone: recoil reduced to 40%.',
				'Prone, diving or ragdolled: explosion damage in the outer radius reduced by 90%.',
				'Devastators now stomp on prone Helldivers.',
				'Automatons now lose their aim when hit, including by rounds that bounce off their armour.',
				'Third person: weapons, throws and stratagems now aim at the crosshair.',
				'Dead Helldivers now stay for 5 seconds.',
				'The Mission Terminal now takes you up to your Super Destroyer.',
				'Mission maps are no longer flat or over the sea, and always have at least 3 objectives.',
				'You can now dive in the middle of a jump.',
				'Prone: double-tap forward to get up and sprint.',
			] },
		] },
		{ date: '2026-10-12', title: 'Version 0.3.0', sections: [
			{ title: 'New enemies', items: [
				'Devastator',
				'Heavy Devastator',
				'Rocket Devastator',
				'Berserker',
			] },
			{ title: 'Changes', items: [
				'Automatons now fire while moving. Some hold position, some close in, some circle the target.',
				'Automatons now aim their weapons up and down at the target.',
				'Automatons now back away at half their walking speed.',
				'Automaton hit zones now follow the model closely. Head shots work.',
				'Automatons now have red eyes.',
				'Enemies are no longer knocked back when shot.',
				'A head shot kill leaves the Automaton’s head smoking and sparking.',
			] },
			{ title: 'Fixes', items: [
				'Fixed Shriekers getting stuck circling their tower.',
				'Fixed flickering textures on Automatons.',
				'Fixed Automaton shots not coming from their weapons.',
			] },
		] },
		{ date: '2026-10-07', title: 'Version 0.2.0', sections: [
			{ title: 'New stratagems', items: [
				'MD-I4 Incendiary Mines',
				'MD-17 Anti-Tank Mines',
				'MD-8 Gas Mines',
				'FX-12 Shield Generator Relay',
				'E/AT-12 Anti-Tank Emplacement',
				'E/GL-21 Grenadier Battlement',
			] },
			{ title: 'Changes', items: [
				'Mines: new models.',
				'Mines now go off on contact.',
				'HMG Emplacement: range increased from 40 m to 300 m.',
				'Emplacements now fire at the crosshair.',
				'Grenade launcher and AT-12 rounds have their own explosion effect and break fewer blocks.',
				'Stratagem beacons stuck to an enemy now follow it smoothly.',
			] },
			{ title: 'Fixes', items: [
				'Fixed Shrieker and Dragonroach flying tilted.',
				'Fixed flickering textures on Terminids.',
			] },
		] },
		{ date: '2026-10-05', title: 'One True Flag', sections: [
			{ title: 'New stratagems', items: [
				'CQC-1 One True Flag. Can be worn on the back, held or planted in the ground.',
			] },
			{ title: 'Changes', items: [
				'Terminids and Automatons now target whoever carries the flag.',
				'Support weapons now use the same holding pose as the Liberator.',
			] },
		] },
		{ date: '2026-10-01', title: 'Flame, gas, arc and laser', sections: [
			{ title: 'New stratagems', items: [
				'FLAM-40 Flamethrower',
				'TX-41 Sterilizer',
				'ARC-3 Arc Thrower',
				'LAS-98 Laser Cannon',
			] },
			{ title: 'Changes', items: [
				'Fire weapons now leave burning ground.',
				'Gas weapons now leave a gas cloud.',
			] },
		] },
		{ date: '2026-09-25', title: 'Enemies rebuilt', sections: [
			{ title: 'Added', items: [
				'SEAF Artillery, SAM Site and radar station objectives.',
			] },
			{ title: 'Changes', items: [
				'All Terminids and Automatons rebuilt from Helldivers 2 models and animations, at in-game size.',
			] },
		] },
		{ date: '2026-09-15', title: 'Terminid infestation', sections: [
			{ title: 'Added', items: [
				'Terminid infestation biome with bug nests, patrols and samples.',
				'Nest size and enemy count depend on difficulty.',
			] },
		] },
	],
};

// --- rendering below; no need to touch it ---
const $ = s => document.querySelector(s);
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

$('#version').textContent = 'v' + SITE.version;
$('#stage').textContent = SITE.stage;
$('#mc').textContent = SITE.minecraft;
$('#ver-big').textContent = 'v' + SITE.version;

for (const [key, url] of Object.entries(SITE.links)) {
	for (const a of document.querySelectorAll(`[data-link="${key}"]`)) {
		if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; }
		else { a.classList.add('soon'); a.removeAttribute('href'); a.querySelector('small').textContent = 'coming soon'; }
	}
}

// the videos: poster cards (a muted preview on hover) that open a vertical player with prev/next, swipe and keys
const fmt = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
$('#videos').innerHTML = SITE.videos.map((v, i) => `
	<button type="button" class="video" data-i="${i}" aria-label="Play: ${esc(v.title)}">
		<span class="thumb"><img src="media/videos/${v.id}.jpg" alt="" width="540" height="960" loading="lazy"><span class="play" aria-hidden="true"></span></span>
		<span class="vt">${esc(v.title)}</span>
	</button>`).join('');
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
for (const card of document.querySelectorAll('#videos .video')) {
	const v = SITE.videos[card.dataset.i], thumb = card.querySelector('.thumb');
	card.addEventListener('click', () => openPlayer(+card.dataset.i));
	if (!fine || still) continue;
	let prev;
	card.addEventListener('mouseenter', () => {
		if (!prev) {
			prev = document.createElement('video');
			Object.assign(prev, { src: `media/videos/${v.id}.mp4`, muted: true, loop: true, playsInline: true });
			prev.className = 'preview';
			thumb.append(prev);
		}
		prev.currentTime = 0;
		prev.play().catch(() => {});
	});
	card.addEventListener('mouseleave', () => prev && prev.pause());
}

const pl = $('#player'), pv = pl.querySelector('video'), fill = pl.querySelector('.pl-fill'), seek = pl.querySelector('.pl-seek');
let cur = 0;
function openPlayer(i) {
	cur = (i + SITE.videos.length) % SITE.videos.length;
	const v = SITE.videos[cur];
	pv.src = `media/videos/${v.id}.mp4`;
	pv.poster = `media/videos/${v.id}.jpg`;
	pl.querySelector('.pl-title').textContent = v.title;
	if (!pl.open) pl.showModal();
	pv.play().catch(() => {});
	if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'play-' + v.id, event: true });
}
const sync = () => {
	pl.classList.toggle('paused', pv.paused);
	pl.querySelector('.pl-play').setAttribute('aria-label', pv.paused ? 'Play' : 'Pause');
};
pv.addEventListener('play', sync);
pv.addEventListener('pause', sync);
pv.addEventListener('timeupdate', () => {
	fill.style.width = (pv.currentTime / pv.duration * 100 || 0) + '%';
	pl.querySelector('.pl-time').textContent = fmt(pv.currentTime);
});
pv.addEventListener('ended', () => openPlayer(cur + 1));
const toggle = () => (pv.paused ? pv.play() : pv.pause());
pv.addEventListener('click', toggle);
pl.querySelector('.pl-big').addEventListener('click', toggle);
pl.querySelector('.pl-play').addEventListener('click', toggle);
// volume: the slider and the mute button, remembered between videos and visits
const vol = pl.querySelector('.pl-vol');
try { const v = localStorage.getItem('hm-vol'); if (v !== null) vol.value = v; } catch (e) {}
const setVol = () => { pv.volume = +vol.value; pv.muted = +vol.value === 0; pl.classList.toggle('muted', pv.muted); vol.style.setProperty('--v', vol.value * 100 + '%'); try { localStorage.setItem('hm-vol', vol.value); } catch (e) {} };
vol.addEventListener('input', setVol);
setVol();
pl.querySelector('.pl-mute').addEventListener('click', () => { if (pv.muted || +vol.value === 0) { vol.value = vol.value > 0 ? vol.value : 0.6; pv.muted = false; pv.volume = +vol.value; vol.style.setProperty('--v', vol.value * 100 + '%'); } else pv.muted = true; pl.classList.toggle('muted', pv.muted); });
const seekTo = e => { const r = seek.getBoundingClientRect(); pv.currentTime = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * pv.duration; };
seek.addEventListener('pointerdown', e => { seekTo(e); seek.setPointerCapture(e.pointerId); seek.onpointermove = seekTo; });
seek.addEventListener('pointerup', () => { seek.onpointermove = null; });
seek.addEventListener('keydown', e => { if (e.key === 'ArrowRight') pv.currentTime += 2; if (e.key === 'ArrowLeft') pv.currentTime -= 2; });
pl.querySelector('.prev').addEventListener('click', () => openPlayer(cur - 1));
pl.querySelector('.next').addEventListener('click', () => openPlayer(cur + 1));
pl.querySelector('.close').addEventListener('click', () => pl.close());
pl.addEventListener('click', e => { if (e.target === pl) pl.close(); });
pl.addEventListener('close', () => pv.pause());
pl.addEventListener('keydown', e => {
	if (e.key === 'ArrowDown') openPlayer(cur + 1);
	if (e.key === 'ArrowUp') openPlayer(cur - 1);
});
// swipe up / down between videos on phones, as on TikTok
let y0 = null;
pl.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; }, { passive: true });
pl.addEventListener('touchend', e => {
	if (y0 === null) return;
	const d = e.changedTouches[0].clientY - y0;
	if (Math.abs(d) > 60) openPlayer(cur + (d < 0 ? 1 : -1));
	y0 = null;
});

// the hero reel plays only while on screen, and never for reduced motion
const reel = $('#hero-reel');
if (reel && !still && 'IntersectionObserver' in window) {
	new IntersectionObserver(([e]) => (e.isIntersecting ? reel.play().catch(() => {}) : reel.pause())).observe(reel);
}

// cards and notes rise in as they scroll into view (once; skipped for reduced motion)
if (!still && 'IntersectionObserver' in window) {
	const io = new IntersectionObserver(es => es.forEach(e => {
		if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
	}), { rootMargin: '0px 0px -8% 0px' });
	document.querySelectorAll('.cards article, .bugs figure, .video, .note').forEach((el, i) => {
		el.classList.add('rise');
		el.style.transitionDelay = (i % 6) * 60 + 'ms';
		io.observe(el);
	});
}

$('#notes').innerHTML = SITE.patchNotes.filter(n => !n.draft).map((n, i) => `
	<details class="note${i === 0 ? ' latest' : ''}"${i === 0 ? ' open' : ''}>
		<summary><time>${n.date}</time><h3>${esc(n.title)}</h3>${i === 0 ? '<span class="tag">latest</span>' : ''}</summary>
		${n.sections.map(s => `<h4>${esc(s.title)}</h4><ul>${s.items.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`).join('')}
	</details>`).join('');

// supporters: highest rank first, each with its rank icon; an empty list invites the first one
const RANKS = { super_citizen: 'Super Citizen', veteran: 'Veteran', helldiver: 'Helldiver', cadet: 'Cadet' };
const order = Object.keys(RANKS);
const sup = SITE.supporters.slice().sort((x, y) => order.indexOf(x.tier) - order.indexOf(y.tier));
$('#supporters').innerHTML = sup.length === 0
	? '<span class="dim">Your name could be here. Back Hellminers on Patreon and help decide what comes next.</span>'
	: `<ul class="names">${sup.map(p => `<li class="${p.tier === 'super_citizen' ? 'super' : ''}"><img src="media/ranks/${p.tier}.svg" alt="${RANKS[p.tier]}" title="${RANKS[p.tier]}" width="20" height="20">${p.avatar ? `<img class="avatar" src="media/patrons/${p.avatar}" alt="" width="24" height="24" loading="lazy">` : ''}${esc(p.name)}</li>`).join('')}</ul>`;

// the stratagem wall: every icon the mod has, its name on hover
const ICONS = ['eagle_airstrike', 'orbital_precision_strike', 'resupply', 'machine_gun_sentry', 'expendable_anti_tank', 'recoilless_rifle',
	'hellbomb', 'eagle_500kg_bomb', 'orbital_railcannon_strike', 'orbital_laser', 'eagle_cluster_bomb', 'eagle_napalm_airstrike',
	'eagle_strafing_run', 'eagle_110mm_rocket_pods', 'eagle_smoke_strike', 'orbital_120mm_barrage', 'orbital_380mm_barrage',
	'orbital_walking_barrage', 'orbital_gatling_barrage', 'orbital_airburst_strike', 'orbital_napalm_barrage', 'orbital_gas_strike',
	'orbital_ems_strike', 'orbital_smoke_strike', 'gatling_sentry', 'autocannon_sentry', 'rocket_sentry', 'mortar_sentry',
	'ems_mortar_sentry', 'gas_mortar_sentry', 'flame_sentry', 'laser_sentry', 'tesla_tower', 'hmg_emplacement',
	'anti_personnel_minefield', 'shield_generator_pack', 'supply_pack', 'warp_pack', 'hover_pack', 'jump_pack',
	'ballistic_shield', 'directional_shield', 'hellbomb_pack', 'guard_dog', 'guard_dog_rover', 'guard_dog_k9',
	'guard_dog_hot_dog', 'guard_dog_breath', 'machine_gun', 'flamethrower', 'sterilizer', 'arc_thrower', 'laser_cannon',
	'one_true_flag', 'seaf_artillery', 'incendiary_mines', 'anti_tank_mines', 'gas_mines', 'shield_generator_relay',
	'anti_tank_emplacement', 'grenadier_battlement'];
$('#icons').innerHTML = ICONS.map(i => `<img src="media/icons/${i}.png" width="64" height="64" alt="${i.replace(/_/g, ' ')}" title="${i.replace(/_/g, ' ')}" loading="lazy">`).join('');
$('#icon-count').textContent = ICONS.length;

// the enemy photos: a click opens the full-size one; the side arrows, the arrow keys or a swipe go through all of them in
// order, as the video player does (Marek, 2026-11-10); a click anywhere else, Esc or the cross closes it
const box = document.getElementById('lightbox');
if (box) {
	const big = box.querySelector('img'), cap = box.querySelector('.lb-cap');
	const zooms = [...document.querySelectorAll('.zoom')];
	let cur = 0, swiped = false, x0 = null;
	const show = i => {
		cur = (i + zooms.length) % zooms.length;
		const b = zooms[cur];
		big.src = b.dataset.big; big.alt = b.querySelector('img').alt;
		cap.textContent = `${big.alt}  ${cur + 1} / ${zooms.length}`;
		new Image().src = zooms[(cur + 1) % zooms.length].dataset.big; // the next one ready
	};
	zooms.forEach((b, i) => b.addEventListener('click', () => { show(i); box.showModal(); }));
	box.querySelector('.lb-nav.prev').addEventListener('click', e => { e.stopPropagation(); show(cur - 1); });
	box.querySelector('.lb-nav.next').addEventListener('click', e => { e.stopPropagation(); show(cur + 1); });
	box.addEventListener('click', () => { if (swiped) swiped = false; else box.close(); });
	box.addEventListener('keydown', e => {
		if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); show(cur + 1); }
		if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); show(cur - 1); }
	});
	box.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
	box.addEventListener('touchend', e => {
		if (x0 === null) return;
		const dx = e.changedTouches[0].clientX - x0; x0 = null;
		if (Math.abs(dx) > 50) { swiped = true; show(cur + (dx < 0 ? 1 : -1)); }
	});
}
if (SITE.supporters.length === 0) $('.backers-join').textContent = 'Become a supporter on Patreon →';
