import * as THREE from "three";
export function createWorld(scene){
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(420,420,80,80),new THREE.MeshStandardMaterial({color:0x71804b,roughness:1}));
 ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
 const grid=new THREE.GridHelper(420,84,0x596947,0x71805c);grid.position.y=.025;grid.material.transparent=true;grid.material.opacity=.16;scene.add(grid);
 const sun=new THREE.DirectionalLight(0xffe2b3,2.2);sun.position.set(-60,100,45);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.add(sun);scene.add(new THREE.HemisphereLight(0xd9e8ff,0x6b5537,1.35));
 const mat=(c)=>new THREE.MeshStandardMaterial({color:c,roughness:.92});
 const nodes=[];
 function node(type,x,z,amount){let g=new THREE.Group();g.position.set(x,0,z);g.userData={type,amount,max:amount};if(type==="wood"){for(let i=0;i<4;i++){let t=new THREE.Mesh(new THREE.CylinderGeometry(.12,.22,2.4,7),mat(0x65462b));t.position.set((i%2)*.8-.4,1.2,Math.floor(i/2)*.8-.4);g.add(t);let crown=new THREE.Mesh(new THREE.ConeGeometry(1.05,2.6,7),mat(0x315d35));crown.position.set(t.position.x,3,t.position.z);g.add(crown)}}else{let m=new THREE.Mesh(new THREE.DodecahedronGeometry(type==="stone"?1.2:.8,1),mat(type==="gold"?0xc7a33b:type==="stone"?0x858b8e:0x9d3e2d));m.position.y=.7;m.scale.set(1,1.1,.9);g.add(m);if(type==="food"){let f=new THREE.Mesh(new THREE.SphereGeometry(.65,8,6),mat(0x8d3d2d));f.position.y=1.1;g.add(f)}}scene.add(g);nodes.push(g);return g}
 for(let i=0;i<55;i++){let a=Math.random()*Math.PI*2,r=24+Math.random()*150;node("wood",Math.cos(a)*r,Math.sin(a)*r,250)}
 for(const [type,count,range] of [["stone",9,85],["gold",8,110],["food",12,70]])for(let i=0;i<count;i++){let a=Math.random()*Math.PI*2,r=18+Math.random()*range;node(type,Math.cos(a)*r,Math.sin(a)*r,type==="food"?180:800)}
 // Decorative ridge and scattered shrubs
 for(let i=0;i<75;i++){let x=(Math.random()-.5)*380,z=(Math.random()-.5)*380;if(Math.hypot(x,z)<22)continue;let b=new THREE.Mesh(new THREE.SphereGeometry(.45+Math.random()*.5,6,5),mat(0x49623b));b.position.set(x,.25,z);b.scale.y=.6;scene.add(b)}
 return {nodes};
}
