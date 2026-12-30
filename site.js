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
		patreonJoin: 'https://www.patreon.com/cw/GoDuuu/membership', // the backers list's "Join them" link
		beta: 'https://www.patreon.com/posts/hellminers-beta-172140879', // the free beta post
	},
	// on the page but not in the download yet: each gets a small tag with this version, gone by itself once `version` reaches it
	next: {
		version: '0.4.0',
		release: '2026-12-31T17:30:00+01:00', // the countdown's zero, Polish time
		stratagems: ['recoilless_rifle', 'cremator', 'autocannon', 'maxigun', 'apex', 'quasar_cannon', 'stone_burner', 'solo_silo', 'breaching_hammer', 'defoliation_tool', 'epoch', 'leveller'],
		enemies: ['hulk_bruiser', 'hulk_scorcher', 'hulk_obliterator', 'jet_trooper', 'jet_mg_raider', 'jet_commissar', 'jet_devastator', 'jet_hulk_bruiser', 'jet_hulk_scorcher',
			'pyro_trooper', 'incendiary_rocket_raider', 'conflagration_devastator', 'incendiary_mg_devastator', 'hulk_firebomber', 'scout_strider', 'reinforced_scout_strider',
			'war_strider', 'radical', 'agitator', 'vox_engine', 'annihilator_tank', 'shredder_tank', 'barrager_tank', 'factory_strider', 'cyborg_hound'],
		models: ['scavenger', 'warrior', 'trooper', 'marauder', 'mg_raider', 'rocket_raider', 'commissar', 'brawler', 'devastator', 'heavy_devastator', 'rocket_devastator', 'berserker'],   // already in the download, shown here with the new model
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
		// draft: true: the version being built, collected as we go and not shown; node release.js publishes it.
		{ draft: true, date: '', title: 'Version 0.4.0', sections: [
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
				'Every support weapon and its backpack has a hand-built Minecraft-style model, laid part by part over the model from the game.',
				'Support weapon backpacks show the ammunition left in them, as in the game.',
			] },
			{ title: 'New enemies', items: [
				'Hulk Bruiser: a walking fortress with a fusion autocannon and a rocket launcher.',
				'Hulk Scorcher: a Hulk that sprints at you with a flamethrower and a rotary saw.',
				'Hulk Obliterator: a Hulk with two rocket launchers.',
				'War Strider: a heavy two-legged walker with two Fusion Culverins, grenade pods that lob salvos over cover, and a crushing stomp. Its eyes and heatsink are its weak spots.',
				'Enemies of every faction walk straight at their target instead of zigzagging from block to block.',
				'Cyborg Legion: the Agitator, who commands nearby bots (yellow eyes, faster) and stuns them when it falls, and the Radical, who throws smoke and sprints in to fight hand to hand, twists the dial on its mechanical heart when badly hurt and sometimes dies with its fist raised.',
				'The Vox Engine: the Cyborg Legion\'s tracked siege machine. Its head turns with two plasma cannons, its flank miniguns take anyone circling it, a siren sounds before each Icarus barrage of guided missiles onto spots that light up first, and its loudspeakers blare propaganda without pause. Shoot off its vents and a grenade through the open hatch finishes it; destroy both cannons and it goes up, throwing its sarcophagus.',
				'Automaton tanks rebuilt as real machines: new Annihilator, Shredder and Barrager models with sloped armour plates, moving treads and turning wheels, engine, track and turret sounds taken from the game that rise with their speed. Climb onto one and ride it; stand in its tracks and they grind you down.',
				'Tanks are solid as their models: walk up the glacis, vault onto the nose, stand on the turret. The Barrager’s lobbed rockets land round their target, and its raised launcher can be shot.',
				'Tank hit zones checked against the game models: the Barrager is only weak at the front and back of its launcher, and tanks keep firing their main gun at a Helldiver in a crater, backing off until it bears. Burst lengths, pauses and reloads now match the wiki to the tick.',
				'Enemies press in instead of keeping their distance, and the big ones always have an answer for a Helldiver at their feet: tanks and the Vox Engine back off until their guns bear, Striders and Hulks stomp, the Factory Strider walks right over you.',
				'Automatons aim truer: standing still gets you killed, keeping on the move and returning fire (rounds passing close throw their aim off) keeps you alive.',
				'The SH-32 shield now also stops the knock-down from rounds and blasts it catches, and being knocked flat is shorter and cannot be chained.',
				'Hulks are hand-built Minecraft-style models with a glowing red eye and a glowing heatsink on the back. Their torso turns separately from their legs, slowly enough that you can circle round to the heatsink on their back. The Scorcher sweeps its flamethrower in an arc instead of following you.',
				'Enemies now see in a cone in front of them. Stay out of sight, crouch or go prone and they will not notice you; sprinting, jumping and walking are heard, and they keep hunting you for a while after losing sight of you.',
				'Destroying one leg of a Hulk cripples it: the foot comes off and it limps on, still firing. Destroying both legs kills it.',
				'Every Automaton has a new hand-built Minecraft-style model with glowing red eyes.',
				'Scout Strider: a fast walker with a heavy fusion repeater and a Trooper pilot. Shoot the pilot from behind, or the waist to throw him out.',
				'Reinforced Scout Strider: an armoured cabin and four heavy rockets on its sides. Hit a rocket and the whole walker blows up.',
				'Annihilator Tank: a turret cannon that flashes red two seconds before it fires, a co-axial gun and a hull machine gun. Hit the heatsink on the back of the turret or the engine at the rear.',
				'Shredder Tank: four linked heavy fusion guns that fire in short precise bursts or sweep the area.',
				'Barrager Tank: 18 rocket tubes, firing three-rocket volleys straight at you up close and as artillery from afar.',
				'Destroying a tank track stops it in place; a knocked-out tank cooks off in a huge explosion.',
				'Enemies now turn and accelerate with weight: big ones like Chargers, Hulks, Bile Titans and tanks turn slowly and can be outmanoeuvred.',
				'Diving puts out fire on your Helldiver.',
				'New: the Factory Strider. A walking Automaton factory with a 360-degree cannon turret, twin gatlings under its head, armour plates that can be shot off to expose weak spots, and four Devastators dropped from its belly every 50 to 55 seconds. It roars when it spots you and screams before it blows, with its own sounds from the game.',
				'Enemies turn at their Helldivers 2 turn rates and step round on the spot with the turning animations from the game; tanks slow down while they turn.',
				'Tanks are solid: you cannot walk into their hull.',
				'Enemies warn each other: one that spots you tells its nearby allies where you are, and they come looking.',
				'Troopers, MG Raiders, Rocket Raiders, Commissars, Devastators and Hulk Bruisers fire with their own weapon sounds from the game.',
				'Troopers talk: idle and combat chatter, a search call when they come looking, death cries and footsteps, all from the game.',
				'Jump-pack Automatons land close to you, each in a different spot, instead of all flying straight at you.',
				'Devastators and Hulks have their voices from the game: idle and combat chatter, and for Devastators a call when they spot you, pained grunts and a death cry.',
				'Every Automaton gun now fires with its own sound from the game: Hulk autocannons and rockets, the Heavy Devastator’s machine gun, the Rocket Devastator’s pods, the Annihilator’s cannon and machine guns, the Shredder, the Barrager and the Scout Strider, with the tail as each burst ends.',
				'Automatons keep talking while you shoot them, and Hulks and Devastators can be heard from further away.',
				'Tank guns obey their barrels like the Factory Strider’s: they cannot dip into their own hull, and they fire only when the barrel can actually be laid on you.',
				'The Hulk Scorcher’s flamer sounds like a flamethrower.',
				'Bot guns play their sounds the way the game’s own sound banks are set up: every layer, its timing and how many can sound at once.',
				'Factory Strider: the troop clamps under its belly show only while it drops troops, and its cannon turret picks its own targets, firing at anything another Automaton has spotted.',
				'Factory Strider: it keeps walking while it drops troops, goes down with the game’s own death animation for the side it was hit from, and only then blows up in one big explosion on its wreck, which burns for a minute.',
				'Hulks and Berserkers call out when they spot you, and Berserkers talk.',
				'Scout Striders, tanks and the Factory Strider sound like themselves: their own steps, engines, idle hum, rockets and death blasts from the game.',
				'Automaton animations blend in and out of shooting, reloading, blows and flinches with the game’s own blend times instead of snapping.',
				'Berserker chainsaws rev up, idle, bite and wind down with the game’s own sounds.',
				'Cyborg Hound: a fast four-legged Automaton that leaps at you and knocks you down.',
				'Dropship: carries Automatons slung under its hull. Destroy an engine and it crashes onto the ground with its load.',
			] },
			{ title: 'Added', items: [
				'Jet Brigade: Jet Brigade Troopers, MG Raiders, Commissars, Devastators, Hulk Bruisers and Hulk Scorchers jet in on their jump packs, and the packs explode when destroyed (a Hulk’s Heavy Jump Pack takes the Hulk with it). They wear the brigade’s chrome-black paint and Minecraft-style jump packs. Spawn eggs and commands only for now.',
				'Incineration Corps: Pyro Troopers with flamethrowers and fuel tanks that rupture, Incendiary Rocket Raiders, Conflagration and Incendiary MG Devastators behind their shields, and the Hulk Firebomber lobbing white phosphorus. Everything they fire sets you alight. Spawn eggs and commands only for now.',
				'Every enemy now has its own spawn egg.',
				'Enemies no longer flash red when hit, and bots take fire damage as in the game (troopers half, Devastators more, Hulks most, tanks none).',
				'Ragdoll',
				'Prone',
				'Dive (C)',
				'Over-the-shoulder third-person camera',
				'Switch Camera Side key (H)',
				'Super Destroyer: your own ship',
				'Galaxy map on the Super Destroyer’s war table',
				'War table hologram',
				'Super Destroyers in the mission sky, one for each Helldiver',
				'Weapon wheel (hold Reload)',
				'Aim toggle: tap Aim to look down the sights in first person',
				'Muzzle flash, tracers and bullet holes',
				'Third-person reload animations for each weapon type',
				'Prone crawl animation',
				'Dive animation',
				'Weapon backpacks shown on the back',
				'Spent expendable weapons are thrown away and fall with real weight: a heavy tube that drops, scrapes and lies flat',
				'Bot Drops: an alerted light Automaton can fire a red flare and call in Dropships. Kill it before the flare goes up to stop the drop.',
				'“Bot Drop Detected” and “Bug Breach Detected” alerts at the top of the screen',
				'Tooltips for every weapon and backpack: icon, description, damage, armor penetration, ammunition, reload and stratagem code',
				'Fire panic: enemies in the stream of a flamethrower or the 40-K Meltagun are slowed by 50% and move and attack at random. Hulks, Striders and tanks are immune.',
				'Burning Heavy: napalm now burns for 200 damage per second for 1 second, on top of normal fire.',
				'Block damage setting: the game rule hellminers:block_damage and a button in Options',
				'Battle cries',
				'Minecraft 26.3 version.',
				'Soundtrack as a separate resource pack for the CurseForge version. Without it, Minecraft’s own music plays.',
			] },
			{ title: 'Changes', items: [
				'Every sentry and emplacement has a new hand-built Minecraft-style model, with sounds and behaviour reworked to match Helldivers 2.',
				'HMG Emplacement, Anti-Tank Emplacement and Grenadier Battlement: the gunner now stands or sits at the gun, with the Helldivers 2 crosshair, hit markers and armour. The Anti-Tank Emplacement has a scope on right click.',
				'The Grenadier Battlement’s plates unfold one by one and stop when they meet terrain.',
				'Sentries and emplacements can be destroyed by friendly fire.',
				'The GR-8 Recoilless Rifle now uses its sounds from the game, for both firing and reloading.',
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
				'All weapons: new models.',
				'Weapons: firing modes and rate of fire are now changed on the weapon wheel. The fire rate key (B) was removed.',
				'Weapons: a reload now completes at its end and is cancelled if you switch weapons.',
				'Weapons: long weapons are now carried across the chest while sprinting.',
				'Weapons: drawing a weapon is now animated.',
				'MG-43 Machine Gun: the Helldiver now kneels to reload.',
				'Launchers, flamethrowers, M-1000 Maxigun, GL-28 Belt-Fed Grenade Launcher, 40-K Meltagun and S-11 Speargun: new holding poses.',
				'FLAM-40 Flamethrower and B/FLAM-80 Cremator: holding fire now lights the pilot light first (0.7 s). It stays lit for 12 s.',
				'Flamethrowers, A/FLAM-40 Flame Sentry and AX/FLAM-75 Guard Dog: new flame.',
				'Flamethrowers now set more ground on fire.',
				'40-K Meltagun: new beam and charge effects.',
				'Rockets, grenades, cannon shells, energy bolts and harpoons now leave trails in flight.',
				'Rockets and missiles: new explosion.',
				'LAS-99 Quasar Cannon and PLAS-45 Epoch: new impact effects.',
				'EAT-411 Leveller and MS-11 Solo Silo: new explosion.',
				'RS-422 Railgun and LAS-44 Nova: hits no longer look like explosions.',
				'S-11 Speargun: the gas cloud is now small and grows slowly.',
				'Weapon wheel: new look.',
				'Third-person camera: walking up to a wall no longer turns the Helldiver.',
				'FAF-14 Spear and StA-X3 W.A.S.P. Launcher: new lock-on reticle.',
				'Flamethrowers and the M-1000 Maxigun: the weapon now stays pointed where you aim while walking sideways.',
				'Weapon pods: the rack now has two sides. You take the weapon from the side you click.',
				'Orbital Laser: new beam. It now comes down from the sky and goes back up at the end.',
				'Orbital Laser: now explodes where it lands, and throws up sparks, debris and smoke.',
				'Orbital Laser: now leaves a strip of burning ground.',
				'Orbital Laser: now lights up the ground around it.',
				'Orbital Laser: now goes for the toughest enemy nearby.',
				'Orbital Laser: armour now applies (Anti-Tank II).',
				'LIFT-850 Jump Pack and LIFT-860 Hover Pack: flames and smoke from the nozzles.',
				'Sentries: the lock-on delay now applies only to the first target, not to every change of target.',
				'Automatons now attack sentries, emplacements and the Shield Generator Relay, also when they are closer than their current target.',
				'FX-12 Shield Generator Relay: can no longer be pushed by enemies.',
				'Super Destroyer: nothing can be broken, placed or fired on board.',
				'Super Destroyer: you can no longer fall off the decks.',
				'StA-X3 W.A.S.P. Launcher: missiles are slower, fan out from the pod and curve onto the target, with thinner trails.',
				'Hit markers now show for rockets, grenades, harpoons, C4 and explosions from your own weapons.',
				'Explosions can now be seen from far away.',
				'Terminids and Automatons now always use their full model, at any distance.',
				'Third-person camera: the Helldiver turns less towards a close wall.',
				'Guard Dogs: new models for all five drones and their backpacks, new take-off and docking animations.',
				'AX/AR-23 Guard Dog and AX/LAS-5 Rover: now use their sounds from the game.',
				'B-1 Supply Pack, B-100 Portable Hellbomb, SH-32 Shield Generator Pack, SH-20 Ballistic Shield, SH-51 Directional Shield, LIFT-850 Jump Pack, LIFT-860 Hover Pack and LIFT-182 Warp Pack: new models.',
				'SH-20 Ballistic Shield: you can now see through its window in first person.',
				'Weapons and backpacks: new inventory and HUD icons, all in one style.',
				'Hellpods: new models. The hatch now opens all the way and the pod sits in a hole in the ground.',
				'Support weapons now fire and reload with their sounds from the game.',
				'Machine Gun and Gatling Sentries: range increased to 75 m. Autocannon and Rocket Sentries: increased to 100 m.',
				'Flame Sentry: range increased to 35 m. Laser Sentry: increased to 50 m. Tesla Tower: increased to 20 m.',
				'Tesla Tower: charges for 1.5 s before it strikes. Crouch or lie down to stay out of its sight.',
				'Mortar Sentries: shells now have models and trails.',
				'Fire: an enemy now has to take enough of it before it starts burning. Bigger enemies take longer to ignite.',
				'Fire no longer damages tanks.',
				'B/FLAM-80 Cremator: sets enemies on fire faster.',
				'Napalm: enemies and Helldivers caught in the blast now burn for 3 s instead of 8 s.',
				'Gas: confused enemies now attack whoever is close, including each other.',
				'Large enemies: new fire effect.',
				'Helldivers are no longer knocked back by ordinary hits. You can run and dive while under fire.',
				'Being hit no longer tilts the screen.',
				'Stratagem Caller: using it in hand now puts it in its slot.',
				'Hulks: new death. They scream and burn for 2.5 s, then the reactor explodes.',
				'Hulks: destroying the heatsink no longer kills them at once. They limp on for up to 13 s before they die, with a burning hole where the heatsink was.',
				'Heavy Automatons fall like heavy machines: Hulks sink to their knees and stay upright, and Devastators and Striders no longer go limp.',
				'Troopers, Devastators, Berserkers, Scout Striders and Hulks: new death sounds from the game.',
				'Troopers: new animations for staggering, ducking from close shots, standing idle, stuns and death.',
				'Rocket Raiders now shoulder their launcher before firing.',
				'Automaton rockets: new trail.',
				'LIFT-182 Warp Pack: the warp now blasts whatever stands where you come out, and the pack lets off steam while it cools.',
				'Continuous fire sounds now loop seamlessly: M-1000 Maxigun, B/FLAM-80 Cremator, FLAM-40 Flamethrower, TX-41 Sterilizer, LAS-98 Laser Cannon, the sentries and the Guard Dogs.',
			] },
			{ title: 'Experimental', items: [
				'New first-person animations for the AR-23 Liberator and the P-2 Peacemaker. Off by default: Options > Hellminers... > Experimental Features.',
				'Warrior and Scavenger: new Minecraft-style models. Off by default: Options > Hellminers... > Experimental Features.',
			] },
			{ title: 'Fixes', items: [
				'Fixed shots landing on the very edge of an enemy part counting on the wrong part (a rocket into a belly hit the turret instead).',
				'Fixed the FAF-14 Spear’s missile circling its target instead of hitting it.',
				'Fixed the StA-X3 W.A.S.P. Launcher’s Artillery mode not hitting anything.',
				'Fixed weapons taken from a pod starting to aim right away.',
				'Fixed getting stuck in a stratagem terminal after clicking it with a weapon in hand.',
				'Fixed your own shots and reloads missing from Flashback replays.',
				'Fixed flame and gas not coming from the weapon in third person.',
				'Fixed the One True Flag on the back missing from Flashback replays.',
				'Fixed Bug Breaches missing from Flashback replays when recorded from far away.',
				'Fixed the Shield Generator Relay’s bubble missing from Flashback replays.',
				'Fixed a Guard Dog drone being left behind after teleporting or changing dimension.',
				'Fixed burning ground keeping enemies on fire forever.',
				'Fixed Automaton and Terminid poses resetting at low frame rates.',
				'Fixed the stratagem ball sinking out of view in first person while you hold it.',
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
	<details class="note${i === 0 ? ' latest' : ''}"${i === 0 && !matchMedia('(max-width: 820px)').matches ? ' open' : ''}>
		<summary><time>${n.date}</time><h3>${esc(n.title)}</h3>${i === 0 ? '<span class="tag">latest</span>' : ''}</summary>
		${n.sections.map(s => `<h4>${esc(s.title)}</h4><ul>${s.items.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`).join('')}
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
	['Support weapons', [['machine_gun', 'MG-43 Machine Gun'], ['expendable_anti_tank', 'EAT-17 Expendable Anti-Tank'], ['leveller', 'EAT-411 Leveller'], ['recoilless_rifle', 'GR-8 Recoilless Rifle'],
		['flamethrower', 'FLAM-40 Flamethrower'], ['cremator', 'B/FLAM-80 Cremator'], ['sterilizer', 'TX-41 Sterilizer'], ['autocannon', 'AC-8 Autocannon'], ['maxigun', 'M-1000 Maxigun'], ['apex', 'AMW-20 Apex'], ['arc_thrower', 'ARC-3 Arc Thrower'],
		['laser_cannon', 'LAS-98 Laser Cannon'], ['quasar_cannon', 'LAS-99 Quasar Cannon'], ['epoch', 'PLAS-45 Epoch'], ['stone_burner', 'BOM-30 Stone Burner'], ['solo_silo', 'MS-11 Solo Silo'], ['one_true_flag', 'CQC-1 One True Flag'], ['breaching_hammer', 'CQC-20 Breaching Hammer'], ['defoliation_tool', 'CQC-9 Defoliation Tool']]],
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
const NEXT = SITE.next && SITE.next.version !== SITE.version ? SITE.next : null;

// the release countdown in the hero; at zero it says "any moment now" until the release makes `version` the new one
if (NEXT && NEXT.release) {
	const end = Date.parse(NEXT.release);
	$('#cd-ver').textContent = NEXT.version;
	$('#cd-nums').innerHTML = ['days', 'hours', 'minutes', 'seconds'].map(n => `<div><b></b><span>${n}</span></div>`).join('');
	const nums = document.querySelectorAll('#cd-nums b');
	const tick = () => {
		const s = Math.max(0, Math.ceil((end - Date.now()) / 1000));
		[s / 86400, s / 3600 % 24, s / 60 % 60, s % 60].forEach((v, i) => { nums[i].innerHTML = String(Math.floor(v)).padStart(2, '0').replace(/\d/g, '<i>$&</i>'); });
		if (s) return;
		$('#cd-lead').textContent = 'drops any moment now';
		$('#cd-nums').hidden = true;
		clearInterval(timer);
	};
	const timer = setInterval(tick, 1000);
	tick();
	$('#countdown').hidden = false;
}
$('#icons').innerHTML = ICONS.map(([i, n]) => {
	const soon = NEXT && NEXT.stratagems.includes(i), t = soon ? `${n} (coming in ${NEXT.version})` : n;
	return `<span${soon ? ` class="soon" data-v="${NEXT.version}"` : ''}><img src="media/icons/${i}.png" width="64" height="64" alt="${t}" title="${t}" loading="lazy"></span>`;
}).join('');
$('#icon-count').textContent = ICONS.length;

// the enemies: the tag of the next version, and on phones only a few of each faction until "Show all" is tapped
const TOP = ['scavenger', 'warrior', 'hunter', 'stalker', 'charger', 'bile_titan', 'trooper', 'devastator', 'berserker', 'hulk_bruiser', 'factory_strider', 'vox_engine'];
for (const grid of document.querySelectorAll('.bugs')) {
	const all = [...grid.children];
	for (const f of all) {
		const z = f.querySelector('.zoom'), id = z.dataset.big.match(/(\w+)\.jpg/)[1];
		if (TOP.includes(id)) f.classList.add('top');
		if (NEXT && NEXT.enemies.includes(id)) { z.classList.add('soon'); z.dataset.v = NEXT.version; }
		if (NEXT && NEXT.models.includes(id)) { z.classList.add('soon'); z.dataset.v = `New model ${NEXT.version}`; }
	}
	const more = document.createElement('button');
	more.type = 'button'; more.className = 'btn more'; more.textContent = `Show all ${all.length}`;
	more.addEventListener('click', () => { grid.classList.add('all'); more.remove(); });
	grid.after(more);
}
if (NEXT) {
	const left = { stratagems: NEXT.stratagems.length, enemies: NEXT.enemies.length };
	for (const el of document.querySelectorAll('[data-next]')) el.textContent = `${left[el.dataset.next]} of them coming in ${NEXT.version}`;
	$('#next-key').innerHTML = `<i>${NEXT.version}</i> Not in the download yet, coming in the next version.`;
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
