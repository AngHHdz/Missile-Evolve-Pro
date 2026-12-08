import {loadSave,saveGame} from "./storage.js";
import {Game} from "./game.js";
import {UI} from "./ui.js";
import {buyUpgrade} from "./economy.js";
const save=loadSave();let game;
const ui=new UI(save,{launch:()=>game.start(),buy:type=>{if(buyUpgrade(save,type)){saveGame(save);ui.refresh()}else{document.getElementById("message").textContent="NO TIENES CRÉDITOS SUFICIENTES"}}});
game=new Game(document.getElementById("game-root"),save,ui);