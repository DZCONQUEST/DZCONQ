export const RESOURCES=["food","wood","gold","stone"];
export const RESOURCE_LABELS={food:"Nourriture",wood:"Bois",gold:"Or",stone:"Pierre"};
export const AGES=[
 {id:0,name:"Âge sombre",cost:{food:0,wood:0,gold:0,stone:0},time:0},
 {id:1,name:"Âge féodal",cost:{food:500,wood:0,gold:0,stone:0},time:30},
 {id:2,name:"Âge des châteaux",cost:{food:800,wood:200,gold:200,stone:0},time:45},
 {id:3,name:"Âge impérial",cost:{food:1000,wood:800,gold:500,stone:0},time:60}
];
export const BUILDINGS={
 towncenter:{name:"Centre-ville",cost:{food:0,wood:0,gold:0,stone:0},hp:2400,size:4,age:0,cap:0,kind:"town"},
 house:{name:"Maison",cost:{food:0,wood:25,gold:0,stone:0},hp:550,size:2,age:0,cap:5,kind:"house"},
 lumber:{name:"Camp de bûcherons",cost:{food:0,wood:100,gold:0,stone:0},hp:800,size:2,age:0,kind:"economic"},
 mining:{name:"Camp minier",cost:{food:0,wood:100,gold:0,stone:0},hp:800,size:2,age:0,kind:"economic"},
 mill:{name:"Moulin",cost:{food:0,wood:100,gold:0,stone:0},hp:800,size:2,age:0,kind:"economic"},
 farm:{name:"Ferme",cost:{food:0,wood:60,gold:0,stone:0},hp:480,size:2,age:0,kind:"farm"},
 barracks:{name:"Casernes",cost:{food:0,wood:175,gold:0,stone:0},hp:1200,size:3,age:0,kind:"military"},
 archery:{name:"Stand de tir",cost:{food:0,wood:175,gold:0,stone:0},hp:1000,size:3,age:1,kind:"military"},
 stable:{name:"Écurie",cost:{food:0,wood:175,gold:0,stone:0},hp:1200,size:3,age:1,kind:"military"},
 blacksmith:{name:"Forge",cost:{food:0,wood:150,gold:0,stone:0},hp:1200,size:3,age:1,kind:"tech"},
 market:{name:"Marché",cost:{food:0,wood:175,gold:0,stone:0},hp:1200,size:3,age:1,kind:"trade"},
 monastery:{name:"Monastère",cost:{food:0,wood:175,gold:0,stone:0},hp:1200,size:3,age:2,kind:"tech"},
 university:{name:"Université",cost:{food:0,wood:200,gold:0,stone:0},hp:1200,size:3,age:2,kind:"tech"},
 siege:{name:"Atelier de siège",cost:{food:0,wood:200,gold:0,stone:0},hp:1200,size:3,age:2,kind:"military"},
 dock:{name:"Port",cost:{food:0,wood:150,gold:0,stone:0},hp:1000,size:3,age:0,kind:"naval"},
 tower:{name:"Tour de garde",cost:{food:0,wood:0,gold:0,stone:125},hp:1020,size:2,age:1,kind:"defense"},
 castle:{name:"Château",cost:{food:0,wood:0,gold:0,stone:650},hp:4800,size:5,age:2,kind:"defense"},
 wall:{name:"Muraille",cost:{food:0,wood:0,gold:0,stone:5},hp:900,size:1,age:0,kind:"wall"},
 wonder:{name:"Merveille",cost:{food:1000,wood:1000,gold:1000,stone:1000},hp:5000,size:5,age:3,kind:"wonder"}
};
export const UNITS={
 villager:{name:"Khadam",cost:{food:50,wood:0,gold:0,stone:0},hp:40,attack:3,speed:4.1,range:1.4,build:1,train:"towncenter",pop:1},
 militia:{name:"Milicien",cost:{food:60,wood:0,gold:20,stone:0},hp:45,attack:5,speed:3.8,range:1.5,train:"barracks",pop:1},
 archer:{name:"Archer",cost:{food:25,wood:45,gold:0,stone:0},hp:30,attack:4,speed:4,range:8,train:"archery",pop:1},
 scout:{name:"Éclaireur",cost:{food:80,wood:0,gold:0,stone:0},hp:45,attack:3,speed:6,range:1.5,train:"stable",pop:1},
 knight:{name:"Chevalier",cost:{food:60,wood:0,gold:75,stone:0},hp:100,attack:10,speed:5.2,range:1.8,train:"stable",pop:1},
 monk:{name:"Moine",cost:{food:100,wood:0,gold:100,stone:0},hp:30,attack:1,speed:3.5,range:5,train:"monastery",pop:1},
 ram:{name:"Bélier",cost:{food:0,wood:160,gold:75,stone:0},hp:175,attack:20,speed:2,range:1.8,train:"siege",pop:3},
 trebuchet:{name:"Trébuchet",cost:{food:0,wood:200,gold:200,stone:0},hp:150,attack:45,speed:1.7,range:12,train:"siege",pop:3}
};
export const TECHS={loom:{name:"Métier à tisser",cost:{food:0,wood:0,gold:50,stone:0},effect:"villagerHp"},wheel:{name:"Charrette à bras",cost:{food:300,wood:0,gold:200,stone:0},effect:"speed"},forging:{name:"Forge améliorée",cost:{food:150,wood:0,gold:100,stone:0},effect:"attack"}};
