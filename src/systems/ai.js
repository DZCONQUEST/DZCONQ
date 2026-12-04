export class GameAI{
 constructor(world,scene,notify){this.w=world;this.scene=scene;this.notify=notify;this.timer=0;this.started=false;this.enemy={x:42,z:-38,units:[],buildings:[]};}
 update(dt){this.timer+=dt;if(this.timer<25)return;this.timer=0;if(!this.started){this.started=true;this.notify("Une civilisation adverse s'est installée à l'est.");this.enemy.buildings.push({x:this.enemy.x,z:this.enemy.z,type:"townhall"});return;}
 // Opponent growth is intentionally represented as strategic pressure; combat AI is a later milestone.
 if(this.w.diplomacy==="enemy"&&Math.random()<.35)this.notify("L'adversaire développe son économie.");}
}