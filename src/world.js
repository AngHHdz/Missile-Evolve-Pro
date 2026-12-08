import * as THREE from "three";
export class World{
 constructor(scene){this.scene=scene;this.gates=[];this.coins=[];
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(100,500),new THREE.MeshStandardMaterial({color:0x122b3b,roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.set(0,-2,-190);scene.add(ground);
 const grid=new THREE.GridHelper(100,50,0x23627b,0x18394d);grid.position.set(0,-1.95,-80);scene.add(grid);
 const mat=new THREE.MeshStandardMaterial({color:0x18344a,roughness:.9});
 for(let i=0;i<18;i++)for(const side of [-1,1]){const h=4+Math.random()*12,w=3+Math.random()*5,m=new THREE.Mesh(new THREE.BoxGeometry(w,h,w),mat);m.position.set(side*(18+Math.random()*20),h/2-2,-i*25-20);scene.add(m)}
 for(let i=0;i<10;i++){const gate=new THREE.Group();gate.position.set((Math.random()-.5)*10,1,-35-i*30);const color=i%2?0x35d9f5:0x9b78ff;gate.add(new THREE.Mesh(new THREE.TorusGeometry(2.2,.13,8,32),new THREE.MeshBasicMaterial({color})));const tag=new THREE.Mesh(new THREE.BoxGeometry(1.1,.55,.08),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.55}));tag.position.y=2.9;gate.add(tag);scene.add(gate);this.gates.push({mesh:gate,used:false,level:i%2?1:2})}
 for(let i=0;i<32;i++){const c=new THREE.Mesh(new THREE.TorusGeometry(.42,.13,8,16),new THREE.MeshStandardMaterial({color:0xffce55,emissive:0x8b4d00,metalness:.6}));c.position.set((Math.random()-.5)*11,1+Math.random()*2,-20-i*11);scene.add(c);this.coins.push({mesh:c,used:false})}}
 update(dt,speed){for(const o of [...this.gates,...this.coins])o.mesh.position.z+=speed*dt;this.coins.forEach(c=>c.mesh.rotation.z+=dt*2)}
 resetObjects(){this.gates.forEach(g=>{g.mesh.position.z=-Math.random()*80-60;g.used=false});this.coins.forEach(c=>{c.mesh.position.z=-Math.random()*100-40;c.used=false;c.mesh.visible=true})}}