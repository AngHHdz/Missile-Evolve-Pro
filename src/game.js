import * as THREE from "three";
import {Controls} from "./controls.js";
import {createMissile,setMissileEvolution} from "./missile.js";
import {World} from "./world.js";
import {getFlightStats} from "./upgrades.js";
import {rewardForRun} from "./economy.js";
import {saveGame} from "./storage.js";
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export class Game{
 constructor(host,save,ui){this.save=save;this.ui=ui;this.running=false;this.renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});this.renderer.setPixelRatio(Math.min(devicePixelRatio,2));this.renderer.setSize(innerWidth,innerHeight);host.prepend(this.renderer.domElement);
 this.scene=new THREE.Scene();this.scene.background=new THREE.Color(0x081626);this.scene.fog=new THREE.Fog(0x081626,35,150);this.camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,400);this.camera.position.set(0,5,12);this.camera.lookAt(0,0,-15);
 this.scene.add(new THREE.HemisphereLight(0x9ddcff,0x182536,2));const sun=new THREE.DirectionalLight(0xffffff,2.4);sun.position.set(-8,18,8);this.scene.add(sun);
 this.missile=createMissile(this.scene);this.world=new World(this.scene);this.controls=new Controls(this.renderer.domElement);this.stats=getFlightStats(save);this.distance=0;this.runCoins=0;this.level=1;this.power=1;this.integrity=1;this.last=0;addEventListener("resize",()=>this.resize());this.animate=this.animate.bind(this);requestAnimationFrame(this.animate)}
 resize(){this.camera.aspect=innerWidth/innerHeight;this.camera.updateProjectionMatrix();this.renderer.setSize(innerWidth,innerHeight)}
 start(){this.ui.hide("menu");this.ui.hide("upgrade-screen");this.ui.hide("game-over");this.stats=getFlightStats(this.save);this.distance=0;this.runCoins=0;this.level=1;this.power=this.stats.reactor;this.integrity=this.stats.armor;this.missile.group.position.set(0,1,4);this.missile.group.rotation.set(0,0,0);setMissileEvolution(this.missile,1);this.world.resetObjects();this.running=true;document.getElementById("message").textContent="VUELO ACTIVO · DIRIGE EL MISIL"}
 finish(){this.running=false;const reward=rewardForRun(this.distance,this.runCoins);this.save.coins+=reward;this.save.bestDistance=Math.max(this.save.bestDistance,this.distance);saveGame(this.save);this.ui.refresh();this.ui.end(this.distance,reward,this.missileName())}
 missileName(){return["MK-I","AQUA-X","PHANTOM","VULCAN","NOVA","TITAN"][Math.min(this.level-1,5)]}
 animate(t){requestAnimationFrame(this.animate);const dt=Math.min((t-this.last)/1000||0,.04);this.last=t;if(this.running)this.update(dt);this.renderer.render(this.scene,this.camera)}
 update(dt){const input=this.controls.read(),m=this.missile.group;m.position.x=clamp(m.position.x+input.x*12*dt,-8,8);m.position.y=clamp(m.position.y+input.y*9*dt,-.5,6);m.rotation.z=THREE.MathUtils.lerp(m.rotation.z,-input.x*.35,dt*5);m.rotation.x=THREE.MathUtils.lerp(m.rotation.x,input.y*.18,dt*5);
 const speed=this.stats.speed+this.level*1.4;this.distance+=speed*dt;this.world.update(dt,speed);
 for(const gate of this.world.gates){if(!gate.used&&Math.abs(gate.mesh.position.z-m.position.z)<1.5){gate.used=true;if(Math.hypot(gate.mesh.position.x-m.position.x,gate.mesh.position.y-m.position.y)<2.3){this.level=Math.min(6,this.level+gate.level);this.power+=gate.level*.35;setMissileEvolution(this.missile,this.level);document.getElementById("message").textContent="EVOLUCIÓN DESBLOQUEADA"}else this.integrity-=.12}}
 for(const coin of this.world.coins){if(!coin.used&&Math.abs(coin.mesh.position.z-m.position.z)<1.3&&coin.mesh.position.distanceTo(m.position)<2.2){coin.used=true;this.runCoins+=5;coin.mesh.visible=false}}
 if(this.integrity<=0||this.distance>1500){this.finish();return}this.ui.flight(this.distance,this.level,this.power.toFixed(1),this.missileName())}}