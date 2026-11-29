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
 'Gas',
 'Elec',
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
 'Sumo Sacerdote','Grand Priest','Daishinkan',
 'Android 21',
 'Cell-X',
 'Bio-Broly',
 'Amond',
 'Cacao',
 'Daiz',
 'Rasin',
 'Rakasei',
 'Chilled',
 'Gokua',
 'Banan',
 'Blueberry',
 'Chopsui',
 'Malaka',
 'Namole',
 'Raspberry',
 'Chili',
 'Kikono',
 'Barry Kahn',
 'Olibu',
 'Arqua',
 'King Yemma',
 'Annin',
 'Mutaito',
 'Tard',
 'Zald',
 'Gash',
 'Vinegar',
 'Nicky',
 'Sansho',
 'Ginger',
 'Captain Ginyu',
 'Butta',
 'Jheese',
 'Bujin',
 'Bido',
 'Cranberry',
 'Shimorekka',
 'Macki',
 'Oil',
 'Maki',
 'Salsa',
 'Putine',
 'Gravy',
 'Olibu',
 'Arale Norimaki',
 'Obotchaman',
 'Kewi',
 'Appule',
 'Raspberry',
 'Sumo Sacerdote',
 'Zeno',
 'Zeno del Futuro',
 'Iwen',
 'Jerez',
 'Mosco',
 'Quitela',
 'Arak',
 'Champa',
 'Beerus',
 'Liquiir',
 'Sidra',
 'Belmod',
 'Rumsshi',
 'Geene',
 'Anat',
 'Perú',
 'Ea',
 'Kur',
 'Ogma',
 'Huwa',
 'Shin',
 'Ill',
 'Lou',
 'Gowas',
 'Kai',
 'Ugg',
 'Awamo',
 'Sour',
 'Camparli',
 'Conic',
 'Cucatail',
 'Vados',
 'Whis',
 'Korn',
 'Mojito',
 'Kus',
 'Marcarita',
 'Martinu' ])];


/* Transformaciones jugables: cada estado es un futbolista independiente. */
export const CHARACTER_EVOLUTIONS = {
 'Goku':['Goku Super Saiyan 1','Goku Super Saiyan 2','Goku Super Saiyan 3','Goku Super Saiyan 4','Goku Super Saiyan God','Goku Super Saiyan Blue','Goku Ultra Instinto'],
 'Vegeta':['Vegeta Super Saiyan','Vegeta Super Saiyan 2','Vegeta Majin','Vegeta Super Saiyan God','Vegeta Super Saiyan Blue','Vegeta Blue Evolution','Vegeta Ultra Ego','Vegeta Super Saiyan 4'],
 'Broly':['Broly Wrathful','Broly Super Saiyan','Broly Super Saiyan Legendario','Broly Full Power','Bio-Broly'],
 'Freezer':['Freezer Segunda Forma','Freezer Tercera Forma','Freezer Forma Final','Freezer 100 Por Ciento','Freezer Golden','Black Freezer'],
 'Cell':['Cell Primera Forma','Cell Segunda Forma','Cell Perfecto','Cell Super Perfecto','Cell Max'],
 'Trunks':['Trunks Super Saiyan','Trunks Ultra Super Saiyan','Trunks Super Saiyan 2','Trunks Rage','Trunks Super Saiyan 4'],
 'Gohan':['Gohan Super Saiyan','Gohan Super Saiyan 2','Gohan Definitivo','Gohan Bestia'],
 'Piccolo':['Piccolo Potencial Desatado','Orange Piccolo'],
 'Boo':['Boo Super','Boo Gotenks Absorbido','Boo Gohan Absorbido','Boo Kid'],
 'Goten':['Goten Super Saiyan','Gotenks','Gotenks Super Saiyan 3'],
 'Kale':['Kale Super Saiyan','Kale Berserker','Kale Controlada'],
 'Caulifla':['Caulifla Super Saiyan','Caulifla Super Saiyan 2'],
 'Zamas':['Zamas Fusionado','Zamas Fusionado Corrupto'],
 'Baby':['Baby Vegeta','Super Baby 2'],
 'Shenron':['Syn Shenron','Omega Shenron'],
 'Goku Black':['Goku Black Super Saiyan Rosé','Goku Black Rosé 2'],
 'Cooler':['Cooler Quinta Forma','Cooler Final'],
 'Janemba':['Janemba Super'],
 'Android 21':['Android 21 Malvada','Android 21 Majin'],
 'Gas':['Gas Desatado'],
 'Bardock':['Bardock Super Saiyan','Bardock Super Saiyan 3','Bardock Super Saiyan 4','Bardock Super Saiyan Blue'],
 'Gogeta':['Gogeta Super Saiyan','Gogeta Super Saiyan 4','Gogeta Super Saiyan Blue'],
 'Vegito':['Vegito Super Saiyan','Vegito Super Saiyan Blue'],
 'Kefla':['Kefla Super Saiyan','Kefla Super Saiyan 2'],
 'Android 17':['Android 17 Super','Super 17'],
 'Android 18':['Android 18 Limit Breaker'],
 'Turles':['Turles Super Saiyan','Turles Great Ape'],
 'Zarbon':['Zarbon Transformed'],
 'Slug':['Lord Slug Giant Form'],
 'Shallot':['Shallot Super Saiyan','Shallot Super Saiyan 2','Shallot Super Saiyan 3','Shallot Super Saiyan God'],
 'Giblet':['Giblet Super Saiyan','Giblet Dark Ki'],
 'Cumber':['Cumber Super Saiyan','Cumber Super Saiyan 3','Cumber Evil Saiyan'],
 'Hearts':['Hearts Godslayer'],
 'Janemba':['Janemba Super'],
 'Tapion':['Hirudegarn Fusion Tapion'],
 'Nuova Shenron':['Nuova Shenron Super'],
 'Omega Shenron':['Omega Shenron Full Power'],
 'Baby Vegeta':['Baby Vegeta','Super Baby 1','Super Baby 2','Golden Great Ape Baby'],
 'Goku Xeno':['Goku Xeno Super Saiyan 3','Goku Xeno Super Saiyan 4'],
 'Vegeta Xeno':['Vegeta Xeno Super Saiyan 3','Vegeta Xeno Super Saiyan 4'],
 'Trunks Xeno':['Trunks Xeno Super Saiyan','Trunks Xeno Super Saiyan 3'],
 'Gohan Xeno':['Gohan Xeno Super Saiyan 4'],
 'Broly (Z)':['Broly Z Legendary Super Saiyan'],
 'Cooler':['Cooler Quinta Forma','Cooler Final','Metal Cooler'],
 'Cell':['Cell Primera Forma','Cell Segunda Forma','Cell Perfecto','Cell Super Perfecto','Cell Max'],
 'Freezer':['Freezer Segunda Forma','Freezer Tercera Forma','Freezer Forma Final','Freezer 100 Por Ciento','Freezer Golden','Black Freezer']
};

const addEvolutions=(base,forms)=>{CHARACTER_EVOLUTIONS[base]=[...new Set([...(CHARACTER_EVOLUTIONS[base]||[]),...forms])];};
addEvolutions('Goku',['Goku Kaioken','Goku Kaioken x2','Goku Kaioken x3','Goku Kaioken x4','Goku Kaioken x10','Goku Kaioken x20','Goku Falso Super Saiyan','Goku Super Saiyan Ultra','Goku Super Saiyan Máximo','Goku Super Saiyan 2','Goku Super Saiyan 3','Goku Super Kaioken','Goku Super Saiyan Blue Kaio-ken x20','Goku Super Saiyan Blue Perfeccionado','Goku Ultra Instinto Señal','Goku Verdadero Ultra Instinto','Goku Oozaru Dorado','Goku Super Saiyan 4 Full Power']);
addEvolutions('Vegeta',['Vegeta Oozaru','Vegeta Super Saiyan Ascendido','Vegeta Majin','Vegeta Super Saiyan 2','Vegeta Oozaru Dorado']);
addEvolutions('Gohan',['Gohan Oozaru','Gohan Super Saiyan Máximo','Gohan Bestia']);
addEvolutions('Piccolo',['Piccolo Asimilación Nail','Piccolo Fusión con Kami']);
addEvolutions('Trunks',['Trunks Super Saiyan Ascendido','Trunks Ultra Super Saiyan']);
addEvolutions('Freezer',['Freezer Primera Forma','Mecha Freezer','True Golden Freezer','Black Freezer']);
addEvolutions('Cell',['Cell Coraza']);
addEvolutions('Garlic Jr.',['Garlick Junior Super Makian']);
addEvolutions('Android 13',['Super Android 13']);
addEvolutions('Broly',['Broly Super Saiyan Restringido']);
addEvolutions('Cooler',['Metal Cooler Original']);
addEvolutions('Boo',['Boo Maldad Pura','Super Boo','Boo Gotenks Absorbido','Boo Gohan Absorbido']);
addEvolutions('Goten',['Goten Super Saiyan 1']);
addEvolutions('Gotenks',['Gotenks Super Saiyan','Gotenks Super Saiyan 3']);
addEvolutions('Gogeta',['Gogeta Super Saiyan 4']);
addEvolutions('Vegito',['Vegito Super Saiyan','Vegito Super Saiyan Blue']);
addEvolutions('Broly',['Broly Ikari','Broly Super Saiyan Full Power']);
addEvolutions('Kale',['Kale Super Saiyan Berserker','Kale Super Saiyan Controlada']);
addEvolutions('Kefla',['Kefla Super Saiyan','Kefla Super Saiyan 2']);
addEvolutions('Goku Black',['Goku Black Super Saiyan Rosé']);
addEvolutions('Zamas',['Zamas Fusionado','Zamas Fusionado Corrupto']);
addEvolutions('Jiren',['Jiren Full Power']);
addEvolutions('Toppo',['Toppo Modo Destructor']);
addEvolutions('Gas',['Gas Instinto Desatado','Gas Forma Adulta','Gas Forma Envejecida']);
addEvolutions('Baby',['Baby Vegeta','Super Baby 1','Super Baby 2','Golden Great Ape Baby']);
delete CHARACTER_EVOLUTIONS['Baby Vegeta'];
addEvolutions('Android 17',['Android 17 Super','Super 17']);
addEvolutions('Omega Shenron',['Omega Shenron Full Power']);
addEvolutions('Goku Jr.',['Goku Jr. Super Saiyan']);
addEvolutions('Vegeta Jr.',['Vegeta Jr. Super Saiyan']);
addEvolutions('Cooler',['Metal Cooler']);
addEvolutions('Bojack',['Bojack 100% de poder']);
addEvolutions('Janemba',['Janemba Super']);
addEvolutions('Hirudegarn',['Hildegarn Forma Final']);
addEvolutions('Turles',['Turles Great Ape']);
CHARACTER_EVOLUTIONS.Goten=(CHARACTER_EVOLUTIONS.Goten||[]).filter(name=>!['Gotenks','Gotenks Super Saiyan 3'].includes(name));
const FORM_SAGAS={
 'Goku Kaioken':'Dragon Ball Z · Saga Saiyan','Goku Kaioken x2':'Dragon Ball Z · Saga Saiyan','Goku Kaioken x3':'Dragon Ball Z · Saga Saiyan','Goku Kaioken x4':'Dragon Ball Z · Saga Saiyan','Goku Kaioken x10':'Dragon Ball Z · Saga de Freezer','Goku Kaioken x20':'Dragon Ball Z · Saga de Freezer','Goku Falso Super Saiyan':'Dragon Ball Z · Películas',
 'Goku Super Saiyan 1':'Dragon Ball Z · Saga de Freezer','Goku Super Saiyan Ultra':'Dragon Ball Z · Saga de Cell','Goku Super Saiyan Máximo':'Dragon Ball Z · Saga de Cell','Goku Super Saiyan 2':'Dragon Ball Z · Saga de Boo','Goku Super Saiyan 3':'Dragon Ball Z · Saga de Boo','Goku Super Kaioken':'Dragon Ball Z · Torneo del Otro Mundo',
 'Vegeta Oozaru':'Dragon Ball Z · Saga Saiyan','Vegeta Super Saiyan':'Dragon Ball Z · Saga de Androides','Vegeta Super Saiyan Ascendido':'Dragon Ball Z · Saga de Cell','Vegeta Majin':'Dragon Ball Z · Saga de Boo','Vegeta Super Saiyan 2':'Dragon Ball Z · Saga de Boo','Gohan Oozaru':'Dragon Ball Z · Saga Saiyan','Gohan Super Saiyan':'Dragon Ball Z · Saga de Cell','Gohan Super Saiyan 2':'Dragon Ball Z · Saga de Cell','Gohan Super Saiyan Máximo':'Dragon Ball Z · Saga de Boo','Gohan Definitivo':'Dragon Ball Z · Saga de Boo',
 'Piccolo Asimilación Nail':'Dragon Ball Z · Saga de Freezer','Piccolo Fusión con Kami':'Dragon Ball Z · Saga de Cell','Trunks Super Saiyan':'Dragon Ball Z · Saga de Androides','Trunks Super Saiyan Ascendido':'Dragon Ball Z · Saga de Cell','Trunks Ultra Super Saiyan':'Dragon Ball Z · Saga de Cell',
 'Freezer Primera Forma':'Dragon Ball Z · Saga de Freezer','Freezer Segunda Forma':'Dragon Ball Z · Saga de Freezer','Freezer Tercera Forma':'Dragon Ball Z · Saga de Freezer','Freezer Forma Final':'Dragon Ball Z · Saga de Freezer','Freezer 100 Por Ciento':'Dragon Ball Z · Saga de Freezer','Mecha Freezer':'Dragon Ball Z · Saga de Androides',
 'Cell Primera Forma':'Dragon Ball Z · Saga de Cell','Cell Segunda Forma':'Dragon Ball Z · Saga de Cell','Cell Perfecto':'Dragon Ball Z · Saga de Cell','Cell Super Perfecto':'Dragon Ball Z · Saga de Cell','Boo Maldad Pura':'Dragon Ball Z · Saga de Boo','Super Boo':'Dragon Ball Z · Saga de Boo','Boo Gotenks Absorbido':'Dragon Ball Z · Saga de Boo','Boo Gohan Absorbido':'Dragon Ball Z · Saga de Boo',
 'Goten Super Saiyan 1':'Dragon Ball Z · Saga de Boo','Gotenks':'Dragon Ball Z · Saga de Boo','Gotenks Super Saiyan':'Dragon Ball Z · Saga de Boo','Gotenks Super Saiyan 3':'Dragon Ball Z · Saga de Boo','Vegito Super Saiyan':'Dragon Ball Z · Saga de Boo','Super Vegetto':'Dragon Ball Z · Saga de Boo','Bardock Super Saiyan':'Dragon Ball Z · Especial de Bardock','Broly Super Saiyan Restringido':'Dragon Ball Z · Películas','Broly Super Saiyan':'Dragon Ball Z · Películas','Broly Super Saiyan Legendario':'Dragon Ball Z · Películas','Bio-Broly':'Dragon Ball Z · Películas','Zarbon Transformed':'Dragon Ball Z · Saga de Freezer','Lord Slug Giant Form':'Dragon Ball Z · Películas','Cooler Quinta Forma':'Dragon Ball Z · Películas','Cooler Final':'Dragon Ball Z · Películas','Metal Cooler':'Dragon Ball Z · Películas','Metal Cooler Original':'Dragon Ball Z · Películas','Bojack 100% de poder':'Dragon Ball Z · Películas','Janemba Super':'Dragon Ball Z · Películas','Hildegarn Forma Final':'Dragon Ball Z · Películas','Turles Great Ape':'Dragon Ball Z · Películas',
 'Goku Super Saiyan God':'Dragon Ball Super · Batalla de los Dioses','Vegeta Super Saiyan God':'Dragon Ball Super · Anime','Goku Super Saiyan Blue':'Dragon Ball Super · Resurrección de Freezer','Vegeta Super Saiyan Blue':'Dragon Ball Super · Resurrección de Freezer','Goku Super Saiyan Blue Kaio-ken x20':'Dragon Ball Super · Anime','Goku Super Saiyan Blue Perfeccionado':'Dragon Ball Super · Manga','Vegeta Blue Evolution':'Dragon Ball Super · Torneo del Poder','Goku Black Super Saiyan Rosé':'Dragon Ball Super · Trunks del Futuro',
 'Goku Ultra Instinto Señal':'Dragon Ball Super · Torneo del Poder','Goku Ultra Instinto':'Dragon Ball Super · Torneo del Poder','Goku Verdadero Ultra Instinto':'Dragon Ball Super · Manga','Vegeta Ultra Ego':'Dragon Ball Super · Manga','Gohan Bestia':'Dragon Ball Super · Super Hero','Gohan Beast':'Dragon Ball Super · Super Hero','Piccolo Potencial Desatado':'Dragon Ball Super · Super Hero','Orange Piccolo':'Dragon Ball Super · Super Hero','Trunks Rage':'Dragon Ball Super · Trunks del Futuro',
 'Broly Ikari':'Dragon Ball Super · Broly','Broly Super Saiyan Restringido':'Dragon Ball Z · Películas','Broly Super Saiyan Full Power':'Dragon Ball Super · Broly','Kale Super Saiyan Berserker':'Dragon Ball Super · Torneo del Poder','Kale Super Saiyan Controlada':'Dragon Ball Super · Torneo del Poder','Kefla Super Saiyan':'Dragon Ball Super · Torneo del Poder','Kefla Super Saiyan 2':'Dragon Ball Super · Torneo del Poder',
 'Garlick Junior Super Makian':'Dragon Ball Z · Garlic Jr.','Super Android 13':'Dragon Ball Z · Películas','Metal Cooler':'Dragon Ball Z · Películas','Metal Cooler Original':'Dragon Ball Z · Películas','Freezer Golden':'Dragon Ball Super · Resurrección de Freezer','True Golden Freezer':'Dragon Ball Super · Manga','Black Freezer':'Dragon Ball Super · Manga','Zamas Fusionado':'Dragon Ball Super · Trunks del Futuro','Zamas Fusionado Corrupto':'Dragon Ball Super · Trunks del Futuro','Jiren Full Power':'Dragon Ball Super · Torneo del Poder','Toppo Modo Destructor':'Dragon Ball Super · Torneo del Poder','Gas Instinto Desatado':'Dragon Ball Super · Manga','Gas Forma Adulta':'Dragon Ball Super · Manga','Gas Forma Envejecida':'Dragon Ball Super · Manga',
 'Goku Oozaru Dorado':'Dragon Ball GT · Saga Baby','Goku Super Saiyan 4':'Dragon Ball GT','Goku Super Saiyan 4 Full Power':'Dragon Ball GT','Vegeta Oozaru Dorado':'Dragon Ball GT · Saga Super 17','Vegeta Super Saiyan 4':'Dragon Ball GT','Gogeta Super Saiyan 4':'Dragon Ball GT · Dragones Oscuros',
 'Baby Vegeta':'Dragon Ball GT · Saga Baby','Super Baby 1':'Dragon Ball GT · Saga Baby','Super Baby 2':'Dragon Ball GT · Saga Baby','Golden Great Ape Baby':'Dragon Ball GT · Saga Baby','Super 17':'Dragon Ball GT · Saga Super 17','Omega Shenron':'Dragon Ball GT · Dragones Oscuros','Omega Shenron Full Power':'Dragon Ball GT · Dragones Oscuros'
};
const sagaForForm=name=>FORM_SAGAS[name]||'Otras películas y continuidades';
export const CHARACTER_FORMS = Object.entries(CHARACTER_EVOLUTIONS).flatMap(([base,forms])=>forms.map((name,index)=>({base,name,form:index+1,saga:sagaForForm(name)})));
CHARACTERS.splice(0,CHARACTERS.length,...CHARACTERS.filter(name=>!['baby vegeta'].includes(String(name).toLowerCase())));
CHARACTERS.push(...['Gotenks','Boo','Broly (Z)','Hyper Meta-Rilldo','Eis Shenron','Oceanus Shenron','Rage Shenron','Naturon Shenron'].filter(name=>!CHARACTERS.includes(name)),...CHARACTER_FORMS.map(x=>x.name));
const FORM_OVR = {
 'goku super saiyan 1':91,'goku super saiyan 2':93,'goku super saiyan 3':94,'goku super saiyan 4':96,'goku super saiyan god':96,'goku super saiyan blue':98,'goku ultra instinto':99,
 'vegeta super saiyan':90,'vegeta super saiyan 2':93,'vegeta majin':94,'vegeta super saiyan god':95,'vegeta super saiyan blue':97,'vegeta blue evolution':98,'vegeta ultra ego':99,'vegeta super saiyan 4':96,
 'broly wrathful':91,'broly super saiyan':94,'broly super saiyan legendario':97,'broly full power':99,'bio-broly':88,
 'freezer segunda forma':84,'freezer tercera forma':87,'freezer forma final':91,'freezer 100 por ciento':93,'freezer golden':97,'freezer black':99,
 'cell primera forma':78,'cell segunda forma':82,'cell perfecto':88,'cell super perfecto':91,'cell max':94,
 'trunks super saiyan':88,'trunks ultra super saiyan':90,'trunks super saiyan 2':92,'trunks rage':96,'trunks super saiyan 4':94,
 'gohan super saiyan':90,'gohan super saiyan 2':95,'gohan definitivo':96,'gohan beast':99,
 'piccolo potencial desatado':91,'orange piccolo':96,
 'boo super':91,'boo gotenks absorbido':95,'boo gohan absorbido':97,'boo kid':92,
 'goten super saiyan':83,'gotenks':90,'gotenks super saiyan 3':94,
 'kale super saiyan':90,'kale berserker':95,'kale controlada':93,
 'caulifla super saiyan':88,'caulifla super saiyan 2':92,
 'zamas fusionado':95,'zamas fusionado corrupto':98,'baby vegeta':92,'super baby 2':97,
 'syn shenron':93,'omega shenron':98,'goku black super saiyan rose':96,'goku black rose 2':98,
 'cooler quinta forma':94,'cooler final':96,'janemba super':95,'android 21 malvada':92,'android 21 majin':95,
 'gas desatado':98
};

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
 'goku':96,'son goku':96,'vegeta':95,'gohan':94,'gohan beast':98,'gohan bestia':98,'piccolo':88,'orange piccolo':93,'broly':95,'broly (super)':95,'gogeta':99,'vegito':99,'vegetto':99,'jiren':96,'beerus':99,'bills':99,'whis':99,'vados':99,'champa':96,'hit':91,'toppo':90,'dyspo':87,'freezer':96,'frieza':96,'golden freezer':97,'black freezer':99,'cell':86,'cell max':91,'majin buu':88,'boo':88,'kid buu':89,'super buu':90,'android 17':88,'androide 17':88,'androide 18':82,'krillin':73,'krillin':73,'yamcha':68,'tien':72,'ten shinhan':72,'roshi':66,'master roshi':66,'trunks':87,'future trunks':89,'goten':79,'caulifla':85,'kale':88,'kefla':94,'cabba':82,'frost':82,'zamasu':90,'goku black':94,'fused zamasu':97,'zamas pothala':97,'raditz':65,'nappa':70,'bardock':76,'king vegeta':74,'paragus':68,'zarbon':65,'dodoria':64,'ginyu':72,'jeice':66,'burter':67,'recoome':68,'guldo':55,'king cold':77,'cooler':91,'janemba':91,'omega shenron':98,'baby':89,'super 17':91,'gas':95,'merus':92,'gamma 1':84,'gamma 2':84,'cell jr':68,'saonel':76,'pilina':76,'bergamo':78,'lavender':73,'basil':73,'ribrianne':70,'anilaza':89,'obuni':75,'kakunsa':67,'rozie':68,'botamo':63,'magetta':71,'monaka':45,'mr satan':40,'mr. satan':40,'yamcha':68,'dende':48,'bulma':35,'videl':49,'pan':78,'uub':84,'nail':72,'kami':65,'king kai':62,'supreme kai':74,'shin':74,'kibito':68,'kibitoshin':78,'grand priest':99,'zeno':99,'rey de todo':99,'porunga':88,'shenron':85,
 'pikkon':83,'tapion':78,'hirudegarn':89,'bojack':87,'turles':78,'slug':78,'garlic jr.':70,'android 16':77,'android 19':61,'dr gero':63,'dr. gero':63,'mercenary tao':61,'king piccolo':74,'tambourine':57,'nam':50,'jaco':58,'arale':95,'shallot':82,'giblet':84,'cumber':92,'hearts':94,'mira':89,'towa':55,'fu':90,'demigra':90,'chronoa':80,
 'sumo sacerdote':99,
 'gran sacerdote':99,
 'grand priest':99,
 'great priest':99,
 'supreme kai':86,
 'kaio shin':86,
 'daishinkan':99,
 'zeno':99,
 'zeno del futuro':99,
 'iwen':93,
 'jerez':91,
 'mosco':94,
 'quitela':95,
 'arak':90,
 'champa':93,
 'beerus':98,
 'bills':98,
 'liquiir':91,
 'sidra':90,
 'belmod':95,
 'rumsshi':92,
 'geene':92,
 'anat':88,
 'peru':86,
 'ea':87,
 'kur':88,
 'ogma':88,
 'huwa':85,
 'shin':86,
 'ill':85,
 'lou':84,
 'gowas':86,
 'kai':85,
 'ugg':88,
 'awamo':98,
 'sour':97,
 'camparli':97,
 'conic':97,
 'cucatail':97,
 'vados':98,
 'whis':99,
 'korn':97,
 'mojito':97,
 'kus':97,
 'marcarita':98,
 'martinu':97,'araq':90,'vermoud':95,'rhumou-shi':92,'rhumoushi':92,'liquier':91,'liquiir':91,
 'goku':96,
 'vegeta':95,
 'freezer':96,
 'frieza':96,
 'jiren':96,
 'broly':95
};
const normalizePowerKey=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[()]/g,'').trim();
for(const form of CHARACTER_FORMS){
 const key=normalizePowerKey(form.name);
 if(FORM_OVR[key]==null){
  const baseKey=normalizePowerKey(form.base),base=POWER_OVR[baseKey]??78;
  FORM_OVR[key]=Math.min(99,Math.max(35,base+Math.min(13,form.form*2)));
 }
}

const BALANCED_OVR={
 // Escala de juego (35-99), ordenada por hazañas y etapa narrativa; no son cifras oficiales.
 'goku':91,'son goku':91,'goku base':91,'goku gt':91,'vegeta':90,'vegeta base':90,'vegeta gt':90,'gohan':88,'gohan gt':82,'piccolo':85,'goten':70,'goten base':70,'goten gt':70,'trunks':82,'future trunks':84,'trunks gt':82,'pan gt':75,'uub gt':85,'majuub':87,'goku jr.':68,'vegeta jr.':68,
 'krillin':66,'yamcha':62,'tien':65,'ten shinhan':65,'roshi':59,'master roshi':59,'videl':48,'mr satan':38,'mr. satan':38,
 'bardock':76,'raditz':62,'nappa':67,'king vegeta':73,'paragus':67,'broly':89,'broly super':89,
 'freezer':89,'frieza':89,'king cold':74,'zarbon':65,'dodoria':63,'ginyu':71,'jeice':64,'burter':65,'recoome':66,'guldo':53,
 'cell':85,'cell jr.':67,'majin buu':86,'boo':86,'super buu':89,'kid buu':88,
 'android 17':88,'androide 17':88,'android 18':81,'androide 18':81,'android 16':75,'gamma 1':84,'gamma 2':84,'cell max':93,
 'jiren':94,'toppo':88,'dyspo':85,'hit':90,'kefla':94,'caulifla':80,'kale':82,'cabba':78,'frost':79,
 'goku black':89,'zamasu':83,'fused zamasu':95,'zamas pothala':95,
 'beerus':98,'bills':98,'champa':94,'whis':99,'vados':99,'grand priest':99,'gran sacerdote':99,'sumo sacerdote':99,'daishinkan':99,'zeno':99,'zeno del futuro':99,
 'gogeta':98,'vegito':98,'vegetto':98,'orange piccolo':94,'gohan beast':98,'gohan bestia':98,'broly full power':98,
 'omega shenron':98,'syn shenron':92,'baby':84,'super 17':92,'gas':95,'merus':93,
 'gamma 1':84,'gamma 2':84,'saonel':74,'pilina':74,'bergamo':77,'lavender':71,'basil':71,'ribrianne':68,'anilaza':89,
 'obuni':73,'kakunsa':65,'rozie':66,'botamo':61,'magetta':69,'monaka':42,'dende':45,'bulma':35,'pan':73,'uub':82,
 'nail':70,'kami':63,'king kai':60,'supreme kai':74,'shin':74,'kibito':65,'kibitoshin':76,'grand priest':99,
 'porunga':84,'shenron':80,'pikkon':82,'tapion':76,'hirudegarn':88,'bojack':85,'turles':76,'slug':76,'garlic jr.':68,
 'android 19':59,'dr gero':61,'dr. gero':61,'mercenary tao':59,'king piccolo':72,'tambourine':55,'nam':48,'jaco':55,'arale':92,
 'shallot':79,'giblet':81,'cumber':91,'hearts':93,'mira':87,'towa':52,'fu':89,'demigra':89,'chronoa':78,
 'iwen':91,'jerez':89,'mosco':92,'quitela':94,'arak':88,'liquiir':89,'sidra':87,'belmod':93,'rumsshi':90,'geene':90,
 'anat':86,'peru':84,'ea':85,'kur':86,'ogma':86,'huwa':83,'ill':83,'lou':82,'gowas':84,'kai':83,'ugg':86,
 'awamo':97,'sour':96,'camparli':96,'conic':96,'cucatail':96,'korn':96,'mojito':96,'kus':96,'marcarita':97,'martinu':96,
 // Formas concretas: cada una tiene una media propia y nunca se calcula por orden de lista.
 'goku super saiyan 1':96,'goku super saiyan 2':94,'goku super saiyan 3':95,'goku super saiyan 4':97,'goku super saiyan god':96,'goku super saiyan blue':97,'goku ultra instinto':99,
 'vegeta super saiyan':92,'vegeta super saiyan 2':94,'vegeta majin':94,'vegeta super saiyan god':95,'vegeta super saiyan blue':97,'vegeta blue evolution':97,'vegeta ultra ego':99,'vegeta super saiyan 4':96,
 'broly wrathful':93,'broly super saiyan':95,'broly super saiyan legendario':97,'broly full power':98,'bio-broly':84,
 'freezer segunda forma':80,'freezer tercera forma':83,'freezer forma final':87,'freezer 100 por ciento':89,'freezer golden':96,'freezer black':99,
 'cell primera forma':76,'cell segunda forma':80,'cell perfecto':87,'cell super perfecto':90,'cell max':93,
 'trunks super saiyan':86,'trunks ultra super saiyan':88,'trunks super saiyan 2':90,'trunks rage':94,'trunks super saiyan 4':92,
 'gohan super saiyan':91,'gohan super saiyan 2':94,'gohan definitivo':96,'gohan beast':98,
 'piccolo potencial desatado':90,'orange piccolo':98,
 'boo super':89,'boo gotenks absorbido':94,'boo gohan absorbido':96,'boo kid':93,
 'goten super saiyan':79,'gotenks':92,'gotenks super saiyan 3':95,
 'kale super saiyan':88,'kale berserker':95,'kale controlada':93,
 'caulifla super saiyan':86,'caulifla super saiyan 2':90,
 'zamas fusionado':95,'zamas fusionado corrupto':96,'baby vegeta':91,'super baby 1':93,'super baby 2':97,
 'syn shenron':92,'omega shenron':98,'goku black super saiyan rose':95,'goku black rose 2':97,
 'cooler quinta forma':93,'cooler final':95,'cooler metal':96,'janemba super':94,'android 21 malvada':91,'android 21 majin':94,
 'gas desatado':97,
 'bardock super saiyan':84,'bardock super saiyan 3':91,'bardock super saiyan 4':93,'bardock super saiyan blue':95,
 'gogeta super saiyan':98,'gogeta super saiyan 4':98,'gogeta super saiyan blue':99,
 'vegito super saiyan':98,'vegito super saiyan blue':99,'kefla super saiyan':94,'kefla super saiyan 2':96,
 'android 17 super':90,'super 17':96,'android 18 limit breaker':88,
 'turles super saiyan':86,'turles great ape':84,'zarbon transformed':73,'lord slug giant form':80,
 'shallot super saiyan':85,'shallot super saiyan 2':88,'shallot super saiyan 3':91,'shallot super saiyan god':95,
 'giblet super saiyan':87,'giblet dark ki':94,'cumber super saiyan':95,'cumber super saiyan 3':97,'cumber evil saiyan':98,
 'hearts godslayer':96,'hirudegarn fusion tapion':90,'nuova shenron super':94,'omega shenron full power':98,
 'golden great ape baby':97,'goku xeno super saiyan 3':95,'goku xeno super saiyan 4':97,'vegeta xeno super saiyan 3':95,'vegeta xeno super saiyan 4':97,
 'trunks xeno super saiyan':88,'trunks xeno super saiyan 3':94,'gohan xeno super saiyan 4':96,'broly z legendary super saiyan':96,
 // Valoraciones explícitas por forma y etapa narrativa (escala de juego 35–99).
 'goku kaioken':90,'goku kaioken x2':91,'goku kaioken x3':92,'goku kaioken x4':93,'goku kaioken x10':94,'goku kaioken x20':95,'goku falso super saiyan':93,'goku super saiyan ultra':95,'goku super saiyan maximo':95,'goku super saiyan 2':96,'goku super saiyan 3':97,'goku super kaioken':96,
 'vegeta oozaru':88,'vegeta super saiyan ascendido':95,'vegeta majin':96,'gohan oozaru':75,'gohan super saiyan maximo':95,'piccolo asimilacion nail':86,'piccolo fusion con kami':91,'trunks super saiyan ascendido':92,'trunks ultra super saiyan':90,
 'freezer primera forma':82,'mecha freezer':92,'true golden freezer':98,'black freezer':99,'cell coraza':77,'garlick junior super makian':77,'super android 13':90,'broly super saiyan restringido':93,'metal cooler':96,'metal cooler original':97,'bojack 100 de poder':92,'hildegarn forma final':93,'cell primera forma':84,'cell segunda forma':88,'cell perfecto':93,'cell super perfecto':95,
 'boo maldad pura':91,'super boo':94,'boo gotenks absorbido':96,'boo gohan absorbido':97,'goten super saiyan 1':86,'gotenks super saiyan':94,'gotenks super saiyan 3':96,'gogeta super saiyan 4':99,'vegito super saiyan':98,'vegito super saiyan blue':99,
 'goku super saiyan blue kaioken x20':99,'goku super saiyan blue perfeccionado':98,'goku ultra instinto senal':98,'goku verdadero ultra instinto':99,'goku oozaru dorado':94,'goku super saiyan 4 full power':98,'vegeta oozaru dorado':93,
 'broly ikari':94,'broly super saiyan full power':99,'kale super saiyan berserker':95,'kale super saiyan controlada':94,'goku black super saiyan rose':97,'jiren full power':99,'toppo modo destructor':96,
 'gas instinto desatado':98,'gas forma adulta':99,'gas forma envejecida':95,'super baby 1':94,'golden great ape baby':98,'goku jr super saiyan':85,'vegeta jr super saiyan':85
};
// Valoraciones explícitas para las formas de Goku que aparecen en el archivo de transformaciones.
// La progresión es deliberada: SSJ1 queda por debajo de God, Blue y Ultra Instinto.
const FORM_RATING_OVERRIDES={
 'goku kaioken':92,'goku kaioken x2':92,'goku kaioken x3':93,'goku kaioken x4':93,
 'goku kaioken x10':94,'goku kaioken x20':95,'goku falso super saiyan':92,
 'goku super saiyan 1':93,'goku super saiyan ultra':94,'goku super saiyan maximo':95,
 'goku super saiyan 2':94,'goku super saiyan 3':95,'goku super saiyan 4':96,
 'goku super saiyan god':96,'goku super saiyan blue':97,'goku super kaioken':96,
 'goku super saiyan blue kaio-ken x20':98,'goku super saiyan blue perfeccionado':98,
 'goku ultra instinto senal':98,'goku ultra instinto':99,'goku verdadero ultra instinto':99,
 'goku oozaru dorado':96,'goku super saiyan 4 full power':97,
 'vegeta oozaru':91,'vegeta super saiyan ascendido':94,'vegeta oozaru dorado':95,
 'gohan oozaru':82,'gohan super saiyan maximo':94,'piccolo asimilacion nail':88,'piccolo fusion con kami':90,
 'trunks super saiyan ascendido':91,'freezer primera forma':78,'mecha freezer':89,
 'true golden freezer':97,'garlick junior super makian':82,'super android 13':91,
 'broly super saiyan restringido':94,'broly ikari':94,'broly super saiyan full power':99,
 'boo maldad pura':92,'super boo':94,'goten super saiyan 1':84,
 'gotenks super saiyan':91,'goku black super saiyan rose':96,'jiren full power':98,
 'toppo modo destructor':97,'gas instinto desatado':99,'gas forma adulta':97,'gas forma envejecida':95,
 'hirudegarn fusion tapion':91,'nuova shenron super':95,'omega shenron full power':99,
 'goku xeno super saiyan 3':96,'goku xeno super saiyan 4':98,
 'vegeta xeno super saiyan 3':95,'vegeta xeno super saiyan 4':97,
 'gohan xeno super saiyan 4':97,'broly z legendary super saiyan':97
};
const inferFormRating=form=>{
 const key=normalizePowerKey(form.name),baseKey=normalizePowerKey(form.base);
 const base=BALANCED_OVR[baseKey]??POWER_OVR[baseKey]??78;
 const rules=[
  [/black freezer|freezer black|black frieza/,10],[/ultra instinto|verdadero ultra instinto|ultra ego|beast|bestia|full power|full power/,9],
  [/blue|god|orange|golden|legendario|berserker|corrupto|destructor/,7],
  [/super saiyan 4|ssj4|super saiyan 3|ssj3|super perfecto|perfecto/,6],
  [/super saiyan 2|ssj2|rage|definitivo|absorbido|fusionado/,5],
  [/super saiyan|ssj|kaioken x20|forma final|quinta forma/,3],
  [/kaioken|ascendido|segunda forma|tercera forma|transformed/,2],
  [/oozaru|great ape|primera forma/,1]
 ];
 const rule=rules.find(([pattern])=>pattern.test(key));
 const offset=rule?rule[1]:Math.min(7,Math.max(1,form.form));
 return Math.max(35,Math.min(99,base+offset));
};
export function powerRating(name,r){
 const key=normalizePowerKey(name);
 const compact=value=>normalizePowerKey(value).replace(/[^a-z0-9]/g,'');
 let value=FORM_RATING_OVERRIDES[key];
 if(value==null)value=BALANCED_OVR[key];
 if(value==null){const form=CHARACTER_FORMS.find(item=>normalizePowerKey(item.name)===key);if(form)value=inferFormRating(form);}
 if(value==null)value=FORM_OVR[key];
 if(value==null)value=POWER_OVR[key];
 if(value==null){const normalized=compact(key);const hit=Object.entries(BALANCED_OVR).find(([k])=>compact(k)===normalized)||Object.entries(POWER_OVR).find(([k])=>compact(k)===normalized);value=hit?.[1]??60;}
 return Math.max(35,Math.min(99,value));
}
export function ratingTier(rating){return rating>=80?'ORO':rating>=65?'PLATA':'BRONCE';}
export function makePlayer(name,seed,index=0){const r=seeded(seed+index*977);const pos=POSITIONS[Math.floor(r()*POSITIONS.length)];const rating=powerRating(name,r),tier=ratingTier(rating);const stat=(base,spread=12)=>Math.max(30,Math.min(99,Math.round(rating-8+r()*spread)));return {id:`pl-${seed}-${index}`,name,age:Math.floor(17+r()*18),position:playerRole(name),rating,tier,potential:Math.min(99,rating+Math.floor(r()*Math.max(2,12+(95-rating)*.3))),pace:stat(),shooting:stat(),passing:stat(),dribbling:stat(),defending:stat(),physical:stat(),stamina:stat(),ki:Math.min(99,Math.max(30,rating+Math.floor(r()*9))),morale:70,fitness:100,energy:100,value:Math.round((rating*rating*1300)/1000)*1000,salary:Math.round(rating*1700/100)*100,contract:Math.floor(1+r()*4),race:RACES[Math.floor(r()*RACES.length)],transformations:r()<.38?['Estado base','Super Saiyan']:['Estado base'],injury:null,goals:0,assists:0,apps:0,origin:'Personaje canon'};}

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
export const rosterKey=value=>{const key=String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');return ROSTER_KEY_ALIASES[key]||key;};
const DIVINE_PLAYER_EXCLUSIONS = new Set([
 'dende','guru','bulma','drbrief','panchy','pilaf','mai','shu','puar','oolong'
]);
const NON_PLAYER_ENTRIES=new Set([
 'rosasdelagalaxia','bellezasuprema','cosmosderibrianne','danzaestelar',
 'automatasdelagalaxia','circulodepancea','nucleodemetal','legiondeanilaza',
 'cazadoresdequitela','cuervosdelvacio','laberintocosmico','trucosdeganos',
 'saiyansdelaelite','guerrerosdefrost','nuevasadala','dragonesdechampa',
 'manadadebergamo','lobosdelvacio','cazadoresdesidra','fuerzadelavender',
 'guardianesdelbosque','ordendegowas','espirituderumoosh','centinelasdemurichim',
 'guerrerosdelorgullo','elitedejiren','justiciadetoppo','escuadrondedispo',
 'heeters','parabrothers','parabrothers','autómatasdelagalaxia',
 'escuelatortuga','escuelagrulla','patrullagalactica','ejercitodebabidi'
]);
const ROSTER_PROFILE=[['POR',1],['DFC',3],['LI',1],['LD',1],['MCD',2],['MC',2],['MCO',2],['EI',2],['ED',2],['DC',2]];
export function isPlayableCharacter(name){const key=rosterKey(name);return !!key&&!DIVINE_PLAYER_EXCLUSIONS.has(key)&&!NON_PLAYER_ENTRIES.has(key);}
function buildUniverseLeagueTeams(universeId){
 const base=(UNIVERSE_TEAMS[universeId]||[]).map(t=>({...t,players:[...(t.players||[])]}));
 const universeIndex=Math.max(0,UNIVERSES.findIndex(u=>u.id===universeId));
 const source=[...new Set([...CHARACTERS,DIVINE_AUTHORITIES.supreme,...DIVINE_AUTHORITIES.rulers,...UNIVERSES.flatMap(u=>[u.kaioshin,u.destroyer,u.angel]),...base.flatMap(t=>t.players||[])])].filter(isPlayableCharacter);
 const offset=(universeIndex*19)%source.length,pool=[...source.slice(offset),...source.slice(0,offset)];
 const used=new Set(),counts={1:base.filter(t=>t.division===1).length,2:base.filter(t=>t.division===2).length},teams=[];
 for(let i=0;i<16;i++){
  const original=base[i],division=original?.division||(counts[1]<8?1:2);if(!original)counts[division]++;
  const players=[],roleCounts=Object.fromEntries(POSITIONS.map(role=>[role,0])),targets=Object.fromEntries(ROSTER_PROFILE);
  const add=name=>{const key=rosterKey(name),role=playerRole(name);if(!isPlayableCharacter(name)||used.has(key)||players.length>=18||roleCounts[role]>=targets[role])return false;players.push(name);used.add(key);roleCounts[role]++;return true;};
  for(const name of (original?.players||[]).filter(isPlayableCharacter).slice(0,8))add(name);
  let guard=0;
  while(players.length<18&&guard++<pool.length*2){
   const missingRole=POSITIONS.find(role=>roleCounts[role]<targets[role]);
   const role=missingRole||ROSTER_PROFILE.slice().sort((x,y)=>(roleCounts[x[0]]/x[1])-(roleCounts[y[0]]/y[1]))[0][0];
   let name=pool.find(n=>!used.has(rosterKey(n))&&playerRole(n)===role);
   if(!name)name=pool.find(n=>!used.has(rosterKey(n)));
   if(!name)break;add(name);
  }
  teams.push({id:universeId+'-canon-'+(i+1),name:original?.name||LEAGUE_TEAM_NAMES[universeId][i],division,planet:original?.planet||('Universo '+(universeIndex+1)),players,reputation:Math.max(52,91-i*3+(universeIndex%3)),budget:division===1?30000000:12000000,fans:division===1?65000:28000,stadium:'Estadio '+(original?.planet||('Universo '+(universeIndex+1))),capacity:division===1?52000:26000,philosophy:['Posesión','Contraataque','Presión alta','Juego directo','Ataque por bandas','Control del Ki'][i%6],canon:false,rosterCanon:true});
 }
 return teams;
}
export function generateUniverseClubs(universeId){
 const teams=buildUniverseLeagueTeams(universeId);
 return teams.map((t,i)=>({...t,universeId,colors:[UNIVERSES.find(u=>u.id===universeId)?.accent||'#55d8ff','#f3f5ff'],isGenerated:i>=((UNIVERSE_TEAMS[universeId]||[]).length),canon:false,rosterCanon:true,players:t.players.slice()}));
}
const POSITION_GROUPS={
 POR:['Monaka','Mr. Satan','Bubbles','Gregory','Eighter','Bacterian','King Chappa','Pamput','Oolong','Puar','Shu','Pilaf','Ox-King','Korin','King Yemma','Annin','Yajirobe','Magetta','Botamo','Maron','Fortuneteller Baba','Upa','Android 8','Chaoz'],
 DFC:['Anilaza','Piccolo','Jiren','Nappa','Dodoria','Recoome','Android 16','Android 19','Cell Max','Saonel','Pirina','Bergamo','Kale','Bojack','Hirudegarn','Dabura','King Piccolo','Slug','King Cold','Android 13','Android 14','Android 15','Cell Jr.','Gamisalas','Murichim','Napapa','Tupper','Zoire','Nigrissi','Biarra','Kochiarator','Shantza','Hatchiyack'],
 LI:['Jaco','General Blue','Mercenary Tao','Cocotte','Catopesra','Videl','Cheelai','Zangya','Bikal','Harmira','Launch','Ranfan','Giran','Tao Pai Pai','Yurin','Caway','Jimizu','Kettle','Vewon'],
 LD:['Dyspo','Dispo','Jeice','Burter','Lavender','Rozie','Zarbon','Rabanra','Zirloin','Fasha','Pan','Pan (GT)','Trunks (GT)','Carmine','Magenta','Ledgic','General Rilldo','Gir'],
 MCD:['Tien','Ginyu','Toppo','Paragus','Koitsukai','Obni','Nink','Roh','Murisam','Dercori','Prum','Kahseral','Tora','Shugesh','Borgos','Gowasu','Kibito','Zamas','Zamasu','Shisami','Tagoma','Sorbet','Kikono'],
 MC:['Trunks','Cabba','Yamcha','Krillin','Nail','Kibitoshin','Moori','Pikkon','Narirama','Xiangca','Majora','Methiop','Kettle','Zarbuto','Tenshinhan','Android 20','Dr. Gero','Dr. Brief','Hedo','Hybis','Olibu','Arqua','King Kai','Grand Kai','North Supreme Kai','South Supreme Kai','East Supreme Kai','West Supreme Kai'],
 MCO:['Goten','Chronoa','Gohan','Hit','Roshi','Guldo','Paparoni','Dium','Mira','Fu','Demigra','Gotenks','Panchy','Dr. Arinsu','Glorio','Panzy','Neva','Degesu','Kuu','Duu','Great Saiyaman','Great Saiyaman 2','Shen','Mutaito','Kibito Kai'],
 EI:['Caulifla','Kakunsa','Android 18','Pan','Launch','Fasha','Videl','Cheelai','Zangya','Kefla','Ribrianne','Kamin','Lagss','Mai','Bra','Pansy','Arale Norimaki','Yurin','Caway','Oceanus Shenron','Rage Shenron','Haze Shenron'],
 ED:['Android 17','Dyspo','Dispo','Jeice','Burter','Lavender','Rozie','Frost','Cooler','Cui','Appule','Blueberry','Chopsui','Malaka','Namole','Raspberry','Chili','Banan','Daiz','Rasin','Rakasei','Amond','Cacao','Shugesh'],
 DC:['Goku','Vegeta','Bardock','Raditz','Broly','Freezer','Frieza','Cell','Majin Buu','Super Buu','Kid Buu','Janemba','Omega Shenron','Syn Shenron','Baby','Goku Black','Gogeta','Vegito','Gotenks','Turles','Cooler','Gas','Tapion','Baby Vegeta','Garlic Jr.','King Piccolo Jr.','Android 21','Seven-Three','Elec','Hearts','Cumber','Shallot','Giblet','Great Saiyaman','General Rilldo','Luud','Hatchiyack','Cell-X','Bio-Broly','Gokua','Chilled','King Vegeta','Kefla','Majuub','Ryu Shenron','Nuova Shenron','Eis Shenron','Naturon Shenron','Oceanus Shenron','Rage Shenron','Haze Shenron','Shenron','Porunga','Dolltaki','Wheelo','Dr. Myuu','Baby Janemba','Fused Zamasu','Zamas Pothala','Gas','Gomah','Arinsu']
};
const CHARACTER_POSITION_MAP=Object.fromEntries(Object.entries(POSITION_GROUPS).flatMap(([role,names])=>names.map(name=>[rosterKey(name),role])));
const DIVINE_POSITION_MAP={
 'Goku':'DC','Vegeta':'DC','Freezer':'DC','Frieza':'DC','Jiren':'DC','Broly':'DC',
 'Sumo Sacerdote':'MCO','Gran Sacerdote':'MCO','Grand Priest':'MCO','Daishinkan':'MCO','Zeno':'DC','Zeno del Futuro':'MCO',
 'Iwen':'DC','Araq':'DC','Vermoud':'DC','Rhumou-shi':'DC','Liquier':'EI','Jerez':'EI','Mosco':'DC','Quitela':'ED','Arak':'DC','Champa':'DC','Beerus':'DC','Liquiir':'EI','Sidra':'DC','Belmod':'DC','Rumsshi':'DC','Geene':'MC',
 'Anat':'MCO','Perú':'MCO','Ea':'MCO','Kur':'MCO','Ogma':'MC','Huwa':'MC','Shin':'MCO','Ill':'MC','Lou':'MCO','Gowas':'MCO','Kai':'MC','Ugg':'MCO',
 'Awamo':'ED','Sour':'EI','Camparli':'ED','Conic':'EI','Cucatail':'ED','Vados':'ED','Whis':'EI','Korn':'ED','Mojito':'EI','Kus':'ED','Marcarita':'EI','Martinu':'ED'
};
for(const [name,role] of Object.entries(DIVINE_POSITION_MAP))CHARACTER_POSITION_MAP[rosterKey(name)]=role;
const POSITION_BALANCE_BUCKET=['DFC','DFC','DFC','LI','LD','MCD','MCD','MC','MC','MCO','MCO','EI','EI','ED','ED','DC','DC'];
const FORM_POSITION_BASE = Object.fromEntries(CHARACTER_FORMS.map(form=>[rosterKey(form.name),rosterKey(form.base)]));
const FORWARD_FORM_BASES=new Set(['goku','vegeta','freezer','frieza','jiren','broly']);
function playerRole(name){
 const key=rosterKey(name),fixed=CHARACTER_POSITION_MAP[key];if(fixed)return fixed;const base=FORM_POSITION_BASE[key];if(base&&FORWARD_FORM_BASES.has(base))return 'DC';if(base&&CHARACTER_POSITION_MAP[base])return CHARACTER_POSITION_MAP[base];
 let hash=2166136261;for(const char of key)hash=Math.imul(hash^char.charCodeAt(0),16777619)>>>0;
 return POSITION_BALANCE_BUCKET[hash%POSITION_BALANCE_BUCKET.length];
}
export function playerPosition(name){return playerRole(name);}
function roleFit(player,role){
 const a=player;
 if(role==='POR')return (a.defending||0)*.45+(a.physical||0)*.4+(a.stamina||0)*.15;
 if(['DFC','LI','LD','MCD'].includes(role))return (a.defending||0)*.55+(a.physical||0)*.3+(a.stamina||0)*.15;
 if(['MC','MCO'].includes(role))return (a.passing||0)*.4+(a.dribbling||0)*.25+(a.stamina||0)*.2+(a.shooting||0)*.15;
 if(['EI','ED'].includes(role))return (a.pace||0)*.4+(a.dribbling||0)*.35+(a.shooting||0)*.25;
 return (a.shooting||0)*.45+(a.physical||0)*.25+(a.pace||0)*.2+(a.dribbling||0)*.1;
}
export function makeRoster(club,managerName){
 const names=[...new Set(club.players||[])].filter(isPlayableCharacter).slice(0,18),seed=[...String(club.id)].reduce((a,c)=>a+c.charCodeAt(0),0)*177;
 const players=names.map((name,i)=>{const p=makePlayer(name,seed+i*37,i);p.position=playerRole(name);p.origin='Personaje canon';p.isCanonCharacter=true;return p;});
 const available=players.slice(),ordered=[],starting=['POR','LI','DFC','DFC','LD','MCD','MC','MCO','EI','DC','ED'];
 for(const role of starting){const candidates=available.filter(p=>p.position===role).sort((a,b)=>roleFit(b,role)-roleFit(a,role));if(candidates.length){const selected=candidates[0];available.splice(available.indexOf(selected),1);ordered.push(selected);}}
 available.sort((a,b)=>POSITIONS.indexOf(a.position)-POSITIONS.indexOf(b.position)||b.rating-a.rating);
 return [...ordered,...available];
}
