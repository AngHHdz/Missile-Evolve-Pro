const KEY="missile-evolution-save-v1";
const defaults={coins:0,bestDistance:0,upgrades:{engine:1,armor:1,reactor:1}};
export function loadSave(){try{const saved=JSON.parse(localStorage.getItem(KEY)||"null");return {...structuredClone(defaults),...saved,upgrades:{...defaults.upgrades,...(saved?.upgrades||{})}}}catch{return structuredClone(defaults)}}
export function saveGame(data){localStorage.setItem(KEY,JSON.stringify(data))}