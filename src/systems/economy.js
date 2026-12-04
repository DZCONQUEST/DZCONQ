export class Economy{
 constructor(world,notify){this.w=world;this.notify=notify;}
 pay(cost){for(const [k,v] of Object.entries(cost))if((this.w.resources[k]||0)<v)return false;for(const [k,v] of Object.entries(cost))this.w.resources[k]-=v;return true;}
 assign(unit,node){unit.task="gather";unit.target=node;unit.work=0;this.notify(`Khadam affecté à ${node.type}`);}
 work(unit,dt){unit.work=(unit.work||0)+dt;const node=unit.target;if(!node)return;if(unit.work>=2.5){unit.work=0;const amount=Math.min(10,node.amount);node.amount-=amount;this.w.resources[node.type]+=amount;if(node.amount<=0){node.mesh.parent?.remove(node.mesh);this.w.nodes=this.w.nodes.filter(n=>n!==node);unit.task="idle";unit.target=null;this.notify("Gisement épuisé");}}}
}