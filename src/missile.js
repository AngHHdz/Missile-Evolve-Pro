import * as THREE from "three";
export function createMissile(scene){
 const group=new THREE.Group(),bodyMat=new THREE.MeshStandardMaterial({color:0xd8e5ee,metalness:.72,roughness:.28}),dark=new THREE.MeshStandardMaterial({color:0x24364a,metalness:.5,roughness:.4}),glow=new THREE.MeshBasicMaterial({color:0x32d8ff});
 const body=new THREE.Mesh(new THREE.CylinderGeometry(.28,.36,2.5,12),bodyMat);body.rotation.x=Math.PI/2;group.add(body);
 const nose=new THREE.Mesh(new THREE.ConeGeometry(.28,.75,12),new THREE.MeshStandardMaterial({color:0x48c8ed,metalness:.4,roughness:.25}));nose.rotation.x=-Math.PI/2;nose.position.z=-1.62;group.add(nose);
 for(let i=0;i<3;i++){const fin=new THREE.Mesh(new THREE.BoxGeometry(.12,.72,.55),dark);fin.position.set(i===0?-.32:i===1?.32:0,i===2?-.42:0,.85);fin.rotation.z=i===0?-.35:i===1?.35:0;group.add(fin)}
 const flame=new THREE.Mesh(new THREE.ConeGeometry(.22,.9,10),glow);flame.rotation.x=Math.PI/2;flame.position.z=1.65;group.add(flame);const light=new THREE.PointLight(0x31cfff,2,5);light.position.z=1.8;group.add(light);
 group.position.set(0,1,4);scene.add(group);return{group,flame,bodyMat}}
export function setMissileEvolution(missile,level){const colors=[0xd8e5ee,0x48d6c8,0x8e83ff,0xf0b84d,0xff6d8a,0xe9f1ff];missile.bodyMat.color.setHex(colors[(level-1)%colors.length]);missile.flame.scale.setScalar(1+Math.min(level*.12,1.2))}