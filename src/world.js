import * as THREE from "three";

const rand=(min,max)=>min+Math.random()*(max-min);

export class World {
  constructor(scene) {
    this.scene=scene;
    this.gates=[];
    this.coins=[];
    this.obstacles=[];
    this.city=[];

    this.floorSegments=[];
    const floorMat=new THREE.MeshStandardMaterial({color:0x172f40,roughness:1});
    for(let i=0;i<3;i++){
      const floor=new THREE.Mesh(new THREE.PlaneGeometry(100,220),floorMat);
      floor.rotation.x=-Math.PI/2;
      floor.position.set(0,-2,-100-i*220);
      scene.add(floor);
      this.floorSegments.push(floor);
    }

    const grid=new THREE.GridHelper(100,70,0x23627b,0x18394d);
    grid.position.set(0,-1.94,-100);
    this.grid=grid;
    scene.add(grid);

    const buildingMats=[
      new THREE.MeshStandardMaterial({color:0x1b3449,roughness:.95}),
      new THREE.MeshStandardMaterial({color:0x203d52,roughness:.95}),
      new THREE.MeshStandardMaterial({color:0x142b40,roughness:.95})
    ];
    for(let i=0;i<28;i++){
      const side=i%2===0?-1:1;
      const w=rand(3,8),h=rand(7,24),d=rand(4,10);
      const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),buildingMats[i%buildingMats.length]);
      mesh.position.set(side*rand(15,30),h/2-2,-i*19-30);
      scene.add(mesh);
      this.city.push(mesh);
    }

    for(let i=0;i<8;i++) this.gates.push(this.makeGate(-45-i*38,i));
    for(let i=0;i<18;i++) this.coins.push(this.makeCoin(-24-i*17));
    for(let i=0;i<12;i++) this.obstacles.push(this.makeObstacle(-65-i*43));
  }

  makeGate(z,index){
    const group=new THREE.Group();
    const color=index%2?0x35d9f5:0x9b78ff;
    const ring=new THREE.Mesh(
      new THREE.TorusGeometry(2.35,.16,10,40),
      new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.55,metalness:.3,roughness:.25})
    );
    group.add(ring);
    const bar=new THREE.Mesh(new THREE.BoxGeometry(1.3,.48,.12),new THREE.MeshBasicMaterial({color}));
    bar.position.y=3.05;
    group.add(bar);
    group.position.set(rand(-5,5),rand(.3,2.5),z);
    this.scene.add(group);
    return {mesh:group,used:false,level:index%2?1:2};
  }

  makeCoin(z){
    const mesh=new THREE.Mesh(
      new THREE.TorusGeometry(.48,.15,10,20),
      new THREE.MeshStandardMaterial({color:0xffcf58,emissive:0x875000,emissiveIntensity:.6,metalness:.7,roughness:.25})
    );
    mesh.position.set(rand(-6,6),rand(.2,4),z);
    this.scene.add(mesh);
    return {mesh,used:false};
  }

  makeObstacle(z){
    const w=rand(1.4,2.8),h=rand(1.8,4.2),d=rand(1.4,2.8);
    const mesh=new THREE.Mesh(
      new THREE.BoxGeometry(w,h,d),
      new THREE.MeshStandardMaterial({color:0x7c4051,emissive:0x35121c,roughness:.65})
    );
    mesh.position.set(rand(-6,6),rand(-.1,2.5),z);
    this.scene.add(mesh);
    return {mesh,w,h,d,hit:false};
  }

  update(dt,speed){
    const move=speed*dt;
    for(const floor of this.floorSegments){
      floor.position.z+=move;
      if(floor.position.z>230) floor.position.z-=660;
    }
    this.grid.position.z+=move;
    if(this.grid.position.z>120) this.grid.position.z-=220;

    for(const building of this.city){
      building.position.z+=move;
      if(building.position.z>24){
        const side=building.position.x<0?-1:1;
        building.position.z=-rand(260,560);
        building.position.x=side*rand(15,32);
      }
    }
    for(const gate of this.gates){
      gate.mesh.position.z+=move;
      gate.mesh.rotation.z+=dt*.22;
      if(gate.mesh.position.z>18){
        gate.mesh.position.set(rand(-5,5),rand(.3,2.5),-rand(270,430));
        gate.used=false;
        gate.level=Math.random()<.5?1:2;
      }
    }
    for(const coin of this.coins){
      coin.mesh.position.z+=move;
      coin.mesh.rotation.y+=dt*3;
      if(coin.mesh.position.z>15){
        coin.mesh.position.set(rand(-6,6),rand(.2,4),-rand(240,420));
        coin.used=false;
        coin.mesh.visible=true;
      }
    }
    for(const obstacle of this.obstacles){
      obstacle.mesh.position.z+=move;
      obstacle.mesh.rotation.y+=dt*.35;
      if(obstacle.mesh.position.z>18){
        obstacle.mesh.position.set(rand(-6,6),rand(-.1,2.5),-rand(280,460));
        obstacle.hit=false;
      }
    }
  }

  resetObjects(){
    this.gates.forEach((g,i)=>{g.mesh.position.set(rand(-5,5),rand(.3,2.5),-55-i*39);g.used=false;});
    this.coins.forEach((c,i)=>{c.mesh.position.set(rand(-6,6),rand(.2,4),-30-i*19);c.used=false;c.mesh.visible=true;});
    this.obstacles.forEach((o,i)=>{o.mesh.position.set(rand(-6,6),rand(-.1,2.5),-75-i*47);o.hit=false;});
  }
}