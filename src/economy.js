export function upgradeCost(level){return Math.floor(35*Math.pow(level,1.65))}
export function buyUpgrade(save,type){const level=save.upgrades[type],cost=upgradeCost(level);if(save.coins<cost)return false;save.coins-=cost;save.upgrades[type]++;return true}
export function rewardForRun(distance,coins){return Math.floor(distance/12)+coins}