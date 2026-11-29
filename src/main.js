import {putCareer,getCareers,deleteCareer,exportAll,importBackup} from './db.js';
import {UNIVERSES,PLANETS,CHARACTERS,CHARACTER_FORMS,RACES,POSITIONS,FORMATIONS,TACTICS,DEFENCES,DIVINE_AUTHORITIES,UNIVERSE_TEAMS,generateUniverseClubs,makeRoster,makePlayer,seeded,powerRating,ratingTier,playerPosition,isPlayableCharacter,isTournamentOfPowerPlayer} from './data.js?v=2.38.0';
const $=s=>document.querySelector(s); const app=$('#app');
let careers=[],active=null,tab='home',matchTimer=null,matchState=null,squadSort='rating',characterArt={},characterLore={},dragonApiLoaded=false,calendarMonth=null,marketPlayers=[],competitionSelection='overview',codexPortraitObserver=null;
const ART_CACHE_KEY='galactic-career-art-v36';
const LORE_CACHE_KEY='galactic-career-lore-v1';
const CHARACTER_API_CACHE=new Map(),CHARACTER_ART_PENDING=new Map();
try{characterLore=JSON.parse(localStorage.getItem(LORE_CACHE_KEY)||'{}')||{};}catch{}
try{characterArt=JSON.parse(localStorage.getItem(ART_CACHE_KEY)||'{}')||{};}catch{}
const money=n=>new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n||0);
const dateFmt=d=>new Date(d).toLocaleDateString('es-ES',{day:'2-digit',month:'short',year:'numeric'});
const monthKey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
const localDateKey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(msg){const el=document.createElement('div');el.className='toast';el.textContent=msg;document.body.append(el);setTimeout(()=>el.remove(),2800);}
function save(){if(!active)return;active.updatedAt=new Date().toISOString();putCareer(active).then(()=>{if(active)renderGame();}).catch(()=>toast('No se pudo guardar la carrera.'));}
function normalizeCharacterName(value){
 return String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/^(android|androide)\s*/,'').replace(/[^a-z0-9]/g,'');
}
function isCharacterForm(){return false;}
function cacheCharacterArt(name,url,exactForm=false){
 if(!name||!url||(isCharacterForm(name)&&!exactForm))return false;
 const src=String(url).startsWith('//')?'https:'+String(url):String(url);
 if(!/^https:\/\//i.test(src))return false;
 const key=normalizeCharacterName(name);
 if(!key)return false;
 characterArt[key]=src;
 const alias=CHARACTER_ALIASES[String(name||'').toLowerCase()];
 if(alias)characterArt[normalizeCharacterName(alias)]=src;
 try{localStorage.setItem(ART_CACHE_KEY,JSON.stringify(characterArt));}catch{}
 document.querySelectorAll('[data-codex-player]').forEach(card=>{
  if(normalizeCharacterName(card.dataset.codexPlayer)===key){
   const portrait=card.querySelector('.portrait');
   if(portrait)portrait.outerHTML=portraitHTML({name},true);
  }
 });
 return true;
}
function characterArtUrl(name){
 const alias=CHARACTER_ALIASES[String(name||'').toLowerCase()];
 return characterArt[normalizeCharacterName(name)]||(alias&&characterArt[normalizeCharacterName(alias)])||characterArt[String(name||'').toLowerCase()]||'';
}
async function fetchCharacterPortrait(name){
 if(characterArtUrl(name))return characterArtUrl(name);
 const endpoint=lang=>lang==='es'?'https://dragonball.fandom.com/es/api.php':'https://dragonball.fandom.com/api.php';
 const key=normalizeCharacterName(name);
 // Si el catálogo completo aún no está disponible, intenta una búsqueda individual en la API.
 if(!dragonApiLoaded){
 try{
  const response=await fetch('https://dragonball-api.com/api/characters?name='+encodeURIComponent(name),{headers:{Accept:'application/json'}});
  if(response.ok){
   const payload=await response.json(),entries=Array.isArray(payload)?payload:(payload?.items||[]);
   const alias=CHARACTER_ALIASES[String(name||'').toLowerCase()];
   const wanted=normalizeCharacterName(name),aliasKey=normalizeCharacterName(alias||'');
   const record=entries.find(item=>normalizeCharacterName(item?.name)===wanted)
    ||(aliasKey?entries.find(item=>normalizeCharacterName(item?.name)===aliasKey):null);
   if(record?.image){cacheCharacterArt(name,record.image,false);return record.image;}
  }
 }catch{}

 }
 for(const lang of ['es','en']){
  try{
   const url=endpoint(lang)+'?action=query&format=json&origin=*&redirects=1&generator=search&gsrsearch='+encodeURIComponent('"'+name+'"')+'&gsrnamespace=0&gsrlimit=8&prop=pageimages&piprop=thumbnail&pithumbsize=900';
   const response=await fetch(url,{headers:{Accept:'application/json'}});if(!response.ok)continue;
   const pages=Object.values((await response.json())?.query?.pages||{});
   const alias=CHARACTER_ALIASES[String(name||'').toLowerCase()];
   const strictKeys=[...new Set([name,alias].filter(Boolean).map(value=>normalizeCharacterName(value).replace(/^(son|adult|future|kid)/,'')))];
   const suffixes=['dragonball','dragonballz','dragonballsuper','dbz','dbs','gt','daima','character'];
   const candidates=pages.map(page=>({page,title:normalizeCharacterName(page.title).replace(/^(son|adult|future|kid)/,'')}))
    .filter(item=>item.page?.thumbnail?.source)
    .map(item=>({...item,score:strictKeys.some(candidate=>item.title===candidate)?1000:strictKeys.some(candidate=>suffixes.some(suffix=>item.title===candidate+suffix))?800:0}))
    .filter(item=>item.score>0).sort((a,b)=>b.score-a.score);
   const image=candidates[0]?.page?.thumbnail?.source;
   if(image){cacheCharacterArt(name,image,false);return image;}
  }catch{}
 }
 return '';
}
function resolveCharacterPortrait(name){
 const key=normalizeCharacterName(name);
 if(characterArtUrl(name))return Promise.resolve(characterArtUrl(name));
 if(CHARACTER_ART_PENDING.has(key))return CHARACTER_ART_PENDING.get(key);
 const task=fetchCharacterPortrait(name).finally(()=>CHARACTER_ART_PENDING.delete(key));
 CHARACTER_ART_PENDING.set(key,task);
 return task;
}
async function resolveCharacterWikiDescription(name,modal){
 const form=CHARACTER_FORMS.find(item=>normalizeCharacterName(item.name)===normalizeCharacterName(name));
 const base=form?.base||name;
 const endpoint=lang=>lang==='es'?'https://dragonball.fandom.com/es/api.php':'https://dragonball.fandom.com/api.php';
 const terms=form?[name,base]:[name];
 for(const lang of ['es','en']){
  for(const term of terms){
   try{
    const url=endpoint(lang)+'?action=query&format=json&origin=*&redirects=1&generator=search&gsrsearch='+encodeURIComponent('"'+term+'"')+'&gsrnamespace=0&gsrlimit=8&prop=pageimages|extracts&piprop=thumbnail&pithumbsize=900&exintro=1&explaintext=1&exchars=1400';
    const response=await fetch(url,{headers:{Accept:'application/json'}});
    if(!response.ok)continue;
    const pages=Object.values((await response.json())?.query?.pages||{});
    const key=normalizeCharacterName(term);
    const candidates=pages.map(page=>({page,title:normalizeCharacterName(page.title)}))
     .map(item=>({...item,score:item.title===key?1000:item.title==='son'+key?950:item.title.startsWith(key+'dragonball')?900:item.title.startsWith(key)?800:item.title.includes(key)&&key.length>=7?600:0}))
     .filter(item=>item.score>0).sort((a,b)=>b.score-a.score);
    const page=candidates[0]?.page;
    if(!page)continue;
    if(page.thumbnail?.source&&!characterArtUrl(name)&&(!form||term===name))cacheCharacterArt(name,page.thumbnail.source,!!form);
    if(page.extract){
     const description=form&&term===base?'Transformación de '+base+'. '+page.extract:page.extract;
     characterLore[normalizeCharacterName(name)]={...(characterLore[normalizeCharacterName(name)]||{}),description};
     try{localStorage.setItem(LORE_CACHE_KEY,JSON.stringify(characterLore));}catch{}
     if(modal?.isConnected)modal.querySelector('[data-dossier-description]').textContent=description;
     return description;
    }
   }catch{}
  }
 }
 return '';
}
const CHARACTER_ALIASES={
 'goku':'Son Goku','son goku':'Son Goku','daima goku':'Son Goku','goku (gt)':'Son Goku',
 'vegeta':'Vegeta','daima vegeta':'Vegeta','vegeta (gt)':'Vegeta',
 'gohan':'Son Gohan','gohan (gt)':'Son Gohan','grandpa gohan':'Son Gohan (abuelo)',
 'krillin':'Krilin','androide 18':'Androide Número 18','androide 17':'Androide Número 17',
 'freezer':'Freezer','frieza':'Freezer','king cold':'Rey Cold','rey cold':'King Cold','gran sacerdote':'Sumo Sacerdote','sumo sacerdote':'Gran Sacerdote','majin buu':'Boo',
 'maj in buu':'Boo','tien':'Ten Shinhan','yamcha':'Yamcha','piccolo':'Piccolo',
 'cell jr.':'Cell Jr.','mr. satan':'Mr. Satán','roshi':'Ermitaño Tortuga',
 'king piccolo':'Rey Demonio Piccolo','grand priest':'Daishinkan','gran sacerdote':'Daishinkan','sumo sacerdote':'Daishinkan','daishinkan':'Daishinkan','zeno':'Rey de Todo','zeno del futuro':'Rey de Todo del Futuro Alternativo','rey de todo del futuro':'Rey de Todo del Futuro Alternativo',
 'beerus':'Bills','whis':'Whis','jiren':'Jiren','liquiir':'Liquier','liquir':'Liquier','liquier':'Liquier','iru':'Ill','ill':'Ill','camparri':'Camparli','camparli':'Camparli','campahri':'Camparli','anato':'Anat','peru':'Perú','fuwa':'Huwa','huwa':'Huwa','roh':'Lou','lou':'Lou','gowas':'Gowas','gowasu':'Gowas','khai':'Kai','kai':'Kai','ugg':'Ugg','geen':'Geene','giin':'Geene','geene':'Geene','rumoosh':'Rhumou-shi','rhumoushi':'Rhumou-shi','rhumou-shi':'Rhumou-shi','auta magetta':'Magetta','pilina':'Pirina','frieza':'Freezer','lord slug':'Slug','mule':'Mosco','dyspo':'Dispo','toppo':'Toppo',
 'cabba':'Cabba','caulifla':'Caulifla','kale':'Kale','kefla':'Kefla',
 'goku black':'Goku Black','fused zamasu':'Zamas Pothala','zamasu':'Zamas',
 'broly (super)':'Broly','broly':'Broly','gogeta':'Gogeta','vegito':'Vegetto',
 'daima goku':'Son Goku','glorio':'Glorio','panzy':'Pansy','gomah':'Gomah',
 'king gurumes':'Gurumes','launch':'Lunch','chaoz':'Chaoz','tien shinhan':'Ten Shinhan'
};
function loadCharacterArt(){
 const canonicalRosterName=name=>['sumo sacerdote','gran sacerdote','grand priest','daishinkan'].includes(String(name||'').toLowerCase())?'Daishinkan':name;
 const names=[...new Set([DIVINE_AUTHORITIES.supreme,...DIVINE_AUTHORITIES.rulers,...UNIVERSES.flatMap(u=>[u.kaioshin,u.destroyer,u.angel]),...CHARACTERS,...Object.values(UNIVERSE_TEAMS).flatMap(teams=>teams.flatMap(t=>t.players))].map(canonicalRosterName))];
 const canonical=name=>CHARACTER_ALIASES[String(name||'').toLowerCase()]||({'sumo sacerdote':'Daishinkan','gran sacerdote':'Daishinkan','daishinkan':'Daishinkan','grand priest':'Daishinkan','beerus':'Bills','shin':'Supreme Kai','supreme kai':'Shin','cus':'Kusu'}[String(name||'').toLowerCase()]||name);
 const storeArt=(name,url,exactForm=false)=>{if(!name||!url||(isCharacterForm(name)&&!exactForm))return;const src=String(url).startsWith('//')?'https:'+String(url):String(url);if(!/^https:\/\//i.test(src))return;const key=normalizeCharacterName(name),alias=CHARACTER_ALIASES[String(name||'').toLowerCase()];if(key)characterArt[key]=src;if(alias)characterArt[normalizeCharacterName(alias)]=src;};
 const persist=()=>{try{localStorage.setItem(ART_CACHE_KEY,JSON.stringify(characterArt));}catch{}};
 // Solo se guardan retratos de personajes individuales; el catálogo de transformaciones está desactivado.
 persist();
 const endpoint=lang=>lang==='es'?'https://dragonball.fandom.com/es/api.php':'https://dragonball.fandom.com/api.php';
 const pages=data=>Object.values(data?.query?.pages||{});

 const variants=name=>{const key=String(name||'').toLowerCase(),extra=({'sumo sacerdote':['gran sacerdote','grand priest','daishinkan'],'gran sacerdote':['sumo sacerdote','grand priest','daishinkan'],'grand priest':['sumo sacerdote','gran sacerdote','daishinkan'],'daishinkan':['sumo sacerdote','gran sacerdote','grand priest'],'shin':['supreme kai','kaio shin'],'supreme kai':['shin','kaio shin'],'bills':['beerus'],'beerus':['bills'],'cus':['kusu','angel cus'],'kusu':['cus','angel cus'],'gran sacerdote':['sumo sacerdote','grand priest','daishinkan'],'sumo sacerdote':['gran sacerdote','grand priest','daishinkan'],'grand priest':['sumo sacerdote','gran sacerdote','daishinkan'],'daishinkan':['sumo sacerdote','gran sacerdote','grand priest'],'zeno':['rey de todo','zeno sama'],'zeno del futuro':['rey de todo del futuro alternativo','zeno futuro'],'bills':['beerus'],'beerus':['bills'],'liquiir':['liquier','liquir'],'liquir':['liquier','liquiir'],'liquier':['liquiir','liquir'],'iru':['ill','ille'],'ill':['iru','ille'],'campahri':['camparli','camparri'],'camparri':['camparli','campahri'],'camparli':['campahri','camparri'],'anato':['anat'],'peru':['perú'],'fuwa':['huwa'],'huwa':['fuwa'],'roh':['lou'],'lou':['roh'],'gowas':['gowasu'],'gowasu':['gowas'],'khai':['kai'],'kai':['khai'],'rumoosh':['rumsshi','rhumou-shi'],'rhumoushi':['rumoosh','rumsshi'],'rhumou-shi':['rumoosh','rumsshi'],'geen':['geene','giin'],'geene':['geen','giin'],'giin':['geen','geene'],'androide numero 17':['android 17'],'androide numero 18':['android 18'],'son goku':['goku'],'goku':['son goku'],'son gohan':['gohan'],'gohan':['son gohan']}[key]||[]);return [name,canonical(name),...extra].filter(Boolean).map(normalizeCharacterName);};
 const matches=(name,title)=>{const b=normalizeCharacterName(title);const keys=variants(name);return keys.some(a=>a===b||b===a+'dragonball'||b===a+'z'||b===a+'dbz'||b===a+'dbs'||b===a+'character'||b===a+'form'||b.startsWith(a+'dragonball')||(a.length>=7&&b.startsWith(a)&&/character|dragonball|wiki|saga|anime|manga|form/.test(b.slice(a.length))));};
 const resolveTitles=async(lang,batch)=>{
  const url=endpoint(lang)+'?action=query&format=json&origin=*&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=640&titles='+encodeURIComponent(batch.map(canonical).join('|'));
  const response=await fetch(url,{headers:{Accept:'application/json'}});if(!response.ok)throw Error('Wiki unavailable');
  for(const page of pages(await response.json()))if(page?.thumbnail?.source)for(const name of batch)if(!isCharacterForm(name)&&matches(name,page.title))storeArt(name,page.thumbnail.source);
 };
 const resolveSearch=async(lang,name)=>{
  if(isCharacterForm(name))return;
  const url=endpoint(lang)+'?action=query&format=json&origin=*&redirects=1&generator=search&gsrsearch='+encodeURIComponent(canonical(name))+'&gsrnamespace=0&gsrlimit=5&prop=pageimages&piprop=thumbnail&pithumbsize=640';
  const response=await fetch(url,{headers:{Accept:'application/json'}});if(!response.ok)return;
  for(const page of pages(await response.json()))if(page?.thumbnail?.source&&matches(name,page.title)){storeArt(name,page.thumbnail.source);return;}
 };
 const resolveCommonsImage=async name=>{try{const url='https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=12&gsrsearch='+encodeURIComponent(canonical(name)+' Dragon Ball')+'&prop=imageinfo&iiprop=url&iiurlwidth=800';const response=await fetch(url,{headers:{Accept:'application/json'}});if(!response.ok)return;if(isCharacterForm(name))return;const candidates=pages(await response.json()).filter(p=>p?.imageinfo?.[0]?.thumburl||p?.imageinfo?.[0]?.url).filter(p=>!/(logo|icon|symbol|banner|flag|cover|background|opening|ending|collage|group|poster)/i.test(p.title||''));const keys=variants(name),score=title=>{const f=normalizeCharacterName(String(title).replace(/^(File|Archivo):/i,'').replace(/\.(png|jpe?g|webp|gif)$/i,''));return keys.reduce((best,k)=>{const suffixes=['dragonball','dragonballz','dragonballsuper','dbz','dbs','z','gt','super','daima','character','anime','manga'];return Math.max(best,k&&(f===k||suffixes.some(suffix=>f===k+suffix))?1000+k.length:0);},0);};candidates.sort((a,b)=>score(b.title)-score(a.title));const page=candidates[0],info=page?.imageinfo?.[0],src=info?.thumburl||info?.url;if(page&&score(page.title)>=Math.min(5,normalizeCharacterName(name).length))storeArt(name,src);}catch{}};
 const resolveGalleryImage=async(lang,name)=>{
  if(isCharacterForm(name))return;
  try{
   const title=canonical(name),query=endpoint(lang)+'?action=query&format=json&origin=*&redirects=1&prop=images&imlimit=100&titles='+encodeURIComponent(title);
   const response=await fetch(query,{headers:{Accept:'application/json'}});if(!response.ok)return;
   const page=pages(await response.json()).find(p=>p?.images?.length);if(!page)return;
   const keys=variants(name),candidates=page.images.map(x=>x.title).filter(file=>!/(logo|icon|symbol|banner|flag|cover|background|opening|ending)/i.test(file));
   const score=file=>{const f=normalizeCharacterName(file);return keys.reduce((best,k)=>Math.max(best,k&&f.includes(k)?k.length:0),0);};
   const file=candidates.sort((x,y)=>score(y)-score(x))[0];if(!file||!score(file))return;
   const infoUrl=endpoint(lang)+'?action=query&format=json&origin=*&prop=imageinfo&iiprop=url&iiurlwidth=800&titles='+encodeURIComponent(file);
   const infoResponse=await fetch(infoUrl,{headers:{Accept:'application/json'}});if(!infoResponse.ok)return;
   const imagePage=pages(await infoResponse.json())[0],imageInfo=imagePage?.imageinfo?.[0],src=imageInfo?.thumburl||imageInfo?.url;
   if(src)storeArt(name,src,true);
  }catch{}
 };

 const resolveCategoryIndex=async(lang)=>{
  try{
   const category=lang==='es'?'Categoría:Imágenes por personajes':'Category:Images by character';
   const url=endpoint(lang)+'?action=query&format=json&origin=*&list=categorymembers&cmtype=subcat&cmlimit=500&cmtitle='+encodeURIComponent(category);
   const response=await fetch(url,{headers:{Accept:'application/json'}});if(!response.ok)return [];
   return (await response.json())?.query?.categorymembers?.map(x=>x.title)||[];
  }catch{return [];}
 };
 const resolveCategoryImage=async(lang,name,categories)=>{
  if(isCharacterForm(name))return;
  try{
   const keys=variants(name),categoryLabel=title=>normalizeCharacterName(String(title).replace(/^(Categoría|Category):/i,'').replace(/^(Imágenes de|Images of|Imágenes por|Images by)\s*/i,'')),exact=categories.find(title=>{const normalized=categoryLabel(title);return keys.some(k=>k===normalized||normalized===k+'dbz'||normalized===k+'dragonball');}),prefix=categories.find(title=>{const normalized=categoryLabel(title);return keys.some(k=>k.length>=6&&normalized.startsWith(k));}),category=exact||prefix;
   if(!category)return;
   const url=endpoint(lang)+'?action=query&format=json&origin=*&generator=categorymembers&gcmtitle='+encodeURIComponent(category)+'&gcmtype=file&gcmlimit=30&prop=imageinfo&iiprop=url&iiurlwidth=800';
   const response=await fetch(url,{headers:{Accept:'application/json'}});if(!response.ok)return;
   const candidates=pages(await response.json()).filter(p=>p?.imageinfo?.[0]?.thumburl||p?.imageinfo?.[0]?.url).filter(p=>!/(logo|icon|symbol|banner|flag|cover|background|opening|ending|collage|grupo)/i.test(p.title||''));
   const score=file=>{const f=normalizeCharacterName(file);return keys.reduce((best,k)=>Math.max(best,k&&f.includes(k)?k.length:0),0);};
   candidates.sort((x,y)=>score(y.title)-score(x.title));
   const selected=candidates[0],info=selected?.imageinfo?.[0],src=info?.thumburl||info?.url;
   if(src)storeArt(name,src);
  }catch{}
 };
 const resolveCharacterListArt=async()=>{
  try{
   const response=await fetch(endpoint('es')+'?action=parse&format=json&origin=*&page=Lista_de_personajes&prop=images',{headers:{Accept:'application/json'}});
   if(!response.ok)return;
   const files=(await response.json())?.parse?.images||[];
   const candidates=files.filter(file=>!/(logo|icon|symbol|banner|flag|cover|background|opening|ending|collage|grupo|equipo)/i.test(file));
   const matchesFile=(name,file)=>{
    const f=normalizeCharacterName(String(file).replace(/^(File|Archivo):/i,'').replace(/\.(png|jpe?g|webp|gif)$/i,''));
    return variants(name).some(k=>k===f||f===k+'dragonball'||f===k+'dragonballz'||f===k+'dbz'||f===k+'dbs'||f===k+'gt'||f===k+'super'||f===k+'daima'||f===k+'character'||f===k+'anime'||f===k+'manga'||f===k+'z');
   };
   const wanted=names.filter(name=>!isCharacterForm(name)&&!characterArt[normalizeCharacterName(name)]).map(name=>({name,file:candidates.find(file=>matchesFile(name,file))})).filter(x=>x.file);
   for(let i=0;i<wanted.length;i+=40){
    const batch=wanted.slice(i,i+40),titles=batch.map(x=>'File:'+x.file).join('|');
    const infoUrl=endpoint('es')+'?action=query&format=json&origin=*&prop=imageinfo&iiprop=url&iiurlwidth=800&titles='+encodeURIComponent(titles);
    const infoResponse=await fetch(infoUrl,{headers:{Accept:'application/json'}});if(!infoResponse.ok)continue;
    const pages=Object.values((await infoResponse.json())?.query?.pages||{});
    for(const entry of batch){const page=pages.find(p=>normalizeCharacterName(p.title?.replace(/^(File|Archivo):/i,''))===normalizeCharacterName(entry.file)),info=page?.imageinfo?.[0],src=info?.thumburl||info?.url;if(src)storeArt(entry.name,src);}
   }
   persist();
  }catch{}
 };
 const resolveDragonApi=async()=>{
  try{
   const api='https://dragonball-api.com/api/';
   const firstResponse=await fetch(api+'characters?page=1&limit=100',{headers:{Accept:'application/json'}});
   if(!firstResponse.ok)throw Error('Dragon Ball API unavailable');
   const firstPayload=await firstResponse.json();
   const totalPages=Math.max(1,Number(firstPayload?.meta?.totalPages)||1);
   const otherPages=await Promise.all(Array.from({length:Math.max(0,totalPages-1)},(_,i)=>fetch(api+'characters?page='+(i+2)+'&limit=100',{headers:{Accept:'application/json'}}).then(r=>r.ok?r.json():null).catch(()=>null)));
   const items=[...(Array.isArray(firstPayload?.items)?firstPayload.items:Array.isArray(firstPayload)?firstPayload:[]),...otherPages.flatMap(payload=>Array.isArray(payload?.items)?payload.items:Array.isArray(payload)?payload:[])];
   const aliases={
    'freezer':'frieza','frieza':'freezer','boo':'majin buu','majin buu':'boo',
    'krillin':'krilin','krilin':'krillin','tien':'tien shinhan','ten shinhan':'tien shinhan','tenshinhan':'tien shinhan',
    'bills':'beerus','beerus':'bills','androide 17':'android 17','androide 18':'android 18',
    'son goku':'goku','goku':'son goku','son gohan':'gohan','gohan':'son gohan',
    'mr. satan':'mr satan','mr satan':'mr. satan','vegetto':'vegito','vegito':'vegetto','daishinkan':'grand priest','sumo sacerdote':'grand priest','gran sacerdote':'grand priest',
    'majin boo':'majin buu','c-17':'android 17','c-18':'android 18'
   };
   const apiKey=value=>normalizeCharacterName(String(value||'').replace(/^(son|adult|future|kid)\s+/i,''));
   const loreByName=new Map();
   for(const item of items){
    if(!item?.name)continue;
    const key=apiKey(item.name);
    loreByName.set(key,item);
    if(item.image)storeArt(item.name,item.image);
   }
   for(const name of names){
    const raw=String(name||'').toLowerCase(),wanted=apiKey(name);
    const aliasName=aliases[raw]||aliases[normalizeCharacterName(name)]||canonical(name);
    const alias=apiKey(aliasName);
    const item=loreByName.get(wanted)||loreByName.get(alias)||(wanted==='daishinkan'?loreByName.get('thegrandpriest'):null);
    if(item){
     if(item.image)storeArt(name,item.image);
     characterLore[normalizeCharacterName(name)]={
      description:String(item.description||'').trim(),race:item.race||'',gender:item.gender||'',
      affiliation:item.affiliation||'',ki:item.ki||'',maxKi:item.maxKi||'',
      planet:item.originPlanet?.name||'',planetDescription:item.originPlanet?.description||''
     };
    }
   }
   try{localStorage.setItem(LORE_CACHE_KEY,JSON.stringify(characterLore));}catch{}
   persist();
   dragonApiLoaded=true;
   console.info('Dragon Ball API: retratos revisados',items.length,'personajes en',totalPages,'páginas');
  }catch(error){console.warn('No se pudieron cargar todos los datos de Dragon Ball API',error);}
 };
 (async()=>{
  // Load the full individual-character catalog first, then resolve missing portraits by exact character name.
  await resolveDragonApi();persist();
  
  for(const lang of ['es','en']){for(let i=0;i<names.length;i+=40){try{await resolveTitles(lang,names.slice(i,i+40));}catch{}persist();}persist();}
  await resolveCharacterListArt();persist();
  const divineNames=[DIVINE_AUTHORITIES.supreme,...DIVINE_AUTHORITIES.rulers,...UNIVERSES.flatMap(u=>[u.kaioshin,u.destroyer,u.angel])];
  for(const lang of ['es','en']){const missingDivine=divineNames.filter(name=>!characterArt[normalizeCharacterName(name)]);for(let i=0;i<missingDivine.length;i+=3)await Promise.all(missingDivine.slice(i,i+3).map(name=>resolveGalleryImage(lang,name)));persist();}
  let missing=names.filter(name=>!characterArt[normalizeCharacterName(name)]);
  for(const lang of ['es','en']){
   for(let i=0;i<missing.length;i+=8)await Promise.all(missing.slice(i,i+8).map(name=>resolveSearch(lang,name).catch(()=>{})));
   persist();missing=names.filter(name=>!characterArt[normalizeCharacterName(name)]);if(!missing.length)break;
  }
  let pending=names.filter(name=>!characterArt[normalizeCharacterName(name)]);
  persist();pending=names.filter(name=>!characterArt[normalizeCharacterName(name)]);
  const categories=await resolveCategoryIndex('es');
  for(let i=0;i<pending.length;i+=6){
   await Promise.all(pending.slice(i,i+6).map(async name=>{
    await resolveCategoryImage('es',name,categories);
    if(!characterArt[normalizeCharacterName(name)])await resolveCommonsImage(name);
    if(!characterArt[normalizeCharacterName(name)]&&divineNames.some(d=>normalizeCharacterName(d)===normalizeCharacterName(name)))await resolveGalleryImage('es',name);
   }));
   if(i%24===0){persist();}
  }
  // Último barrido individual: cubre personajes que no estaban en el índice de la wiki ni en el primer listado.
  let finalPending=names.filter(name=>!characterArt[normalizeCharacterName(name)]);
  for(let i=0;i<finalPending.length;i+=5){
   await Promise.all(finalPending.slice(i,i+5).map(name=>resolveCharacterPortrait(name).catch(()=>'')));
   persist();
   
  }
  persist();
  // Las imágenes quedan bajo demanda en la caché HTTP del navegador; no lanzar una descarga masiva en segundo plano.
  
 })();
}
async function cacheCharacterPortraits(){
 const urls=[...new Set(Object.values(characterArt).filter(url=>/^https:\/\//i.test(url)))];
 if(!urls.length||!('caches' in window)||!('fetch' in window))return;
 let cache;try{cache=await caches.open('galactic-career-images-v2');}catch{return;}
 let cursor=0,stored=0;
 const workers=Array.from({length:5},async()=>{
  while(cursor<urls.length){
   const url=urls[cursor++];
   try{
    if(await cache.match(url))continue;
    const response=await fetch(url,{mode:'no-cors',cache:'force-cache'});
    if(response.ok||response.type==='opaque'){await cache.put(url,response.clone());stored++;}
   }catch{}
  }
 });
 await Promise.all(workers);
 console.info('Dragon Ball: retratos de personajes guardados en caché',stored+'/'+urls.length);
}

function updateCodexPortraitCount(){
 const counter=document.querySelector('#codex-count');
 if(counter?.isConnected){const cards=[...document.querySelectorAll('[data-codex-player]')],ready=cards.filter(card=>!!characterArtUrl(card.dataset.codexPlayer)).length;counter.textContent=cards.length+' personajes · '+ready+' retratos';}
}
function loadCodexPortraits(names){
 if(codexPortraitObserver){codexPortraitObserver.disconnect();codexPortraitObserver=null;}
 const cards=[...document.querySelectorAll('[data-codex-player]')].filter(card=>!characterArtUrl(card.dataset.codexPlayer));
 const load=card=>resolveCharacterPortrait(card.dataset.codexPlayer).catch(()=> '').finally(updateCodexPortraitCount);
 if(typeof IntersectionObserver!=='undefined'){
  codexPortraitObserver=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{if(entry.isIntersecting){codexPortraitObserver.unobserve(entry.target);load(entry.target);}});
  },{rootMargin:'360px 0px'});
  cards.forEach(card=>codexPortraitObserver.observe(card));
 }else{
  let cursor=0;const workers=Array.from({length:3},async()=>{while(cursor<cards.length){const card=cards[cursor++];await load(card);}});
  Promise.all(workers);
 }
}
async function retryCharacterPortrait(name,img){
 if(!name||!img)return;
 const key=normalizeCharacterName(name),alias=CHARACTER_ALIASES[String(name||'').toLowerCase()];
 delete characterArt[key];if(alias)delete characterArt[normalizeCharacterName(alias)];
 try{localStorage.setItem(ART_CACHE_KEY,JSON.stringify(characterArt));}catch{}
 img.onerror=null;
 const src=await fetchCharacterPortrait(name).catch(()=> '');
 if(src&&src!==img.currentSrc&&src!==img.src){img.src=src;return;}
 const holder=img.parentElement;if(!holder)return;
 holder.classList.remove('wiki-portrait');holder.classList.add('portrait-pending');
 const initials=String(name||'?').split(' ').map(x=>x[0]).join('').slice(0,2);
 holder.innerHTML='<span>'+safe(initials)+'</span><small>RETRATO PENDIENTE</small>';
}
window.retryCharacterPortrait=retryCharacterPortrait;
function portraitHTML(p,large=false){
 const src=characterArtUrl(p.name);
 const initials=String(p.name||'?').split(' ').map(x=>x[0]).join('').slice(0,2);
 return `<div class="portrait ${large?'large':''} ${src?'wiki-portrait':'portrait-pending'}" data-player-name="${safe(p.name)}">${src?`<img src="${safe(src)}" alt="Retrato de ${safe(p.name)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="window.retryCharacterPortrait?.(this.parentElement.dataset.playerName,this)">`:`<span>${safe(initials)}</span><small>BUSCANDO RETRATO</small>`}</div>`;
}
function boot(){try{setTimeout(()=>{try{loadCharacterArt();}catch(error){console.warn('Retratos aplazados:',error);}},2500);getCareers().then(list=>{careers=list;renderHome();window.dispatchEvent(new Event('galactic-career-ready'));}).catch(err=>{console.error('GALACTIC CAREER: no se pudo abrir la base de datos',err);app.innerHTML='<div class="fatal">No se ha podido abrir el guardado local. Prueba en Chrome o Edge, desde una dirección http:// o https:// (no abriendo index.html directamente).</div>';});}catch(err){console.error('GALACTIC CAREER: error de arranque',err);app.innerHTML='<div class="fatal">Error al iniciar el juego. Comprueba que has extraído todos los archivos y recarga la página.</div>';}}
function renderHome(){active=null;tab='home';app.innerHTML=`<div class="landing"><div class="landing-grid"></div><header class="brand"><div class="brand-emblem">GC</div><div><div class="brand-name">DRAGON BALL <b>GALACTIC CAREER</b></div><div class="brand-tag">THE MULTIVERSE FOOTBALL EXPERIENCE</div></div><span class="build-tag">CAREER MODE</span></header><main class="hero"><div class="eyebrow">A NEW ERA OF MULTIVERSAL FOOTBALL</div><h1>YOUR CLUB.<br><span>YOUR UNIVERSE.</span></h1><p>Construye una dinastía, descubre nuevas estrellas y conquista el fútbol de los doce universos.</p><div class="hero-actions"><button class="btn primary" id="new-career">＋ NUEVA CARRERA</button><button class="btn ghost" id="import-home">⇧ IMPORTAR PARTIDA</button></div><div class="hero-stats"><div><b>12</b><span>UNIVERSOS</span></div><div><b>${UNIVERSES.reduce((n,u)=>n+generateUniverseClubs(u.id).length,0)}</b><span>CLUBES</span></div><div><b>2</b><span>DIVISIONES</span></div><div><b>∞</b><span>HISTORIAS</span></div></div></main><aside class="saved-panel"><div class="panel-heading"><div><div class="eyebrow">TU MULTIVERSO</div><h2>Mis carreras</h2></div><span class="count">${careers.length} GUARDADAS</span></div>${careers.length?careers.map(c=>`<div class="career-row"><div class="club-crest">${safe(c.club?.short||'GC')}</div><div class="career-info"><b>${safe(c.name||c.club?.name)}</b><span>${safe(c.club?.name)} · Temporada ${c.season||1} · ${safe(c.universeName||'Universo 7')}</span><small>Guardada: ${dateFmt(c.updatedAt||c.createdAt)}</small></div><button class="btn small" data-load="${c.id}">CONTINUAR</button><button class="icon-btn danger" data-delete="${c.id}" title="Eliminar">✕</button></div>`).join(''):'<div class="empty-saves"><span>◈</span><b>Aún no hay carreras guardadas</b><small>Tu próxima leyenda empieza aquí.</small></div>'}</aside><footer class="landing-footer">FAN-MADE CONCEPT · NO OFICIAL · PROGRESO GUARDADO EN ESTE DISPOSITIVO</footer></div>`;
$('#new-career').onclick=()=>wizard();$('#import-home').onclick=()=>$('#import-file').click();document.querySelectorAll('[data-load]').forEach(b=>b.onclick=()=>loadCareer(b.dataset.load));document.querySelectorAll('[data-delete]').forEach(b=>b.onclick=async()=>{if(confirm('¿Eliminar esta carrera? Esta acción no se puede deshacer.')){await deleteCareer(b.dataset.delete);careers=await getCareers();renderHome();}});}
function wizard(){let step=0,state={universe:'U7',planet:'Tierra',managerType:'create',managerName:'',managerRace:'Saiyan',managerAge:28,clubMode:'existing',difficulty:{sport:55,economy:50,market:50,injuries:45,development:55,ai:55},club:null};
const steps=['UNIVERSO','ENTRENADOR','CLUB','DIFICULTAD'];
function draw(){app.innerHTML=`<div class="wizard-shell"><header class="wizard-top"><button class="text-btn" id="back-home">← VOLVER</button><div class="brand-mini">GC <b>GALACTIC CAREER</b></div><span class="step-label">PASO ${step+1} / 4</span></header><div class="wizard-progress">${steps.map((s,i)=>`<i class="${i<=step?'on':''}"></i>`).join('')}</div><main class="wizard-content"><div class="eyebrow">CREATE YOUR LEGACY</div><h1>${['Elige tu universo','Elige a tu entrenador','Encuentra tu club','Define tus reglas'][step]}</h1><p class="muted">${['Doce universos. 16 clubes por liga. 288 personajes por universo.','Crea tu propio técnico o dirige con una leyenda.','Escoge un club canon de tu universo. No se crean equipos de relleno.','Ajusta la experiencia a tu manera.'][step]}</p><div id="step-content"></div><div class="wizard-actions"><button class="btn ghost" id="prev" ${step===0?'disabled':''}>ANTERIOR</button><button class="btn primary" id="next">${step===3?'CREAR CARRERA':'CONTINUAR →'}</button></div></main></div>`;
$('#back-home').onclick=renderHome;$('#prev').onclick=()=>{step=Math.max(0,step-1);draw();};$('#next').onclick=next;const pane=$('#step-content');
if(step===0){pane.innerHTML=`<div class="universe-grid">${UNIVERSES.map(u=>`<button class="universe-card ${state.universe===u.id?'selected':''}" data-u="${u.id}" style="--accent:${u.accent}"><span class="universe-orb"><i></i></span><b>${u.name}</b><small>${u.destroyer} · ${u.mood}</small></button>`).join('')}</div><div class="selected-universe"><span class="orb-large" style="--accent:${UNIVERSES.find(u=>u.id===state.universe).accent}"></span><div><b>${UNIVERSES.find(u=>u.id===state.universe).name}</b><p>${UNIVERSES.find(u=>u.id===state.universe).mood}. 2 divisiones de 8 equipos · 16 clubes con personajes de Dragon Ball.</p></div></div>`;pane.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{state.universe=b.dataset.u;state.planet=PLANETS.find(p=>p.universeId===state.universe)?.name||'Tierra';state.club=null;draw();});}
if(step===1){pane.innerHTML=`<div class="choice-row"><button class="choice ${state.managerType==='create'?'selected':''}" data-type="create"><b>CREAR ENTRENADOR</b><small>Diseña tu propia identidad</small></button><button class="choice ${state.managerType==='character'?'selected':''}" data-type="character"><b>PERSONAJE DRAGON BALL</b><small>Elige una leyenda</small></button></div><div class="form-grid"><label>Nombre del entrenador<input id="manager-name" value="${safe(state.managerName)}" placeholder="Ej. Kaizen" /></label>${state.managerType==='create'?`<label>Raza<select id="manager-race">${RACES.map(r=>`<option ${r===state.managerRace?'selected':''}>${r}</option>`).join('')}</select></label><label>Edad<input id="manager-age" type="number" min="16" max="100" value="${state.managerAge}" /></label><label>Estilo<select id="manager-style"><option>Equilibrado</option><option>Ofensivo</option><option>Defensivo</option><option>Posesión</option><option>Contraataque</option></select></label>`:`<label>Personaje<select id="manager-character">${CHARACTERS.filter(n=>!UNIVERSES.some(u=>[u.kaioshin,u.destroyer,u.angel].includes(n))&&!['Grand Priest','Zeno','Zeno del Futuro'].includes(n)).map(n=>`<option>${n}</option>`).join('')}</select></label>`}</div>`;pane.querySelectorAll('[data-type]').forEach(b=>b.onclick=()=>{state.managerType=b.dataset.type;draw();});}
if(step===2){
 const u=UNIVERSES.find(x=>x.id===state.universe),clubs=generateUniverseClubs(state.universe);
 const divisions=[1,2];
 pane.innerHTML=`<div class="divine-summary"><span class="eyebrow">${u.name} · LIGA UNIVERSAL</span><h3>Elige tu club</h3><p>16 clubes en dos divisiones de ocho. Los nombres de los clubes son propios del modo carrera y sus 18 jugadores son personajes existentes de Dragon Ball.</p></div>
 <div class="club-picker">
 <div class="club-picker-hero"><div><span class="eyebrow">${u.name.toUpperCase()} · GALACTIC LEAGUE</span><h3>Elige tu próximo proyecto</h3><p>16 clubes · 8 por división · 18 personajes canon por plantilla</p></div><div class="club-picker-total"><b>16</b><small>CLUBES</small></div></div>
 <div class="picker-filter"><span>EXPLORAR CLUBES <b class="team-count">16 EQUIPOS</b></span><select id="division-filter"><option value="1">Primera división · 8 clubes</option><option value="2">Segunda división · 8 clubes</option></select><input id="club-search" type="search" placeholder="Buscar club o planeta..." autocomplete="off"/><select id="club-sort"><option value="rating">Mayor reputación</option><option value="name">Nombre A–Z</option><option value="planet">Planeta</option></select></div>
 <div class="club-grid" id="club-grid">${clubs.filter(c=>c.division===1).map(c=>clubCard(c)).join('')}</div>
 <div class="selected-club-banner" id="selected-club-banner"><b>NINGÚN CLUB SELECCIONADO</b><span>Selecciona un equipo para continuar</span><small>Tu elección se guardará en tu carrera.</small></div></div>`;
 const refreshClubGrid=()=>{const division=+($('#division-filter')?.value||1),query=($('#club-search')?.value||'').trim().toLowerCase(),sort=$('#club-sort')?.value||'rating';let found=clubs.filter(c=>c.division===division&&(!query||(c.name+' '+c.planet+' '+c.players.join(' ')).toLowerCase().includes(query)));found.sort((a,b)=>sort==='name'?a.name.localeCompare(b.name,'es'):sort==='planet'?a.planet.localeCompare(b.planet,'es'):b.reputation-a.reputation);$('#club-grid').innerHTML=found.length?found.map(c=>clubCard(c)).join(''):'<div class="note-card club-empty">No hay clubes que coincidan con esta búsqueda.</div>';wireClubs();};
 $('#division-filter').onchange=()=>{state.club=null;const banner=$('#selected-club-banner');if(banner)banner.innerHTML='<b>NINGÚN CLUB SELECCIONADO</b><span>Selecciona un equipo para continuar</span><small>Tu elección se guardará en tu carrera.</small>';$('#next').disabled=true;refreshClubGrid();};
 $('#club-search').oninput=refreshClubGrid;$('#club-sort').onchange=refreshClubGrid;wireClubs();
}
if(step===2){const nextButton=$('#next');if(nextButton)nextButton.disabled=(state.clubMode==='existing'&&!state.club);}
 if(step===3){pane.innerHTML=`<div class="difficulty-grid">${[['sport','Dificultad deportiva','Rivales y resultados'],['economy','Economía','Ingresos y gastos'],['market','Mercado','Precios y negociaciones'],['injuries','Lesiones','Frecuencia y gravedad'],['development','Desarrollo','Evolución de jugadores'],['ai','IA de clubes','Decisiones de equipos rivales']].map(([k,t,d])=>`<label class="range-card"><span><b>${t}</b><small>${d}</small></span><output id="out-${k}">${state.difficulty[k]}</output><input data-diff="${k}" type="range" min="0" max="100" value="${state.difficulty[k]}" /></label>`).join('')}</div><div class="note-card">Las opciones se podrán modificar desde una nueva carrera. La simulación usará estos valores como multiplicadores, no como garantías de resultados.</div>`;pane.querySelectorAll('[data-diff]').forEach(inp=>inp.oninput=()=>{state.difficulty[inp.dataset.diff]=+inp.value;$('#out-'+inp.dataset.diff).textContent=inp.value;});}}
function clubCard(c){return `<button type="button" class="club-option ${state.club?.id===c.id?'selected':''}" data-club="${safe(c.id)}" aria-pressed="${state.club?.id===c.id?'true':'false'}" style="--club-hue:${(c.reputation*7)%360}"><span class="club-crest"><i>${safe(c.name.split(' ').map(x=>x[0]).slice(0,3).join(''))}</i></span><span class="club-option-info"><b>${safe(c.name)}</b><small>${safe(c.planet)} · División ${c.division}</small><em>18 PERSONAJES · PLANTILLA CANON</em></span><strong class="club-reputation">${c.reputation}<small>OVR CLUB</small></strong></button>`;}
function wireClubs(){
 const grid=$('#club-grid');
 if(!grid)return;
 const division=+($('#division-filter')?.value||1);
 const clubs=generateUniverseClubs(state.universe);
 grid.querySelectorAll('button[data-club]').forEach(button=>{
  button.type='button';
  button.disabled=false;
  button.style.pointerEvents='auto';
  button.setAttribute('aria-pressed',String(state.club?.id)===String(button.dataset.club)?'true':'false');
  button.classList.toggle('selected',String(state.club?.id)===String(button.dataset.club));
  // Listener directo en cada tarjeta: no depende de bubbling ni de delegación.
  button.addEventListener('click',function selectClub(event){
   event.preventDefault();
   event.stopPropagation();
   const club=clubs.find(c=>String(c.id)===String(button.dataset.club)
     && c.division===division);
   if(!club){
    toast('No se ha podido identificar este equipo. Recarga la página y vuelve a probar.');
    return;
   }
   state.club=club;state.planet=club.planet;
   grid.querySelectorAll('button[data-club]').forEach(card=>{
    const selected=String(card.dataset.club)===String(club.id);
    card.classList.toggle('selected',selected);
    card.setAttribute('aria-pressed',selected?'true':'false');
   });
   const banner=$('#selected-club-banner');
   if(banner)banner.innerHTML=`<b>✓ CLUB SELECCIONADO</b><span>${safe(club.name)}</span><small>${safe(club.planet)} · División ${club.division} · Reputación ${club.reputation}</small>`;
   const nextButton=$('#next');
   if(nextButton)nextButton.disabled=false;
   toast(`✓ ${club.name} seleccionado`);
  },{once:true});
 });
}
function next(){if(step===1){if(state.managerType==='create'){state.managerName=$('#manager-name').value.trim();if(!state.managerName){toast('Escribe el nombre del entrenador.');return;}state.managerRace=$('#manager-race').value;state.managerAge=+$('#manager-age').value;}else{state.managerName=$('#manager-character').value;state.managerRace='Saiyan';}}
if(step===2){if(!state.club){toast('Este universo/división no tiene un club canon seleccionado. Elige otro universo o división.');return;}}
if(step<3){step++;draw();return;}createCareer(state);}
draw();}
function createCareer(s){const u=UNIVERSES.find(x=>x.id===s.universe);const club=s.club;const roster=makeRoster(club,s.managerName);const career={id:'career-'+Date.now(),name:`${club.name} · ${s.managerName}`,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),universeId:u.id,universeName:u.name,season:1,leagueVersion:16,rosterVersion:4,day:1,date:'2026-07-01',manager:{name:s.managerName,type:s.managerType,race:s.managerRace,age:s.managerAge||30,style:'Equilibrado',reputation:50},club:{...club,short:club.name.split(' ').map(x=>x[0]).slice(0,3).join('').toUpperCase()},roster,budget:club.budget||7000000,income:0,expenses:0,wageBudget:500000,leaguePoints:0,played:0,wins:0,draws:0,losses:0,goalsFor:0,goalsAgainst:0,formation:'4-3-3',tactic:'Posesión',defence:'Bloque medio',calendar:[],news:[{date:'2026-07-01',title:`${s.managerName} toma las riendas`,body:`${club.name} inicia una nueva etapa en ${u.name}.`,type:'club'}],transfers:[],difficulty:s.difficulty,competitions:[],league:{universeId:u.id,divisions:2,clubDivision:club.division,teamsPerDivision:8,clubsPerUniverse:16,squadSize:18,divisionOverrides:{}},interuniversalCup:{name:'Copa Interuniversal',status:'Pendiente',season:1,participants:[]},training:{focus:'Equilibrado',load:55},stadiumLevel:1};active=career;generateSchedule();career.starterIds=roster.slice(0,11).map(p=>p.id);career.league.teamsPerDivision=8;career.league.clubsPerUniverse=16;career.league.squadSize=18;putCareer(career).then(()=>{careers.push(career);renderGame();toast('Carrera creada. ¡Empieza tu legado!');});}
function migrateCareerLeague(career){
 if(career.leagueVersion>=16&&(career.roster||[]).length>=18&&(career.calendar||[]).length===14&&career.league?.clubsPerUniverse===16)return false;
 const clubs=generateUniverseClubs(career.universeId),freshClub=clubs.find(c=>c.id===career.club?.id)||clubs.find(c=>c.name===career.club?.name);
 if(!freshClub)return false;
 const oldRoster=Array.isArray(career.roster)?career.roster:[],oldStarters=new Set((career.starterIds||oldRoster.slice(0,11).map(p=>p.id)).map(id=>oldRoster.find(p=>p.id===id)?.name).filter(Boolean).map(normalizeCharacterName));
 const oldByName=new Map(oldRoster.map(p=>[normalizeCharacterName(p.name),p]));
 const freshRoster=makeRoster(freshClub,career.manager?.name||'Entrenador');
 career.roster=freshRoster.map(fresh=>{const old=oldByName.get(normalizeCharacterName(fresh.name));return old?{...fresh,...old,name:fresh.name,position:fresh.position,origin:'Personaje canon',isCanonCharacter:true}:fresh;});
 career.club={...freshClub,...career.club,players:freshClub.players.slice()};
 career.starterIds=career.roster.filter(p=>oldStarters.has(normalizeCharacterName(p.name))).slice(0,11).map(p=>p.id);
 for(const p of career.roster){if(career.starterIds.length>=11)break;if(!career.starterIds.includes(p.id))career.starterIds.push(p.id);}
 const previousCalendar=Array.isArray(career.calendar)?career.calendar:[],rivals=clubs.filter(c=>c.division===career.club.division&&c.id!==career.club.id),start=new Date(career.date||'2026-07-01');
 career.calendar=Array.from({length:14},(_,i)=>{const d=new Date(start);d.setDate(d.getDate()+(i+1)*4);const rival=rivals[i%rivals.length],old=previousCalendar.find(m=>m.round===i+1&&m.played);const fixture={round:i+1,date:old?.date||localDateKey(d),type:'match',opponent:rival?.name||'Rival del universo',opponentId:rival?.id,played:false,home:i<7,leg:i<7?1:2};if(old){fixture.opponent=old.opponent;fixture.result=old.result;fixture.played=true;fixture.home=old.home??(i<7);}return fixture;});
 career.league={...(career.league||{}),universeId:career.universeId,divisions:2,clubDivision:career.club.division,teamsPerDivision:8,clubsPerUniverse:16,squadSize:18};
 career.news=Array.isArray(career.news)?career.news:[];
 if(!career.leagueVersion||career.leagueVersion<16){career.news.push({date:career.date,title:'La liga crece a 16 clubes',body:'Tu universo cuenta ahora con dos divisiones de ocho equipos, 14 jornadas y 18 personajes por plantilla. Se han conservado las estadísticas, titulares y resultados guardados.',type:'competition'});career.leagueVersion=16;}
 return true;
}
function migrateCareerRoster(career){
 // Versión 7: reconstrucción de plantillas sin evoluciones. No se conserva ningún jugador,
 // estadística individual, titularidad ni historial de plantillas anteriores.
 if(career.rosterVersion>=7&&(career.roster||[]).length===18&&(career.roster||[]).every(p=>p.isCanonCharacter&&p.position===playerPosition(p.name))&&!(career.formerPlayers||[]).length)return false;
 const clubs=generateUniverseClubs(career.universeId);
 const freshClub=clubs.find(c=>c.id===career.club?.id)||clubs.find(c=>c.name===career.club?.name);
 if(!freshClub)return false;
 const freshRoster=makeRoster(freshClub,career.manager?.name||'Entrenador');
 career.roster=freshRoster;
 career.club={...freshClub,...career.club,players:freshClub.players.slice()};
 career.starterIds=freshRoster.slice(0,11).map(player=>player.id);
 career.formerPlayers=[];
 career.rosterVersion=7;
 career.ratingVersion=12;
 career.news=Array.isArray(career.news)?career.news:[];
 career.news.push({date:career.date,title:'Reconstrucción integral de personajes',body:'Se ha creado una plantilla nueva sin transformaciones desde el catálogo actual. Se han retirado los jugadores, estadísticas individuales, titulares e historiales de plantilla anteriores; se conserva el progreso general de la carrera.',type:'club'});
 return true;
}
async function loadCareer(id){active=careers.find(c=>c.id===id)||null;if(!active){careers=await getCareers();active=careers.find(c=>c.id===id)||null;}if(active){
 const migrated=migrateCareerLeague(active),rosterMigrated=migrateCareerRoster(active);
 const canonicalPlayer=name=>['sumo sacerdote','gran sacerdote','grand priest'].includes(String(name||'').toLowerCase())?'Daishinkan':name;
 const seenPlayers=new Set();active.roster=(active.roster||[]).filter(p=>{p.name=canonicalPlayer(p.name);const key=normalizeCharacterName(p.name);if(seenPlayers.has(key))return false;seenPlayers.add(key);return true;});
 const starterSet=new Set(active.roster.map(p=>p.id));active.starterIds=(active.starterIds||[]).filter(id=>starterSet.has(id));
 if(!Array.isArray(active.starterIds))active.starterIds=(active.roster||[]).slice(0,11).map(p=>p.id);
 const ratingNeedsUpdate=active.ratingVersion!==13;
 if(ratingNeedsUpdate){(active.roster||[]).forEach((p,i)=>{const seed=[...String(p.name)].reduce((a,ch)=>a+ch.charCodeAt(0),i+11),generated=makePlayer(p.name,seed,i);for(const key of ['rating','tier','value','position','potential','pace','shooting','passing','dribbling','defending','physical','stamina','ki'])p[key]=generated[key];p.transformations=[];});active.ratingVersion=13;}else{(active.roster||[]).forEach(p=>p.tier=ratingTier(p.rating));}
 if(migrated||rosterMigrated||ratingNeedsUpdate)await putCareer(active);
 renderGame();}}

function navGroups(){return [{label:'MENÚ DE CARRERA',items:[['home','⌂','Inicio'],['club','⬡','Mi club'],['squad','♙','Plantilla'],['tactics','⚒','Tácticas'],['transfers','⇄','Traspasos'],['market','▣','Mercado'],['competitions','♜','Competición'],['finance','▤','Oficina'],['settings','⚙','Configuración']]}];}
function navItems(){return navGroups().flatMap(g=>g.items);}
function renderCareerNav(){return navGroups().map(group=>'<div class="nav-group"><small class="nav-group-label">'+group.label+'</small><div class="nav-group-items">'+group.items.map(([id,ico,label])=>'<button class="nav-item '+(tab===id?'active':'')+'" data-tab="'+id+'" title="'+label+'"><span>'+ico+'</span><small>'+label+'</small></button>').join('')+'</div></div>').join('');}
function renderGame(){if(!active)return renderHome();const topTabs=[['home','Inicio'],['squad','Plantilla'],['transfers','Traspasos'],['tactics','Tácticas'],['calendar','Calendario'],['finance','Oficina']];app.innerHTML=`<div class="game-shell"><main class="game-main"><header class="topbar"><div class="topbar-brand"><div class="brand-emblem">${safe(active.club.short||'龍')}</div><div><b>${safe(active.club.name)}</b><small>SUEÑA. ENTRENA. COMPITE.</small></div></div><nav class="top-career-nav" aria-label="Navegación principal">${topTabs.map(([id,label])=>'<button class="top-tab '+(tab===id?'active':'')+'" data-top-tab="'+id+'">'+label+'</button>').join('')}</nav><div class="topbar-meta"><div><small>TEMPORADA ${active.season}</small><b>${new Date(active.date).getFullYear()}/${String(new Date(active.date).getFullYear()+1).slice(-2)}</b></div><div class="top-budget"><small>PRESUPUESTO</small><b>◉ ${money(active.budget)}</b></div><button class="icon-btn" id="quick-save" title="Guardar carrera">▣</button><button class="icon-btn" id="to-home" title="Volver al menú">↩</button></div></header><nav class="career-nav" aria-label="Navegación de carrera">${renderCareerNav()}</nav><section class="view" id="view"></section></main><footer class="controller-footer"><span>ⓧ <small>SELECCIONAR</small></span><span>◯ <small>ATRÁS</small></span><span>ⓘ <small>TUTORIALES</small></span></footer></div>`;
app.querySelectorAll('[data-tab],[data-top-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab||b.dataset.topTab;renderGame();});$('#to-home').onclick=async()=>{await putCareer(active);careers=await getCareers();renderHome();};$('#quick-save').onclick=()=>{putCareer(active).then(()=>toast('Partida guardada.'));};renderView();}function startInteruniversalCup(){
 const universeIds=UNIVERSES.map(u=>u.id);
 const representatives=universeIds.map(uid=>{
  const clubs=(uid===active.universeId?careerLeagueClubs():generateUniverseClubs(uid)).filter(c=>c.division===1);
  const chosen=uid===active.universeId&&active.club.division===1?active.club:clubs[0];
  if(!chosen)return null;
  return {universeId:uid,universeName:UNIVERSES.find(u=>u.id===uid)?.name||uid,club:chosen.name,planet:chosen.planet,power:Math.round((chosen.reputation||65)*.55+(chosen.players?.length||18)*2.5)};
 }).filter(Boolean);
 if(representatives.length!==12){toast('No se han podido preparar los 12 representantes universales.');return;}
 const rand=seeded((active.season*7919)+(active.played*131)+representatives.reduce((a,t)=>a+t.power,0));
 const groups=[{name:'A',teams:representatives.slice(0,4)},{name:'B',teams:representatives.slice(4,8)},{name:'C',teams:representatives.slice(8,12)}];
 const fixtures=[];
 for(const group of groups){
  group.table=group.teams.map(t=>({club:t.club,universe:t.universeName,planet:t.planet,pj:0,w:0,d:0,l:0,gf:0,gc:0,pts:0}));
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
   const home=group.teams[i],away=group.teams[j],hg=Math.max(0,Math.round(rand()*3+(home.power-away.power)/28)),ag=Math.max(0,Math.round(rand()*3+(away.power-home.power)/28));
   const fixtureDate=new Date(active.date);fixtureDate.setDate(fixtureDate.getDate()+(fixtures.length%3+1)*4);fixtures.push({round:'Fase de grupos',stage:'Grupo '+group.name,date:localDateKey(fixtureDate),home:home.club,away:away.club,score:hg+'-'+ag});
   const h=group.table[i],a=group.table[j];h.pj++;a.pj++;h.gf+=hg;h.gc+=ag;a.gf+=ag;a.gc+=hg;
   if(hg>ag){h.w++;h.pts+=3;a.l++;}else if(ag>hg){a.w++;a.pts+=3;h.l++;}else{h.d++;a.d++;h.pts++;a.pts++;}
  }
  group.table.sort((a,b)=>b.pts-a.pts||(b.gf-b.gc)-(a.gf-a.gc)||b.gf-a.gf);
 }
 const qualified=groups.flatMap(g=>g.table.slice(0,2).map((t,i)=>({...t,group:g.name,groupRank:i+1})));
 const thirds=groups.flatMap(g=>g.table.slice(2,3).map(t=>({...t,group:g.name,groupRank:3}))).sort((a,b)=>b.pts-a.pts||(b.gf-b.gc)-(a.gf-a.gc)||b.gf-a.gf);
 qualified.push(...thirds.slice(0,2));
 qualified.sort((a,b)=>a.groupRank-b.groupRank||b.pts-a.pts||(b.gf-b.gc)-(a.gf-a.gc));
 const winnerOf=(a,b,round,stage)=>{
  const hg=Math.max(0,Math.round(rand()*3+(a.power-b.power)/25)),ag=Math.max(0,Math.round(rand()*3+(b.power-a.power)/25));
  const winner=hg===ag?(rand()>.5?a:b):(hg>ag?a:b);
  const loser=winner===a?b:a;
  const fixtureDate=new Date(active.date);fixtureDate.setDate(fixtureDate.getDate()+28+(fixtures.length-12)*7);const match={round,stage,date:localDateKey(fixtureDate),home:a.club,away:b.club,score:hg+'-'+ag,winner:winner.club,loser:loser.club};
  fixtures.push(match);return {winner,loser,match};
 };
 const quarterFinals=[];
 for(let i=0;i<qualified.length;i+=2){const a=representatives.find(t=>t.club===qualified[i].club),b=representatives.find(t=>t.club===qualified[i+1].club);if(a&&b)quarterFinals.push(winnerOf(a,b,'Cuartos de final','Eliminatoria'));}
 const semi1=winnerOf(quarterFinals[0].winner,quarterFinals[3].winner,'Semifinal','Eliminatoria');
 const semi2=winnerOf(quarterFinals[1].winner,quarterFinals[2].winner,'Semifinal','Eliminatoria');
 const final=winnerOf(semi1.winner,semi2.winner,'Final','Gran final');
 const ranking=[final.winner,final.loser,semi1.loser,semi2.loser,...quarterFinals.map(q=>q.loser)].map((t,i)=>({club:t.club,planet:t.planet,universe:t.universeName,position:i+1,pj:0,w:i===0?1:0,d:0,l:i===0?0:1,gf:0,gc:0,pts:i===0?3:i===1?1:0}));
 active.interuniversalCup={name:'Copa Interuniversal',status:'Finalizada',season:active.season,participants:representatives,groups,results:fixtures,ranking,winner:final.winner.club,winnerUniverse:final.winner.universeName,playedAt:active.date};
 active.news.push({date:active.date,title:final.winner.club+' conquista la Copa Interuniversal',body:final.winner.universeName+' se proclama campeón entre los 12 universos.',type:'competition'});if(final.winner.club===active.club.name)awardTournamentPrize(10000000,'Premio de campeón · Copa Interuniversal','Tu club conquista el torneo de los doce universos.');else if(final.loser.club===active.club.name)awardTournamentPrize(5000000,'Premio de finalista · Copa Interuniversal','Tu club alcanza la final multiversal.');
 save();toast('🏆 Copa Interuniversal: campeón '+final.winner.club);
}
function interuniversalPreview(){
 const ids=UNIVERSES.map(u=>u.id);
 return ids.map(uid=>{const clubs=uid===active.universeId?careerLeagueClubs():generateUniverseClubs(uid),club=uid===active.universeId&&active.club.division===1?active.club:clubs.find(c=>c.division===1);return club?{club:club.name,universeName:UNIVERSES.find(u=>u.id===uid)?.name||uid,power:club.reputation}:null;}).filter(Boolean);
}
function careerLeagueClubs(){const overrides=active?.league?.divisionOverrides||{};return generateUniverseClubs(active.universeId).map(c=>({...c,division:overrides[c.id]||c.division}));}
function buildLeagueTable(division=active.club.division){
 const clubs=careerLeagueClubs().filter(x=>x.division===division);
 if(division===active.club.division&&!clubs.some(x=>x.id===active.club.id))clubs.push(active.club);
 const rows=clubs.map(c=>({clubId:c.id,club:c.name,planet:c.planet||'',reputation:c.reputation||60,pj:0,w:0,d:0,l:0,gf:0,gc:0,pts:0}));
 const byName=new Map(rows.map(x=>[x.club,x]));
 const apply=(home,away,score)=>{
  const a=byName.get(home),b=byName.get(away);if(!a||!b)return;
  const [hg,ag]=String(score).split('-').map(Number);if(!Number.isFinite(hg)||!Number.isFinite(ag))return;
  a.pj++;b.pj++;a.gf+=hg;a.gc+=ag;b.gf+=ag;b.gc+=hg;
  if(hg>ag){a.w++;a.pts+=3;b.l++;}else if(hg<ag){b.w++;b.pts+=3;a.l++;}else{a.d++;b.d++;a.pts++;b.pts++;}
 };
 const ai=rows.filter(x=>x.clubId!==active.club.id);
 for(let round=1;round<=Math.min(14,Math.max(0,active.played||0));round++){
  const pool=ai.slice();if(pool.length%2)pool.push(null);
  if(pool.length>=2){for(let turn=0;turn<((round-1)%7);turn++){const last=pool.pop();pool.splice(1,0,last);}
   for(let i=0;i<pool.length/2;i++){const a=pool[i],b=pool[pool.length-1-i];if(!a||!b)continue;const rng=seeded(round*991+String(a.clubId).length*67+String(b.clubId).length*131+a.reputation*17+b.reputation*29);const ag=Math.max(0,Math.round(rng()*3+(a.reputation-b.reputation)/42)),bg=Math.max(0,Math.round(rng()*3+(b.reputation-a.reputation)/42));if(round>7)apply(b.club,a.club,bg+'-'+ag);else apply(a.club,b.club,ag+'-'+bg);}
  }
 }
 (active.calendar||[]).filter(m=>m.played&&m.result).forEach(m=>m.home===false?apply(m.opponent,active.club.name,m.result):apply(active.club.name,m.opponent,m.result));
 return rows.sort((a,b)=>b.pts-a.pts||(b.gf-b.gc)-(a.gf-a.gc)||b.gf-a.gf||b.reputation-a.reputation);
}
function awardTournamentPrize(amount,title,detail){active.budget=(active.budget||0)+amount;active.income=(active.income||0)+amount;active.news.push({date:active.date,title,body:detail+' Premio ingresado: '+money(amount)+'.',type:'competition'});}
function simulateTournamentMatch(a,b,rng,round){
 const ga=Math.max(0,Math.round(rng()*3+((a.power||60)-(b.power||60))/35)),gb=Math.max(0,Math.round(rng()*3+((b.power||60)-(a.power||60))/35));
 const winner=ga===gb?(rng()>.5?a:b):(ga>gb?a:b);
 return {round,home:a.club,away:b.club,score:ga+'-'+gb,winner:winner.club,loser:winner.club===a.club?b.club:a.club};
}
function startUniverseCup(){
 const participants=careerLeagueClubs().map(c=>({club:c.name,planet:c.planet,power:c.reputation}));
 if(!participants.some(x=>x.club===active.club.name))participants.push({club:active.club.name,planet:active.club.planet,power:active.club.reputation});
 let pool=participants.slice(),rng=seeded(active.season*7717+active.played*101+participants.length*37),results=[],roundNo=1,eliminated=[];
 while(pool.length>1){
  const next=[];for(let i=0;i<pool.length;i+=2){if(!pool[i+1]){next.push(pool[i]);continue;}const match=simulateTournamentMatch(pool[i],pool[i+1],rng,'Ronda '+roundNo);const matchDate=new Date(active.date);matchDate.setDate(matchDate.getDate()+roundNo*7);match.date=localDateKey(matchDate);results.push(match);const winner=pool[i].club===match.winner?pool[i]:pool[i+1],loser=pool[i].club===match.loser?pool[i]:pool[i+1];eliminated.push(loser);next.push(winner);}pool=next;roundNo++;
 }
 const ranking=[pool[0],...eliminated.reverse()].map((t,i)=>({club:t.club,planet:t.planet,clubId:t.club===active.club.name?active.club.id:t.club,pj:0,w:i===0?1:0,d:0,l:i===0?0:1,gf:0,gc:0,pts:i===0?3:0}));
 active.tournaments=active.tournaments||{};active.tournaments.universeCup={name:'Copa del Universo',status:'Finalizada',participants,results,ranking,winner:pool[0]?.club||'Sin campeón',season:active.season};
 active.news.push({date:active.date,title:active.tournaments.universeCup.winner+' conquista la Copa del Universo',body:'La copa de '+active.universeName+' ya tiene campeón.',type:'competition'});if(active.tournaments.universeCup.winner===active.club.name)awardTournamentPrize(3000000,'Premio de campeón · Copa del Universo','Tu club conquista la Copa del Universo.');else if(ranking[1]?.club===active.club.name)awardTournamentPrize(1500000,'Premio de subcampeón · Copa del Universo','Tu club alcanza la final de la Copa del Universo.');
 putCareer(active).then(()=>{renderView();toast('Copa del Universo finalizada.');});
}
function startZenoSupercup(){
 const table=buildLeagueTable(1),champion=table[0],cupWinner=active.tournaments?.universeCup?.winner;
 const finalist=cupWinner&&cupWinner!==champion?.club?cupWinner:table[1]?.club;
 if(!champion||!finalist){toast('Todavía no hay dos participantes disponibles.');return;}
 const home={club:champion.club,power:champion.reputation},awayClub=generateUniverseClubs(active.universeId).find(c=>c.name===finalist)||{name:finalist,reputation:65},away={club:finalist,power:awayClub.reputation||65};
 const rng=seeded(active.season*811+active.played*17+champion.pts),match=simulateTournamentMatch(home,away,rng,'Final');
 active.tournaments=active.tournaments||{};active.tournaments.zenoSupercup={name:'Supercopa de Zeno',participants:[{club:home.club,planet:champion.planet},{club:away.club,planet:awayClub.planet}],home:home.club,away:away.club,score:match.score,date:(()=>{const d=new Date(active.date);d.setDate(d.getDate()+7);return localDateKey(d);})(),winner:match.winner,status:'Finalizada',season:active.season};
 active.news.push({date:active.date,title:match.winner+' gana la Supercopa de Zeno',body:'El multiverso corona a un nuevo campeón.',type:'competition'});if(match.winner===active.club.name)awardTournamentPrize(5000000,'Premio de campeón · Supercopa de Zeno','Tu club conquista la Supercopa de Zeno.');else if(match.loser===active.club.name)awardTournamentPrize(2000000,'Premio de finalista · Supercopa de Zeno','Tu club disputa la final de la Supercopa de Zeno.');
 putCareer(active).then(()=>{renderView();toast('Supercopa de Zeno finalizada.');});
}
function renderView(){const v=$('#view');if(tab!=='squad')v?._squadDragAbort?.abort();const c=active.club;const roster=active.roster||[];roster.forEach(p=>{if(isTournamentOfPowerPlayer(p.name)){p.rating=powerRating(p.name);p.tier=ratingTier(p.rating);p.potential=Math.max(p.potential||0,p.rating);}});const nextMatch=active.calendar.find(x=>x.type==='match'&&!x.played);const currentTable=buildLeagueTable(),leagueRank=currentTable.findIndex(t=>t.clubId===active.club.id)+1,standing=active.played?`${active.leaguePoints} PTS`:'Temporada por comenzar';
if(tab==='home'){
 const recentResults=(active.calendar||[]).filter(m=>m.played).slice(-3).reverse();
 const nextOpponent=nextMatch?.opponent||'Calendario pendiente';
 const average=Math.round(roster.reduce((sum,p)=>sum+(p.rating||0),0)/Math.max(1,roster.length));
 const topPlayers=roster.slice().sort((x,y)=>(y.rating||0)-(x.rating||0)).slice(0,5);
 const upcoming=(active.calendar||[]).filter(m=>m.type==='match'&&!m.played).slice(0,3);
 const standings=currentTable.slice(0,5);
 const heroClub=safe(c.name),heroOpponent=safe(nextOpponent);
 const news=active.news.slice(-1).reverse()[0];
 const monthLabel=new Intl.DateTimeFormat('es-ES',{month:'long',year:'numeric'}).format(new Date(active.date));
 v.innerHTML='<div class="fifa-dashboard">'+
 '<div class="fifa-dashboard-head"><div><span class="fifa-kicker">MODO CARRERA · '+safe(active.universeName).toUpperCase()+'</span><h1>Centro de carrera</h1></div><button class="fifa-advance" id="advance-day">AVANZAR DÍA <b>→</b></button></div>'+
 '<div class="fifa-dashboard-grid">'+
 '<section class="fifa-next-match"><div class="fifa-stadium-bg"></div><div class="fifa-match-content"><div class="fifa-section-title">PRÓXIMO PARTIDO</div><div class="fifa-matchup"><div class="fifa-team-home"><span class="fifa-crest">'+safe(c.short||'龍')+'</span><b>'+heroClub+'</b></div><strong>VS</strong><div class="fifa-team-away"><span class="fifa-crest rival">'+safe((nextOpponent||'RIVAL').split(' ').map(x=>x[0]).slice(0,2).join(''))+'</span><b>'+heroOpponent+'</b></div></div><div class="fifa-match-details"><span>🏆 '+safe(active.leagueName||active.universeName||'Liga Dragon')+'</span><span>Jornada '+(nextMatch?.round||'1')+'</span><span>◎ Estadio '+safe(c.stadium||c.name)+'</span></div><button class="fifa-play-button" data-play '+(nextMatch?'':'disabled')+'><span>▶</span> JUGAR PARTIDO</button></div><img class="fifa-hero-character" data-hero-goku alt="Son Goku" /></section>'+
 '<aside class="fifa-right-rail"><section class="fifa-standings-card"><div class="fifa-card-title">CLASIFICACIÓN</div><div class="fifa-table-head"><span>Pos</span><span>Club</span><span>Pts</span></div>'+standings.map((t,i)=>'<div class="fifa-table-row '+(t.clubId===c.id?'is-current':'')+'"><b>'+(i+1)+'</b><span class="fifa-mini-crest">'+safe((t.club||'FC').split(' ').map(x=>x[0]).slice(0,2).join(''))+'</span><span>'+safe(t.club)+'</span><strong>'+t.pts+'</strong></div>').join('')+'<button class="fifa-text-link" data-jump="competitions">VER CLASIFICACIÓN COMPLETA →</button></section>'+
 '<section class="fifa-news-card"><div class="fifa-card-title">ÚLTIMAS NOTICIAS</div><div class="fifa-news-image"><img data-news-pic alt="" /></div><div class="fifa-news-copy"><b>'+safe(news?.title||'El mercado se activa')+'</b><span>'+safe(news?.body||'Los clubes ya preparan sus movimientos...')+'</span><button data-jump="news">Leer más <b>→</b></button></div></section></aside>'+
 '<section class="fifa-bottom-card fifa-calendar-card"><div class="fifa-card-title">CALENDARIO</div><small class="fifa-muted">'+monthLabel+'</small><div class="fifa-fixture-list">'+(upcoming.length?upcoming.map((m,i)=>'<div><b>J'+safe(m.round||i+1)+'</b><span class="fifa-fixture-mark">⚑</span><span>'+safe(c.name)+' vs '+safe(m.opponent||'Rival')+'</span></div>').join(''):'<div><b>—</b><span>Calendario por confirmar</span></div>')+'</div><button class="fifa-text-link" data-jump="calendar">Ver calendario <b>→</b></button></section>'+
 '<section class="fifa-bottom-card fifa-squad-card"><div class="fifa-card-title">MI PLANTILLA</div><div class="fifa-squad-art">'+topPlayers.slice(0,4).map(p=>'<div class="fifa-squad-person">'+portraitHTML(p,true)+'</div>').join('')+'</div><div class="fifa-squad-rating"><span>Valoración media</span><b>'+average+' <i>▲</i></b></div><button class="fifa-card-hit" data-jump="squad" aria-label="Abrir plantilla"></button></section>'+
 '<section class="fifa-bottom-card fifa-tactics-card"><div class="fifa-card-title">TÁCTICAS</div><div class="fifa-tactics-board"><div class="fifa-tactics-half"></div><i class="t-dot d1"></i><i class="t-dot d2"></i><i class="t-dot d3"></i><i class="t-dot d4"></i><i class="t-dot m1"></i><i class="t-dot m2"></i><i class="t-dot m3"></i><i class="t-dot a1"></i><i class="t-dot a2"></i><i class="t-dot a3"></i><span>4-3-3</span></div><button class="fifa-text-link" data-jump="tactics">Editar tácticas <b>→</b></button></section>'+
 '<section class="fifa-bottom-card fifa-market-card"><div class="fifa-card-title">MERCADO DE FICHAJES</div><div class="fifa-dragon-orb"><span>★</span><span>★</span><span>★</span><span>★</span></div><p>Refuerza tu plantilla</p><button class="fifa-text-link" data-jump="market">Entrar al mercado <b>→</b></button></section>'+
 '</div></div>';
 const heroImg=v.querySelector('[data-hero-goku]');resolveCharacterPortrait('Son Goku').then(url=>{if(url&&heroImg?.isConnected){heroImg.src=url;heroImg.classList.add('loaded');}});
 const newsImg=v.querySelector('[data-news-pic]');resolveCharacterPortrait('Piccolo').then(url=>{if(url&&newsImg?.isConnected)newsImg.src=url;});
}
if(tab==='squad'){
 const coords={'4-3-3':[[50,88],[18,69],[39,73],[61,73],[82,69],[31,48],[50,52],[69,48],[18,22],[50,14],[82,22]],'4-2-3-1':[[50,88],[18,69],[39,73],[61,73],[82,69],[39,57],[61,57],[20,35],[50,31],[80,35],[50,13]],'4-4-2':[[50,88],[18,69],[39,73],[61,73],[82,69],[18,47],[39,47],[61,47],[82,47],[36,16],[64,16]],'3-5-2':[[50,88],[28,70],[50,74],[72,70],[12,48],[32,50],[50,55],[68,50],[88,48],[36,17],[64,17]],'5-3-2':[[50,88],[12,69],[31,73],[50,75],[69,73],[88,69],[30,48],[50,52],[70,48],[36,17],[64,17]]};
 const formation=coords[active.formation]||coords['4-3-3'];const formationRoles={'4-3-3':['POR','LI','DFC','DFC','LD','MCD','MC','MCO','EI','DC','ED'],'4-2-3-1':['POR','LI','DFC','DFC','LD','MCD','MC','EI','MCO','ED','DC'],'4-4-2':['POR','LI','DFC','DFC','LD','EI','MC','MC','ED','DC','DC'],'3-5-2':['POR','DFC','DFC','DFC','LI','MCD','MC','MCO','LD','DC','DC'],'5-3-2':['POR','LI','DFC','DFC','DFC','LD','MCD','MC','MCO','DC','DC']}[active.formation]||['POR','LI','DFC','DFC','LD','MCD','MC','MCO','EI','DC','ED'];
 if(!Array.isArray(active.starterIds))active.starterIds=roster.slice(0,11).map(p=>p.id);while(active.starterIds.length<11)active.starterIds.push(null);active.starterIds=active.starterIds.slice(0,11);
 if(!Array.isArray(active.benchIds)){active.benchIds=roster.filter(p=>!active.starterIds.includes(p.id)).slice(0,7).map(p=>p.id);}active.benchIds=active.benchIds.slice(0,7);while(active.benchIds.length<7)active.benchIds.push(null);
 const starters=active.starterIds.map(id=>id?roster.find(p=>p.id===id)||null:null),bench=active.benchIds.map(id=>id?roster.find(p=>p.id===id)||null:null);
 const sorters={rating:(a,b)=>b.rating-a.rating,name:(a,b)=>a.name.localeCompare(b.name,'es'),position:(a,b)=>a.position.localeCompare(b.position,'es')||b.rating-a.rating,age:(a,b)=>a.age-b.age,potential:(a,b)=>(b.potential||b.rating)-(a.potential||a.rating)};
 const sortedRoster=roster.slice().sort(sorters[squadSort]||sorters.rating);
 const assigned=new Set([...active.starterIds,...active.benchIds].filter(Boolean));const unassigned=sortedRoster.filter(p=>!assigned.has(p.id));
 v.innerHTML=`<div class="view-heading"><div><div class="eyebrow">PRIMER EQUIPO · ${safe(active.club.name)}</div><h1>Plantilla</h1><p>Organiza titulares y siete plazas de banquillo. Arrastra cualquier carta a un hueco libre.</p></div><div class="heading-stat"><b>${roster.length}</b><small>JUGADORES</small></div></div>
 <div class="squad-summary"><span>MEDIA <b>${Math.round(roster.reduce((a,p)=>a+p.rating,0)/Math.max(1,roster.length))}</b></span><span>EDAD MEDIA <b>${(roster.reduce((a,p)=>a+p.age,0)/Math.max(1,roster.length)).toFixed(1)}</b></span><span>VALOR TOTAL <b>${money(roster.reduce((a,p)=>a+p.value,0))}</b></span></div>
 <div class="squad-layout"><section class="squad-pitch-panel"><div class="pitch-heading"><div><small>ONCE TITULAR · ${safe(active.formation||'4-3-3')}</small><h3>${starters.filter(Boolean).length}/11 TITULARES</h3></div><span>Arrastra las cartas para cambiar posiciones</span></div><div class="fifa-pitch"><div class="pitch-line halfway"></div><div class="pitch-circle"></div><div class="pitch-box top"></div><div class="pitch-box bottom"></div><div class="pitch-goal top"></div><div class="pitch-goal bottom"></div>${formation.map((xy,i)=>{const p=starters[i];return p?`<button type="button" class="pitch-player ${p.tier?.toLowerCase()||''}" data-player="${p.id}" data-slot="${i}" data-role="${formationRoles[i]}" aria-label="Mover ${safe(p.name)}" style="left:${xy[0]}%;top:${xy[1]}%">${portraitHTML(p)}<b>${safe(p.name)}</b><small>${formationRoles[i]} · ${p.rating}</small><span class="drag-hint">MOVER</span></button>`:`<button type="button" class="pitch-player empty-slot" data-slot="${i}" data-role="${formationRoles[i]}" aria-label="Hueco libre ${formationRoles[i]}" style="left:${xy[0]}%;top:${xy[1]}%"><span>＋</span><b>${formationRoles[i]}</b><small>Arrastra aquí</small></button>`}).join('')}</div></section>
 <section class="squad-side"><div class="squad-side-head"><div><small>BANQUILLO · 7 PLAZAS</small><h3>${bench.filter(Boolean).length}/7 ocupadas</h3></div><span>Arrastra para colocar</span></div><div class="bench-list fifa-bench-slots">${bench.map((p,i)=>p?`<button class="bench-player" data-player="${p.id}" data-bench-slot="${i}" draggable="false">${portraitHTML(p)}<span><b>${safe(p.name)}</b><small>${p.position} · ${p.age} años</small></span><strong class="bench-ovr ${p.tier?.toLowerCase()||'bronze'}">${p.rating}</strong><i>ARRASTRAR</i><span class="bench-remove" data-clear-bench="${i}" title="Dejar hueco libre">×</span></button>`:`<button class="bench-player bench-empty" data-bench-slot="${i}"><span class="bench-plus">＋</span><span><b>Hueco libre</b><small>Arrastra un jugador aquí</small></span><i>LIBRE</i></button>`).join('')}</div></section></div>
 <div class="squad-all"><div class="squad-side-head"><div><small>GESTIÓN DE PLANTILLA</small><h3>Todos los jugadores</h3></div><label class="squad-sort-label">ORDENAR POR <select id="squad-sort"><option value="rating" ${squadSort==='rating'?'selected':''}>Media: mayor a menor</option><option value="name" ${squadSort==='name'?'selected':''}>Nombre</option><option value="position" ${squadSort==='position'?'selected':''}>Posición</option><option value="age" ${squadSort==='age'?'selected':''}>Edad: menor a mayor</option><option value="potential" ${squadSort==='potential'?'selected':''}>Potencial</option></select></label></div>
 <div class="player-grid fifa-ultimate-grid">${sortedRoster.map((p,i)=>`<button class="player-card" data-player="${p.id}" style="--player-hue:${(i*41)%360}">${portraitHTML(p,true)}<div class="player-data"><small>${p.position} · ${p.age} AÑOS</small><b>${safe(p.name)}</b><div class="player-rating ${p.tier?.toLowerCase()||'bronze'}"><strong>${p.rating}</strong><span>MEDIA · ${p.tier||'BRONCE'}</span></div><div class="mini-bars"><i style="width:${p.pace}%"></i><i style="width:${p.shooting}%"></i><i style="width:${p.passing}%"></i></div></div></button>`).join('')}</div></div>`;
}

if(tab==='tactics')v.innerHTML=`<div class="view-heading"><div><div class="eyebrow">SALA TÁCTICA</div><h1>Identidad de juego</h1><p>Prepara tu equipo para dominar el terreno de juego.</p></div><button class="btn primary" id="save-tactics">GUARDAR TÁCTICAS</button></div><div class="two-col tactics-layout"><div class="panel"><h3>Formación</h3><div class="formation-list">${FORMATIONS.map(f=>`<button class="formation ${active.formation===f?'selected':''}" data-formation="${f}">${f}<small>${f==='4-3-3'?'Equilibrio ofensivo':f==='4-2-3-1'?'Control del medio':f==='4-4-2'?'Juego clásico':f==='3-5-2'?'Superioridad interior':'Solidez defensiva'}</small></button>`).join('')}</div><h3>Estilo ofensivo</h3><select id="tactic-select">${TACTICS.map(t=>`<option ${active.tactic===t?'selected':''}>${t}</option>`).join('')}</select><h3>Comportamiento defensivo</h3><select id="defence-select">${DEFENCES.map(t=>`<option ${active.defence===t?'selected':''}>${t}</option>`).join('')}</select></div><div class="panel"><h3>Vista táctica</h3><div class="tactical-pitch"><div class="pitch-mid"></div><div class="pitch-circle"></div><div class="pitch-box top"></div><div class="pitch-box bottom"></div>${Array.from({length:11},(_,i)=>`<span class="tactical-dot" style="left:${[50,18,38,62,82,30,50,70,20,50,80][i]}%;top:${[91,75,75,75,75,52,52,52,25,18,25][i]}%">${i+1}</span>`).join('')}</div><div class="note-card">Las tácticas modifican la simulación de partidos. Durante un encuentro podrás pausarlas y cambiarlas.</div></div></div>`;
if(tab==='market')v.innerHTML=`<div class="view-heading market-title"><div><div class="eyebrow">RED DE OJEADORES MULTIVERSAL · TEMPORADA ${active.season}</div><h1>Mercado de fichajes</h1><p>Busca talento en los universos conocidos, compara informes y refuerza tu plantilla.</p></div><div class="market-budget"><small>PRESUPUESTO DISPONIBLE</small><b>${money(active.budget)}</b><span>Salarios: ${money(active.wageBudget||0)}</span></div></div><div class="market-shell"><aside class="market-filters"><div class="market-filter-head"><div><small>SCOUTING NETWORK</small><h3>Filtros</h3></div><button id="market-reset" class="market-reset">REINICIAR</button></div><label class="market-filter-search">BUSCAR JUGADOR<input id="market-search" type="search" placeholder="Nombre del personaje..."></label><label>UNIVERSO<select id="market-universe"><option value="">Todos los universos</option>${UNIVERSES.map(u=>`<option value="${u.id}">${u.name}</option>`).join('')}</select></label><label>PLANETA<select id="market-planet"><option value="">Todos los planetas</option>${[...new Set(PLANETS.map(p=>p.name))].sort((a,b)=>a.localeCompare(b,'es')).map(p=>`<option>${safe(p)}</option>`).join('')}<option value="__unknown">Origen no especificado</option></select></label><label>POSICIÓN<select id="market-position"><option value="">Todas las posiciones</option>${POSITIONS.map(p=>`<option>${p}</option>`).join('')}</select></label><label>CALIDAD<select id="market-tier"><option value="">Todas las categorías</option><option value="ORO">Oro · 80+</option><option value="PLATA">Plata · 65–79</option><option value="BRONCE">Bronce · menos de 65</option></select></label><div class="market-range-label"><span>MEDIA MÍNIMA</span><b id="market-rating-out">35</b></div><input id="market-rating-min" type="range" min="35" max="99" value="35"><div class="market-range-label"><span>POTENCIAL MÍNIMO</span><b id="market-potential-out">35</b></div><input id="market-potential-min" type="range" min="35" max="99" value="35"><label>PRECIO MÁXIMO<select id="market-max"><option value="999999999">Cualquier precio</option><option value="1000000">Hasta 1 M€</option><option value="5000000">Hasta 5 M€</option><option value="15000000">Hasta 15 M€</option><option value="30000000">Hasta 30 M€</option><option value="50000000">Hasta 50 M€</option></select></label><label>EDAD MÁXIMA<select id="market-age"><option value="99">Cualquier edad</option><option value="21">Hasta 21 años</option><option value="25">Hasta 25 años</option><option value="29">Hasta 29 años</option><option value="34">Hasta 34 años</option></select></label><div class="market-filter-note">Los universos o planetas sin jugadores registrados no mostrarán resultados. No se asignan procedencias inventadas.</div></aside><section class="market-results"><div class="market-results-top"><div><small>TRANSFER HUB · BASE DE DATOS CANON</small><h2>Jugadores disponibles</h2><span id="market-count">Cargando objetivos...</span></div><label>ORDENAR POR<select id="market-sort"><option value="rating">Media: mayor a menor</option><option value="potential">Potencial: mayor a menor</option><option value="value-asc">Precio: menor a mayor</option><option value="value-desc">Precio: mayor a menor</option><option value="age">Edad: menor a mayor</option><option value="name">Nombre: A–Z</option></select></label></div><div class="market-columns"><span>JUGADOR</span><span>POS.</span><span>MEDIA</span><span>POTENCIAL</span><span>VALOR ESTIMADO</span><span>ACCIÓN</span></div><div id="market-list" class="market-list">${marketHTML()}</div></section></div>`;
if(tab==='calendar'){if(!calendarMonth)calendarMonth=active.date.slice(0,7);v.innerHTML=`<div class="view-heading"><div><div class="eyebrow">TEMPORADA ${active.season} · AGENDA DEL CLUB</div><h1>Calendario</h1><p>Planifica el mes, consulta tus jornadas y entra directamente al partido.</p></div><button class="btn primary" id="advance-calendar">AVANZAR DÍA →</button></div><div class="calendar-strip"><div><small>FECHA ACTUAL</small><b>${dateFmt(active.date)}</b></div><div><small>JORNADA</small><b>${active.calendar.length?`${active.played+1} / ${active.calendar.length}`:'Pendiente'}</b></div><div><small>PRÓXIMO EVENTO</small><b>${active.calendar.find(x=>!x.played)?.opponent||'Por programar'}</b></div></div>${calendarHTML()}`;}
if(tab==='competitions'){
 const table=buildLeagueTable(),otherDivisionTable=buildLeagueTable(active.club.division===1?2:1),cup=active.interuniversalCup||{status:'Pendiente',season:active.season,participants:[]},universeCup=active.tournaments?.universeCup,supercup=active.tournaments?.zenoSupercup;
 const cards=[['league','🏆','Liga de '+active.universeName,'Clasificación, calendario y resultados de tu división','LIGA'],['interuniversal','🌌','Copa Interuniversal','Los mejores clubes de los doce universos','MULTIVERSAL'],['universeCup','✦','Copa del Universo','Eliminatorias entre clubes de tu universo','COPA'],['zenoSupercup','♛','Supercopa de Zeno','Un título entre los grandes campeones','SUPERCOPA']];
 const cardGrid=`<div class="competition-grid competition-hub">${cards.map(([id,ico,name,desc,tag])=>`<button type="button" class="competition-card competition-link" data-comp="${id}" aria-label="Abrir ${name}"><span>${ico}</span><small>${tag}</small><b>${name}</b><p>${desc}</p><em>VER PARTICIPANTES Y CLASIFICACIÓN ↗</em></button>`).join('')}</div>`;
const majorFixtures=[...(cup.results||[]).map(r=>({...r,tournament:'Copa Interuniversal'})),...(universeCup?.results||[]).map(r=>({...r,tournament:'Copa del Universo'})),...(supercup?.score?[{round:'Final',stage:'Supercopa de Zeno',date:supercup.date,home:supercup.home,away:supercup.away,score:supercup.score,tournament:'Supercopa de Zeno'}]:[])].sort((a,b)=>String(a.date||'').localeCompare(String(b.date||'')));
const leagueFixtures=(active.calendar||[]).map(r=>({date:r.date,round:'Jornada '+r.round,home:r.home===false?r.opponent:active.club.name,away:r.home===false?active.club.name:r.opponent,score:r.played?r.result:'Pendiente',tournament:'Liga '+active.universeName}));
const scheduleRows=[...leagueFixtures,...majorFixtures].sort((a,b)=>String(a.date||'').localeCompare(String(b.date||'')));
const schedulePanel='<section class="panel competition-calendar-panel"><div class="panel-heading"><div><small>AGENDA OFICIAL</small><h3>Calendario de competiciones</h3></div><span class="competition-live">'+scheduleRows.length+' PARTIDOS</span></div><div class="competition-fixture-list">'+(scheduleRows.length?scheduleRows.map(r=>'<div class="competition-fixture"><time>'+safe(r.date?dateFmt(r.date):'Por confirmar')+'</time><div><small>'+safe(r.tournament)+' · '+safe(r.round||r.stage||'Jornada')+'</small><b>'+safe(r.home)+' <i>VS</i> '+safe(r.away)+'</b></div><strong>'+safe(r.score)+'</strong></div>').join(''):'<p class="muted">El calendario se completará cuando se generen las próximas ediciones de las copas.</p>')+'</div></section>';
 const tableHTML=(rows,division=0)=>`<div class="table-scroll"><table class="standings-table league-table"><thead><tr><th>#</th><th>CLUB</th><th>PJ</th><th>V</th><th>E</th><th>D</th><th>GF</th><th>GC</th><th>DG</th><th>PTS</th></tr></thead><tbody>${rows.map((t,i)=>{const zone=division===2&&i<2?'promotion-zone':division===1&&i>=rows.length-2?'relegation-zone':'';return `<tr class="${[zone,t.clubId===active.club.id?'my-club':''].filter(Boolean).join(' ')}"><td><b>${i+1}</b></td><td><b>${safe(t.club)}</b><small>${safe(t.planet||'')}${zone?'<em class="zone-chip">'+(zone==='promotion-zone'?'↑ ASCENSO':'↓ DESCENSO')+'</em>':''}</small></td><td>${t.pj}</td><td>${t.w}</td><td>${t.d}</td><td>${t.l}</td><td>${t.gf}</td><td>${t.gc}</td><td>${t.gf-t.gc>0?'+':''}${t.gf-t.gc}</td><td><b>${t.pts}</b></td></tr>`}).join('')}</tbody></table></div>`;
 const leagueDetail=`<div class="competition-detail-head"><button class="text-btn" data-comp-back>← TODAS LAS COMPETICIONES</button><span class="eyebrow">TEMPORADA ${active.season} · DIVISIÓN ${active.club.division}</span><h2>Liga de ${safe(active.universeName)}</h2><p>Clasificación actualizada con los resultados de tu carrera y la simulación de los demás clubes.</p></div><div class="competition-summary"><div><small>PARTICIPANTES</small><b>16</b></div><div><small>JORNADAS JUGADAS</small><b>${active.played}</b></div><div><small>TU POSICIÓN</small><b>${table.findIndex(t=>t.clubId===active.club.id)+1}º</b></div><div><small>TUS PUNTOS</small><b>${active.leaguePoints}</b></div></div><section class="panel competition-panel"><div class="panel-heading"><h3>División ${active.club.division===1?'1 · Primera':'2 · Segunda'}</h3><span class="competition-live">● TU DIVISIÓN</span></div>${tableHTML(table,active.club.division)}<p class="table-note">Ocho clubes · 14 jornadas a doble vuelta. Orden: puntos, diferencia de goles y goles a favor.</p></section><section class="panel competition-panel"><div class="panel-heading"><h3>División ${active.club.division===1?'2 · Segunda':'1 · Primera'}</h3><span class="competition-live">● OTRA DIVISIÓN</span></div>${tableHTML(otherDivisionTable,active.club.division===1?2:1)}<p class="table-note">Clasificación simulada de la división paralela del mismo universo.</p></section><section class="panel competition-panel"><h3>Calendario y resultados</h3>${active.calendar.length?active.calendar.slice(0,38).map(m=>`<div class="calendar-row"><span>J${m.round}</span><div><b>${m.home===false?safe(m.opponent)+' vs '+safe(active.club.name):safe(active.club.name)+' vs '+safe(m.opponent)}</b><small>${safe(m.date)}</small></div><strong>${m.played?safe(m.result):'Pendiente'}</strong></div>`).join(''):'<p class="muted">El calendario se generará al avanzar al primer día.</p>'}</section>`;
 const cupParticipants=(cup.participants||[]).length?cup.participants:interuniversalPreview();
 const interDetail=`<div class="competition-detail-head"><button class="text-btn" data-comp-back>← TODAS LAS COMPETICIONES</button><span class="eyebrow">TORNEO DE LOS DOCE UNIVERSOS</span><h2>Copa Interuniversal</h2><p>Representantes, grupos, clasificación y eliminatorias de la competición multiversal.</p></div><section class="panel competition-panel"><div class="panel-heading"><h3>Clubes participantes</h3><span class="competition-live">${safe(cup.status||'Pendiente')}</span></div><div class="participant-grid">${cupParticipants.map((t,i)=>`<div class="participant-card"><span>${String(i+1).padStart(2,'0')}</span><div><b>${safe(t.club||t.name)}</b><small>${safe(t.universeName||t.universe||'Universo')}</small></div></div>`).join('')}</div>${cup.status==='Pendiente'?'<p class="table-note">La clasificación aparecerá cuando se dispute la edición.</p>':''}</section>${cup.groups?cup.groups.map(g=>`<section class="panel competition-panel"><h3>Grupo ${g.name} · Clasificación</h3><div class="table-scroll"><table class="standings-table"><thead><tr><th>#</th><th>Club</th><th>Universo</th><th>PJ</th><th>GF</th><th>GC</th><th>PTS</th></tr></thead><tbody>${g.table.map((t,i)=>`<tr><td>${i+1}</td><td><b>${safe(t.club)}</b></td><td>${safe(t.universe)}</td><td>${t.pj}</td><td>${t.gf}</td><td>${t.gc}</td><td><b>${t.pts}</b></td></tr>`).join('')}</tbody></table></div></section>`).join(''):''}${cup.results?.length?`<section class="panel competition-panel"><h3>Eliminatorias y resultados</h3>${cup.results.map(r=>`<div class="calendar-row"><span>${safe(r.round)}</span><div><b>${safe(r.home)} vs ${safe(r.away)}</b><small>${safe(r.stage)} · ${r.date?dateFmt(r.date):'Fecha por confirmar'}</small></div><strong>${safe(r.score)}</strong></div>`).join('')}<div class="cup-winner">🏆 CAMPEÓN: ${safe(cup.winner||'Por decidir')}</div></section>`:''}${cup.status==='Pendiente'?'<button class="btn primary" id="start-interuniversal-cup">SIMULAR EDICIÓN COMPLETA</button>':''}`;
 const universeParticipants=generateUniverseClubs(active.universeId).map(t=>({club:t.name,universeName:active.universeName,planet:t.planet,power:t.reputation}));
 const universeCupDetail=`<div class="competition-detail-head"><button class="text-btn" data-comp-back>← TODAS LAS COMPETICIONES</button><span class="eyebrow">TORNEO DE ELIMINACIÓN DIRECTA</span><h2>Copa del Universo</h2><p>Todos los clubes canon de ${safe(active.universeName)} compiten por un título.</p></div><section class="panel competition-panel"><h3>Participantes (${universeCup?.participants?.length||universeParticipants.length})</h3><div class="participant-grid">${(universeCup?.participants||universeParticipants).map((t,i)=>`<div class="participant-card"><span>${String(i+1).padStart(2,'0')}</span><div><b>${safe(t.club||t.name)}</b><small>${safe(t.planet||t.universeName||'')}</small></div></div>`).join('')}</div>${universeCup?.results?universeCup.results.map(r=>`<div class="calendar-row"><span>${safe(r.round)}</span><div><b>${safe(r.home)} vs ${safe(r.away)}</b><small>${r.date?dateFmt(r.date):'Fecha por confirmar'}</small></div><strong>${safe(r.score)}</strong></div>`).join(''):''}${universeCup?.ranking?tableHTML(universeCup.ranking):'<p class="table-note">Aún no se ha disputado. Inicia la copa para generar el cuadro y la clasificación final.</p>'}</section>${universeCup?'<div class="cup-winner">🏆 CAMPEÓN: '+safe(universeCup.winner)+'</div>':'<button class="btn primary" id="start-universe-cup">INICIAR COPA DEL UNIVERSO</button>'}`;
 const superParticipants=supercup?.participants||[table[0],table[1]].filter(Boolean).map(t=>({club:t.club,planet:t.planet}));
 const superDetail=`<div class="competition-detail-head"><button class="text-btn" data-comp-back>← TODAS LAS COMPETICIONES</button><span class="eyebrow">PARTIDO POR EL TÍTULO</span><h2>Supercopa de Zeno</h2><p>El campeón de liga frente al campeón de copa del universo.</p></div><section class="panel competition-panel"><h3>Participantes</h3><div class="participant-grid">${superParticipants.map((t,i)=>`<div class="participant-card"><span>${i===0?'01':'02'}</span><div><b>${safe(t.club)}</b><small>${safe(t.planet||'Campeón clasificado')}</small></div></div>`).join('')}</div>${supercup?.score?`<div class="supercup-score"><b>${safe(supercup.home)}</b><strong>${safe(supercup.score)}</strong><b>${safe(supercup.away)}</b></div><div class="cup-winner">🏆 CAMPEÓN: ${safe(supercup.winner)}</div>`:'<p class="table-note">Pendiente de disputarse. Los participantes se determinan por los campeones de liga y copa.</p>'}</section>${supercup?'<button class="btn secondary" disabled>EDICIÓN FINALIZADA</button>':'<button class="btn primary" id="start-zeno-supercup" '+(superParticipants.length<2?'disabled':'')+'>DISPUTAR SUPERCOPA</button>'}`;
 v.innerHTML=`<div class="view-heading"><div><div class="eyebrow">CENTRO DE COMPETICIONES · TEMPORADA ${active.season}</div><h1>Competiciones</h1><p>Entra en cada torneo para consultar participantes, clasificación, jornadas y resultados.</p></div><div class="heading-stat"><b>04</b><small>TORNEOS</small></div></div>${competitionSelection==='overview'?cardGrid+schedulePanel:competitionSelection==='league'?leagueDetail:competitionSelection==='interuniversal'?interDetail:competitionSelection==='universeCup'?universeCupDetail:superDetail}`;
 v.querySelectorAll('[data-comp]').forEach(b=>b.onclick=()=>{competitionSelection=b.dataset.comp;renderView();});
 v.querySelector('[data-comp-back]')?.addEventListener('click',()=>{competitionSelection='overview';renderView();});
 $('#start-interuniversal-cup')?.addEventListener('click',startInteruniversalCup);
 $('#start-universe-cup')?.addEventListener('click',startUniverseCup);
 $('#start-zeno-supercup')?.addEventListener('click',startZenoSupercup);
}
if(tab==='club')v.innerHTML=`<div class="view-heading"><div><div class="eyebrow">IDENTIDAD INSTITUCIONAL</div><h1>Estadio y club</h1><p>Tu casa, tu afición y el orgullo de tu planeta.</p></div></div><div class="stadium-hero"><div class="stadium-visual"><div class="stadium-lights"></div><div class="stadium-bowl"></div><div class="stadium-field"></div></div><div class="stadium-info"><span class="eyebrow">ESTADIO OFICIAL</span><h2>${safe(c.stadium)}</h2><p>${safe(c.planet)} · ${safe(active.universeName)}</p><div class="stadium-stats"><div><b>${(c.capacity||16000).toLocaleString('es-ES')}</b><small>CAPACIDAD</small></div><div><b>${c.reputation}</b><small>REPUTACIÓN</small></div><div><b>${(c.fans||8000).toLocaleString('es-ES')}</b><small>AFICIÓN</small></div></div><button class="btn primary" id="upgrade-stadium">MEJORAR INSTALACIONES · ${money(2500000)}</button></div></div><div class="panel"><h3>Identidad del club</h3><div class="club-facts"><span>Planeta<b>${safe(c.planet)}</b></span><span>División<b>${c.division}</b></span><span>Filosofía<b>${safe(c.philosophy)}</b></span><span>Presupuesto<b>${money(active.budget)}</b></span></div></div>`;
if(tab==='finance')v.innerHTML=`<div class="view-heading"><div><div class="eyebrow">GESTIÓN ECONÓMICA</div><h1>Finanzas</h1><p>Equilibra el crecimiento deportivo y la estabilidad del club.</p></div></div><div class="metric-grid"><div class="metric-card"><small>PRESUPUESTO DISPONIBLE</small><b>${money(active.budget)}</b><span>Fichajes e inversiones</span></div><div class="metric-card"><small>MASA SALARIAL ESTIMADA</small><b>${money(roster.reduce((a,p)=>a+p.salary,0))}</b><span>Por temporada</span></div><div class="metric-card"><small>INGRESOS DE TEMPORADA</small><b>${money(active.income||0)}</b><span>Premios y actividad</span></div><div class="metric-card"><small>GASTOS DE TEMPORADA</small><b>${money(active.expenses||0)}</b><span>Salarios e instalaciones</span></div></div><div class="panel"><h3>Resumen financiero</h3><div class="finance-row"><span>Presupuesto de fichajes</span><b>${money(active.budget)}</b></div><div class="finance-row"><span>Ingresos acumulados</span><b>${money(active.income||0)}</b></div><div class="finance-row"><span>Victoria</span><b>${money(100000)}</b></div><div class="finance-row"><span>Empate</span><b>${money(50000)}</b></div><div class="finance-row"><span>Derrota</span><b>${money(25000)}</b></div><div class="finance-row"><span>Premio Copa del Universo</span><b>${money(3000000)}</b></div><div class="finance-row"><span>Premio Copa Interuniversal</span><b>${money(10000000)}</b></div><div class="finance-row"><span>Premio Supercopa de Zeno</span><b>${money(5000000)}</b></div><div class="finance-row"><span>Salarios</span><b>${money(roster.reduce((a,p)=>a+p.salary,0))}</b></div><div class="finance-row"><span>Mejoras del estadio</span><b>${money(active.expenses||0)}</b></div></div>`;
if(tab==='news')v.innerHTML=`<div class="view-heading"><div><div class="eyebrow">RED MULTIVERSAL</div><h1>Noticias</h1><p>Lo que sucede dentro y fuera de tu club.</p></div></div><div class="panel news-feed">${active.news.slice().reverse().map(n=>`<article class="news-article"><span class="news-dot ${n.type}"></span><div><small>${safe(n.date)} · ${safe(n.type.toUpperCase())}</small><h3>${safe(n.title)}</h3><p>${safe(n.body)}</p></div></article>`).join('')}</div>`;
if(tab==='stats')v.innerHTML=`<div class="view-heading"><div><div class="eyebrow">ANÁLISIS DE RENDIMIENTO</div><h1>Estadísticas</h1><p>Datos individuales y colectivos de tu temporada.</p></div></div><div class="metric-grid"><div class="metric-card"><small>VICTORIAS</small><b>${active.wins}</b><span>Partidos ganados</span></div><div class="metric-card"><small>GOLES A FAVOR</small><b>${active.goalsFor}</b><span>Producción ofensiva</span></div><div class="metric-card"><small>GOLES EN CONTRA</small><b>${active.goalsAgainst}</b><span>Solidez defensiva</span></div><div class="metric-card"><small>MEDIA DE PLANTILLA</small><b>${Math.round(roster.reduce((a,p)=>a+p.rating,0)/roster.length)}</b><span>Valoración general</span></div></div><div class="panel"><h3>Máximos goleadores</h3>${roster.slice().sort((a,b)=>b.goals-a.goals).slice(0,8).map((p,i)=>`<div class="leader-row"><span>${i+1}</span><b>${safe(p.name)}</b><small>${p.position}</small><strong>${p.goals} GOL</strong></div>`).join('')}</div>${active.formerPlayers?.length?'<section class="panel former-players"><div class="panel-heading"><div><small>HISTORIAL DEL CLUB</small><h3>Jugadores que pasaron por tu equipo</h3></div><span class="competition-live">'+active.formerPlayers.length+' REGISTROS</span></div>'+active.formerPlayers.slice().reverse().slice(0,12).map(p=>'<div class="leader-row"><span>↗</span><b>'+safe(p.name)+'</b><small>'+safe(p.position)+'</small><strong>'+(p.apps||0)+' PJ · '+(p.goals||0)+' GOL</strong></div>').join('')+'</section>':''}`;
 if(tab==='codex'){
  const codexKey=name=>normalizeCharacterName(CHARACTER_ALIASES[String(name||'').toLowerCase()]||name);
  const allNames=[...new Map([...CHARACTERS.filter(isPlayableCharacter),...UNIVERSES.flatMap(u=>[u.kaioshin,u.destroyer,u.angel]),DIVINE_AUTHORITIES.supreme,...DIVINE_AUTHORITIES.rulers,'Gran Sacerdote'].map(name=>[codexKey(name),name])).values()];
  v.innerHTML=`<div class="view-heading"><div><div class="eyebrow">ARCHIVO DEL MULTIVERSO</div><h1>Enciclopedia</h1><p>Abre cualquier ficha para descubrir su historia, transformaciones y valoración futbolística.</p></div><div class="heading-stat"><b>${allNames.length}</b><small>PERSONAJES Y FORMAS</small></div></div><div class="codex-toolbar"><label>BUSCAR PERSONAJE<input id="codex-search" type="search" placeholder="Goku, Ultra Instinto, Cell..." autocomplete="off"></label><span id="codex-count"></span></div><div class="codex-grid" id="codex-grid"></div>`;
  const renderCodex=(query='')=>{
   const q=query.trim().toLocaleLowerCase('es'),found=allNames.filter(name=>name.toLocaleLowerCase('es').includes(q));
   $('#codex-count').textContent=`${found.length} / ${allNames.length} · ${found.filter(name=>!!characterArtUrl(name)).length} RETRATOS`;
   $('#codex-grid').innerHTML=found.map(name=>{const form=CHARACTER_FORMS.find(x=>normalizeCharacterName(x.name)===normalizeCharacterName(name)),rating=powerRating(name);return `<button type="button" class="codex-card codex-open" data-codex-player="${safe(name)}"><span class="codex-card-name">${safe(name)}</span><small class="codex-card-type">${form?'TRANSFORMACIÓN DE '+safe(form.base.toUpperCase()):'PERSONAJE DEL MULTIVERSO'}</small>${form?'<small class="codex-card-saga">'+safe(form.saga||'Saga no asignada')+'</small>':''}${portraitHTML({name},true)}<span class="codex-card-rating"><b>${rating}</b><small>MEDIA</small></span></button>`;}).join('')||'<div class="market-empty">No se han encontrado personajes.</div>';
   if(found.length)loadCodexPortraits(found);
  };
  $('#codex-search').addEventListener('input',e=>renderCodex(e.target.value));
  $('#codex-grid').addEventListener('click',e=>{const card=e.target.closest('[data-codex-player]');if(card)showCodexCharacter(card.dataset.codexPlayer);});
  renderCodex();
 }
if(tab==='saves')v.innerHTML=`<div class="view-heading"><div><div class="eyebrow">CENTRO DE DATOS</div><h1>Gestión de partidas</h1><p>Tus carreras son tuyas. Exporta, importa y protege tu progreso.</p></div></div><div class="backup-grid"><div class="backup-card"><span>⇩</span><h3>Exportar esta carrera</h3><p>Descarga una copia de seguridad de la carrera actual.</p><button class="btn primary" id="export-one">EXPORTAR CARRERA</button></div><div class="backup-card"><span>⇧</span><h3>Exportar todas</h3><p>Guarda todas las carreras almacenadas en este dispositivo.</p><button class="btn secondary" id="export-all">EXPORTAR TODO</button></div><div class="backup-card"><span>◫</span><h3>Importar copia</h3><p>Recupera una copia .galacticbackup sin borrar tus carreras actuales.</p><button class="btn secondary" id="import-game">SELECCIONAR ARCHIVO</button></div></div><div class="note-card">El guardado automático utiliza IndexedDB en este navegador. Para cambiar de dispositivo, exporta la carrera e importa el archivo en el otro dispositivo. GitHub Pages no sincroniza partidas por sí solo.</div><div class="panel"><h3>Carreras almacenadas en este dispositivo</h3><div id="save-list">Cargando…</div></div>`;
if(tab==='transfers'){ensureTransferState();const deals=(active.transfers||[]).slice().reverse(),incoming=active.incomingOffers.filter(o=>o.status==='Pendiente'),outgoing=active.pendingDeals.filter(o=>o.status==='Pendiente');v.innerHTML='<div class="view-heading"><div><div class="eyebrow">TRANSFER HUB · TEMPORADA '+active.season+'</div><h1>Centro de fichajes</h1><p>Negocia incorporaciones, responde a ofertas de otros clubes y decide quién sale.</p></div><div class="market-budget"><small>PRESUPUESTO DISPONIBLE</small><b>'+money(active.budget)+'</b></div></div><section class="transfer-deal-grid"><article class="transfer-deal-panel"><div class="panel-heading"><div><small>BUZÓN DEL CLUB</small><h3>Ofertas recibidas <span class="transfer-count">'+incoming.length+'</span></h3></div></div>'+(incoming.length?incoming.map(o=>'<div class="transfer-offer-row"><div><b>'+safe(o.playerName)+'</b><small>'+safe(o.club)+' · '+safe(o.date)+'</small></div><strong>'+money(o.fee)+'</strong><div class="transfer-actions"><button class="btn small primary" data-accept-in="'+o.id+'">ACEPTAR VENTA</button><button class="btn small ghost" data-reject-in="'+o.id+'">RECHAZAR</button></div></div>').join(''):'<div class="transfer-empty compact"><span>✉</span><p>No hay ofertas pendientes. Pon jugadores en venta desde su ficha para recibir propuestas.</p></div>')+'</article><article class="transfer-deal-panel"><div class="panel-heading"><div><small>MESA DE NEGOCIACIÓN</small><h3>Ofertas enviadas <span class="transfer-count">'+outgoing.length+'</span></h3></div></div>'+(outgoing.length?outgoing.map(o=>'<div class="transfer-offer-row"><div><b>'+safe(o.playerName)+'</b><small>'+safe(o.club)+' · Tu oferta: '+money(o.fee)+'</small><small class="counter-note">Contraoferta del club: '+money(o.counter)+'</small></div><strong>'+money(o.counter)+'</strong><div class="transfer-actions"><button class="btn small primary" data-accept-deal="'+o.id+'">ACEPTAR</button><button class="btn small secondary" data-counter-deal="'+o.id+'">MEJORAR +4%</button><button class="btn small ghost" data-reject-deal="'+o.id+'">RETIRARSE</button></div></div>').join(''):'<div class="transfer-empty compact"><span>⇄</span><p>Tus negociaciones activas aparecerán aquí.</p><button class="btn secondary" data-jump="market">BUSCAR JUGADORES</button></div>')+'</article></section><section class="panel transfer-history"><div class="panel-heading"><div><small>OPERACIONES CERRADAS</small><h3>Historial de traspasos</h3></div></div><div class="transfer-history-head"><span>JUGADOR</span><span>OPERACIÓN</span><span>FECHA</span><span>IMPORTE</span><span>ESTADO</span></div>'+(deals.length?deals.map(t=>'<div class="transfer-history-row"><b>'+safe(t.name)+'</b><span>'+safe(t.status||'Fichaje completado')+'</span><span>'+safe(t.date||'—')+'</span><strong>'+money(t.fee||0)+'</strong><em>REGISTRO</em></div>').join(''):'<div class="transfer-empty"><span>⇄</span><h3>Sin movimientos todavía</h3><p>Las ventas y fichajes que completes aparecerán aquí.</p></div>')+'</section>';v.querySelectorAll('[data-accept-in]').forEach(x=>x.onclick=()=>acceptIncomingOffer(x.dataset.acceptIn));v.querySelectorAll('[data-reject-in]').forEach(x=>x.onclick=()=>rejectIncomingOffer(x.dataset.rejectIn));v.querySelectorAll('[data-accept-deal]').forEach(x=>x.onclick=()=>respondToNegotiation(x.dataset.acceptDeal,'accept'));v.querySelectorAll('[data-counter-deal]').forEach(x=>x.onclick=()=>respondToNegotiation(x.dataset.counterDeal,'counter'));v.querySelectorAll('[data-reject-deal]').forEach(x=>x.onclick=()=>respondToNegotiation(x.dataset.rejectDeal,'reject'));}
if(tab==='settings')v.innerHTML=`<div class="view-heading"><div><div class="eyebrow">PREFERENCIAS DEL ENTRENADOR</div><h1>Configuración</h1><p>Gestiona tu carrera y protege tu progreso.</p></div></div><div class="settings-grid"><article class="settings-card"><span>▣</span><div><h3>Guardado de carrera</h3><p>Guarda manualmente tu progreso actual.</p></div><button class="btn primary" id="settings-save">GUARDAR AHORA</button></article><article class="settings-card"><span>⇩</span><div><h3>Copia de seguridad</h3><p>Exporta tu carrera para conservarla o trasladarla a otro dispositivo.</p></div><button class="btn secondary" id="settings-export">EXPORTAR CARRERA</button></article><article class="settings-card"><span>◈</span><div><h3>Presentación de partidos</h3><p>La simulación de Dragon-futBall se mantiene en 2D.</p><small class="settings-status">MODO 2D ACTIVO</small></div></article><article class="settings-card"><span>⚙</span><div><h3>Datos de la partida</h3><p>Administra las copias guardadas y restaura una copia de seguridad.</p></div><button class="btn secondary" id="settings-data">GESTIÓN DE DATOS</button></article></div>`;
wireView();}
function wireView(){$('#settings-save')?.addEventListener('click',()=>putCareer(active).then(()=>toast('Partida guardada correctamente.')));$('#settings-export')?.addEventListener('click',()=>downloadBackup({format:'GALACTIC_CAREER_BACKUP',version:1,exportedAt:new Date().toISOString(),careers:[active]},`${slug(active.club.name)}.galacticbackup`));$('#settings-data')?.addEventListener('click',()=>{tab='saves';renderGame();});const jump=document.querySelectorAll('[data-jump]');jump.forEach(b=>b.onclick=()=>{tab=b.dataset.jump;renderGame();});$('#advance-day')?.addEventListener('click',advanceDay);$('#advance-calendar')?.addEventListener('click',advanceDay);$('#calendar-prev')?.addEventListener('click',()=>{const [y,m]=calendarMonth.split('-').map(Number);calendarMonth=monthKey(new Date(y,m-2,1));renderView();});$('#calendar-next')?.addEventListener('click',()=>{const [y,m]=calendarMonth.split('-').map(Number);calendarMonth=monthKey(new Date(y,m,1));renderView();});$('#calendar-today')?.addEventListener('click',()=>{calendarMonth=active.date.slice(0,7);renderView();});document.querySelectorAll('[data-player]').forEach(b=>b.onclick=()=>showPlayer(b.dataset.player));if(tab==='squad'){wireSquadDrag();$('#squad-sort')?.addEventListener('change',e=>{squadSort=e.target.value;renderView();});}document.querySelectorAll('[data-play]').forEach(b=>b.onclick=playMatch);document.querySelectorAll('[data-formation]').forEach(b=>b.onclick=()=>{active.formation=b.dataset.formation;renderView();});$('#save-tactics')?.addEventListener('click',()=>{active.tactic=$('#tactic-select').value;active.defence=$('#defence-select').value;save();toast('Tácticas guardadas.');});wireMarket();$('#upgrade-stadium')?.addEventListener('click',upgradeStadium);$('#export-one')?.addEventListener('click',()=>downloadBackup({format:'GALACTIC_CAREER_BACKUP',version:1,exportedAt:new Date().toISOString(),careers:[active]},`${slug(active.club.name)}.galacticbackup`));$('#export-all')?.addEventListener('click',async()=>{const data=await exportAll();downloadBackup(data,'galactic-career-backup.galacticbackup');});$('#import-game')?.addEventListener('click',()=>$('#import-file').click());if(tab==='saves')renderSaveList();}
function wireSquadDrag(){
 const view=$('#view');if(!view)return;view._squadDragAbort?.abort();const controller=new AbortController();view._squadDragAbort=controller;
 const roleGroups={POR:['POR'],DFC:['DFC'],LI:['LI'],LD:['LD'],MCD:['MCD','MC'],MC:['MC','MCD','MCO'],MCO:['MCO','MC','EI','ED'],EI:['EI','ED','MCO'],ED:['ED','EI','MCO'],DC:['DC','EI','ED']};
 let drag=null,ghost=null,over=null,dragJustEnded=false;
 const canPlay=(player,role)=>!!player&&((roleGroups[role]||[role]).includes(player.position));
 const clearTarget=()=>{if(over)over.classList.remove('drag-over');over=null;};
 const finish=async target=>{
  if(!drag||!target)return;
  const player=active.roster.find(p=>p.id===drag.id);if(!player)return;
  const ids=(Array.isArray(active.starterIds)?active.starterIds:active.roster.slice(0,11).map(p=>p.id)).slice();while(ids.length<11)ids.push(null);
  const bench=(Array.isArray(active.benchIds)?active.benchIds:Array(7).fill(null)).slice();while(bench.length<7)bench.push(null);
  const sourceSlot=ids.indexOf(player.id),sourceBench=bench.indexOf(player.id);
  if(target.dataset.benchSlot!==undefined){
   const slot=Number(target.dataset.benchSlot);if(slot<0||slot>6)return;
   const displaced=bench[slot];
   if(sourceBench>=0){bench[slot]=player.id;bench[sourceBench]=displaced||null;}
   else if(sourceSlot>=0){ids[sourceSlot]=null;bench[slot]=player.id;if(displaced)ids[sourceSlot]=displaced;}
   else{bench[slot]=player.id;if(displaced)toast('El jugador anterior vuelve a quedar sin asignar.');}
   active.starterIds=ids;active.benchIds=bench;
  }else{
   const slot=Number(target.dataset.slot),role=target.dataset.role;if(!canPlay(player,role)){toast(player.name+' no ocupa la posición '+role+'.');return;}
   if(sourceSlot===slot)return;
   const displaced=ids[slot]||null;
   if(sourceSlot>=0){ids[sourceSlot]=displaced;ids[slot]=player.id;}
   else if(sourceBench>=0){ids[slot]=player.id;bench[sourceBench]=displaced;}
   else{ids[slot]=player.id;}
   active.starterIds=ids;active.benchIds=bench;
  }
  await putCareer(active);setTimeout(()=>{renderView();toast('Plantilla actualizada. '+player.name);},0);
 };
 view.addEventListener('pointerdown',e=>{
  const source=e.target.closest('.pitch-player[data-player],.bench-player[data-player],.player-card[data-player]');
  if(!source||e.target.closest('[data-clear-bench]')||e.button!==0||!e.isPrimary)return;
  drag={id:source.dataset.player,x:e.clientX,y:e.clientY,started:false,source,pointerId:e.pointerId};try{source.setPointerCapture(e.pointerId);}catch{}
 },{passive:true,signal:controller.signal});
 view.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.pointerId)return;if(!drag.started&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return;
  if(!drag.started){drag.started=true;drag.source.classList.add('is-dragging');ghost=document.createElement('div');ghost.className='squad-drag-ghost';ghost.textContent=active.roster.find(p=>p.id===drag.id)?.name||'Jugador';document.body.append(ghost);document.body.classList.add('squad-dragging');}
  if(ghost){ghost.style.left=(e.clientX+16)+'px';ghost.style.top=(e.clientY+16)+'px';}
  const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('.pitch-player[data-slot],.bench-player[data-bench-slot]');
  if(target!==over){clearTarget();over=target;if(over)over.classList.add('drag-over');}
 },{passive:true,signal:controller.signal});
 view.addEventListener('pointerup',async e=>{if(!drag||e.pointerId!==drag.pointerId)return;const current=drag,target=document.elementFromPoint(e.clientX,e.clientY)?.closest('.pitch-player[data-slot],.bench-player[data-bench-slot]');
  if(current.started){dragJustEnded=true;setTimeout(()=>{dragJustEnded=false;},120);current.source.classList.remove('is-dragging');clearTarget();document.body.classList.remove('squad-dragging');ghost?.remove();ghost=null;try{await finish(target);}catch(err){console.error(err);toast('No se pudo actualizar la plantilla.');}}
  drag=null;
 },{passive:true,signal:controller.signal});
 view.addEventListener('pointercancel',e=>{if(!drag||e.pointerId!==drag.pointerId)return;drag.source.classList.remove('is-dragging');clearTarget();document.body.classList.remove('squad-dragging');ghost?.remove();ghost=null;drag=null;},{passive:true,signal:controller.signal});
 view.addEventListener('click',e=>{const clear=e.target.closest('[data-clear-bench]');if(clear){e.preventDefault();e.stopPropagation();const slot=Number(clear.dataset.clearBench);if(Array.isArray(active.benchIds))active.benchIds[slot]=null;putCareer(active).then(()=>{renderView();toast('Hueco de banquillo liberado.');});return;}if(dragJustEnded){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();dragJustEnded=false;}},{capture:true,signal:controller.signal});
}

function buildMarketCatalogue(){
 const affiliation=new Map();
 Object.entries(UNIVERSE_TEAMS).forEach(([universeId,teams])=>teams.forEach(team=>team.players.forEach(name=>{
  if(!affiliation.has(name))affiliation.set(name,{universeId,planet:PLANETS.some(p=>p.name===team.planet)?team.planet:''});
 })));
 // La base del mercado parte de los personajes canon que ya tienen ficha deportiva en los clubes.
 UNIVERSES.forEach(u=>{for(const name of [u.kaioshin,u.destroyer,u.angel])if(!affiliation.has(name))affiliation.set(name,{universeId:u.id,planet:'Mundo Sagrado'});});[DIVINE_AUTHORITIES.supreme,...DIVINE_AUTHORITIES.rulers].forEach(name=>{if(!affiliation.has(name))affiliation.set(name,{universeId:'U7',planet:'Mundo de los Dioses'});});const names=[...new Set([...CHARACTERS.filter(isPlayableCharacter),...affiliation.keys()].filter(isPlayableCharacter))];
 marketPlayers=names.map((name,i)=>{
  const origin=affiliation.get(name)||{universeId:'U7',planet:'Planeta desconocido'},p=makePlayer(name,713+i*819,i);
  p.id=`market-${slug(name)}`;p.value=Math.round((p.rating*p.rating*950)/1000)*1000;
  p.universeId=origin.universeId;p.universeName=UNIVERSES.find(u=>u.id===origin.universeId)?.name||'Universo no registrado';
  p.planet=origin.planet||'';p.origin=p.planet||'Planeta no especificado';p.isCanonCharacter=true;
  return p;
 });
}
function marketCardHTML(p){
 const owned=active.roster.some(x=>x.name.toLowerCase()===p.name.toLowerCase());
 const tier=(p.tier||'BRONCE').toLowerCase();
 return `<article class="market-player-card" data-market-card>
  <div class="market-card-main">
   <div class="market-card-portrait">${portraitHTML(p,true)}<span class="market-tier-tag ${tier}">${safe(p.tier||'BRONCE')}</span></div>
   <div class="market-card-info">
    <div class="market-card-kicker">${safe(p.universeName)} · ${safe(p.planet||'ORIGEN DESCONOCIDO')}</div>
    <h3>${safe(p.name)}</h3>
    <div class="market-card-meta"><span>${safe(p.position)}</span><span>${p.age} AÑOS</span><span>POT ${p.potential}</span></div>
    <div class="market-card-rating ${tier}"><b>${p.rating}</b><small>MEDIA</small></div>
   </div>
  </div>
  <div class="market-card-stats"><span><small>RITMO</small><b>${p.pace}</b></span><span><small>TIRO</small><b>${p.shooting}</b></span><span><small>PASE</small><b>${p.passing}</b></span><span><small>REGATE</small><b>${p.dribbling}</b></span></div>
  <footer class="market-card-footer"><div><small>VALOR ESTIMADO</small><b>${money(p.value)}</b></div><button class="btn small ${owned?'market-owned':'market-sign'}" data-buy="${safe(p.id)}" ${owned?'disabled':''}>${owned?'EN PLANTILLA':'VER JUGADOR  →'}</button></footer>
 </article>`;
}
function marketHTML(){
 if(!marketPlayers.length)buildMarketCatalogue();
 return marketPlayers.map(marketCardHTML).join('');
}
function wireMarket(){
 const list=$('#market-list');if(!list)return;
 const controls=['#market-search','#market-universe','#market-planet','#market-position','#market-tier','#market-rating-min','#market-potential-min','#market-max','#market-age','#market-sort'];
 const filter=()=>{
  const q=($('#market-search').value||'').trim().toLocaleLowerCase('es'),universe=$('#market-universe').value,planet=$('#market-planet').value,pos=$('#market-position').value,tier=$('#market-tier').value,minRating=+$('#market-rating-min').value,minPotential=+$('#market-potential-min').value,max=+$('#market-max').value,maxAge=+$('#market-age').value,sort=$('#market-sort').value;
  $('#market-rating-out').textContent=minRating;$('#market-potential-out').textContent=minPotential;
  let results=marketPlayers.filter(p=>p.name.toLocaleLowerCase('es').includes(q)&&(!universe||p.universeId===universe)&&(!planet||(planet==='__unknown'?!p.planet:p.planet===planet))&&(!pos||p.position===pos)&&(!tier||p.tier===tier)&&p.rating>=minRating&&p.potential>=minPotential&&p.value<=max&&p.age<=maxAge);
  results.sort((a,b)=>sort==='potential'?b.potential-a.potential:sort==='value-asc'?a.value-b.value:sort==='value-desc'?b.value-a.value:sort==='age'?a.age-b.age:sort==='name'?a.name.localeCompare(b.name,'es'):b.rating-a.rating);
  $('#market-count').textContent=`${results.length} de ${marketPlayers.length} objetivos encontrados`;
  list.innerHTML=results.length?results.map(marketCardHTML).join(''):'<div class="market-empty"><b>No hay jugadores que coincidan con esos filtros.</b><span>Prueba a ampliar la búsqueda o reinicia los filtros.</span></div>';
  list.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>openMarketPlayer(b.dataset.buy));
 };
 controls.forEach(sel=>{const el=$(sel);el?.addEventListener(el.type==='range'?'input':'change',filter);if(el&&el.type==='search')el.addEventListener('input',filter);});
 $('#market-reset')?.addEventListener('click',()=>{controls.forEach(sel=>{const el=$(sel);if(!el)return;el.value=el.id==='market-sort'?'rating':el.id==='market-rating-min'||el.id==='market-potential-min'?'35':el.id==='market-max'?'999999999':el.id==='market-age'?'99':'';});filter();});
 filter();
}
function openMarketPlayer(id){
 const p=marketPlayers.find(x=>x.id===id);if(!p)return;
 if(active.roster.some(x=>x.name.toLowerCase()===p.name.toLowerCase())){toast('Este personaje ya está en tu plantilla.');return;}
 const modal=document.createElement('div');modal.className='modal-backdrop';
 modal.innerHTML=`<div class="offer-modal market-player-modal"><button class="modal-close">✕</button><div class="market-scout-card">${portraitHTML(p,true)}<div><div class="eyebrow">INFORME DE OJEADOR · ${safe(p.universeName)}</div><h2>${safe(p.name)}</h2><p>${safe(p.planet||'Planeta no especificado')} · ${p.position} · ${p.age} años</p><div class="market-modal-rating ${p.tier.toLowerCase()}"><b>${p.rating}</b><span>${p.tier}</span><small>POT ${p.potential}</small></div></div></div><div class="market-attributes"><span>RITMO <b>${p.pace}</b></span><span>TIRO <b>${p.shooting}</b></span><span>PASE <b>${p.passing}</b></span><span>REGATE <b>${p.dribbling}</b></span><span>DEFENSA <b>${p.defending}</b></span><span>FÍSICO <b>${p.physical}</b></span></div><div class="market-origin-line"><span>PROCEDENCIA</span><b>${safe(p.universeName)} · ${safe(p.planet||'Planeta no especificado')}</b></div><p>Valor estimado: <b>${money(p.value)}</b></p><label>Oferta de traspaso (€)<input id="offer-fee" type="number" min="1" step="50000" value="${p.value}"/></label><label>Duración del contrato<select id="offer-years"><option>3</option><option>2</option><option>4</option><option>5</option></select></label><div class="offer-actions"><button class="btn ghost" id="cancel-offer">VOLVER</button><button class="btn primary" id="send-offer">COMPRAR JUGADOR</button></div><small>La oferta no se ejecuta al instante: el club responderá con una contraoferta que podrás aceptar, mejorar o rechazar.</small></div>`;
 document.body.append(modal);const close=()=>modal.remove();modal.querySelector('.modal-close').onclick=close;modal.querySelector('#cancel-offer').onclick=close;modal.onclick=e=>{if(e.target===modal)close();};
 modal.querySelector('#send-offer').textContent='ENVIAR OFERTA';modal.querySelector('#send-offer').onclick=()=>{const fee=Math.max(0,+modal.querySelector('#offer-fee').value||0);if(fee<=0){toast('Introduce una oferta válida.');return;}if(active.budget<fee){toast('No tienes presupuesto suficiente para esa oferta.');return;}ensureTransferState();if(active.roster.some(x=>x.name.toLowerCase()===p.name.toLowerCase())){toast('Este jugador ya está en tu plantilla.');return;}const counter=Math.max(Math.round(p.value*1.08/10000)*10000,Math.round(fee*1.16/10000)*10000);active.pendingDeals.push({id:'deal-'+Date.now(),playerName:p.name,club:p.universeName,fee,counter,contract:+modal.querySelector('#offer-years').value,status:'Pendiente',date:active.date});active.news.push({date:active.date,title:'Negociación abierta por '+p.name,body:'Oferta enviada por '+money(fee)+'. El club vendedor responde con una contraoferta de '+money(counter)+'.',type:'transfer'});close();putCareer(active).then(()=>{tab='transfers';renderGame();toast('Oferta enviada. Ya puedes negociar desde Traspasos.');});};
}

function ensureTransferState(){if(!Array.isArray(active.incomingOffers))active.incomingOffers=[];if(!Array.isArray(active.pendingDeals))active.pendingDeals=[];if(!Array.isArray(active.transfers))active.transfers=[];}
function createIncomingOffer(player){ensureTransferState();if(!player||active.incomingOffers.some(o=>o.playerId===player.id&&o.status==='Pendiente'))return;const clubs=careerLeagueClubs().filter(c=>c.id!==active.club.id);if(!clubs.length)return;const club=clubs[Math.floor(Math.random()*clubs.length)],fee=Math.round((player.value||1000000)*(.82+Math.random()*.42)/10000)*10000;active.incomingOffers.push({id:'in-'+Date.now()+'-'+Math.floor(Math.random()*9999),playerId:player.id,playerName:player.name,club:club.name,fee,date:active.date,status:'Pendiente'});active.news.push({date:active.date,title:'Oferta recibida por '+player.name,body:club.name+' presenta una oferta de '+money(fee)+'.',type:'transfer'});}
function rejectIncomingOffer(id){ensureTransferState();const o=active.incomingOffers.find(x=>x.id===id);if(!o)return;o.status='Rechazada';active.transfers.push({name:o.playerName,fee:o.fee,date:active.date,status:'Oferta rechazada · '+o.club});putCareer(active).then(()=>{renderView();toast('Has rechazado la oferta.');});}
function acceptIncomingOffer(id){ensureTransferState();const o=active.incomingOffers.find(x=>x.id===id),p=active.roster.find(x=>x.id===o?.playerId);if(!o||!p||o.status!=='Pendiente')return;const fee=o.fee;if((active.starterIds||[]).includes(p.id))active.starterIds=active.starterIds.filter(x=>x!==p.id);active.roster=active.roster.filter(x=>x.id!==p.id);active.budget=(active.budget||0)+fee;active.income=(active.income||0)+fee;o.status='Aceptada';active.transfers.push({name:p.name,fee,date:active.date,status:'Venta completada · '+o.club});active.news.push({date:active.date,title:p.name+' abandona el club',body:'Traspasado a '+o.club+' por '+money(fee)+'.',type:'transfer'});putCareer(active).then(()=>{renderGame();toast('Venta completada.');});}
function respondToNegotiation(id,action){ensureTransferState();const d=active.pendingDeals.find(x=>x.id===id);if(!d||d.status!=='Pendiente')return;if(action==='reject'){d.status='Rechazada';active.transfers.push({name:d.playerName,fee:d.fee,date:active.date,status:'Negociación rechazada'});putCareer(active).then(()=>{renderView();toast('Negociación rechazada.');});return;}const fee=action==='counter'?Math.round(d.counter*1.04/10000)*10000:d.counter;if(active.budget<fee){toast('No tienes presupuesto suficiente.');return;}const p=marketPlayers.find(x=>x.name===d.playerName)||makePlayer(d.playerName,Math.floor(Math.random()*999999),0);if(active.roster.some(x=>x.name===p.name)){toast('El jugador ya está en tu plantilla.');return;}const signing={...p,id:'pl-transfer-'+Date.now(),value:fee,contract:d.contract||3,morale:75,fitness:100,energy:100,goals:0,assists:0,apps:0,injury:null};active.budget-=fee;active.roster.push(signing);d.status='Fichaje completado';active.transfers.push({name:p.name,fee,date:active.date,contract:signing.contract,status:'Fichaje completado'});active.news.push({date:active.date,title:p.name+' ficha por '+active.club.name,body:'Acuerdo cerrado por '+money(fee)+'.',type:'transfer'});putCareer(active).then(()=>{renderGame();toast('¡Negociación cerrada!');});}
function upgradeStadium(){if(active.budget<2500000){toast('Presupuesto insuficiente para esta mejora.');return;}active.budget-=2500000;active.club.capacity=(active.club.capacity||16000)+2500;active.club.reputation+=2;active.expenses=(active.expenses||0)+2500000;active.news.push({date:active.date,title:'Mejoras en el estadio',body:'Han comenzado las obras para ampliar y modernizar las instalaciones.',type:'club'});save();toast('Mejora del estadio completada.');}
function calendarHTML(){
 if(!active.calendar.length)generateSchedule();if(!calendarMonth)calendarMonth=active.date.slice(0,7);
 const [yy,mm]=calendarMonth.split('-').map(Number),first=new Date(yy,mm-1,1),days=new Date(yy,mm,0).getDate(),offset=(first.getDay()+6)%7;
 const monthName=first.toLocaleDateString('es-ES',{month:'long',year:'numeric'});const byDate=new Map(active.calendar.map(m=>[m.date,m]));
 const cells=[];for(let i=0;i<offset;i++)cells.push('<div class="calendar-day empty"></div>');
 for(let day=1;day<=days;day++){const key=`${yy}-${String(mm).padStart(2,'0')}-${String(day).padStart(2,'0')}`,m=byDate.get(key),isToday=key===active.date;cells.push(`<div class="calendar-day ${m?'has-event':''} ${m?.played?'played':''} ${isToday?'today':''}"><span class="day-number">${day}</span>${m?`<button class="calendar-event ${m.played?'complete':''}" ${!m.played&&m.round===active.played+1?'data-play="'+m.round+'"':''}><b>${m.played?m.result:'LIGA'}</b><small>${safe(m.opponent)}</small></button>`:''}</div>`);}
 while(cells.length%7)cells.push('<div class="calendar-day empty"></div>');
 const prev=new Date(yy,mm-2,1),next=new Date(yy,mm,1);
 return `<section class="calendar-app"><div class="calendar-app-head"><div><small>CALENDARIO DE COMPETICIÓN</small><h2>${monthName.charAt(0).toUpperCase()+monthName.slice(1)}</h2></div><div class="calendar-nav"><button id="calendar-prev">‹</button><button id="calendar-today">HOY</button><button id="calendar-next">›</button></div></div><div class="calendar-weekdays">${['LUN','MAR','MIÉ','JUE','VIE','SÁB','DOM'].map(x=>`<span>${x}</span>`).join('')}</div><div class="calendar-grid">${cells.join('')}</div><div class="calendar-legend"><span><i></i> Jornada de liga</span><span><i class="played-dot"></i> Partido disputado</span><span><i class="today-dot"></i> Fecha actual</span></div></section><section class="calendar-agenda"><div class="panel-heading"><div><small>PRÓXIMOS COMPROMISOS</small><h3>Agenda del equipo</h3></div><span>${active.calendar.filter(m=>!m.played).length} PENDIENTES</span></div>${active.calendar.filter(m=>!m.played).slice(0,5).map(m=>`<div class="calendar-row"><span>J${m.round}</span><div><b>${safe(active.club.name)} vs ${safe(m.opponent)}</b><small>${dateFmt(m.date)} · Liga universal</small></div><strong>PENDIENTE</strong><button class="btn small" data-play="${m.round}">VER PARTIDO</button></div>`).join('')||'<div class="note-card">No quedan jornadas pendientes en el calendario.</div>'}</section>`;
}
function generateSchedule(){const clubs=careerLeagueClubs().filter(c=>c.division===active.club.division&&c.id!==active.club.id);active.calendar=[];if(!clubs.length)return;const start=new Date(active.date);for(let r=1;r<=14;r++){const d=new Date(start);d.setDate(d.getDate()+r*4);const rival=clubs[(r-1)%clubs.length];active.calendar.push({round:r,date:localDateKey(d),type:'match',opponent:rival.name,opponentId:rival.id,played:false,home:r<=7,leg:r<=7?1:2});}}
function finishSeason(){
 const first=buildLeagueTable(1),second=buildLeagueTable(2),overrides=active.league.divisionOverrides||{};
 const divisionChampion=(active.club.division===1?first:second)[0];if(divisionChampion?.clubId===active.club.id)awardTournamentPrize(active.club.division===1?5000000:2000000,'Premio de campeón de liga','Tu equipo termina la temporada como campeón de su división.');
 const promoted=second.slice(0,2),relegated=first.slice(-2);
 promoted.forEach(t=>{overrides[t.clubId]=1;});relegated.forEach(t=>{overrides[t.clubId]=2;});
 active.league.divisionOverrides=overrides;
 active.club.division=overrides[active.club.id]||active.club.division;
 active.league.clubDivision=active.club.division;
 active.season++;active.day=1;active.played=0;active.wins=0;active.draws=0;active.losses=0;active.leaguePoints=0;active.goalsFor=0;active.goalsAgainst=0;
 const nextDate=new Date(active.date);nextDate.setDate(nextDate.getDate()+7);active.date=localDateKey(nextDate);
 active.roster.forEach(p=>{p.goals=0;p.assists=0;p.apps=0;p.fitness=Math.max(70,p.fitness||70);p.energy=100;});
 active.calendar=[];generateSchedule();active.interuniversalCup={name:'Copa Interuniversal',status:'Pendiente',season:active.season,participants:[]};active.tournaments={};
 active.news.push({date:active.date,title:'Comienza la temporada '+active.season,body:'Ascensos: '+promoted.map(t=>t.club).join(', ')+'. Descensos: '+relegated.map(t=>t.club).join(', ')+'. Tu equipo competirá en la División '+active.club.division+'.',type:'competition'});
 putCareer(active).then(()=>{renderGame();toast('Nueva temporada: ascensos y descensos aplicados.');});
}
function advanceDay(){const d=new Date(active.date);d.setDate(d.getDate()+1);active.date=localDateKey(d);active.day++;active.roster.forEach(p=>{p.fitness=Math.min(100,p.fitness+Math.round(2+Math.random()*5));p.energy=Math.min(100,p.energy+4);if(p.injury&&Math.random()<.2)p.injury=null;});if(active.day%3===0){const p=active.roster[Math.floor(Math.random()*active.roster.length)];if(p&&p.fitness<55){p.fitness=Math.max(30,p.fitness-4);active.news.push({date:active.date,title:'Carga de entrenamiento elevada',body:`${p.name} necesita controlar la fatiga y recuperar energía.`,type:'medical'});}}if(!active.calendar.length)generateSchedule();const listed=(active.roster||[]).filter(p=>p.transferListed);if(listed.length&&Math.random()<.58)createIncomingOffer(listed[Math.floor(Math.random()*listed.length)]);const match=active.calendar.find(m=>!m.played);if(match&&match.date<=active.date){active.news.push({date:active.date,title:'Día de partido',body:`Se acerca el encuentro frente a ${match.opponent}.`,type:'match'});}save();toast('Has avanzado un día.');}
function showCodexCharacter(name){
 const form=CHARACTER_FORMS.find(x=>normalizeCharacterName(x.name)===normalizeCharacterName(name));
 const base=form?.base||name,related=CHARACTER_FORMS.filter(x=>normalizeCharacterName(x.base)===normalizeCharacterName(base));
 const rating=powerRating(name),tier=ratingTier(rating),lore=characterLore[normalizeCharacterName(name)]||characterLore[normalizeCharacterName(base)]||{};
 const universe=UNIVERSES.find(u=>[u.kaioshin,u.destroyer,u.angel].some(x=>normalizeCharacterName(x)===normalizeCharacterName(name)))?.name||'Multiverso Dragon Ball';
 const player=active?.roster?.find(p=>normalizeCharacterName(p.name)===normalizeCharacterName(name));
 const position=player?.position||playerPosition(name)||'Sin asignar';
 const race=lore.race||(/goku|vegeta|broly|bardock|saiyan|trunks|gohan/i.test(name)?'Saiyan':/freezer|cooler|zarbon/i.test(name)?'Demonio del frío':/piccolo|nail|slug/i.test(name)?'Namekiano':/androide|android|cell/i.test(name)?'Androide':/boo|majin/i.test(name)?'Majin':'No especificada');
 const description=lore.description|| (form
  ? name+' es una transformación de '+base+'. En GALACTIC CAREER esta evolución tiene una valoración propia y representa un aumento de sus capacidades respecto a su estado anterior.'
  : name+' forma parte del universo Dragon Ball. Su ficha de juego recoge su valoración futbolística y sus datos de personaje.');
 const source='https://dragonball.fandom.com/es/wiki/'+encodeURIComponent(name.replace(/ /g,'_'));
 const modal=document.createElement('div');modal.className='modal-backdrop codex-modal-backdrop';
 modal.innerHTML=`<article class="codex-detail-modal codex-dossier"><button class="modal-close" aria-label="Cerrar">✕</button><div class="codex-detail-hero"><div class="codex-detail-portrait" data-dossier-portrait>${portraitHTML({name},true)}</div><div class="codex-detail-heading"><span class="eyebrow">${form?'ARCHIVO DE TRANSFORMACIONES':'ENCICLOPEDIA GALÁCTICA'}</span><h2>${safe(name)}</h2><p>${form?'Evolución de '+safe(base):'Ficha oficial del personaje'}</p><div class="codex-detail-rating ${tier.toLowerCase()}"><b>${rating}</b><span>MEDIA EN EL JUEGO · ${tier}</span></div><div class="codex-rating-context">Escala comparativa propia del juego, ajustada a la etapa de saga indicada; no son cifras oficiales</div></div></div><section class="codex-biography"><div class="codex-section-kicker">PERFIL DEL PERSONAJE</div><p data-dossier-description>${safe(description)}</p></section><div class="codex-detail-facts"><div><small>PERSONAJE BASE</small><b>${safe(base)}</b></div><div><small>POSICIÓN EN EL CAMPO</small><b>${safe(position)}</b></div><div><small>RAZA</small><b data-dossier-race>${safe(race)}</b></div><div><small>AFILIACIÓN</small><b data-dossier-affiliation>${safe(lore.affiliation||'No especificada')}</b></div><div><small>PLANETA DE ORIGEN</small><b data-dossier-planet>${safe(lore.planet||'No especificado')}</b></div><div><small>KI REGISTRADO</small><b data-dossier-ki>${safe(lore.ki||'No disponible')}</b></div><div><small>POTENCIAL DE JUEGO</small><b>${player?.potential??Math.min(99,rating+3)}</b></div><div><small>SAGA / CONTINUIDAD</small><b>${safe(form?.saga||'Ficha de personaje')}</b></div><div><small>FORMA</small><b>${form?'Evolución '+form.form:'Estado base / personaje'}</b></div></div><section class="codex-detail-section"><h3>Transformaciones relacionadas</h3><div class="codex-form-list">${related.length?related.map(f=>`<button type="button" data-codex-form="${safe(f.name)}" class="${normalizeCharacterName(f.name)===normalizeCharacterName(name)?'selected':''}" >${safe(f.name)} · ${powerRating(f.name)} · ${safe(f.saga||'Saga no asignada')}</button>`).join(''):'<span class="codex-no-forms">No hay evoluciones registradas para este personaje.</span>'}</div></section><div class="codex-detail-footer"><a href="${source}" target="_blank" rel="noopener noreferrer">CONSULTAR DRAGON BALL WIKI ↗</a><button type="button" class="btn secondary" data-codex-close>CERRAR FICHA</button></div><small class="codex-disclaimer">La media y el potencial son valores de equilibrio del juego, no estadísticas oficiales de Dragon Ball. La descripción procede de la base de datos comunitaria cuando está disponible.</small></article>`;
 document.body.append(modal);
 const close=()=>modal.remove();modal.querySelector('.modal-close').onclick=close;modal.querySelector('[data-codex-close]').onclick=close;
 modal.querySelectorAll('[data-codex-form]').forEach(button=>button.onclick=()=>{close();showCodexCharacter(button.dataset.codexForm);});
 modal.onclick=event=>{if(event.target===modal)close();};
 // Recupera la ficha completa por ID: incluye retrato y transformaciones exactas.
 const lookupName=form?base:name;
 const needsDescription=!lore.description;
 const needsPortrait=!characterArtUrl(name);
 if(needsDescription||needsPortrait){
  const api='https://dragonball-api.com/api/';
  const compact=value=>normalizeCharacterName(value)
   .replace(/^son/,'').replace(/freezer/g,'frieza').replace(/vegito/g,'vegetto')
   .replace(/supersaiyan1/g,'ssj').replace(/supersaiyan2/g,'ssj2').replace(/supersaiyan3/g,'ssj3').replace(/supersaiyan4/g,'ssj4')
   .replace(/supersaiyangod/g,'ssjgod').replace(/supersaiyanblue/g,'ssjb').replace(/ultrainstinto/g,'ultrainstinct');
  const paintPortrait=()=>{
   const image=characterArtUrl(name);
   if(image&&modal.isConnected)modal.querySelector('[data-dossier-portrait]').innerHTML=portraitHTML({name},true);
  };
  fetch(api+'characters?name='+encodeURIComponent(lookupName),{headers:{Accept:'application/json'}})
   .then(response=>response.ok?response.json():null)
   .then(async payload=>{
    if(!modal.isConnected||!payload)return;
    const entries=Array.isArray(payload)?payload:(payload?.items||[]);
    let record=entries.find(item=>normalizeCharacterName(item.name)===normalizeCharacterName(lookupName))||entries[0];
    if(record?.id){
     try{const detailResponse=await fetch(api+'characters/'+record.id,{headers:{Accept:'application/json'}});if(detailResponse.ok)record=await detailResponse.json();}catch{}
    }
    if(!modal.isConnected||!record)return;
    if(record.image)cacheCharacterArt(base,record.image);
    const transformations=Array.isArray(record.transformations)?record.transformations:[];
    if(form){
     const wanted=compact(name);
     const exact=transformations.find(item=>compact(item.name)===wanted);
     const candidate=exact||transformations.find(item=>{
      const actual=compact(item.name);
      return actual&&wanted&&(actual.includes(wanted)||wanted.includes(actual))&&Math.min(actual.length,wanted.length)>=6;
     });
     if(candidate?.image)cacheCharacterArt(name,candidate.image,true);
    }else if(record.image)cacheCharacterArt(name,record.image);
    if(record.description){
     const textDescription=form?'Transformación de '+base+'. '+record.description:record.description;
     modal.querySelector('[data-dossier-description]').textContent=textDescription;
     characterLore[normalizeCharacterName(base)]={description:record.description,race:record.race||race,gender:record.gender||'',affiliation:record.affiliation||'',ki:record.ki||'',maxKi:record.maxKi||'',planet:record.originPlanet?.name||''};
     try{localStorage.setItem(LORE_CACHE_KEY,JSON.stringify(characterLore));}catch{}
    }
    if(record.race)modal.querySelector('[data-dossier-race]').textContent=record.race;
    if(record.affiliation)modal.querySelector('[data-dossier-affiliation]').textContent=record.affiliation;
    if(record.originPlanet?.name)modal.querySelector('[data-dossier-planet]').textContent=record.originPlanet.name;
    if(record.ki)modal.querySelector('[data-dossier-ki]').textContent=record.ki;
    paintPortrait();
    if(!characterArtUrl(name))resolveCharacterPortrait(name).then(paintPortrait);
   }).catch(error=>console.warn('No se pudo recuperar la ficha de '+name,error));
  // Los personajes fuera del catálogo comunitario también buscan un retrato exacto en la Wiki.
  if(needsPortrait)resolveCharacterPortrait(name).then(()=>{
   if(modal.isConnected){const image=characterArtUrl(name);if(image)modal.querySelector('[data-dossier-portrait]').innerHTML=portraitHTML({name},true);}
  });
  if(!lore.description)resolveCharacterWikiDescription(name,modal);
 }
}
function showPlayer(id){const p=active.roster.find(x=>x.id===id);if(!p)return;const modal=document.createElement('div');modal.className='modal-backdrop';modal.innerHTML=`<div class="player-modal"><button class="modal-close">✕</button><div class="player-modal-art" style="--player-hue:${(p.rating*4)%360}">${portraitHTML(p,true)}<div><small>${p.position} · ${p.race}</small><h2>${safe(p.name)}</h2><strong class="modal-ovr ${p.tier?.toLowerCase()||'bronze'}">${p.rating}<small>${p.tier||'BRONCE'}</small></strong></div></div><div class="player-modal-body"><div class="player-meta"><span>EDAD<b>${p.age}</b></span><span>POTENCIAL<b>${p.potential}</b></span><span>VALOR<b>${money(p.value)}</b></span><span>CONTRATO<b>${p.contract} años</b></span></div><h3>Atributos futbolísticos</h3>${[['Ritmo',p.pace],['Tiro',p.shooting],['Pase',p.passing],['Regate',p.dribbling],['Defensa',p.defending],['Físico',p.physical],['Resistencia',p.stamina],['Control de Ki',p.ki]].map(([n,val])=>`<div class="attribute"><span>${n}</span><div><i style="width:${val}%"></i></div><b>${val}</b></div>`).join('')}<h3>Transformaciones</h3><div class="tag-list">${(Array.isArray(p.transformations)?p.transformations:[]).map(t=>`<span>${safe(t)}</span>`).join('')}</div><h3>Gestión de plantilla</h3><div class="player-actions"><button class="btn secondary" id="toggle-starter">${(active.starterIds||active.roster.slice(0,11).map(x=>x.id)).includes(p.id)?'Mandar al banquillo':'Añadir al 11 titular'}</button><button class="btn secondary" id="list-player">PONER EN VENTA</button><button class="btn ghost" id="close-player">CERRAR</button></div></div></div>`;document.body.append(modal);modal.querySelector('.modal-close').onclick=()=>modal.remove();modal.querySelector('#close-player').onclick=()=>modal.remove();modal.querySelector('#list-player').onclick=()=>{ensureTransferState();p.transferListed=true;createIncomingOffer(p);putCareer(active).then(()=>{modal.remove();toast(p.name+' está disponible en el mercado.');});};modal.querySelector('#toggle-starter').onclick=()=>{const roster=active.roster||[];if(!Array.isArray(active.starterIds))active.starterIds=roster.slice(0,11).map(x=>x.id);const ids=active.starterIds.slice();while(ids.length<11)ids.push(null);const isStarter=ids.includes(p.id);if(isStarter){ids[ids.indexOf(p.id)]=null;active.starterIds=ids;}else{const empty=ids.findIndex(id=>!id);if(empty>=0){ids[empty]=p.id;active.starterIds=ids;}else{const same=ids.map(id=>roster.find(x=>x.id===id)).filter(Boolean);const replace=same.find(x=>x.position===p.position)||same.slice().sort((a,b)=>(a.rating||0)-(b.rating||0))[0];active.starterIds=ids.map(id=>id===replace?.id?p.id:id);}}putCareer(active).then(()=>{modal.remove();renderView();toast(isStarter?'Jugador enviado al banquillo.':'¡Jugador incorporado al once!');});};modal.onclick=e=>{if(e.target===modal)modal.remove();};}
function slug(s){return String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');}
function downloadBackup(data,name){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;a.click();URL.revokeObjectURL(url);toast('Copia de seguridad exportada.');}
async function renderSaveList(){const list=await getCareers();$('#save-list').innerHTML=list.length?list.map(c=>`<div class="calendar-row"><div><b>${safe(c.name)}</b><small>${safe(c.universeName)} · ${safe(c.club.name)}</small></div><strong>${dateFmt(c.updatedAt)}</strong></div>`).join(''):'No hay otras carreras guardadas.';}
$('#import-file').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{const data=JSON.parse(await file.text());const n=await importBackup(data);careers=await getCareers();toast(`Copia importada (${n} carreras).`);if(active)renderGame();else renderHome();}catch(err){alert(err.message||'No se pudo importar el archivo.');}e.target.value='';});
function playMatch(){
 if(matchTimer){clearInterval(matchTimer);cancelAnimationFrame(matchTimer);matchTimer=null;}
 if(!Array.isArray(active.calendar))active.calendar=[];
 if(!active.calendar.some(m=>!m.played))generateSchedule();
 if(!Array.isArray(active.roster))active.roster=[];
 if(active.roster.length<11&&active.club){
  const generated=makeRoster(active.club,'');
  if(Array.isArray(generated)&&generated.length)active.roster=generated;
 }
 const next=active.calendar.find(m=>!m.played);
 if(!next){toast('No hay partidos pendientes.');return;}
 const rivalClub=careerLeagueClubs().find(c=>c.name===next.opponent)||generateUniverseClubs(active.universeId).find(c=>c.name===next.opponent);
 const opponentName=rivalClub?.name||next.opponent;
 const activeAtHome=next.home!==false;
 const homeName=activeAtHome?active.club.name:opponentName;
 const awayName=activeAtHome?opponentName:active.club.name;
 const modal=document.createElement('div');modal.className='match-screen turn-match-screen live-match-screen';
 modal.innerHTML='<header class="live-match-header"><div class="live-match-brand"><span class="live-league-tag">GALACTIC LEAGUE · JORNADA '+next.round+'</span><b>'+safe(homeName)+' <i>VS</i> '+safe(awayName)+'</b></div><div class="live-header-actions"><span class="live-status"><i></i> EN DIRECTO</span><button class="modal-close" id="live-exit">✕</button></div></header>'+
 '<section class="live-scoreboard"><div class="live-team-score home"><small>'+safe(homeName)+'</small><strong id="live-home-score">0</strong></div><div class="live-clock"><b id="match-minute">00:00</b><span id="live-period">1ª PARTE</span></div><div class="live-team-score away"><small>'+safe(awayName)+'</small><strong id="live-away-score">0</strong></div></section>'+
 '<div class="live-time-track"><i id="live-time-progress"></i></div>'+
 '<div class="live-match-layout"><main class="live-match-main">'+
 '<section class="live-pitch-wrap"><div class="live-pitch"><canvas id="live-pitch-canvas" width="840" height="560" aria-label="Campo de fútbol 2D con jugadores animados"></canvas><div class="live-pitch-label" id="live-pitch-label">SAQUE INICIAL</div><div class="live-match-moment" id="live-match-moment" aria-live="polite"></div></div></section>'+
 '<section class="live-flow-panel"><div class="live-feed-heading"><span><i class="live-live-dot"></i> CRÓNICA EN VIVO</span><small id="live-phase-label">PARTIDO EN JUEGO</small></div><div class="live-latest-event" id="live-latest-event">El árbitro da comienzo al encuentro.</div><div class="live-feed" id="live-feed"></div></section>'+
 '<section class="live-match-meters"><div class="live-meter-card"><div><b>IMPULSO</b><strong id="live-momentum-value">50%</strong></div><i class="live-meter-track"><em id="live-momentum-bar"></em></i><small id="live-momentum-label">PARTIDO EQUILIBRADO</small></div><div class="live-meter-card"><div><b>ENERGÍA DEL EQUIPO</b><strong id="live-energy-value">100%</strong></div><i class="live-meter-track energy"><em id="live-energy-bar"></em></i><small id="live-energy-label">PLANTILLA FRESCA</small></div></section><section class="live-opportunity" id="live-opportunity"><div class="live-opportunity-idle"><span class="live-idle-pulse"></span><b>El juego está en marcha</b><small>Las ocasiones aparecerán aquí. El reloj no se detiene.</small></div></section>'+
 '<section class="live-tactics"><div class="live-tactics-label"><b>PLAN DE JUEGO</b><small>CAMBIA TU ENFOQUE EN CUALQUIER MOMENTO</small></div><div class="live-tactics-buttons"><button data-live-tactic="attack">⚡ ATAQUE</button><button data-live-tactic="balanced" class="selected">◉ EQUILIBRADO</button><button data-live-tactic="defend">▤ DEFENSIVO</button></div><button id="live-super-attack" class="live-boost-btn">✦ SUPERATAQUE <small>1 USO</small></button></section>'+
 '<section class="live-subs"><div><b>CAMBIOS</b><small id="live-subs-count">0/3</small></div><select id="live-sub-out" aria-label="Jugador que sale"></select><span>POR</span><select id="live-sub-in" aria-label="Jugador que entra"></select><button id="live-sub-apply">CONFIRMAR</button></section>'+
 '</main><aside class="live-match-aside"><section class="live-aside-card"><h3>ESTADÍSTICAS</h3><div id="live-stats"></div></section><section class="live-aside-card"><h3>ALINEACIÓN</h3><div id="live-lineup"></div></section><section class="live-aside-card live-bench-card"><h3>SUPLENTES</h3><div id="live-bench"></div></section><button id="match-auto" class="live-quick-sim">⏩ SIMULAR RESTO DEL PARTIDO</button><button id="match-finish" class="live-forfeit">FINALIZAR PARTIDO</button></aside></div>';
 document.body.append(modal);
 let minute=0,userGoals=0,rivalGoals=0,shotsUser=0,shotsRival=0,cornersUser=0,cornersRival=0,attacksUser=0,attacksRival=0,passesUser=0,subsUsed=0;
 let momentum=50;let playerEnergy;
 let homePossession=true,fieldPosition=48,mentality='balanced',superAttackAvailable=true,matchEnded=false,activeEvent=null,nextEventAt=.8,lastTick=performance.now(),lastUi=0,userPossessionTime=0,rivalPossessionTime=0;
 const rand=seeded((Date.now()^Math.floor(Math.random()*1e9))>>>0);
 const roster=active.roster||[];
 if(!Array.isArray(active.starterIds))active.starterIds=roster.slice(0,11).map(p=>p.id);
 if(!Array.isArray(active.benchIds))active.benchIds=roster.filter(p=>!active.starterIds.includes(p.id)).slice(0,7).map(p=>p.id);
 const starters=active.starterIds.filter(Boolean).map(id=>roster.find(p=>p.id===id)).filter(Boolean);
 const fill=roster.filter(p=>!starters.some(x=>x.id===p.id)).sort((x,y)=>(y.rating||0)-(x.rating||0));
 const userRoster=[...starters,...fill].slice(0,11);
 while(userRoster.length<11&&roster[userRoster.length])userRoster.push(roster[userRoster.length]);
 const awayRoster=rivalClub?makeRoster(rivalClub,'').slice(0,11):[];

 const rivalPlayers=awayRoster.length?awayRoster:roster.slice(0,11);
 // Inicializar energía solo cuando ambos onces ya existen (evita ReferenceError por TDZ).
 playerEnergy=new Map([...userRoster,...rivalPlayers].map(p=>[p.id,Math.max(45,Math.min(100,Number(p.fitness??100)))]));
 // Campo 2D con posiciones y movimiento continuo para los 22 jugadores.
 const pitchCanvas=modal.querySelector('#live-pitch-canvas'),pitchCtx=pitchCanvas.getContext('2d');
 const formation=[[65,280],[205,105],[205,220],[205,340],[205,455],[390,130],[420,280],[390,430],[650,130],[700,280],[650,430]];
 const makePitchSide=(players,team)=>players.slice(0,11).map((p,i)=>{const base=formation[i]||[300,280];return {p,i,team,x:team==='user'?base[0]:1000-base[0],y:base[1],tx:team==='user'?base[0]:1000-base[0],ty:base[1]};});
 const pitchPlayers=[...makePitchSide(userRoster,'user'),...makePitchSide(rivalPlayers,'rival')];
 let ballCarrierTeam='user',ballCarrierIndex=9,ballFlight=null,pitchFrame=0,pitchLast=performance.now();
 const pitchRand=n=>Math.max(0,Math.min(n-1,Math.floor(rand()*n)));
 const drawPitch=()=>{
  const now=performance.now();
  // Limitar el render del césped a 30 FPS para reducir carga en móviles y portátiles modestos.
  if(now-pitchLast<1000/30){pitchFrame=requestAnimationFrame(drawPitch);return;}
  const dt=Math.min(.1,Math.max(0,(now-pitchLast)/1000));pitchLast=now;
  const ctx=pitchCtx;ctx.setTransform(.84,0,0,1,0,0);ctx.clearRect(0,0,1000,560);
  for(let i=0;i<10;i++){ctx.fillStyle=i%2?'#216b4b':'#287653';ctx.fillRect(i*100,0,100,560);}
  ctx.strokeStyle='rgba(235,255,242,.8)';ctx.lineWidth=3;ctx.strokeRect(14,14,972,532);
  ctx.beginPath();ctx.moveTo(500,14);ctx.lineTo(500,546);ctx.stroke();ctx.beginPath();ctx.arc(500,280,83,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle='#f0f7df';ctx.beginPath();ctx.arc(500,280,4,0,Math.PI*2);ctx.fill();
  ctx.strokeRect(14,150,145,260);ctx.strokeRect(841,150,145,260);ctx.strokeRect(14,218,48,124);ctx.strokeRect(938,218,48,124);ctx.strokeRect(0,230,14,100);ctx.strokeRect(986,230,14,100);
  const owner=pitchPlayers.find(o=>o.team===ballCarrierTeam&&o.i===ballCarrierIndex);
  const bx=ballFlight?ballFlight.x:(owner?owner.x:fieldPosition*10),by=ballFlight?ballFlight.y:(owner?owner.y:280);
  for(const o of pitchPlayers){
   const shift=homePossession?(o.team==='user'?45:-24):(o.team==='rival'?-45:24);
   const compact=o.i===0?0:((o.i%2)?-1:1)*Math.min(25,Math.abs(bx-o.x)*.035);
   o.tx=(o.team==='user'?formation[o.i][0]:1000-formation[o.i][0])+shift+compact;
   o.ty=formation[o.i][1]+(by-280)*(.10+(o.i%3)*.025);
   if(o===owner){o.tx=clamp(fieldPosition*10,80,920);o.ty=280+(formation[o.i][1]-280)*.55;}
   else if(o.team!==ballCarrierTeam){const distance=Math.hypot(bx-o.x,by-o.y);if(distance<330){const pressure=distance<150?.34:.18;o.tx+=(bx-o.x)*pressure;o.ty+=(by-o.y)*pressure;}}
   else if(o.i!==ballCarrierIndex){const ahead=ballCarrierTeam==='user'?o.x<bx+110:o.x>bx-110;if(ahead&&[5,6,7,8,9,10].includes(o.i)){o.tx+=(ballCarrierTeam==='user'?1:-1)*Math.min(48,Math.abs(bx-o.x)*.12);o.ty+=(o.i%2? -1:1)*18;}}
   o.x+=(o.tx-o.x)*Math.min(1,dt*3.1);o.y+=(o.ty-o.y)*Math.min(1,dt*3.1);
  }
  if(ballFlight){ballFlight.elapsed=(ballFlight.elapsed||0)+dt;const t=clamp(ballFlight.elapsed/(ballFlight.duration||.6),0,1);ballFlight.x=ballFlight.fromX+(ballFlight.tx-ballFlight.fromX)*t;ballFlight.y=ballFlight.fromY+(ballFlight.ty-ballFlight.fromY)*t-Math.sin(t*Math.PI)*(ballFlight.arc||18);if(t>=1)ballFlight=null;}
  for(const o of pitchPlayers){
   const user=o.team==='user';ctx.save();ctx.translate(o.x,o.y);ctx.scale(1/.84,1);
   ctx.fillStyle=user?'#20b8dc':'#e9a04a';ctx.beginPath();ctx.moveTo(-8,-11);ctx.lineTo(-14,-5);ctx.lineTo(-10,1);ctx.lineTo(-8,-2);ctx.lineTo(-8,12);ctx.lineTo(8,12);ctx.lineTo(8,-2);ctx.lineTo(10,1);ctx.lineTo(14,-5);ctx.lineTo(8,-11);ctx.closePath();ctx.fill();ctx.lineWidth=2.2;ctx.strokeStyle=user?'#d9faff':'#fff0d3';ctx.stroke();
   ctx.fillStyle='#f0d7b4';ctx.beginPath();ctx.arc(0,-16,5.5,0,Math.PI*2);ctx.fill();ctx.fillStyle=user?'#073347':'#58300c';ctx.font='900 11px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(o.i+1),0,5);
   if(o===owner){ctx.strokeStyle='#ffe28a';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(0,0,20,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#fff';ctx.font='900 12px Arial';ctx.textAlign='center';ctx.textBaseline='top';ctx.fillText((o.p.name||'').split(' ').slice(-1)[0].slice(0,12),0,23);}ctx.restore();
  }
  ctx.save();ctx.translate(bx,by);ctx.scale(1/.84,1);ctx.shadowColor='#06120c';ctx.shadowBlur=9;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,7,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='#17251d';ctx.lineWidth=2;ctx.stroke();ctx.restore();
  pitchFrame=requestAnimationFrame(drawPitch);
 };
 pitchFrame=requestAnimationFrame(drawPitch);
 const el=id=>modal.querySelector('#'+id);
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
 const choose=(list,stat)=>list.slice().sort((x,y)=>(y[stat]||y.rating||70)-(x[stat]||x.rating||70))[Math.floor(rand()*Math.min(3,list.length))]||list[0];
 const three=(list,stat)=>list.slice().sort((x,y)=>((y[stat]||y.rating||70)+rand()*12)-((x[stat]||x.rating||70)+rand()*12)).slice(0,3);
 const statValue=(p,stat)=>Number(p?.[stat]||p?.rating||70);
 const energyOf=p=>playerEnergy.get(p?.id)??100;
 const fatiguePenalty=p=>Math.max(0,100-energyOf(p))*.13;
 const changeEnergy=(p,amount)=>{if(!p)return;playerEnergy.set(p.id,clamp(energyOf(p)-amount,38,100));};
 const updateMomentum=(delta)=>{momentum=clamp(momentum+delta,0,100);};
 const estimateChance=(action)=>{const ev=activeEvent;if(!ev)return 50;const attack=ev.type==='attack';const player=ev.selected||ev.players?.[0];const rival=ev.opponent||rivalPlayers[0];const stat=attack?(action==='shot'?'shooting':action==='dribble'?'dribbling':'passing'):action==='press'?'pace':action==='anticipate'?'passing':action==='tackle'?'physical':'defending';const opposing=attack?'defending':'shooting';const own=statValue(player,stat)-fatiguePenalty(player)+(momentum-50)*.12+(mentality==='attack'&&attack?5:mentality==='defend'&&!attack?5:0);const other=statValue(rival,opposing)-fatiguePenalty(rival)+(attack?statValue(rival,'defending')*.12:0);return clamp(Math.round(50+(own-other)*1.25),12,88);};
 const addLog=(message,kind)=>{
  const stamp=String(Math.floor(minute)).padStart(2,'0')+"'";const line={stamp,message,kind:kind||'normal'};
  log.push(line);if(log.length>40)log.shift();
  el('live-latest-event').textContent=message;
  el('live-pitch-label').textContent=message.toUpperCase().slice(0,54);
  if(kind==='goal'||kind==='chance'){const moment=el('live-match-moment');moment.textContent=kind==='goal'?'¡¡¡ GOOOOOL !!!': '¡OCASIÓN DE GOL!';moment.classList.remove('show');void moment.offsetWidth;moment.classList.add('show');clearTimeout(moment._hideTimer);moment._hideTimer=setTimeout(()=>moment.classList.remove('show'),kind==='goal'?1900:1100);}
  renderFeed();
 };
 const log=[];
 const renderFeed=()=>{el('live-feed').innerHTML=log.slice(-5).reverse().map(x=>'<div class="live-feed-item '+x.kind+'"><time>'+x.stamp+'</time><span>'+safe(x.message)+'</span></div>').join('');};
 const userScore=()=>userGoals,rivalScore=()=>rivalGoals;
 const updateStats=()=>{
  const energyList=userRoster.map(p=>energyOf(p));const avgEnergy=energyList.length?Math.round(energyList.reduce((a,b)=>a+b,0)/energyList.length):100;
  el('live-momentum-value').textContent=Math.round(momentum)+'%';el('live-momentum-bar').style.width=momentum+'%';el('live-momentum-label').textContent=momentum>=70?'DOMINAS EL PARTIDO':momentum<=30?'EL RIVAL TIENE EL CONTROL':'PARTIDO EQUILIBRADO';
  el('live-energy-value').textContent=avgEnergy+'%';el('live-energy-bar').style.width=avgEnergy+'%';el('live-energy-label').textContent=avgEnergy>=75?'PLANTILLA FRESCA':avgEnergy>=55?'EMPIEZA EL DESGASTE':'JUGADORES MUY CANSADOS';
  const total=userPossessionTime+rivalPossessionTime;
  const pos=total?Math.round(userPossessionTime/total*100):50;
  const homePos=activeAtHome?pos:100-pos,homeShots=activeAtHome?shotsUser:shotsRival,awayShots=activeAtHome?shotsRival:shotsUser;
  const homeCorners=activeAtHome?cornersUser:cornersRival,awayCorners=activeAtHome?cornersRival:cornersUser;
  el('live-stats').innerHTML='<div class="live-stat-row"><span>Posesión</span><b>'+homePos+'% <i>·</i> '+(100-homePos)+'%</b></div><div class="live-stat-row"><span>Remates</span><b>'+homeShots+' <i>·</i> '+awayShots+'</b></div><div class="live-stat-row"><span>Córners</span><b>'+homeCorners+' <i>·</i> '+awayCorners+'</b></div><div class="live-stat-row"><span>Ataques</span><b>'+(activeAtHome?attacksUser:attacksRival)+' <i>·</i> '+(activeAtHome?attacksRival:attacksUser)+'</b></div><div class="live-possession-bar"><i style="width:'+homePos+'%"></i></div>';
 };
 const renderTeamLists=()=>{
  el('live-lineup').innerHTML=userRoster.map((p,i)=>'<div class="live-mini-player"><span class="live-mini-number">'+(i+1)+'</span><b>'+safe(p.name)+'</b><strong>'+p.rating+'</strong><small class="live-mini-energy">'+Math.round(energyOf(p))+'%</small></div>').join('');
  const bench=(active.benchIds||[]).filter(Boolean).map(id=>roster.find(p=>p.id===id)).filter(Boolean);
  el('live-bench').innerHTML=bench.slice(0,7).map(p=>'<div class="live-mini-player bench"><span>↳</span><b>'+safe(p.name)+'</b><strong>'+p.rating+'</strong></div>').join('')||'<small>No hay suplentes asignados</small>';
  const out=el('live-sub-out'),inside=el('live-sub-in');
  out.innerHTML=userRoster.map(p=>'<option value="'+safe(p.id)+'">'+safe(p.name)+' · '+p.position+'</option>').join('');
  inside.innerHTML=bench.map(p=>'<option value="'+safe(p.id)+'">'+safe(p.name)+' · '+p.position+'</option>').join('');
 };
 const renderClock=()=>{
  const whole=Math.min(90,Math.floor(minute)),seconds=Math.floor((minute-whole)*60);
  el('match-minute').textContent=String(whole).padStart(2,'0')+':'+String(seconds).padStart(2,'0');
  el('live-period').textContent=whole<45?'1ª PARTE':whole<90?'2ª PARTE':'FINAL';
  const hs=activeAtHome?userGoals:rivalGoals,as=activeAtHome?rivalGoals:userGoals;
  el('live-home-score').textContent=hs;el('live-away-score').textContent=as;
  el('live-time-progress').style.width=(minute/90*100)+'%';
  updateStats();
 };
 const availableActions=()=>homePossession?[
  ['pass','PASE AL HUECO','Rompe líneas y gana metros','↗'],
  ['dribble','ENCARAR','Busca superar al defensor','✦'],
  ['shot','DISPARAR','Finaliza la jugada','◎'],
  ['cross','CENTRAR','Busca al rematador en el área','⌁'],
  ['switch','CAMBIAR BANDA','Mueve al rival y abre espacio','⇄']
 ]:[
  ['press','PRESIONAR','Achica el espacio al atacante','⌁'],
  ['anticipate','ANTICIPAR','Lee la línea de pase','⊗'],
  ['contain','CONTENER','Protege el área y espera','▤'],
  ['tackle','ENTRAR','Busca robar el balón','⚔']
 ];
 const renderOpportunity=()=>{
  const box=el('live-opportunity');
  if(!activeEvent){box.innerHTML='<div class="live-opportunity-idle"><span class="live-idle-pulse"></span><b>El juego está en marcha</b><small>Las ocasiones aparecerán aquí. El reloj no se detiene.</small></div>';return;}
  if(activeEvent.type==='aim'){
   box.innerHTML='<div class="live-opportunity-top"><span class="live-event-tag">¡OCASIÓN DE GOL!</span><small>ELIGE DÓNDE COLOCAR EL DISPARO · EL PARTIDO SIGUE</small></div><div class="live-aim-player"><b>'+safe(activeEvent.attacker.name)+'</b><span>TIRO '+statValue(activeEvent.attacker,'shooting')+'</span></div><div class="live-duel-opponent"><span>PORTERO RIVAL</span><b>'+safe(activeEvent.keeper?.name||'Guardameta')+'</b><strong>PARADAS '+statValue(activeEvent.keeper,'defending')+'</strong></div><div class="live-aim-zones"><button data-live-zone="left"><i>↖</i><b>PALO IZQUIERDO</b></button><button data-live-zone="center"><i>↑</i><b>POR EL CENTRO</b></button><button data-live-zone="right"><i>↗</i><b>PALO DERECHO</b></button></div><div class="live-action-deadline"><i style="width:'+clamp((activeEvent.deadline-Date.now())/activeEvent.duration*100,0,100)+'%"></i></div>';
   box.querySelectorAll('[data-live-zone]').forEach(btn=>btn.onclick=()=>resolveShot(btn.dataset.liveZone,false));return;
  }
  const isAttack=activeEvent.type==='attack';
  const players=activeEvent.players;
  const chosen=activeEvent.selected;
  const actions=availableActions();
  box.innerHTML='<div class="live-opportunity-top"><span class="live-event-tag">'+(isAttack?'DUELO DE ATAQUE':'DUELO DEFENSIVO')+'</span><small>EL RELOJ SIGUE CORRIENDO · '+Math.max(0,Math.ceil((activeEvent.deadline-Date.now())/1000))+'s</small></div><div class="live-opportunity-title">'+(isAttack?'Construye la jugada y busca el gol':'Recupera el balón y corta el ataque')+'</div><div class="live-featured-player">'+portraitHTML(chosen)+'<span><b>'+safe(chosen.name)+'</b><small>'+chosen.position+' · '+chosen.rating+' MED · '+Math.round(energyOf(chosen))+'% energía</small></span><strong>'+(isAttack?statValue(chosen,'dribbling'):statValue(chosen,'defending'))+'</strong><em>'+ (isAttack?'TU JUGADOR':'TU DEFENSOR') +'</em></div><div class="live-player-select" aria-label="Elige el jugador de la jugada">'+players.map((p,i)=>'<button type="button" data-live-player="'+i+'" class="'+(p.id===chosen.id?'selected':'')+'"><span>'+(i+1)+'</span><b>'+safe(p.name)+'</b><small>'+(isAttack?statValue(p,'dribbling'):statValue(p,'defending'))+' · '+Math.round(energyOf(p))+'%</small></button>').join('')+'</div><div class="live-duel-opponent"><span>CONTRA</span><b>'+safe(activeEvent.opponent?.name||'Rival')+'</b><strong>'+Math.round(energyOf(activeEvent.opponent||rivalPlayers[0]))+'% ENERGÍA</strong></div><div class="live-action-title">'+(isAttack?'ELIGE TU JUGADA · PROBABILIDAD ESTIMADA':'ELIGE CÓMO DEFENDER · PROBABILIDAD ESTIMADA')+'</div><div class="live-action-grid">'+actions.map(x=>'<button class="live-action-card" data-live-action="'+x[0]+'"><i>'+x[3]+'</i><b>'+x[1]+'</b><small>'+x[2]+'</small><strong class="live-action-odds">'+estimateChance(x[0])+'% ÉXITO</strong></button>').join('')+'</div><div class="live-action-deadline"><i style="width:'+clamp((activeEvent.deadline-Date.now())/activeEvent.duration*100,0,100)+'%"></i></div>';
  box.querySelectorAll('[data-live-player]').forEach(btn=>btn.onclick=()=>{activeEvent.selected=players[Number(btn.dataset.livePlayer)]||players[0];renderOpportunity();});
  box.querySelectorAll('[data-live-action]').forEach(btn=>btn.onclick=()=>resolveAction(btn.dataset.liveAction,false));
 };
 const createOpportunity=()=>{
  const players=homePossession?three(userRoster,'dribbling'):three(userRoster,'defending');
  activeEvent={type:homePossession?'attack':'defend',players,selected:players[0],opponent:choose(rivalPlayers,homePossession?'defending':'shooting'),deadline:Date.now()+8500,duration:8500};
  ballCarrierTeam=homePossession?'user':'rival';ballCarrierIndex=homePossession?userRoster.findIndex(p=>p.id===players[0]?.id):pitchRand(rivalPlayers.length);if(ballCarrierIndex<0)ballCarrierIndex=0;
  if(homePossession)attacksUser++;else attacksRival++;
  renderOpportunity();
 };
 const nextPlay=()=>{activeEvent=null;nextEventAt=minute+2.8+rand()*2.8;renderOpportunity();};
 const switchPossession=(userHasBall)=>{
  homePossession=userHasBall;ballCarrierTeam=userHasBall?'user':'rival';ballCarrierIndex=pitchRand(userHasBall?userRoster.length:rivalPlayers.length);ballFlight=null;fieldPosition=userHasBall?clamp(fieldPosition+16,20,90):clamp(fieldPosition-17,10,82);
 };
 const ownerX=()=>pitchPlayers.find(o=>o.team===ballCarrierTeam&&o.i===ballCarrierIndex)?.x||fieldPosition*10;
 const ownerY=()=>pitchPlayers.find(o=>o.team===ballCarrierTeam&&o.i===ballCarrierIndex)?.y||280;
 const resolveAction=(action,automatic)=>{
  if(!activeEvent||activeEvent.type!=='attack'&&activeEvent.type!=='defend')return;
  const isAttack=activeEvent.type==='attack';
  const chosen=activeEvent.selected||activeEvent.players[0];
  const rivalAttacker=activeEvent.opponent||choose(rivalPlayers,'shooting');
  const rivalDefender=activeEvent.opponent||choose(rivalPlayers,'defending');
  const defender=isAttack?rivalDefender:chosen;
  const attacker=isAttack?chosen:rivalAttacker;
  const userAction=isAttack?action:action;
  const attackStat=isAttack?(action==='shot'?'shooting':action==='dribble'?'dribbling':action==='switch'?'passing':'passing'):['pace','dribbling','shooting','passing'][Math.floor(rand()*4)];
  const defendStat=isAttack?'defending':action==='press'?'pace':action==='tackle'?'physical':action==='anticipate'?'passing':'defending';
  const bonus=mentality==='attack'&&isAttack?5:mentality==='defend'&&!isAttack?6:0;
  const boost=superAttackActive?8:0;
  const atk=statValue(attacker,attackStat)-fatiguePenalty(attacker)+(momentum-50)*.12+rand()*12+(isAttack?bonus+boost:0);
  const def=statValue(defender,defendStat)-fatiguePenalty(defender)+(isAttack?0:statValue(defender,'physical')*.08)+rand()*12+(!isAttack&&mentality==='defend'?6:0);
  const success=atk>=def;
  if(isAttack&&action==='shot'){
   if(superAttackActive)superAttackActive=false;
   changeEnergy(attacker,5);changeEnergy(defender,3);updateMomentum(-2);shotsUser++;const shotKeeper=rivalPlayers.find(p=>p.position==='POR')||rivalPlayers[0];ballFlight={x:ownerX(),y:ownerY(),fromX:ownerX(),fromY:ownerY(),tx:970,ty:280,elapsed:0,duration:.72,arc:34};addLog(attacker.name+' arma la pierna · duelo de tiro contra '+shotKeeper.name+'.','chance');activeEvent={type:'aim',attacker,keeper:shotKeeper,attackScore:atk,deadline:Date.now()+3800,duration:3800};fieldPosition=clamp(fieldPosition+9,25,91);renderOpportunity();return;
  }
  if(isAttack){
   changeEnergy(attacker,action==='dribble'?7:action==='cross'?6:4);changeEnergy(defender,3);
   if(success){updateMomentum(action==='dribble'?7:action==='cross'?8:6);if(action==='pass'||action==='switch'){passesUser++;const options=userRoster.map((p,i)=>({p,i})).filter(x=>x.p.id!==attacker.id);options.sort((a,b)=>{const score=x=>{const forward=['DEL','DC','EI','ED','MP'].includes(String(x.p.position||'').toUpperCase())?18:0;const progress=ballCarrierTeam==='user'?x.i>=5?12:0:0;return statValue(x.p,'passing')*.22+forward+progress+Math.max(0,fieldPosition*10-(pitchPlayers.find(o=>o.team==='user'&&o.i===x.i)?.x||0))*.015;};return score(b)-score(a);});if(options.length){const receiver=options[0];const fromX=ownerX(),fromY=ownerY();ballCarrierIndex=receiver.i;const target=pitchPlayers.find(o=>o.team==='user'&&o.i===receiver.i);ballFlight={x:fromX,y:fromY,fromX,fromY,tx:target?.x??fromX+90,ty:target?.y??fromY,elapsed:0,duration:.48,arc:22};}}fieldPosition=clamp(fieldPosition+(action==='dribble'?13:action==='switch'?9:action==='cross'?17:11),15,91);addLog(attacker.name+' · '+attackStat.toUpperCase()+' '+Math.round(atk)+' vs '+defender.name+' · '+defendStat.toUpperCase()+' '+Math.round(def)+'. '+(action==='dribble'?'Supera a su marcador.':action==='switch'?'Cambia el juego hacia la otra banda.':action==='cross'?'¡Centro al área! Busca el remate.':'Filtra un pase entre líneas.'),'positive');homePossession=true;if(action==='cross'){if(superAttackActive)superAttackActive=false;shotsUser++;const header=userRoster.slice().sort((a,b)=>(statValue(b,'physical')+statValue(b,'shooting'))-(statValue(a,'physical')+statValue(a,'shooting')))[0]||attacker;const keeper=rivalPlayers.find(p=>p.position==='POR')||rivalPlayers[0];const fromX=ownerX(),fromY=ownerY();ballFlight={x:fromX,y:fromY,fromX,fromY,tx:925,ty:260+rand()*80,elapsed:0,duration:.65,arc:28};activeEvent={type:'aim',attacker:header,keeper,attackScore:atk*.55+statValue(header,'shooting')*.55,deadline:Date.now()+4000,duration:4000};renderOpportunity();return;}}
   else{updateMomentum(-9);addLog(defender.name+' · '+defendStat.toUpperCase()+' '+Math.round(def)+' gana a '+attacker.name+' · '+attackStat.toUpperCase()+' '+Math.round(atk)+' y recupera el balón.','turnover');switchPossession(false);}
  }else{
   changeEnergy(chosen,action==='press'?6:action==='tackle'?7:4);changeEnergy(rivalAttacker,3);
   if(success){updateMomentum(9);addLog(chosen.name+' · '+defendStat.toUpperCase()+' '+Math.round(def)+' gana a '+rivalAttacker.name+' · '+attackStat.toUpperCase()+' '+Math.round(atk)+'. '+(action==='tackle'?'Entra limpio y roba el balón.':action==='anticipate'?'Se adelanta al pase y corta la acción.':action==='press'?'Fuerza el error del rival.':'Aguanta y cierra el camino al área.'),'positive');switchPossession(true);}
   else{updateMomentum(-8);fieldPosition=clamp(fieldPosition-10,8,90);addLog(rivalAttacker.name+' · '+attackStat.toUpperCase()+' '+Math.round(atk)+' supera a '+chosen.name+' · '+defendStat.toUpperCase()+' '+Math.round(def)+' y gana metros.','turnover');homePossession=false;if(rand()<.24){shotsRival++;if(rand()<.28){rivalGoals++;addLog('¡Gol de '+rivalAttacker.name+'! El rival castiga el espacio.','goal');}else addLog('El disparo rival se marcha fuera.','normal');}}
  }
  if(superAttackActive)superAttackActive=false;
  nextPlay();
 };
 const resolveShot=(zone,automatic)=>{
  if(!activeEvent||activeEvent.type!=='aim')return;
  const shot=activeEvent,keeper=shot.keeper;
  changeEnergy(shot.attacker,5);changeEnergy(keeper,3);
  const keeperZone=['left','center','right'][Math.floor(rand()*3)];
  const keeperStat=statValue(keeper,'defending');
  const keeperWrong=keeperZone!==zone;
  const diff=shot.attackScore-keeperStat;
  let chance=clamp(.24+diff*.012+(keeperWrong?.25:-.12),.04,.82);
  if(mentality==='attack')chance+=.05;
  const energyFactor=1-fatiguePenalty(shot.attacker)/100;const momentumFactor=1+(momentum-50)/300;const goal=rand()<clamp(chance*energyFactor*momentumFactor,0,.88);
  if(goal){userGoals++;updateMomentum(16);addLog('¡¡¡ GOOOOOL !!! '+shot.attacker.name+' la coloca al '+(zone==='left'?'palo izquierdo':zone==='right'?'palo derecho':'centro de la portería')+'.','goal');}
  else{updateMomentum(-4);if(rand()<.22){cornersUser++;addLog(keeperWrong?'¡El portero roza el balón y lo manda a córner!':'El portero adivina el lado y atrapa el disparo.','normal');}else addLog(keeperWrong?'¡Al palo! El disparo se marcha por centímetros.':'El guardameta adivina el lanzamiento y evita el gol.','normal');}
  ballFlight=null;switchPossession(false);nextPlay();
 };
 const resolveAutomatic=()=>{
  if(!activeEvent)return;
  if(activeEvent.type==='aim'){resolveShot(['left','center','right'][Math.floor(rand()*3)],true);return;}
  const action=activeEvent.type==='attack'?['pass','dribble','shot','switch'][Math.floor(rand()*4)]:['press','anticipate','contain','tackle'][Math.floor(rand()*4)];
  if(activeEvent.type==='attack'&&action==='shot'){resolveAction('shot',true);return;}
  resolveAction(action,true);
 };
 const updateSubs=()=>{
  const bench=(active.benchIds||[]).filter(Boolean).map(id=>roster.find(p=>p.id===id)).filter(p=>p&&!userRoster.some(x=>x.id===p.id));
  el('live-sub-out').innerHTML=userRoster.map(p=>'<option value="'+safe(p.id)+'">'+safe(p.name)+' · '+p.position+'</option>').join('');
  el('live-sub-in').innerHTML=bench.map(p=>'<option value="'+safe(p.id)+'">'+safe(p.name)+' · '+p.position+'</option>').join('');
  el('live-subs-count').textContent=subsUsed+'/3';
  el('live-sub-apply').disabled=subsUsed>=3||!bench.length;
 };
 const applySub=async()=>{
  if(subsUsed>=3)return;
  const outId=el('live-sub-out').value,inId=el('live-sub-in').value;
  const outIndex=userRoster.findIndex(p=>p.id===outId),incoming=roster.find(p=>p.id===inId);
  if(outIndex<0||!incoming)return;
  const outgoing=userRoster[outIndex];
  userRoster[outIndex]=incoming;
  active.starterIds=active.starterIds.map(id=>id===outId?inId:id);
  active.benchIds=(active.benchIds||[]).map(id=>id===inId?outId:id);
  incoming.fitness=Math.max(50,incoming.fitness||100);outgoing.fitness=Math.max(35,(outgoing.fitness||100)-8);playerEnergy.set(incoming.id,Math.max(50,Math.min(100,incoming.fitness||100)));const pitchSub=pitchPlayers.find(o=>o.team==='user'&&o.i===outIndex);if(pitchSub)pitchSub.p=incoming;
  subsUsed++;await putCareer(active);renderTeamLists();updateSubs();addLog('Cambio: '+incoming.name+' entra por '+outgoing.name+'.','normal');
 };
 const update=()=>{
  renderClock();
  if(activeEvent){const deadline=activeEvent.deadline;if(Date.now()>deadline)resolveAutomatic();else if(Date.now()-lastUi>500){lastUi=Date.now();const bar=el('live-opportunity').querySelector('.live-action-deadline i');if(bar)bar.style.width=clamp((deadline-Date.now())/activeEvent.duration*100,0,100)+'%';const timer=el('live-opportunity').querySelector('.live-opportunity-top small');if(timer&&activeEvent.type!=='aim')timer.textContent='EL RELOJ SIGUE CORRIENDO · '+Math.ceil((deadline-Date.now())/1000)+'s';}}
 };
 const finishMatch=(simulate)=>{
  if(matchEnded||next.played)return;
  if(simulate){
   let safety=0;while(minute<90&&safety++<100){minute=Math.min(90,minute+5+rand()*4);if(rand()<.24){if(homePossession){shotsUser++;if(rand()<.24)userGoals++;}else{shotsRival++;if(rand()<.22)rivalGoals++;}}homePossession=rand()>.5;}
   minute=90;
  }
  matchEnded=true;if(matchTimer){clearInterval(matchTimer);matchTimer=null;}if(pitchFrame)cancelAnimationFrame(pitchFrame);
  const activeGoals=userGoals,opponentGoals=rivalGoals;
  active.roster.forEach(p=>{p.fitness=Math.max(35,Math.min(p.fitness??100,playerEnergy.get(p.id)??100)-5);});
  next.played=true;next.result=activeAtHome?userGoals+'-'+rivalGoals:rivalGoals+'-'+userGoals;active.played++;
  active.goalsFor+=activeGoals;active.goalsAgainst+=opponentGoals;let reward=25000;
  if(activeGoals>opponentGoals){active.wins++;active.leaguePoints+=3;reward=100000;}else if(activeGoals===opponentGoals){active.draws++;active.leaguePoints++;reward=50000;}else active.losses++;
  active.budget=(active.budget||0)+reward;active.income=(active.income||0)+reward;
  active.roster.forEach(p=>{p.apps=(p.apps||0)+1;p.fitness=Math.max(35,Math.min(p.fitness??100,playerEnergy.get(p.id)??100));});
  active.news.push({date:active.date,title:'Final: '+active.club.name+' '+activeGoals+'-'+opponentGoals+' '+opponentName,body:'El equipo ha completado la jornada '+next.round+'. Premio por resultado: '+money(reward)+'.',type:'match'});
  modal.innerHTML='<div class="turn-fulltime live-fulltime"><small>GALACTIC LEAGUE · FINAL DEL PARTIDO</small><h2>'+safe(active.club.name)+' '+activeGoals+' — '+opponentGoals+' '+safe(opponentName)+'</h2><p>'+(activeGoals>opponentGoals?'¡Victoria!':activeGoals===opponentGoals?'Empate.':'Derrota.')+' '+shotsUser+' remates · '+shotsRival+' remates rivales · '+attacksUser+' ataques generados.</p><button class="btn primary" id="turn-close">VOLVER A LA CARRERA</button></div>';
  el('turn-close').onclick=()=>{modal.remove();if(active.calendar.length&&active.calendar.every(m=>m.played)){finishSeason();return;}putCareer(active).then(()=>{renderGame();toast('Resultado guardado.');});};
  matchState=null;
 };
 modal.querySelector('#live-exit').onclick=()=>{if(confirm('¿Salir del partido? El encuentro se simulará hasta el final.'))finishMatch(true);};
 modal.querySelector('#match-auto').onclick=()=>finishMatch(true);
 modal.querySelector('#match-finish').onclick=()=>{if(confirm('¿Finalizar el partido y simular el tiempo restante?'))finishMatch(true);};
 modal.querySelectorAll('[data-live-tactic]').forEach(btn=>btn.onclick=()=>{mentality=btn.dataset.liveTactic;modal.querySelectorAll('[data-live-tactic]').forEach(x=>x.classList.toggle('selected',x===btn));addLog('Cambio táctico: '+(mentality==='attack'?'mentalidad ofensiva':mentality==='defend'?'bloque defensivo':'equilibrio')+'.','normal');});
 el('live-super-attack').onclick=()=>{if(!superAttackAvailable)return;superAttackAvailable=false;superAttackActive=true;el('live-super-attack').disabled=true;el('live-super-attack').innerHTML='✦ SUPERATAQUE <small>ACTIVADO</small>';addLog('¡SUPERATAQUE! El equipo se lanza al frente durante la próxima jugada.','positive');};
 el('live-sub-apply').onclick=applySub;
 let superAttackActive=false;
 renderTeamLists();updateSubs();renderOpportunity();renderClock();
 addLog('Rueda el balón. '+active.club.name+' busca imponer su ritmo.','normal');
 matchState={get minute(){return minute;},get score(){return [userGoals,rivalGoals];},get event(){return activeEvent?.type||null;}};
 matchTimer=setInterval(()=>{
  if(matchEnded)return;
  const now=performance.now(),delta=Math.min(.35,Math.max(0,(now-lastTick)/1000));lastTick=now;
  minute=Math.min(90,minute+delta*.66);if(homePossession)userPossessionTime+=delta;else rivalPossessionTime+=delta;const drain=delta*.055;userRoster.forEach(p=>changeEnergy(p,drain));rivalPlayers.forEach(p=>changeEnergy(p,drain*.92));
  if(!activeEvent&&minute>=nextEventAt&&minute<90)createOpportunity();
  if(activeEvent&&Date.now()>=activeEvent.deadline)resolveAutomatic();
  if(Date.now()-lastUi>400){lastUi=Date.now();update();}
  if(minute>=90){minute=90;renderClock();finishMatch(false);}
 },100);
}
window.addEventListener('beforeunload',()=>{if(active)putCareer(active);});
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
boot();
