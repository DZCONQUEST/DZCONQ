import * as THREE from "three";
export class InputController{
 constructor(game,canvas){this.g=game;this.canvas=canvas;this.ray=new THREE.Raycaster();this.mouse=new THREE.Vector2();this.down=null;this.drag=false;
 canvas.addEventListener("pointerdown",e=>{this.down={x:e.clientX,y:e.clientY,button:e.button};this.drag=false});
 canvas.addEventListener("pointerup",e=>{if(!this.down)return;const moved=Math.hypot(e.clientX-this.down.x,e.clientY-this.down.y);if(this.down.button===0&&moved<7)this.click(e);if(this.down.button===2)this.rightClick(e);this.down=null});
 canvas.addEventListener("contextmenu",e=>e.preventDefault());
 canvas.addEventListener("wheel",e=>{game.camera.position.multiplyScalar(e.deltaY>0?1.08:.92);game.camera.position.y=Math.max(18,Math.min(100,game.camera.position.y));game.camera.lookAt(game.controls.target)}, {passive:true});
 }
 setRay(e){const r=this.canvas.getBoundingClientRect();this.mouse.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);this.ray.setFromCamera(this.mouse,this.g.camera)}
 click(e){this.setRay(e);const hits=this.ray.intersectObjects(this.g.pickables,true);if(hits.length){let o=hits[0].object;while(o.parent&&!o.userData.entity)o=o.parent;if(o.userData.entity)this.g.select(o.userData.entity);else this.g.select(null)}else{const p=this.g.groundPoint(this.ray);if(p)this.g.select(null)}}
 rightClick(e){this.setRay(e);const hits=this.ray.intersectObjects(this.g.pickables,true);const p=this.g.groundPoint(this.ray);if(!p)return;if(hits.length){let o=hits[0].object;while(o.parent&&!o.userData.entity)o=o.parent;if(o.userData.entity&&o.userData.entity.team!==0){this.g.commandAttack(o.userData.entity);return}}this.g.commandMove(p.x,p.z)}
}
