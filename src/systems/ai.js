export class RivalAI{
 constructor(game){this.g=game;this.timer=0;this.phase=0}
 update(dt){this.timer+=dt;if(this.timer<55)return;this.timer=0;this.phase++;
 const g=this.g;if(this.phase===1){g.notify("Les éclaireurs ennemis ont été repérés au nord-est.");g.spawnEnemy("scout",42,-45)}
 else if(this.phase===2){g.spawnEnemy("militia",48,-42);g.spawnEnemy("militia",51,-44);g.notify("Un détachement ennemi approche.");}
 else if(this.phase%2===0){g.spawnEnemy("archer",55,-48);g.spawnEnemy("militia",52,-50);g.notify("L'adversaire renforce son armée.");}
 else {g.spawnEnemy("knight",58,-52);g.notify("Une nouvelle unité ennemie est arrivée.");}
 }
}
