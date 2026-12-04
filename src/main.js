import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { Economy } from "./systems/economy.js";
import { catalog, BUILDINGS, UNIT_TYPES } from "./data/catalog.js";
import { GameAI } from "./systems/ai.js";
import { SaveSystem } from "./systems/save.js";

const $=id=>document.getElementById(id);
const scene=new THREE.Scene(); scene.background=new THREE.Color(0x9bb5bd); scene.fog=new THREE.Fog(0x9bb5bd,75,180);
const camera=new THREE.PerspectiveCamera(55,1,.1,500); camera.position.set(25,30,35);
const renderer=new THREE.WebGLRenderer({antialias:true}); renderer.setPixelRatio(Math.min(devicePixelRatio,1.7)); renderer.shadowMap.enabled=true; $("viewport").appendChild(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement); controls.target.set(0,0,0); controls.maxPolarAngle=Math.PI/2.05; controls.minDistance=10; controls.maxDistance=75;
scene.add(new THREE.HemisphereLight(0xe5f0ff,0x52613a,2)); const sun=new THREE.DirectionalLight(0xffe0ad,2.2); sun.position.set(-25,45,20); sun.castShadow=true; scene.add(sun);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(180,180,80,80),new THREE.MeshStandardMaterial({color:0x71864a,roughness:1})); ground.rotation.x=-Math.PI/2; ground.receiveShadow=true; scene.add(ground);
const grid=new THREE.GridHelper(180,90,0x61774c,0x71845b); grid.position.y=.025; scene.add(grid);
const ray=new THREE.Raycaster(), mouse=new THREE.Vector2(); let selected=[], buildMode=null, commandMode="select", elapsed=0;
const world={units:[],buildings:[],nodes:[],effects:[],age:0,resources:{food:1000,wood:1000,gold:1000,stone:1000},population:2,capacity:15,tech:{wheel:false,loom:false},diplomacy:"enemy"};
const economy=new Economy(world,notify); const ai=new GameAI(world,scene,notify);
const mats={worker:new THREE.MeshStandardMaterial({color:0xd9c39a}),soldier:new THREE.MeshStandardMaterial({color:0x9d3730}),archer:new THREE.MeshStandardMaterial({color:0x315a91}),scout:new THREE.MeshStandardMaterial({color:0xc1a34a})};
const gltf=new GLTFLoader(); let workerModel=null, workerAnimations=[];
gltf.load("assets/Characters/worker/khadam.glb",g=>{workerModel=g.scene;workerAnimations=g.animations;world.units.filter(u=>u.type==="villager"&&!u.model).forEach(u=>attachModel(u));},undefined,()=>notify("Modèle khadam.glb absent : personnage provisoire utilisé."));
function terrainPoint(x,z){return new THREE.Vector3(x,0,z)}
function makeUnit(type,x,z,owner="player"){
 const group=new THREE.Group(); group.position.set(x,0,z); scene.add(group);
 const u={id:crypto.randomUUID(),type,owner,group,mesh:null,model:null,hp:UNIT_TYPES[type].hp,task:"idle",target:null,selected:false,carry:0,attack:UNIT_TYPES[type].attack,speed:UNIT_TYPES[type].speed};
 world.units.push(u); if(type==="villager"&&workerModel)attachModel(u); else placeholder(u); return u;
}
function placeholder(u){const geo=u.type==="scout"?new THREE.ConeGeometry(.55,1.5,8):new THREE.CapsuleGeometry(.42,.75,4,8);const m=new THREE.Mesh(geo,mats[u.type]||mats.soldier);m.position.y=.85;m.castShadow=true;u.group.add(m);u.mesh=m;}
function attachModel(u){if(u.model)return; if(u.mesh)u.group.remove(u.mesh);const model=workerModel.clone(true);model.scale.setScalar(.75);model.position.y=0;u.group.add(model);u.model=model;u.mesh=model; if(workerAnimations.length){u.mixer=new THREE.AnimationMixer(model);const walk=workerAnimations.find(a=>/walk/i.test(a.name));if(walk)u.walk=u.mixer.clipAction(walk);}}
function addNode(type,x,z,amount=600){const color={wood:0x28552b,food:0xb4a63c,gold:0xd6a52a,stone:0x858b8b}[type];const mesh=new THREE.Mesh(type==="wood"?new THREE.ConeGeometry(1.2,4,7):new THREE.DodecahedronGeometry(1.1),new THREE.MeshStandardMaterial({color}));mesh.position.set(x,type==="wood"?2:1,z);mesh.castShadow=true;scene.add(mesh);world.nodes.push({type,x,z,amount,mesh});}
for(let i=0;i<38;i++){const x=(Math.random()-.5)*115,z=(Math.random()-.5)*115;addNode(["wood","wood","food","gold","stone"][i%5],x,z,500+Math.random()*500);}
const town=makeBuilding("townhall",0,0,true); makeUnit("villager",-3,1);makeUnit("villager",3,1);makeUnit("scout",6,-4);
function makeBuilding(type,x,z,free=false){const d=BUILDINGS[type];const g=new THREE.Group();g.position.set(x,0,z);const mesh=new THREE.Mesh(new THREE.BoxGeometry(d.size[0],d.size[1],d.size[2]),new THREE.MeshStandardMaterial({color:d.color}));mesh.position.y=d.size[1]/2;mesh.castShadow=true;mesh.receiveShadow=true;g.add(mesh);scene.add(g);const b={id:crypto.randomUUID(),type,x,z,group:g,hp:500,progress:free?100:0,complete:free};world.buildings.push(b);if(type==="house"&&free)world.capacity+=5;return b;}
function notify(msg){$("toast").textContent=msg;$("toast").style.display="block";clearTimeout(notify.t);notify.t=setTimeout(()=>$("toast").style.display="none",2600);}
function updateUI(){for(const k of Object.keys(world.resources))$(k).textContent=Math.floor(world.resources[k]);$("pop").textContent=`${world.population} / ${world.capacity}`;$("age").textContent=["Âge sombre","Âge féodal","Âge des châteaux","Âge impérial"][world.age];}
function pick(e){const r=renderer.domElement.getBoundingClientRect();mouse.x=(e.clientX-r.left)/r.width*2-1;mouse.y=-(e.clientY-r.top)/r.height*2+1;ray.setFromCamera(mouse,camera);return ray;}
function unitAt(e){const r=pick(e);const hits=r.intersectObjects(world.units.map(u=>u.group),true);if(!hits.length)return null;let o=hits[0].object;while(o&&!world.units.some(u=>u.group===o))o=o.parent;return world.units.find(u=>u.group===o)||null;}
function nodeAt(e){const r=pick(e),hits=r.intersectObjects(world.nodes.map(n=>n.mesh));return hits.length?world.nodes.find(n=>n.mesh===hits[0].object):null;}
function groundAt(e){const r=pick(e),hits=r.intersectObject(ground);return hits.length?hits[0].point:null;}
renderer.domElement.addEventListener("pointerdown",e=>{if(e.button!==0)return;const u=unitAt(e),n=nodeAt(e),p=groundAt(e);if(buildMode&&p){place(buildMode,p.x,p.z);return;}if(n&&selected.length){selected.filter(u=>u.type==="villager").forEach(u=>economy.assign(u,n));return;}if(u){if(!e.shiftKey)selected.forEach(v=>v.selected=false),selected=[];if(!selected.includes(u))selected.push(u);u.selected=true;showStatus(`${selected.length} unité(s) sélectionnée(s)`);return;}if(p){selected.forEach(v=>v.selected=false);selected=[];}});
renderer.domElement.addEventListener("contextmenu",e=>{e.preventDefault();const p=groundAt(e);if(!p)return;selected.forEach(u=>{u.task="move";u.target={x:p.x,z:p.z};});});
function place(type,x,z){const d=BUILDINGS[type];if(!economy.pay(d.cost)){notify("Ressources insuffisantes");return;}const b=makeBuilding(type,x,z);const builder=selected.find(u=>u.type==="villager")||world.units.find(u=>u.type==="villager"&&u.owner==="player");if(builder){builder.task="build";builder.target=b;}buildMode=null;notify(`${d.name} : construction lancée`);}
function showStatus(s){$("status").textContent=s;}
for(const [key,d] of Object.entries(BUILDINGS)){const btn=document.createElement("button");btn.textContent=`${d.name} — ${Object.entries(d.cost).map(([k,v])=>`${v} ${k}`).join(", ")}`;btn.onclick=()=>{buildMode=key;notify(`Clique sur le terrain pour placer : ${d.name}`);};$("buildings").appendChild(btn);}
document.querySelectorAll("[data-action]").forEach(b=>b.onclick=()=>{commandMode=b.dataset.action;if(commandMode==="stop")selected.forEach(u=>{u.task="idle";u.target=null;});else notify("Commande active : "+commandMode);});
document.querySelectorAll("[data-train]").forEach(b=>b.onclick=()=>train(b.dataset.train));
function train(type){const home=world.buildings.find(b=>b.type===(type==="villager"?"townhall":type==="militia"?"barracks":type==="archer"?"archery":"stable")&&b.complete);if(!home){notify("Bâtiment de production requis");return;}const cost=UNIT_TYPES[type].cost;if(!economy.pay(cost)){notify("Ressources insuffisantes");return;}if(world.population>=world.capacity){notify("Population maximale : construisez des maisons");return;}setTimeout(()=>{makeUnit(type,home.x+Math.random()*3,home.z+3);world.population++;updateUI();},1800);}
$("ageup").onclick=()=>{if(world.age>=3)return notify("Âge impérial déjà atteint");if(world.buildings.filter(b=>b.complete).length<2)return notify("Construisez au moins deux bâtiments");if(!economy.pay({food:500,gold:200}))return notify("Ressources insuffisantes");world.age++;updateUI();notify("Nouvel âge atteint !");};
$("wheel").onclick=()=>{if(economy.pay({food:175,wood:50})){world.tech.wheel=true;notify("Brouette recherchée : collecte accélérée");}};
$("loom").onclick=()=>{if(economy.pay({gold:50})){world.tech.loom=true;notify("Métier à tisser recherché : Khadam plus résistants");}};
$("truce").onclick=()=>{world.diplomacy="neutral";notify("L'adversaire accepte une trêve temporaire.");};
$("trade").onclick=()=>{if(economy.pay({wood:100})){world.resources.gold+=70;updateUI();}};
$("save").onclick=()=>SaveSystem.save(world,notify);$("load").onclick=()=>SaveSystem.load(world,makeUnit,makeBuilding,scene,notify,updateUI);
function resize(){const w=$("viewport").clientWidth,h=$("viewport").clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);}window.addEventListener("resize",resize);resize();
const clock=new THREE.Clock();
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.05);elapsed+=dt;
 for(const u of world.units){if(u.mixer)u.mixer.update(dt);if(u.task==="move"&&u.target){const dx=u.target.x-u.group.position.x,dz=u.target.z-u.group.position.z,dist=Math.hypot(dx,dz);if(dist<.25){u.task="idle";u.target=null;}else{u.group.position.x+=dx/dist*u.speed*dt;u.group.position.z+=dz/dist*u.speed*dt;}}if(u.task==="gather"&&u.target){const dx=u.target.x-u.group.position.x,dz=u.target.z-u.group.position.z,dist=Math.hypot(dx,dz);if(dist>1.8){u.group.position.x+=dx/dist*u.speed*dt;u.group.position.z+=dz/dist*u.speed*dt;}else economy.work(u,dt);}if(u.task==="build"&&u.target){const b=u.target,dist=Math.hypot(b.x-u.group.position.x,b.z-u.group.position.z);if(dist>2){u.group.position.x+=(b.x-u.group.position.x)/dist*u.speed*dt;u.group.position.z+=(b.z-u.group.position.z)/dist*u.speed*dt;}else{b.progress+=dt*7;if(b.progress>=100){b.progress=100;b.complete=true;u.task="idle";u.target=null;if(b.type==="house")world.capacity+=5;notify(`${BUILDINGS[b.type].name} terminé`);}}}}
 ai.update(dt);updateUI();renderer.render(scene,camera);$("clock").textContent=new Date(elapsed*1000).toISOString().slice(14,19);}
animate(); updateUI();
