// Everything Marek edits lives in SITE: the version, the patch notes, the links and the videos.
// Leave a link as '' and its button shows "coming soon" instead.
const SITE = {
	version: '0.4.0',
	stage: 'Beta',
	minecraft: 'Java Edition 26.2 and 26.3 (Fabric)',
	links: {
		youtube: 'https://www.youtube.com/@GoDu_v2',
		tiktok: 'https://www.tiktok.com/@godu_clips',
		kofi: 'https://ko-fi.com/mareklackowski',
		patreon: 'https://www.patreon.com/cw/GoDuuu',
		patreonJoin: 'https://www.patreon.com/cw/GoDuuu/membership', // the backers list's "Join them" link
		beta: 'https://www.patreon.com/GoDuuu/posts/hellminers-v0-4-179851450', // the free 0.4.0 post (mod zips and the soundtrack), public from 31 Dec 17:25
		curseforge: 'https://www.curseforge.com/minecraft/mc-mods/hellminers',
	},
	// Patreon supporters, added by hand: { name, tier, avatar? (media/patrons/, 64 px) } with tier cadet / helldiver / veteran / super_citizen; each name
	// gets its rank icon (media/ranks/<tier>.svg), Super Citizens first and in yellow
	supporters: [
		{ name: 'Stube Arkion', tier: 'super_citizen', avatar: 'stube_arkion.jpg' }, // the first Super Citizen (2026-12-20), avatar 192 px
		{ name: 'Tim Trost', tier: 'veteran', avatar: 'tim_trost.jpg' },
		{ name: 'Daniel', tier: 'super_citizen', avatar: 'daniel.jpg' },
		{ name: 'Don Xaviv', tier: 'cadet', avatar: 'don_xaviv.jpg' },
		{ name: 'Jeffrey Haraway', tier: 'cadet', avatar: 'jeffrey_haraway.jpg' },
		{ name: 'Triston Ryan', tier: 'cadet', avatar: 'triston_ryan.jpg' },
		{ name: 'ВЕСЕЛУХА', tier: 'cadet', avatar: 'veselukha.jpg' },
		{ name: 'jayjayheroemerald', tier: 'cadet', avatar: 'jayjayheroemerald.jpg' },
		{ name: 'Lethal LionGaming', tier: 'cadet', avatar: 'lethal_liongaming.jpg' },
	],
	// newest first; each video is media/videos/<id>.mp4 with <id>.jpg as its poster
	videos: [
		{ id: 'release040', title: '0.4.0 is out' },
		{ id: 'ep68', title: 'The Leveller' },
		{ id: 'ep67', title: 'Every Guard Dog' },
		{ id: 'ep66', title: 'The Bug Breach' },
		{ id: 'ep65', title: 'Homing weapons' },
		{ id: 'ep64', title: 'New Liberator animations' },
		{ id: 'ep63', title: 'The Epoch' },
		{ id: 'xmas26', title: 'Christmas teaser' },
		{ id: 'ep62', title: 'The Bot Drop' },
		{ id: 'ep61', title: 'The Defoliation Tool' },
		{ id: 'ep60', title: 'The Breaching Hammer' },
		{ id: 'ep59', title: 'The Apex' },
		{ id: 'ep58', title: 'The Solo Silo' },
		{ id: 'ep57', title: 'Every backpack, rebuilt' },
		{ id: 'ep56', title: 'The Maxigun' },
		{ id: 'ep55', title: 'The Autocannon' },
		{ id: 'ep54', title: 'The Stone Burner' },
		{ id: 'ep53', title: 'The Quasar Cannon' },
		{ id: 'ep52', title: 'Every emplacement, rebuilt' },
		{ id: 'ep51', title: 'Every sentry, rebuilt' },
		{ id: 'ep50', title: 'The Cremator' },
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
		{ date: '2026-12-31', title: 'Version 0.4.0', sections: [
			{ title: 'New stratagems', items: [
				'M-105 Stalwart',
				'APW-1 Anti-Materiel Rifle',
				'MG-206 Heavy Machine Gun',
				'M-1000 Maxigun',
				'MGX-42 Bullet Storm',
				'AMW-20 Apex',
				'AC-8 Autocannon',
				'RS-422 Railgun',
				'LAS-99 Quasar Cannon',
				'PLAS-45 Epoch',
				'40-K Meltagun',
				'LAS-44 Nova',
				'GL-21 Grenade Launcher',
				'GL-28 Belt-Fed Grenade Launcher',
				'GL-52 De-Escalator',
				'S-11 Speargun',
				'B/FLAM-80 Cremator',
				'GR-8 Recoilless Rifle',
				'FAF-14 Spear',
				'RL-77 Airburst Rocket Launcher',
				'MLS-4X Commando',
				'StA-X3 W.A.S.P. Launcher',
				'EAT-700 Expendable Napalm',
				'EAT-411 Leveller',
				'CQC-9 Defoliation Tool',
				'CQC-20 Breaching Hammer',
				'B/MD C4 Pack',
				'MS-11 Solo Silo',
				'BOM-30 Stone Burner',
			] },
			{ title: 'New enemies', count: 26, items: [   // lines hold whole brigades
				'Hulk Bruiser',
				'Hulk Scorcher',
				'Hulk Obliterator',
				'Scout Strider',
				'Reinforced Scout Strider',
				'War Strider',
				'Factory Strider',
				'Annihilator Tank',
				'Shredder Tank',
				'Barrager Tank',
				'Dropship',
				'Jet Brigade: Jet Trooper, Jet MG Raider, Jet Commissar, Jet Devastator, Jet Hulk Bruiser, Jet Hulk Scorcher',
				'Incineration Corps: Pyro Trooper, Incendiary Rocket Raider, Conflagration Devastator, Incendiary MG Devastator, Hulk Firebomber',
				'Cyborg Legion: Agitator, Radical, Vox Engine',
				'Cyborg Hound: unfinished, no sounds yet.',
				'Jet Brigade and Incineration Corps: spawn eggs only for now.',
			] },
			{ title: 'Added', items: [
				'Ragdoll',
				'Prone',
				'Dive (C)',
				'Over-the-shoulder third-person camera',
				'Switch Camera Side key (H)',
				'Weapon wheel (hold Reload)',
				'Aim toggle',
				'Salute (Z)',
				'Muzzle flash, tracers and bullet holes',
				'Third-person reload animations',
				'Prone crawl animation',
				'Dive animation',
				'Weapon backpacks shown on the back',
				'Spent expendable weapons are thrown away',
				'Spawn eggs for every enemy',
				'Tooltips for every Hellminers item',
				'Fire panic',
				'Burning Heavy',
				'Block damage setting (Options > Hellminers...)',
				'Hellminers settings (Options > Hellminers...)',
				'Bot Drops',
				'"Bot Drop Detected" and "Bug Breach Detected" alerts',
				'Hellpod braking thrusters',
				'Helldivers 2 reticle when tap-aiming in third person',
				'Stratagem icon on Stratagem Code canisters',
				'Battle cries',
				'Minecraft 26.3 version',
				'Soundtrack as a separate resource pack for the CurseForge version',
			] },
			{ title: 'Changes', items: [
				'Every Automaton: new Minecraft-style model with glowing red eyes.',
				'Hulks: new Minecraft-style model. Torso now turns separately from the legs.',
				'Every sentry and emplacement: new Minecraft-style model, sounds and behaviour.',
				'Every support weapon and backpack: new Minecraft-style model.',
				'Guard Dogs: new models, take-off and docking animations.',
				'Hellbomb, FX-12 Shield Generator Relay, Eagle, 500kg bomb, airstrike bombs, 110mm rockets, GL-21 rounds and Hellpod launchers: new models.',
				'Hellpods: new model. The hatch now opens fully and blows off on landing.',
				'Hellpods: falling, landing and hatch sounds from the game.',
				'Hellpods: landing now throws up a low sheet of dust.',
				'All weapons: new models.',
				'Weapons and backpacks: new inventory and HUD icons.',
				'Weapon wheel: new look.',
				'Support weapon backpacks now show the ammunition left.',
				'Support weapons now use their sounds from the game.',
				'Automatons now use their weapon sounds, voices and death sounds from the game.',
				'Scout Striders, tanks and the Factory Strider now use their sounds from the game.',
				'Berserker chainsaws now use their sounds from the game.',
				'Hulks and Devastators can now be heard from further away.',
				'Hulk Scorcher: flamer now sounds like a flamethrower.',
				'Automaton animations now blend as in the game.',
				'Troopers: new stagger, duck, idle, stun and death animations.',
				'Rocket Raiders now shoulder their launcher before firing.',
				'Enemies now see in a cone in front of them. Crouching and prone make you harder to spot.',
				'Enemies now warn nearby allies when they spot you.',
				'Enemies now walk straight at their target.',
				'Enemies now turn and accelerate at their Helldivers 2 rates. Big enemies turn slowly.',
				'Enemies now press in instead of keeping their distance.',
				'Automatons now aim better at a standing target. Close rounds throw their aim off.',
				'Automatons now lose their aim when hit, including by ricochets.',
				'Automatons now attack sentries, emplacements and the Shield Generator Relay.',
				'Jump-pack Automatons now land in different spots near you.',
				'Enemies no longer flash red when hit.',
				'Bots: fire damage now depends on their size. Tanks take none.',
				'Hulks: destroying one leg cripples them. Destroying both legs kills them.',
				'Hulks: destroying the heatsink no longer kills them at once. They die within 13 s.',
				'Hulks: new death. The reactor explodes after 2.5 s.',
				'Hulks and Devastators now fall like heavy machines.',
				'Tanks: destroying a track stops them. A destroyed tank explodes.',
				'Tanks: you can now stand on them and no longer walk into them.',
				'Tank guns can no longer aim into their own hull.',
				'Big enemies now have an attack for a Helldiver at their feet.',
				'Barrager Tank: rockets now land around the target.',
				'Factory Strider: troop clamps now show only while dropping troops. It keeps walking while it drops.',
				'Factory Strider: the cannon turret now picks its own targets.',
				'Factory Strider: new death animation from the game.',
				'Explosions, Chargers, Stalkers, Pouncers, Brood Commanders, Bile Titans, Impalers and Devastators now ragdoll Helldivers.',
				'Explosions now throw ragdolled Helldivers away from the blast.',
				'Helldivers now ragdoll on death and end up prone after a ragdoll.',
				'Dead Helldivers now stay for 5 s.',
				'Helldivers are no longer knocked back by ordinary hits.',
				'Being hit no longer tilts the screen.',
				'Knock-downs are now shorter and cannot be chained.',
				'SH-32 Shield Generator Pack now stops knock-downs.',
				'Devastators now stomp on prone Helldivers.',
				'Prone: recoil reduced to 40%.',
				'Prone, diving or ragdolled: outer explosion damage reduced by 90%.',
				'Prone: double-tap forward to get up and sprint.',
				'You can now dive in the middle of a jump.',
				'Diving now puts out fire.',
				'Third person: weapons, throws and stratagems now aim at the crosshair.',
				'Third person: aiming down sights now eases in.',
				'Third-person camera: a close wall no longer turns the Helldiver.',
				'Weapons: fire mode and rate of fire are now set on the weapon wheel. The fire rate key (B) was removed.',
				'Weapons: a reload now completes at its end. Switching weapons cancels it.',
				'Weapons: long weapons are now carried across the chest while sprinting.',
				'Weapons: drawing is now animated.',
				'MG-43 Machine Gun: the Helldiver now kneels to reload.',
				'AR-23 Liberator: an empty reload now racks the bolt.',
				'Launchers, flamethrowers, M-1000 Maxigun, GL-28 Belt-Fed Grenade Launcher, 40-K Meltagun and S-11 Speargun: new holding poses.',
				'Flamethrowers and the M-1000 Maxigun now stay pointed at your aim while strafing.',
				'FLAM-40 Flamethrower and B/FLAM-80 Cremator: now light the pilot light first (0.7 s). It stays lit for 12 s.',
				'Flamethrowers, A/FLAM-40 Flame Sentry and AX/FLAM-75 Guard Dog: new flame.',
				'Flamethrowers now set more ground on fire.',
				'40-K Meltagun: new beam and charge effects.',
				'LAS-99 Quasar Cannon: new charge-up effect and shot.',
				'LAS-99 Quasar Cannon and PLAS-45 Epoch: new impact effects.',
				'EAT-411 Leveller and MS-11 Solo Silo: new explosion.',
				'RS-422 Railgun and LAS-44 Nova: hits no longer look like explosions.',
				'RS-422 Railgun: charging now slows you down.',
				'S-11 Speargun: the gas cloud now starts small and grows.',
				'FAF-14 Spear and StA-X3 W.A.S.P. Launcher: new lock-on reticle.',
				'StA-X3 W.A.S.P. Launcher: missiles are slower and curve onto the target.',
				'GR-8 Recoilless Rifle: now uses its sounds from the game.',
				'BOM-30 Stone Burner: now carried on the shoulder.',
				'Rockets, grenades, shells, energy bolts and harpoons now leave trails.',
				'Rockets and missiles: new explosion.',
				'Automaton rockets: new trail.',
				'Mortar Sentries: shells now have models and trails.',
				'Large enemies: new fire effect.',
				'Fire: enemies now have to take enough before they ignite. Bigger enemies take longer.',
				'Fire no longer damages tanks.',
				'B/FLAM-80 Cremator: sets enemies on fire faster.',
				'Napalm: burn time reduced from 8 s to 3 s.',
				'Gas: confused enemies now attack whoever is close, including each other.',
				'Resupply now refills spare magazines only.',
				'Weapon pods: the rack now has two sides. You take the weapon from the side you click.',
				'Orbital Laser: new beam. It now comes down from the sky and goes back up.',
				'Orbital Laser: now explodes where it lands, lights up the ground and leaves burning ground.',
				'Orbital Laser: now targets the toughest enemy nearby.',
				'Orbital Laser: armour now applies (Anti-Tank II).',
				'LIFT-850 Jump Pack and LIFT-860 Hover Pack: flames and smoke from the nozzles.',
				'SH-20 Ballistic Shield: you can now see through its window in first person.',
				'Sentries: lock-on delay now applies to the first target only.',
				'Machine Gun and Gatling Sentries: range increased to 75 m.',
				'Autocannon and Rocket Sentries: range increased to 100 m.',
				'Flame Sentry: range increased to 35 m.',
				'Laser Sentry: range increased to 50 m.',
				'Tesla Tower: range increased to 20 m. Now charges for 1.5 s. Crouching or prone keeps you out of its sight.',
				'HMG, Anti-Tank and Grenadier emplacements: new gunner pose, crosshair, hit markers and armour.',
				'E/AT-12 Anti-Tank Emplacement: right click now opens a scope.',
				'E/GL-21 Grenadier Battlement: plates now unfold one by one and stop at terrain.',
				'Sentries and emplacements can now be destroyed by friendly fire.',
				'FX-12 Shield Generator Relay: can no longer be pushed.',
				'Hit markers now show for your rockets, grenades, harpoons, C4 and explosions.',
				'Explosions can now be seen from far away.',
				'Terminids and Automatons now always use their full model.',
				'Warrior, Bile Warrior and Alpha Warrior: new crawling stab, stunned, spotting, sniffing, feeding and taunt animations.',
				'Terminid animations now blend smoothly.',
				'Stratagem Caller: using it in hand now puts it in its slot.',
				'Kills by a crashing Dropship or an exploding Automaton now count for whoever caused them.',
				'LIFT-182 Warp Pack: the warp now blasts whatever stands where you come out, and the pack lets off steam while it cools.',
				'Continuous fire sounds now loop seamlessly: M-1000 Maxigun, B/FLAM-80 Cremator, FLAM-40 Flamethrower, TX-41 Sterilizer, LAS-98 Laser Cannon, the sentries and the Guard Dogs.',
			] },
			{ title: 'Balance (Helldivers 2 patch 1.008.000)', items: [
				'Vox Engine: cannon damage set to 60. Icarus missiles: 180 damage in 5 m.',
				'EAT-700 Expendable Napalm: cooldown set to 100 s.',
				'CQC-9 Defoliation Tool: durable damage set to 325.',
				'CQC-20 Breaching Hammer: inner blast radius set to 1.5 m.',
				'Gas now slows enemies only.',
			] },
			{ title: 'Experimental', items: [
				'AR-23 Liberator and P-2 Peacemaker: first-person animations (off by default, Options > Hellminers...)',
				'Super Destroyer',
				'Missions and galaxy map',
				'Warrior and Scavenger: new Minecraft-style models (off by default, Options > Hellminers...)',
			] },
			{ title: 'Fixes', items: [
				'Fixed shots on the edge of an enemy part counting on the wrong part.',
				'Fixed the FAF-14 Spear’s missile circling its target.',
				'Fixed the StA-X3 W.A.S.P. Launcher’s Artillery mode not hitting anything.',
				'Fixed weapons taken from a pod starting to aim right away.',
				'Fixed getting stuck in a stratagem terminal after clicking it with a weapon in hand.',
				'Fixed flame and gas not coming from the weapon in third person.',
				'Fixed a Guard Dog drone being left behind after teleporting or changing dimension.',
				'Fixed burning ground keeping enemies on fire forever.',
				'Fixed Automaton and Terminid poses resetting at low frame rates.',
				'Fixed the AT-12 Anti-Tank Emplacement flipping over as it deploys.',
				'Fixed flickering on the sides of Hellpods.',
				'Fixed the stratagem ball sinking out of view in first person.',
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
	document.querySelectorAll('.cards article, .fresh article, .bugs figure, .video, .note').forEach((el, i) => {
		el.classList.add('rise');
		el.style.transitionDelay = (i % 6) * 60 + 'ms';
		io.observe(el);
	});
}

$('#notes').innerHTML = SITE.patchNotes.filter(n => !n.draft).map((n, i) => `
	<details class="note${i === 0 ? ' latest' : ''}"${i === 0 && !matchMedia('(max-width: 820px)').matches ? ' open' : ''}>
		<summary><time>${n.date}</time><h3>${esc(n.title)}</h3>${i === 0 ? '<span class="tag">latest</span>' : ''}</summary>
		${n.sections.map(s => {
			const list = `<ul>${s.items.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
			// a big version folds each section by itself, or it is one endless wall
			return n.sections.length > 4 ? `<details class="part"><summary>${esc(s.title)}<b>${s.count || s.items.length}</b></summary>${list}</details>` : `<h4>${esc(s.title)}</h4>${list}`;
		}).join('')}
	</details>`).join('');

// supporters: highest rank first, each with its rank icon; an empty list invites the first one
if (SITE.supporters.length === 0) $('.backers-join').textContent = 'Become a supporter on Patreon →';
const RANKS = { super_citizen: 'Super Citizen', veteran: 'Veteran', helldiver: 'Helldiver', cadet: 'Cadet' };
const order = Object.keys(RANKS);
const sup = SITE.supporters.slice().sort((x, y) => order.indexOf(x.tier) - order.indexOf(y.tier));
const av = p => p.avatar ? `<img class="av" src="media/patrons/${p.avatar}" alt="" width="30" height="30" loading="lazy">` : `<i class="av">${esc([...p.name][0])}</i>`;
const tiers = ['veteran', 'helldiver', 'cadet'].map(t => [t, sup.filter(p => p.tier === t)]).filter(([, l]) => l.length);
$('#supporters').innerHTML = sup.length === 0
	? '<span class="dim">Your name could be here. Back Hellminers on Patreon and help decide what comes next.</span>'
	: `<div class="sc">${sup.filter(p => p.tier === 'super_citizen').map(p => `<div class="spot">${p.avatar ? `<img class="spot-av" src="media/patrons/${p.avatar}" alt="" width="84" height="84">` : ''}<span><small><img src="media/ranks/super_citizen.svg" alt="" width="16" height="16">Super Citizen</small>${esc(p.name)}</span></div>`).join('')}</div>`
	+ `<div class="tiers">${tiers.map(([t, l]) => `<div class="tier tier-${t}"><h4><img src="media/ranks/${t}.svg" alt="">${RANKS[t]}${l.length > 1 ? 's' : ''}<b>${l.length}</b></h4><ul>${l.map(p => `<li>${av(p)}<span title="${esc(p.name)}">${esc(p.name)}</span></li>`).join('')}</ul></div>`).join('')}</div>`;

// the stratagem wall: every icon the mod has in one compact grid, ordered as the game lists them (Eagle, Orbital, support
// weapons, backpacks, Guard Dogs, sentries, emplacements, mines, mission; Marek, 2026-12-11: the order, not group panels),
// the full name on hover and for screen readers
const GROUPS = [
	['Eagle', [['eagle_airstrike', 'Eagle Airstrike'], ['eagle_500kg_bomb', 'Eagle 500kg Bomb'], ['eagle_cluster_bomb', 'Eagle Cluster Bomb'],
		['eagle_napalm_airstrike', 'Eagle Napalm Airstrike'], ['eagle_strafing_run', 'Eagle Strafing Run'], ['eagle_110mm_rocket_pods', 'Eagle 110mm Rocket Pods'],
		['eagle_smoke_strike', 'Eagle Smoke Strike']]],
	['Orbital', [['orbital_precision_strike', 'Orbital Precision Strike'], ['orbital_railcannon_strike', 'Orbital Railcannon Strike'], ['orbital_laser', 'Orbital Laser'],
		['orbital_120mm_barrage', 'Orbital 120mm HE Barrage'], ['orbital_380mm_barrage', 'Orbital 380mm HE Barrage'], ['orbital_walking_barrage', 'Orbital Walking Barrage'],
		['orbital_gatling_barrage', 'Orbital Gatling Barrage'], ['orbital_airburst_strike', 'Orbital Airburst Strike'], ['orbital_napalm_barrage', 'Orbital Napalm Barrage'],
		['orbital_gas_strike', 'Orbital Gas Strike'], ['orbital_ems_strike', 'Orbital EMS Strike'], ['orbital_smoke_strike', 'Orbital Smoke Strike']]],
	['Support weapons', [
		['machine_gun', 'MG-43 Machine Gun'], ['stalwart', 'M-105 Stalwart'], ['heavy_machine_gun', 'MG-206 Heavy Machine Gun'], ['maxigun', 'M-1000 Maxigun'], ['bullet_storm', 'MGX-42 Bullet Storm'],
		['anti_materiel_rifle', 'APW-1 Anti-Materiel Rifle'], ['apex', 'AMW-20 Apex'], ['autocannon', 'AC-8 Autocannon'], ['railgun', 'RS-422 Railgun'], ['laser_cannon', 'LAS-98 Laser Cannon'],
		['quasar_cannon', 'LAS-99 Quasar Cannon'], ['epoch', 'PLAS-45 Epoch'], ['nova', 'LAS-44 Nova'], ['meltagun', '40-K Meltagun'], ['arc_thrower', 'ARC-3 Arc Thrower'],
		['flamethrower', 'FLAM-40 Flamethrower'], ['cremator', 'B/FLAM-80 Cremator'], ['sterilizer', 'TX-41 Sterilizer'], ['grenade_launcher', 'GL-21 Grenade Launcher'], ['belt_fed_grenade_launcher', 'GL-28 Belt-Fed Grenade Launcher'],
		['de_escalator', 'GL-52 De-Escalator'], ['speargun', 'S-11 Speargun'], ['expendable_anti_tank', 'EAT-17 Expendable Anti-Tank'], ['eat_700', 'EAT-700 Expendable Napalm'], ['leveller', 'EAT-411 Leveller'],
		['recoilless_rifle', 'GR-8 Recoilless Rifle'], ['spear', 'FAF-14 Spear'], ['airburst_rocket_launcher', 'RL-77 Airburst Rocket Launcher'], ['commando', 'MLS-4X Commando'], ['wasp_launcher', 'StA-X3 W.A.S.P. Launcher'],
		['stone_burner', 'BOM-30 Stone Burner'], ['solo_silo', 'MS-11 Solo Silo'], ['c4_pack', 'B/MD C4 Pack'], ['defoliation_tool', 'CQC-9 Defoliation Tool'], ['breaching_hammer', 'CQC-20 Breaching Hammer'],
		['one_true_flag', 'CQC-1 One True Flag'],
	]],
	['Backpacks', [['supply_pack', 'B-1 Supply Pack'], ['shield_generator_pack', 'SH-32 Shield Generator Pack'], ['ballistic_shield', 'SH-20 Ballistic Shield Backpack'],
		['directional_shield', 'SH-51 Directional Shield'], ['jump_pack', 'LIFT-850 Jump Pack'], ['hover_pack', 'LIFT-860 Hover Pack'], ['warp_pack', 'LIFT-182 Warp Pack'],
		['hellbomb_pack', 'B-100 Portable Hellbomb']]],
	['Guard Dogs', [['guard_dog', 'AX/AR-23 Guard Dog'], ['guard_dog_rover', 'AX/LAS-5 Guard Dog Rover'], ['guard_dog_k9', 'AX/ARC-3 Guard Dog K-9'],
		['guard_dog_hot_dog', 'AX/FLAM-75 Guard Dog Hot Dog'], ['guard_dog_breath', 'AX/TX-13 Guard Dog Dog Breath']]],
	['Sentries', [['machine_gun_sentry', 'A/MG-43 Machine Gun Sentry'], ['gatling_sentry', 'A/G-16 Gatling Sentry'], ['autocannon_sentry', 'A/AC-8 Autocannon Sentry'],
		['rocket_sentry', 'A/MLS-4X Rocket Sentry'], ['mortar_sentry', 'A/M-12 Mortar Sentry'], ['ems_mortar_sentry', 'A/M-23 EMS Mortar Sentry'],
		['gas_mortar_sentry', 'A/GM-17 Gas Mortar Sentry'], ['flame_sentry', 'A/FLAM-40 Flame Sentry'], ['laser_sentry', 'A/LAS-98 Laser Sentry'], ['tesla_tower', 'A/ARC-3 Tesla Tower']]],
	['Emplacements', [['hmg_emplacement', 'E/MG-101 HMG Emplacement'], ['anti_tank_emplacement', 'E/AT-12 Anti-Tank Emplacement'],
		['grenadier_battlement', 'E/GL-21 Grenadier Battlement'], ['shield_generator_relay', 'FX-12 Shield Generator Relay']]],
	['Mines', [['anti_personnel_minefield', 'MD-6 Anti-Personnel Minefield'], ['incendiary_mines', 'MD-I4 Incendiary Mines'],
		['anti_tank_mines', 'MD-17 Anti-Tank Mines'], ['gas_mines', 'MD-8 Gas Mines']]],
	['Mission', [['resupply', 'Resupply'], ['eagle_rearm', 'Eagle Rearm'], ['hellbomb', 'NUX-223 Hellbomb'], ['seaf_artillery', 'SEAF Artillery']]],
];
const ICONS = GROUPS.flatMap(([, list]) => list);
$('#icons').innerHTML = ICONS.map(([i, n]) => `<span><img src="media/icons/${i}.png" width="64" height="64" alt="${n}" title="${n}" loading="lazy"></span>`).join('');
$('#icon-count').textContent = ICONS.length;

// the enemies: on phones only a few of each faction until "Show all" is tapped
const TOP = ['scavenger', 'warrior', 'hunter', 'stalker', 'charger', 'bile_titan', 'trooper', 'devastator', 'berserker', 'hulk_bruiser', 'factory_strider', 'vox_engine'];
for (const grid of document.querySelectorAll('.bugs')) {
	const all = [...grid.children];
	for (const f of all) {
		const z = f.querySelector('.zoom'), id = z.dataset.big.match(/(\w+)\.jpg/)[1];
		if (TOP.includes(id)) f.classList.add('top');
	}
	const more = document.createElement('button');
	more.type = 'button'; more.className = 'btn more'; more.textContent = `Show all ${all.length}`;
	more.addEventListener('click', () => { grid.classList.add('all'); more.remove(); });
	grid.after(more);
}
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
