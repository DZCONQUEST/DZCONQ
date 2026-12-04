export const BUILDINGS={
 townhall:{name:"Forum / Centre-ville",size:[7,3.5,7],color:0x8c6840,cost:{wood:275,stone:100},},
 house:{name:"Maison",size:[3,2.8,3],color:0xb18b5d,cost:{wood:25}},
 lumber:{name:"Camp de bûcherons",size:[3.5,2.2,3],color:0x765338,cost:{wood:100}},
 mining:{name:"Camp minier",size:[3.5,2.2,3],color:0x777777,cost:{wood:100}},
 mill:{name:"Moulin",size:[4,3,4],color:0xb8a06d,cost:{wood:100}},
 farm:{name:"Ferme",size:[5,.2,5],color:0x9a8a43,cost:{wood:60}},
 barracks:{name:"Caserne",size:[5,3,5],color:0x754b3b,cost:{wood:175}},
 archery:{name:"Camp de tir à l'arc",size:[5,3,5],color:0x5b7181,cost:{wood:175}},
 stable:{name:"Écurie",size:[5,3,5],color:0x9a7952,cost:{wood:175}},
 blacksmith:{name:"Forge",size:[4,3,4],color:0x55545a,cost:{wood:150}},
 market:{name:"Marché",size:[5,3,5],color:0x9b7846,cost:{wood:175}},
 monastery:{name:"Monastère",size:[5,4,5],color:0xc3b89b,cost:{wood:175,gold:100}},
 university:{name:"Université",size:[6,4,6],color:0xb0a078,cost:{wood:200,gold:100}},
 siege:{name:"Atelier de siège",size:[6,3,5],color:0x66513e,cost:{wood:200}},
 dock:{name:"Quai",size:[6,2,4],color:0x765b3b,cost:{wood:150}},
 tower:{name:"Tour",size:[2.5,6,2.5],color:0x88847b,cost:{stone:125}},
 wall:{name:"Mur",size:[4,1.5,.8],color:0x88847b,cost:{stone:5}},
 castle:{name:"Château",size:[9,8,9],color:0x77716a,cost:{stone:650}},
 wonder:{name:"Merveille",size:[10,12,10],color:0xd1b36d,cost:{wood:1000,stone:1000,gold:1000}}
};
export const UNIT_TYPES={
 villager:{name:"Khadam",hp:25,attack:3,speed:3.8,cost:{food:50}},
 militia:{name:"Milicien",hp:40,attack:4,speed:3.2,cost:{food:60,gold:20}},
 archer:{name:"Archer",hp:30,attack:4,speed:3.1,cost:{food:25,wood:45}},
 scout:{name:"Éclaireur",hp:45,attack:3,speed:5,cost:{food:80}},
 monk:{name:"Moine",hp:30,attack:0,speed:3,cost:{gold:100}},
 knight:{name:"Chevalier",hp:100,attack:10,speed:4.5,cost:{food:60,gold:75}},
 ram:{name:"Bélier",hp:180,attack:20,speed:1.5,cost:{wood:160,gold:75}},
 trebuchet:{name:"Trébuchet",hp:150,attack: trebuchetAttack(),speed:1,cost:{wood:200,gold:200}}
};
function trebuchetAttack(){return 45;}
export const catalog={ages:["Âge sombre","Âge féodal","Âge des châteaux","Âge impérial"],resources:["food","wood","gold","stone"]};