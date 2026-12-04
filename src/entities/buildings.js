import * as THREE from "three";
const M=c=>new THREE.MeshStandardMaterial({color:c,roughness:.9});
function box(g,w,h,d,c,x,y,z){let m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);return m}
export function makeBuilding(type,team=0){
 const g=new THREE.Group();g.userData.kind=type;const wood=0x765034,stone=0x777a78,roof=team?0x8e3d32:0x8b4930;
 if(type==="wall"){box(g,2,1.5,.55,stone,0,.75,0);for(let x=-.7;x<=.7;x+=.7)box(g,.16,.35,.58,0xb4aaa0,x,1.65,0)}
 else if(type==="tower"||type==="castle"){let h=type==="castle"?5:4;let w=type==="castle"?5:2.5;box(g,w,h,w,stone,0,h/2,0);for(let x of [-w/2,w/2])for(let z of [-w/2,w/2]){let c=new THREE.Mesh(new THREE.ConeGeometry(.8,.8,4),M(roof));c.position.set(x,h+.35,z);c.rotation.y=Math.PI/4;g.add(c)}}
 else if(type==="towncenter"||type==="barracks"||type==="archery"||type==="stable"||type==="blacksmith"||type==="market"||type==="monastery"||type==="university"||type==="siege"||type==="dock"||type==="wonder"){
 let w=type==="wonder"?7:type==="towncenter"?6:4.3,h=type==="wonder"?7:3.1;box(g,w,h,w*.8,stone,0,h/2,0);let r=new THREE.Mesh(new THREE.ConeGeometry(w*.72,2.5,4),M(roof));r.position.y=h+1.1;r.rotation.y=Math.PI/4;g.add(r);box(g,1.1,2,.15,wood,0,1,.42*w);if(type==="towncenter"){let tower=new THREE.Mesh(new THREE.ConeGeometry(1.2,2.5,4),M(roof));tower.position.set(0,h+2.1,0);g.add(tower)}}
 else if(type==="house"||type==="lumber"||type==="mining"||type==="mill"||type==="farm"){
 let w=type==="house"?3.1:3.8,h=type==="house"?2.5:2;box(g,w,h,w*.8,wood,0,h/2,0);let r=new THREE.Mesh(new THREE.ConeGeometry(w*.8,1.8,4),M(roof));r.position.y=h+.7;r.rotation.y=Math.PI/4;g.add(r);box(g,.75,1.5,.1,0x3d3026,0,.75,w*.4+.05);
 if(type==="mill"){let hub=new THREE.Group();hub.position.set(0,2.4,1.8);for(let a=0;a<4;a++){let blade=box(hub,.15,2.2,.12,0xd8c7a1,0,1.1,0);blade.rotation.z=a*Math.PI/2}g.add(hub);g.userData.windmill=hub}
 if(type==="farm"){g.clear();for(let i=0;i<5;i++){let row=box(g,3.6,.08,.22,0x59452d,0,.08,-1+i*.5);for(let j=0;j<7;j++){let crop=new THREE.Mesh(new THREE.ConeGeometry(.09,.45,4),M(0x77943e));crop.position.set(-1.5+j*.5,.3,-1+i*.5);g.add(crop)}}}
 }
 g.userData.team=team;return g;
}
