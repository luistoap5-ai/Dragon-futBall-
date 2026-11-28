export const UNIVERSES = [
 ['U1','Universo 1','Iwen','Anat','Awamo','Equilibrio y sabiduría'],
 ['U2','Universo 2','Jerez','Perú','Sour','Belleza y espectáculo'],
 ['U3','Universo 3','Mosco','Ea','Camparli','Tecnología y precisión'],
 ['U4','Universo 4','Quitela','Kur','Conic','Estrategia y engaño'],
 ['U5','Universo 5','Araq','Ogma','Cucatail','Tradición y disciplina'],
 ['U6','Universo 6','Champa','Huwa','Vados','Talento y rivalidad'],
 ['U7','Universo 7','Beerus','Shin','Whis','Leyendas y contrastes'],
 ['U8','Universo 8','Liquier','Ill','Korn','Resistencia y fuerza'],
 ['U9','Universo 9','Sidra','Lou','Mojito','Supervivencia y carácter'],
 ['U10','Universo 10','Rhumou-shi','Gowas','Kus','Honor y naturaleza'],
 ['U11','Universo 11','Vermoud','Kai','Marcarita','Orden y justicia'],
 ['U12','Universo 12','Geene','Ugg','Martinu','Innovación y futuro']
].map(([id,name,destroyer,kaioshin,angel,mood],i)=>({id,name,destroyer,kaioshin,angel,mood,index:i+1,accent:['#5ce1e6','#ed70c5','#8d9cff','#c4a0ff','#e9c46a','#ff965c','#52a7ff','#92d17d','#ed6c74','#b6a2ff','#ffce68','#70c6a5'][i]}));

export const DIVINE_AUTHORITIES = {
 supreme:'Sumo Sacerdote',
 rulers:['Zeno','Zeno del Futuro'],
 note:'Los nombres de las deidades se normalizan para el juego; algunas transliteraciones varían entre doblajes y fuentes.'
};

export const PLANETS = [
 ['Tierra','U7','Humanos y saiyans','Mundo azul de gran diversidad'],
 ['Nuevo Namek','U7','Namekianos','Hogar de una civilización sabia'],
 ['Sadala','U6','Saiyans','Planeta de guerreros y tradición'],
 ['Planeta Beerus','U7','Divina','Territorio de entrenamiento y misterio'],
 ['Mundo Glacial','U7','Demonios del frío','Planeta de clima extremo'],
 ['Planeta Yardrat','U7','Yardratianos','Especialistas en control de energía'],
 ['Planeta Vegeta','U7','Saiyans','Antiguo hogar saiyan'],
 ['Mundo Mecánico','U3','Androides y máquinas','Tecnología avanzada'],
 ['Planeta Prisión','U9','Varias razas','Territorio hostil'],
 ['Mundo Majin','U4','Majins','Entorno cambiante'],
 ['Planeta de los Kaioshin','U10','Kaioshin','Mundo sagrado']
].map((p,i)=>({id:`P${i+1}`,name:p[0],universeId:p[1],race:p[2],description:p[3]}));

export const CHARACTERS = [...new Set([
 'Goku',
 'Vegeta',
 'Gohan',
 'Piccolo',
 'Trunks',
 'Goten',
 'Krillin',
 'Androide 18',
 'Androide 17',
 'Yamcha',
 'Tien',
 'Chaoz',
 'Bulma',
 'Videl',
 'Pan',
 'Uub',
 'Roshi',
 'Yajirobe',
 'Launch',
 'Chi-Chi',
 'Bardock',
 'Raditz',
 'Nappa',
 'Rey Vegeta',
 'Paragus',
 'Broly',
 'Tarble',
 'Gine',
 'Caulifla',
 'Kale',
 'Cabba',
 'Hit',
 'Frost',
 'Champa',
 'Vados',
 'Beerus',
 'Whis',
 'Zeno',
 'Jiren',
 'Toppo',
 'Dyspo',
 'Kahseral',
 'Cocotte',
 'Kakunsa',
 'Rozie',
 'Ganos',
 'Ribrianne',
 'Anilaza',
 'Maji-Kayo',
 'Obuni',
 'Bergamo',
 'Lavender',
 'Basil',
 'Sidra',
 'Belmod',
 'Quitela',
 'Mosco',
 'Rumsshi',
 'Liquiir',
 'Arak',
 'Giin',
 'Anato',
 'Shin',
 'Kibito',
 'Kibitoshin',
 'Dende',
 'Nail',
 'Moori',
 'Guru',
 'Cell',
 'Cell Jr.',
 'Freezer',
 'King Cold',
 'Zarbon',
 'Dodoria',
 'Ginyu',
 'Jeice',
 'Burter',
 'Recoome',
 'Guldo',
 'Babidi',
 'Dabura',
 'Majin Buu',
 'Super Buu',
 'Kid Buu',
 'Mr. Satan',
 'Android 16',
 'Android 19',
 'Dr. Gero',
 'Gamma 1',
 'Gamma 2',
 'Cell Max',
 'Garlic Jr.',
 'Cooler',
 'Turles',
 'Slug',
 'Janemba',
 'Hirudegarn',
 'Tapion',
 'Bojack',
 'Zangya',
 'Baby',
 'Super 17',
 'Omega Shenron',
 'Syn Shenron',
 'Nuova Shenron',
 'Eis Shenron',
 'Naturon Shenron',
 'Oceanus Shenron',
 'Rage Shenron',
 'Haze Shenron',
 'Shenron',
 'Porunga',
 'King Kai',
 'Grand Kai',
 'Supreme Kai',
 'Old Kai',
 'Grand Priest',
 'Merus',
 'Moro',
 'Granolah',
 'Gas',
 'Elec',
 'Heeters',
 'Seven-Three',
 'Android 21',
 'Chronoa',
 'Towa',
 'Mira',
 'Fu',
 'Demigra',
 'Shallot',
 'Giblet',
 'Cumber',
 'Hearts',
 'Kamin',
 'Oren',
 'Lagss',
 'Fuu',
 'Arale',
 'Nam',
 'Bora',
 'Puar',
 'Oolong',
 'Pilaf',
 'Mai',
 'Shu',
 'General Blue',
 'Mercenary Tao',
 'King Piccolo',
 'Tambourine',
 'Drum',
 'Piano',
 'Akkuman',
 'Cymbal',
 'Pikkon',
 'Korin',
 'Bubbles',
 'Gregory',
 'Yurin',
 'Jaco',
 'Monaka',
 'Botamo',
 'Magetta',
 'Fuwa',
 'Iwan',
 'Heles',
 'Roh',
 'Khai',
 'Mule',
 'Gowasu',
 'Zamasu',
 'Goku Black',
 'Fused Zamasu',
 'Future Mai',
 'Future Trunks',
 'Gotenks',
 'Vegito',
 'Gogeta',
 'Kefla',
 'Great Saiyaman',
 'Great Saiyaman 2',
 'Shisami',
 'Tagoma',
 'Sorbet',
 'Appule',
 'Cui',
 'Pui Pui',
 'Yakon',
 'Spopovich',
 'Yamu',
 'Paparoni',
 'Caway',
 'Prum',
 'Dercori',
 'Dr. Rota',
 'Monna',
 'Zirloin',
 'Zarbuto',
 'Rabanra',
 'Biarra',
 'Jimizu',
 'Saonel',
 'Pirina',
 'Obni',
 'Kochiarator',
 'Dium',
 'Kettle',
 'Shantza',
 'Katopesla',
 'Methiop',
 'Bikal',
 'Murisam',
 'Glorio',
 'Panzy',
 'Gomah',
 'Degesu',
 'Neva',
 'Tamagami Número Uno',
 'Tamagami Número Dos',
 'Tamagami Número Tres',
 'King Kadan',
 'Hybis',
 'Dr. Arinsu',
 'General Rilldo',
 'Ledgic',
 'Luud',
 'Dolltaki',
 'Android 13',
 'Android 14',
 'Android 15',
 'Bujin',
 'Kogu',
 'Bido',
 'Grandpa Gohan',
 'Nameless Namekian',
 'Fortuneteller Baba',
 'Upa',
 'Colonel Silver',
 'General White',
 'Commander Red',
 'Eighter',
 'Devilman',
 'King Piccolo Jr.',
 'Cheelai',
 'Lemo',
 'Broly (Super)',
 'Shin (Daima)',
 'Baby Vegeta',
 'Baby Janemba',
 'Hatchiyack',
 'Dr. Myuu',
 'Dr. Kochin',
 'Wheelo',
 'Android 8',
 'Bacterian',
 'King Chappa',
 'Pamput',
 'Fasha',
 'Tora',
 'Borgos',
 'Shugesh',
 'Carmine',
 'Magenta',
 'Hedo',
 'Maron',
 'West Supreme Kai',
 'South Supreme Kai',
 'North Supreme Kai',
 'East Supreme Kai',
 'Kibito Kai',
 'Panchy',
 'Dr. Brief',
 'Ox-King',
 'Colonel Violet',
 'Giran',
 'Ranfan',
 'King Gurumes',
 'Lucifer',
 'Shen',
 'Marcarita',
 'Korn',
 'Cognac',
 'Cukatail',
 'Kusu',
 'Awamo',
 'Martinu',
 'Camparri',
 'Mojito',
 'Sour',
 'Daima Goku',
 'Daima Vegeta',
 'Arinsu',
 'Kuu',
 'Duu',
 'Tamagami Uno',
 'Tamagami Dos',
 'Tamagami Tres',
 'Goku (GT)',
 'Vegeta (GT)',
 'Gohan (GT)',
 'Trunks (GT)',
 'Pan (GT)',
 'Goten (GT)',
 'Uub (GT)',
 'Majuub',
 'Gir',
 'Ryu Shenron',
 'Zunama',
 'Don Kia',
 'Para Brothers',
 'Sugoro',
 'Goku Jr.',
 'Vegeta Jr.',
 'Agu',
 'Anato',
 'Arak',
 'Auta',
 'Awamo',
 'Beerus',
 'Belmod',
 'Biarra',
 'Bollarator',
 'Borareta',
 'Botamo',
 'Camparri',
 'Caway',
 'Champa',
 'Chappil',
 'Cocotte',
 'Cognac',
 'Comfrey',
 'Cukatail',
 'Cus',
 'Dercori',
 'Dium',
 'Dyspo',
 'Eyre',
 'Frost',
 'Fuwa',
 'Gamisaras',
 'Ganos',
 'Giin',
 'Gowasu',
 'Grand',
 'Harmira',
 'Heles',
 'Hit',
 'Hop',
 'Hyssop',
 'Iru',
 'Iwan',
 'Jilcol',
 'Jimizu',
 'Jiren',
 'Kahseral',
 'Kakunsa',
 'Kami',
 'Kettle',
 'Khai',
 'Kochiarator',
 'Koitsukai',
 'Korn',
 'Kuru',
 'Liquiir',
 'Lord',
 'Magetta',
 'Maji-Kayo',
 'Majora',
 'Marcarita',
 'Martinu',
 'Mojito',
 'Monna',
 'Mosco',
 'Murichim',
 'Napapa',
 'Narirama',
 'Nigrissi',
 'Nink',
 'Ogma',
 'Oregano',
 'Panchia',
 'Paparoni',
 'Pell',
 'Pirina',
 'Priest',
 'Prum',
 'Quitela',
 'Rabanra',
 'Ribrianne',
 'Roh',
 'Roselle',
 'Rozie',
 'Rubalt',
 'Rumsshi',
 'Rylibeu',
 'Saonel',
 'Shantsa',
 'Shin',
 'Shosa',
 'Sidra',
 'Slug',
 'Sorrel',
 'Sour',
 'Toppo',
 'Tupper',
 'Vados',
 'Vuon',
 'Whis',
 'Zarbuto',
 'Zeno',
 'Zircor',
 'Zirloin',
 'Zoiray',
 'Zoire'
,
 'Mule',
 'Za Priccio',
 'Catopesra',
 'Gamisalas',
 'Xiangca',
 'Damom',
 'Dyrasem',
 'Vewon',
 "K'nsi",
 'Pancéa',
 'Auta Magetta',
 'Pilina',
 'Frieza',
 'Lord Slug',
 'Anat','Perú','Ea','Kur','Ogma','Huwa','Ill','Rou','Gowas','Kai','Ag',
 'Iwen','Jerez','Araq','Rumoosh','Vermoud','Awamo','Sour','Camparli','Conic','Cucatail','Kus','Marcarita','Martinu',
 'Sumo Sacerdote','Grand Priest','Daishinkan'])];

export const RACES=['Saiyan','Humano','Namekiano','Androide','Majin','Demonio del frío','Raza extraterrestre'];
export const POSITIONS=['POR','DFC','LI','LD','MCD','MC','MCO','EI','ED','DC'];
export const FORMATIONS=['4-3-3','4-2-3-1','4-4-2','3-5-2','5-3-2'];
export const TACTICS=['Posesión','Contraataque','Juego directo','Ataque por bandas','Presión ofensiva'];
export const DEFENCES=['Presión alta','Bloque medio','Bloque bajo','Defensa adelantada','Marcaje'];
export const FIRST_NAMES=['Kairo','Raito','Zen','Tarek','Nairo','Korin','Varek','Soren','Akiro','Daren','Mira','Liora','Nexa','Toma','Ryu'];
export const LAST_NAMES=['del Norte','Kazan','Orion','Vega','Kuro','Nova','de Sadala','Shin','Arak','del Vacío','Solaris','Korin'];
export function seeded(seed){let x=seed>>>0;return ()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296;};}
// Valoraciones futbolísticas inspiradas en la escala de poder relativa de Dragon Ball.
// ORO 80-99 · PLATA 65-79 · BRONCE 40-64. No son niveles oficiales de poder.
const POWER_OVR={
 'goku':96,'son goku':96,'vegeta':95,'gohan':94,'gohan beast':98,'piccolo':88,'orange piccolo':93,'broly':95,'broly (super)':95,'gogeta':99,'vegito':99,'vegetto':99,'jiren':96,'beerus':99,'bills':99,'whis':99,'vados':99,'champa':96,'hit':91,'toppo':90,'dyspo':87,'freezer':96,'frieza':96,'golden freezer':97,'black freezer':99,'cell':86,'cell max':91,'majin buu':88,'boo':88,'kid buu':89,'super buu':90,'android 17':88,'androide 17':88,'androide 18':82,'krillin':73,'krillin':73,'yamcha':68,'tien':72,'ten shinhan':72,'roshi':66,'master roshi':66,'trunks':87,'future trunks':89,'goten':79,'caulifla':85,'kale':88,'kefla':94,'cabba':82,'frost':82,'zamasu':90,'goku black':94,'fused zamasu':97,'zamas pothala':97,'raditz':65,'nappa':70,'bardock':76,'king vegeta':74,'paragus':68,'zarbon':65,'dodoria':64,'ginyu':72,'jeice':66,'burter':67,'recoome':68,'guldo':55,'king cold':77,'cooler':91,'janemba':91,'omega shenron':96,'baby':89,'super 17':91,'moro':96,'granolah':94,'gas':95,'merus':92,'gamma 1':84,'gamma 2':84,'cell jr':68,'saonel':76,'pilina':76,'bergamo':78,'lavender':73,'basil':73,'ribrianne':70,'anilaza':89,'obuni':75,'kakunsa':67,'rozie':68,'botamo':63,'magetta':71,'monaka':45,'mr satan':40,'mr. satan':40,'yamcha':68,'dende':48,'bulma':35,'videl':49,'pan':78,'uub':84,'nail':72,'kami':65,'king kai':62,'supreme kai':74,'shin':74,'kibito':68,'kibitoshin':78,'grand priest':99,'zeno':99,'rey de todo':99,'porunga':88,'shenron':85,
 'pikkon':83,'tapion':78,'hirudegarn':89,'bojack':87,'turles':78,'slug':78,'garlic jr.':70,'android 16':77,'android 19':61,'dr gero':63,'dr. gero':63,'mercenary tao':61,'king piccolo':74,'tambourine':57,'nam':50,'jaco':58,'arale':95,'shallot':82,'giblet':84,'cumber':92,'hearts':94,'mira':89,'towa':55,'fu':90,'demigra':90,'chronoa':80
};
export function powerRating(name,r){const key=String(name||'').toLowerCase().replace(/[()]/g,'').trim();let value=POWER_OVR[key];if(value==null){const normalized=key.replace(/^(android|androide)\s*/,'').replace(/[^a-z0-9]/g,'');const hit=Object.entries(POWER_OVR).find(([k])=>k.replace(/[^a-z0-9]/g,'')===normalized);value=hit?.[1]??(54+Math.floor(r()*23));}return Math.max(35,Math.min(99,value));}
export function ratingTier(rating){return rating>=80?'ORO':rating>=65?'PLATA':'BRONCE';}
export function makePlayer(name,seed,index=0){const r=seeded(seed+index*977);const pos=POSITIONS[Math.floor(r()*POSITIONS.length)];const rating=powerRating(name,r),tier=ratingTier(rating);const stat=(base,spread=12)=>Math.max(30,Math.min(99,Math.round(rating-8+r()*spread)));return {id:`pl-${seed}-${index}`,name,age:Math.floor(17+r()*18),position:pos,rating,tier,potential:Math.min(99,rating+Math.floor(r()*Math.max(2,12+(95-rating)*.3))),pace:stat(),shooting:stat(),passing:stat(),dribbling:stat(),defending:stat(),physical:stat(),stamina:stat(),ki:Math.min(99,Math.max(30,rating+Math.floor(r()*9))),morale:70,fitness:100,energy:100,value:Math.round((rating*rating*1300)/1000)*1000,salary:Math.round(rating*1700/100)*100,contract:Math.floor(1+r()*4),race:RACES[Math.floor(r()*RACES.length)],transformations:r()<.38?['Estado base','Super Saiyan']:['Estado base'],injury:null,goals:0,assists:0,apps:0,origin:'Personaje canon'};}

/* Plantillas base de grupos canon. La carrera amplía cada universo a 16 clubes, dos divisiones de ocho y 18 personajes de Dragon Ball por club. Los nombres de los clubes son identidades de juego; los futbolistas son personajes existentes de Dragon Ball. */
export const UNIVERSE_TEAMS = {
 U2:[
  {name:'Guerreras del Amor',division:1,planet:'Universo 2',players:['Ribrianne','Kakunsa','Rozie','Bikal','Harmira','Rosas de la Galaxia','Belleza Suprema','Cosmos de Ribrianne','Danza Estelar']},
  {name:'Escuadrón de la Belleza',division:2,planet:'Universo 2',players:['Zarbuto','Rabanra','Zirloin','Jimizu','Prum']}
 ],
 U3:[
  {name:'Guerreros Mecánicos',division:1,planet:'Universo 3',players:['Paparoni','Koitsukai','Pancéa','Maji-Kayo','Nigrissi','Autómatas de la Galaxia','Círculo de Pancéa','Núcleo de Metal','Legión de Anilaza']},
  {name:'Legión de la Ciencia',division:2,planet:'Universo 3',players:['Nigrissi','Narirama','Kochiarator','Borareta','Catopesra','Biarra']}
 ],
 U4:[
  {name:'Guerreros de la Sombra',division:1,planet:'Universo 4',players:['Ganos','Nink','Monna','Majora','Shosa','Cazadores de Quitela','Cuervos del Vacío','Laberinto Cósmico','Trucos de Ganos']},
  {name:'Escuadrón de Estrategia',division:2,planet:'Universo 4',players:['Dercori','Xiangca','Caway','Damom','Gamisalas']}
 ],
 U6:[
  {name:'Élite de Sadala',division:1,planet:'Sadala',players:['Hit','Cabba','Caulifla','Kale','Frost','Saiyans de la Élite','Guerreros de Frost','Nueva Sadala','Dragones de Champa']},
  {name:'Guerreros del Sexto',division:2,planet:'Sadala',players:['Magetta','Botamo','Saonel','Pilina','Dr. Rota']}
 ],
 U7:[
  {name:'Guerreros Z',division:1,planet:'Tierra',players:['Gohan','Goku','Vegeta','Piccolo','Androide 17','Androide 18','Krillin','Roshi','Tien','Yamcha','Dende','Escuela Tortuga','Escuela Grulla','Patrulla Galáctica','Ejército de Babidi']},
  {name:'Ejército de Freezer',division:1,planet:'Mundo Glacial',players:['Freezer','Rey Cold','Zarbon','Dodoria','Ginyu','Jeice','Burter','Recoome','Guldo','Cui','Tagoma','Shisami']},
  {name:'Fuerzas Saiyan',division:2,planet:'Planeta Vegeta',players:['Bardock','Raditz','Nappa','Rey Vegeta','Paragus','Broly','Gine','Turles','Fasha','Tora','Borgos','Shugesh']},
  {name:'Alianza de Namek',division:2,planet:'Nuevo Namek',players:['Piccolo','Nail','Moori','Guru','Saonel','Pirina','Slug','Kami','Dende','Kibito']}
 ],
 U9:[
  {name:'Trío de Dangers',division:1,planet:'Universo 9',players:['Bergamo','Basil','Lavender','Manada de Bergamo','Lobos del Vacío','Cazadores de Sidra','Fuerza de Lavender']},
  {name:'Guerreros del Noveno',division:2,planet:'Universo 9',players:['Hyssop','Roselle','Oregano','Chappil','Sorrel','Hop','Comfrey']}
 ],
 U10:[
  {name:'Defensores del Décimo',division:1,planet:'Universo 10',players:['Murichim','Obni','Napapa','Rylibeu','Dium','Guardianes del Bosque','Orden de Gowas','Espíritu de Rumoosh','Centinelas de Murichim']},
  {name:'Guerreros del Décimo',division:2,planet:'Universo 10',players:['Dyrasem','Methiop','Murisam','Zircor','Rubalt']}
 ],
 U11:[
  {name:'Tropas del Orgullo',division:1,planet:'Universo 11',players:['Jiren','Toppo','Dyspo','Kahseral','Cocotte','Guerreros del Orgullo','Élite de Jiren','Justicia de Toppo','Escuadrón de Dispo']},
  {name:'Patrulla del Orgullo',division:2,planet:'Universo 11',players:['Tupper','Zoire','Kettle','Vewon',"K'nsi"]}
 ]
};

const LEAGUE_TEAM_NAMES = {
 U1:['Centinelas de la Luz','Orbita Celeste','Nova Fighters','Estrellas del Norte','Aurora United','Vanguardia Cosmica','Eclipse FC','Cometas de Iwen','Horizonte Azul','Galaxia Suprema','Astra Warriors','Zenith Club','Guardia del Alba','Constelación FC','Nebula Prime','Luz de Anat'],
 U2:['Guerreras del Amor','Escuadron de la Belleza','Cosmos Rosado','Corazones de Jerez','Estrellas del Segundo','Fuerza del Encanto','Luz de Peru','Nebulosa Rosa','Diosas del Cosmos','Aurora del Amor','Impacto Celestial','Rosas del Universo'],
 U3:['Guerreros Mecanicos','Legion de la Ciencia','Circuito Supremo','Neo Machine','Tecnologia Cosmica','Robots de Mosco','Nucleo de Acero','Mecanica Estelar','Orbita Sintetica','Ciencia de Ea','Engranaje Azul','Fusion Mecanica'],
 U4:['Guerreros de la Sombra','Escuadron de Estrategia','Ilusion FC','Sombras de Quitela','Trampa Cosmica','Cuarta Dimension','Espectros del Caos','Astucia United','Niebla Violeta','Kuru Tactics','Vortice Negro','Estrategas del Cuarto'],
 U5:['Guardianes del Equilibrio','Orden de Ogma','Tradicion Estelar','Araq United','Quinta Esencia','Sabiduria Cosmica','Loto Dorado','Templo del Quinto','Armonia FC','Legado Celestial','Equilibrio Supremo','Amanecer de Ogma','Templo de la Armonía','Guardianes de Araq','Orden del Equilibrio','Sabios de Ogma'],
 U6:['Elite de Sadala','Guerreros del Sexto','Saiyans de Champa','Orgullo de Vados','Planeta Sadala FC','Rivales Cosmicos','Fuerza del Sexto','Saiyan Nova','Guerreros de Huwa','Impacto Violeta','Estrellas de Sadala','Leyendas del Sexto'],
 U7:['Guerreros Z','Ejercito de Freezer','Fuerzas Saiyan','Alianza de Namek','Patrulla Galactica','Red Ribbon','Escuadron Android','Guerreros de la Tierra','Majin United','Demonios del Frio','Dragones Oscuros','Leyendas del Otro Mundo'],
 U8:['Resistencia de Liquiir','Guardianes de Ill','Octava Fuerza','Korn United','Frontera del Este','Vanguardia Esmeralda','Nova del Octavo','Legion de la Resistencia','Mundo de Ill','Cometas de Korn','Orbita Ocho','Amanecer Esmeralda','Guerreros de la Frontera','Alianza de Korn','Legión Esmeralda','Guardianes del Octavo'],
 U9:['Trio de Dangers','Guerreros del Noveno','Lobos de Sidra','Supervivientes FC','Instinto Salvaje','Fuerza del Noveno','Manada Cosmica','Colmillos de Rou','Nueve Vidas','Cazadores del Vacio','Lobos del Norte','Ultima Esperanza'],
 U10:['Defensores del Decimo','Guerreros del Decimo','Honor de Gowas','Bosque Sagrado','Decima Orden','Guardianes de Rumoosh','Espiritu Verde','Justicia Natural','Legado del Diez','Kus Academy','Armonia del Decimo','Fuerza del Bosque'],
 U11:['Tropas del Orgullo','Patrulla del Orgullo','Justicia de Vermoud','Orgullo Estelar','Once Guardianes','Centinelas de Kai','Vanguardia de la Justicia','Pride Nova','Orden Suprema','Escudo del Once','Fuerza de Vermoud','Legado del Orgullo'],
 U12:['Innovadores del Doce','Futuro United','Giin Galaxy','Ag Academy','Doceava Dimension','Horizonte Futuro','Nova Evolution','Vanguardia del Tiempo','Cosmos 12','Innovacion FC','Estrellas del Manana','Legado del Futuro','Vanguardia de Geene','Innovación de Iru','Futuro de Ugg','Constelación de Martinu']
};
const ROSTER_KEY_ALIASES={frieza:'freezer',krilin:'krillin',tien:'tenshinhan',dyspo:'dispo',pilina:'pirina',vegetto:'vegito',songoku:'goku',gokugt:'goku',daimagoku:'goku',songohan:'gohan',gohangt:'gohan',brolysuper:'broly',lordslug:'slug',android17:'android17',androide17:'android17',android18:'android18',androide18:'android18',tamagamiuno:'tamagami1',tamagaminumerouno:'tamagami1',tamagamidos:'tamagami2',tamagaminumerodos:'tamagami2',tamagamitres:'tamagami3',tamagaminumerotres:'tamagami3'};
const rosterKey=value=>{const key=String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');return ROSTER_KEY_ALIASES[key]||key;};
const DIVINE_PLAYER_EXCLUSIONS = new Set([
 'zeno','zenodelfuturo','reydetodo','sumosacerdote','gransacerdote','grandpriest','daishinkan',
 'iwen','iwan','jerez','heles','mosco','mule','quitela','araq','champa','beerus','bills','liquier','liquiir','liquir','sidra','lou','roh','rhumou-shi','rhumoushi','rumoosh','rumsshi','vermoud','belmod','giin','geen','geene',
 'anato','anat','peru','ea','kur','kuru','ogma','fuwa','huwa','shin','iru','ill','lou','roh','gowasu','gowas','khai','kai','ugg','ag',
 'awamo','sour','camparri','camparli','campahri','conic','cucatail','vados','whis','korn','mojito','kus','marcarita','martinu',
 'dende','guru','bulma','drbrief','panchy','pilaf','mai','shu','puar','oolong','heeters',
 ...DIVINE_AUTHORITIES.rulers.map(rosterKey),rosterKey(DIVINE_AUTHORITIES.supreme),...UNIVERSES.flatMap(u=>[u.kaioshin,u.destroyer,u.angel].map(rosterKey))
]);
function buildUniverseLeagueTeams(universeId){
 const base=(UNIVERSE_TEAMS[universeId]||[]).map(t=>({...t,players:[...(t.players||[])]}));
 const universeIndex=Math.max(0,UNIVERSES.findIndex(u=>u.id===universeId));
 const source=[...new Set([...CHARACTERS,...base.flatMap(t=>t.players||[])])].filter(name=>!DIVINE_PLAYER_EXCLUSIONS.has(rosterKey(name)));
 const offset=(universeIndex*19)%source.length;
 const pool=[...source.slice(offset),...source.slice(0,offset)];
 const used=new Set(),reservedOriginal=new Set(base.flatMap(t=>t.players||[]).map(rosterKey)),counts={1:base.filter(t=>t.division===1).length,2:base.filter(t=>t.division===2).length};
 const teams=[];
 for(let i=0;i<16;i++){
  const original=base[i];
  const division=original?.division||(counts[1]<8?1:2);
  if(!original)counts[division]++;
  const players=[];
  for(const name of original?.players||[]){const key=rosterKey(name);if(key&&!used.has(key)&&!DIVINE_PLAYER_EXCLUSIONS.has(key)){players.push(name);used.add(key);}}
  let cursor=0;
  while(players.length<18&&cursor<pool.length){
   const name=pool[cursor++],key=rosterKey(name);
   if(key&&!used.has(key)&&!reservedOriginal.has(key)&&!DIVINE_PLAYER_EXCLUSIONS.has(key)){players.push(name);used.add(key);}
  }
  teams.push({
   id:universeId+'-canon-'+(i+1),
   name:original?.name||LEAGUE_TEAM_NAMES[universeId][i],
   division:division,
   planet:original?.planet||('Universo '+(universeIndex+1)),
   players:players,
   reputation:Math.max(52,91-i*3+(universeIndex%3)),
   budget:division===1?30000000:12000000,
   fans:division===1?65000:28000,
   stadium:'Estadio '+(original?.planet||('Universo '+(universeIndex+1))),
   capacity:division===1?52000:26000,
   philosophy:['Posesión','Contraataque','Presión alta','Juego directo','Ataque por bandas','Control del Ki'][i%6],
   canon:false,rosterCanon:true
  });
 }
 return teams;
}
export function generateUniverseClubs(universeId){
 const teams=buildUniverseLeagueTeams(universeId);
 return teams.map((t,i)=>({...t,universeId,colors:[UNIVERSES.find(u=>u.id===universeId)?.accent||'#55d8ff','#f3f5ff'],isGenerated:i>=((UNIVERSE_TEAMS[universeId]||[]).length),canon:false,rosterCanon:true,players:t.players.slice()}));
}
const CHARACTER_POSITION_MAP = {
 goku:'DC',songoku:'DC',vegeta:'DC',gohan:'MCO',songohan:'MCO',piccolo:'DFC',trunks:'MC',goten:'EI',
 krillin:'MC',krilin:'MC',android17:'ED',androide17:'ED',android18:'EI',androide18:'EI',
 yamcha:'DC',tien:'MCD',tenshinhan:'MCD',chaoz:'MCO',roshi:'MCO',
 bardock:'DC',raditz:'DC',nappa:'DFC',reyvegeta:'DFC',paragus:'MCD',broly:'DC',gine:'MCO',
 caulifla:'EI',kale:'DFC',cabba:'MC',hit:'MCO',frost:'DC',magetta:'POR',botamo:'POR',
 saonel:'DFC',pirina:'DFC',drrota:'DFC',jiren:'DFC',toppo:'MCD',dyspo:'ED',dispo:'ED',
 kahseral:'MC',cocotte:'LD',bergamo:'DFC',lavender:'ED',basil:'DC',ribrianne:'DC',
 kakunsa:'EI',rozie:'ED',ganos:'DC',majikayo:'DFC',catopesra:'LD',
 narirama:'MC',koitsukai:'MCD',pancea:'MCO',nigrissi:'DFC',paparoni:'MCO',
 zarbon:'ED',dodoria:'DFC',ginyu:'MCD',jeice:'ED',burter:'ED',recoome:'DFC',guldo:'MCO',
 cell:'DC',celljr:'DC',freezer:'DC',frieza:'DC',boo:'DC',majinbuu:'DC',superbuu:'DC',kidbuu:'DC',
 android16:'DFC',androide16:'DFC',android13:'DFC',android14:'DFC',android15:'DFC',
 janemba:'DC',omegashenron:'DC',synshenron:'DC',baby:'DC',pikkon:'MCD',jaco:'LD',
 monaka:'POR',mrsatan:'POR',bubbles:'POR',eighter:'POR',
 ...Object.fromEntries(['Ribrianne','Rabanra','Zirloin','Ganos','Basil','Frost','Goku Black','Gogeta','Vegito','Gotenks','Kefla','Pan','Uub','Majuub','Turles','Cooler','Slug','Janemba','Omega Shenron','Baby','Gas','Moro','Granolah','Tapion','Pikkon'].map(n=>[rosterKey(n),'DC'])),
 ...Object.fromEntries(['Kakunsa','Caulifla','Goten','Pan (GT)','Launch','Caway','Jimizu','Dyspo','Dispo','Jeice','Zangya','Rylibeu','K\'nsi','Zoire','Rozie','Fasha'].map(n=>[rosterKey(n),'EI'])),
 ...Object.fromEntries(['Rozie','Lavender','Burter','Jeice','Zarbon','Dyspo','Dispo','K\'nsi','Rabanra','Cocotte','Bikal','Harmira','Jaco','Trunks (GT)'].map(n=>[rosterKey(n),'ED'])),
 ...Object.fromEntries(['Piccolo','Gohan','Hit','Ginyu','Dercori','Dium','Paparoni','Zamasu','Dabura','Kibito','Kibitoshin','Yamcha','Tien','Ten Shinhan','Krillin','Krilin','Mira','Fu','Demigra','Granolah'].map(n=>[rosterKey(n),'MCO'])),
 ...Object.fromEntries(['Trunks','Future Trunks','Cabba','Android 17','Androide 17','Android 18','Androide 18','Kahseral','Narirama','Xiangca','Majora','Methiop','Kettle','Vewon','Obni','Zarbuto','Pancea'].map(n=>[rosterKey(n),'MC'])),
 ...Object.fromEntries(['Toppo','Paragus','Ginyu','Koitsukai','Prum','Nink','Murisam','Roh','Methiop','Tien','Ten Shinhan','Zamas','Zamasu'].map(n=>[rosterKey(n),'MCD'])),
 ...Object.fromEntries(['Nappa','Jiren','Saonel','Pirina','Dr. Rota','Magetta','Cell','Cell Max','Android 16','Androide 16','Android 19','Androide 19','Dodoria','Recoome','Monna','Damom','Gamisalas','Murichim','Napapa','Tupper','Zoire','Bojack','Hirudegarn'].map(n=>[rosterKey(n),'DFC'])),
 ...Object.fromEntries(['Jaco','Android 17','Androide 17','Android 18','Androide 18','Catopesra','Cocotte','Yajirobe','General Blue','Mercenary Tao','Tao Pai Pai'].map(n=>[rosterKey(n),'LD'])),
 ...Object.fromEntries(['Magetta','Botamo','Monaka','Mr. Satan','Bubbles','Eighter','King Cold','King Chappa','Pamput','Yajirobe'].map(n=>[rosterKey(n),'POR']))
};
const STARTING_ROLES=['POR','LI','DFC','DFC','LD','MCD','MC','MCO','EI','DC','ED'];
const BENCH_ROLES=['POR','DFC','LI','MC','MCD','EI','DC'];
function playerRole(name){return CHARACTER_POSITION_MAP[rosterKey(name)]||null;}
function roleFit(player,role){
 const a=player;
 if(role==='POR')return (a.defending||0)*.45+(a.physical||0)*.4+(a.stamina||0)*.15;
 if(['DFC','LI','LD','MCD'].includes(role))return (a.defending||0)*.55+(a.physical||0)*.3+(a.stamina||0)*.15;
 if(['MC','MCO'].includes(role))return (a.passing||0)*.4+(a.dribbling||0)*.25+(a.stamina||0)*.2+(a.shooting||0)*.15;
 if(['EI','ED'].includes(role))return (a.pace||0)*.4+(a.dribbling||0)*.35+(a.shooting||0)*.25;
 return (a.shooting||0)*.45+(a.physical||0)*.25+(a.pace||0)*.2+(a.dribbling||0)*.1;
}
export function makeRoster(club,managerName){
 const names=[...new Set(club.players||[])].slice(0,18);
 const seed=[...String(club.id)].reduce((a,c)=>a+c.charCodeAt(0),0)*177;
 const players=names.map((name,i)=>{
  const p=makePlayer(name,seed+i*37,i);
  p.origin='Personaje canon';p.isCanonCharacter=true;
  const preferred=playerRole(name);
  if(preferred)p.position=preferred;
  return p;
 });
 const available=players.slice(),ordered=[];
 const pick=role=>{
  if(!available.length)return;
  let candidates=available.filter(p=>playerRole(p.name)===role);
  if(!candidates.length)candidates=available.filter(p=>p.position===role);
  if(!candidates.length)candidates=available;
  candidates.sort((a,b)=>roleFit(b,role)-roleFit(a,role));
  const selected=candidates[0],index=available.indexOf(selected);
  if(index>=0)available.splice(index,1);
  selected.position=role;ordered.push(selected);
 };
 STARTING_ROLES.forEach(pick);
 BENCH_ROLES.forEach(pick);
 available.forEach(p=>{p.position=playerRole(p.name)||p.position||'MC';ordered.push(p);});
 return ordered;
}
