const DB_NAME = 'galactic-career-db';
const DB_VERSION = 1;
let dbPromise;
function openDB(){
  if(dbPromise) return dbPromise;
  dbPromise = new Promise((resolve,reject)=>{
    const req = indexedDB.open(DB_NAME,DB_VERSION);
    req.onupgradeneeded = () => {
      const db=req.result;
      if(!db.objectStoreNames.contains('careers')) db.createObjectStore('careers',{keyPath:'id'});
      if(!db.objectStoreNames.contains('settings')) db.createObjectStore('settings',{keyPath:'key'});
    };
    req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error);
  });
  return dbPromise;
}
export async function putCareer(career){ const db=await openDB(); return new Promise((res,rej)=>{const tx=db.transaction('careers','readwrite');tx.objectStore('careers').put(career);tx.oncomplete=()=>res(true);tx.onerror=()=>rej(tx.error);}); }
export async function getCareers(){ const db=await openDB(); return new Promise((res,rej)=>{const r=db.transaction('careers').objectStore('careers').getAll();r.onsuccess=()=>res(r.result||[]);r.onerror=()=>rej(r.error);}); }
export async function deleteCareer(id){ const db=await openDB(); return new Promise((res,rej)=>{const tx=db.transaction('careers','readwrite');tx.objectStore('careers').delete(id);tx.oncomplete=()=>res(true);tx.onerror=()=>rej(tx.error);}); }
export async function getSetting(key){const db=await openDB();return new Promise((res,rej)=>{const r=db.transaction('settings').objectStore('settings').get(key);r.onsuccess=()=>res(r.result?.value);r.onerror=()=>rej(r.error);});}
export async function putSetting(key,value){const db=await openDB();return new Promise((res,rej)=>{const tx=db.transaction('settings','readwrite');tx.objectStore('settings').put({key,value});tx.oncomplete=()=>res(true);tx.onerror=()=>rej(tx.error);});}
export async function exportAll(){return {format:'GALACTIC_CAREER_BACKUP',version:1,exportedAt:new Date().toISOString(),careers:await getCareers()};}
export async function importBackup(data){
  if(!data || data.format!=='GALACTIC_CAREER_BACKUP' || !Array.isArray(data.careers)) throw new Error('El archivo no es una copia válida de Galactic Career.');
  const db=await openDB();
  return new Promise((resolve,reject)=>{const tx=db.transaction('careers','readwrite'),store=tx.objectStore('careers');
    for(const career of data.careers){ if(!career.id || !career.club || !career.manager) continue; store.put({...career,id:`${career.id}-import-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,name:`${career.name||'Carrera'} (importada)`}); }
    tx.oncomplete=()=>resolve(data.careers.length);tx.onerror=()=>reject(tx.error);
  });
}
