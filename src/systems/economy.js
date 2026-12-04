export class Economy{
 constructor(){this.stock={food:1000,wood:1000,gold:1000,stone:1000}}
 canPay(cost){return Object.entries(cost||{}).every(([k,v])=>this.stock[k]>=v)}
 pay(cost){if(!this.canPay(cost))return false;for(const [k,v] of Object.entries(cost||{}))this.stock[k]-=v;return true}
 add(k,n){this.stock[k]=Math.max(0,(this.stock[k]||0)+n)}
}
