import * as THREE from "three";
const mat=(c)=>new THREE.MeshStandardMaterial({color:c,roughness:.85});
function limb(parent,color,length,radius){const pivot=new THREE.Group();const mesh=new THREE.Mesh(new THREE.CapsuleGeometry(radius,length,3,6),mat(color));mesh.position.y=-length/2;mesh.castShadow=true;pivot.add(mesh);parent.add(pivot);return pivot}
export function makeCharacter(kind,team=0){
 const g=new THREE.Group();g.userData.kind=kind;
 const skin=mat(0xc9956e),cloth=mat(team===0?0x315f87:0x8e3730),leather=mat(0x47372b),metal=mat(0x9da7aa);
 const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.29,.55,4,8),cloth);torso.position.y=1.05;torso.castShadow=true;g.add(torso);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.2,12,10),skin);head.position.y=1.58;head.castShadow=true;g.add(head);
 const hood=new THREE.Mesh(new THREE.ConeGeometry(.23,.35,8),mat(0x60472e));hood.position.set(0,1.78,-.015);g.add(hood);
 const arms=[limb(g,cloth,.58,.105),limb(g,cloth,.58,.105)];arms[0].position.set(-.36,1.35,0);arms[1].position.set(.36,1.35,0);arms[0].rotation.z=-.3;arms[1].rotation.z=.3;
 const legs=[limb(g,leather,.68,.12),limb(g,leather,.68,.12)];legs[0].position.set(-.15,.68,0);legs[1].position.set(.15,.68,0);
 const belt=new THREE.Mesh(new THREE.BoxGeometry(.56,.09,.35),leather);belt.position.y=.86;g.add(belt);
 let weapon=null;
 if(kind==="archer"){weapon=new THREE.Mesh(new THREE.TorusGeometry(.34,.035,5,14,Math.PI),leather);weapon.position.set(.45,1.25,.05);weapon.rotation.z=Math.PI/2;g.add(weapon)}
 if(["militia","knight"].includes(kind)){weapon=new THREE.Mesh(new THREE.BoxGeometry(.08,.8,.08),metal);weapon.position.set(.48,1.2,0);weapon.rotation.z=-.25;g.add(weapon);let shield=new THREE.Mesh(new THREE.CylinderGeometry(.28,.25,.08,8),mat(0x7c3025));shield.position.set(-.42,1.05,.08);shield.rotation.x=Math.PI/2;g.add(shield)}
 if(kind==="scout"||kind==="knight"){let horse=new THREE.Group();let body=new THREE.Mesh(new THREE.BoxGeometry(.65,.65,1.15),mat(0x795239));body.position.y=.9;horse.add(body);for(let x of [-.23,.23])for(let z of [-.38,.38]){let leg=limb(horse,leather,.65,.09);leg.position.set(x,.68,z)}horse.position.y=.15;g.add(horse);torso.position.y=1.75;head.position.y=2.25;g.userData.horse=horse}
 g.userData.parts={arms,legs,torso,head};g.userData.phase=Math.random()*6.28;g.userData.anim="idle";return g;
}
export function animateCharacter(g,dt){
 const p=g.userData.parts;if(!p)return;g.userData.phase+=dt*7;const t=g.userData.phase;
 const moving=g.userData.anim==="walk"||g.userData.anim==="run"||g.userData.anim==="work"||g.userData.anim==="attack";
 const amp=moving?(g.userData.anim==="run"?.8:.48):.035;
 p.legs[0].rotation.x=Math.sin(t)*amp;p.legs[1].rotation.x=-Math.sin(t)*amp;
 p.arms[0].rotation.x=-Math.sin(t)*amp*.7;p.arms[1].rotation.x=Math.sin(t)*amp*.7;
 if(g.userData.anim==="work"){p.arms[0].rotation.x=-1.3+Math.sin(t*1.5)*.25;p.arms[1].rotation.x=-1.3+Math.sin(t*1.5)*.25}
 if(g.userData.anim==="attack"){p.arms[1].rotation.x=-2+Math.sin(t*2)*.4}
 if(g.userData.horse){g.userData.horse.position.y=.15+Math.abs(Math.sin(t*2))*.08}
}
