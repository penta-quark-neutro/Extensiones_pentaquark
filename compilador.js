(function(Scratch){'use strict';//por el (pentaquark neutro, penta quark neutro) y neutral auream

//---------------------------------compilado

//codigo extraido y modificado de una extencion de SharkPool apoyada por FurryR, de github...
const exports=vm.exports.i_will_not_ask_for_help_when_these_break();
if(exports){

function entrada(thisl,id,inp){let a=thisl.target.blocks._blocks[id].inputs[inp].shadow;//funcion por Neutral Auream, cambiado solo a shadow, pues block no tiene sentido
return thisl.target.blocks._blocks[a].fields.TEXT.value;}

const {JSGenerator,ScriptTreeGenerator}=exports;
const _ogIRdescendStack=ScriptTreeGenerator.prototype.descendStackedBlock;
ScriptTreeGenerator.prototype.descendStackedBlock=function(block){switch(block.opcode){
case"com_co0":return{kind:"com.co0",id:block.id};case"com_co1":return{kind:"com.co1",id:block.id};
case"com_co2":return{kind:"com.co2",id:block.id};case"com_co3":return{kind:"com.co3",id:block.id};
case"com_co4":return{kind:"com.co4",id:block.id};case"com_co5":return{kind:"com.co5",id:block.id};
case"com_co6":return{kind:"com.co6",id:block.id};case"com_co7":return{kind:"com.co7",id:block.id};
case"com_co8":return{kind:"com.co8",id:block.id};case"com_co9":return{kind:"com.co9",id:block.id};
case"com_co10":return{kind:"com.co10",id:block.id};case"com_co11":return{kind:"com.co11",id:block.id};
case"com_co12":return{kind:"com.co12",id:block.id};case"com_co13":return{kind:"com.co13",id:block.id};
case"com_co14":return{kind:"com.co14",id:block.id};case"com_co15":return{kind:"com.co15",id:block.id};
case"com_co16":return{kind:"com.co16",id:block.id};case"com_co17":return{kind:"com.co17",id:block.id};
case"com_co18":return{kind:"com.co18",id:block.id};case"com_co19":return{kind:"com.co19",id:block.id};
case"com_co20":return{kind:"com.co20",id:block.id};case"com_co21":return{kind:"com.co21",id:block.id};
case"com_co22":return{kind:"com.co22",id:block.id};case"com_co23":return{kind:"com.co23",id:block.id};
case"com_co24":return{kind:"com.co24",id:block.id};case"com_co25":return{kind:"com.co25",id:block.id};
case"com_co26":return{kind:"com.co26",id:block.id};case"com_co27":return{kind:"com.co27",id:block.id};
case"com_co28":return{kind:"com.co28",id:block.id};case"com_co29":return{kind:"com.co29",id:block.id};
default:return _ogIRdescendStack.call(this, block);}};
const _ogJSdescendStack = JSGenerator.prototype.descendStackedBlock;
JSGenerator.prototype.descendStackedBlock=function(node){switch(node.kind){
case"com.co0":{this.source+="{";break;}case"com.co1":{this.source+="}";break;}
case"com.co2":{this.source+=":";break;}case"com.co3":{this.source+=",";break;}
case"com.co4":{this.source+="(";break;}case"com.co5":{this.source+=")";break;}
case"com.co6":{this.source+="[";break;}case"com.co7":{this.source+="]";break;}
case"com.co8":{this.source+=";\n";break;}
case"com.co9":{this.source+="while("+entrada(this,node.id,'a')+")";break;}
case"com.co10":{this.source+="for("+entrada(this,node.id,'a')+")";break;}
case"com.co11":{this.source+='var '+entrada(this,node.id,'a')+'='+entrada(this,node.id,'b')+';\n';break;}
case"com.co12":{this.source+='let '+entrada(this,node.id,'a')+'='+entrada(this,node.id,'b')+';\n';break;}
case"com.co13":{this.source+='const '+entrada(this,node.id,'a')+'='+entrada(this,node.id,'b')+';\n';break;}
case"com.co14":{this.source+=entrada(this,node.id,'a')+';\n';break;}
case"com.co15":{this.source+=entrada(this,node.id,'a');break;}
case"com.co16":{this.source+="if("+entrada(this,node.id,'a')+")";break;}
case"com.co17":{this.source+='const '+entrada(this,node.id,'a')+'=target.lookupVariableByNameAndType(`'+entrada(this,node.id,'b')+'`,"");\n';break;}
case"com.co18":{this.source+='const '+entrada(this,node.id,'a')+'=target.lookupVariableByNameAndType(`'+entrada(this,node.id,'b')+'`,"list");\n';break;}
case"com.co19":{this.source+="?";break;}
case"com.co20":{this.source+="try{";break;}
case"com.co21":{this.source+="}catch("+entrada(this,node.id,'a')+"){";break;}
case"com.co22":{this.source+="}finally{";break;}
case"com.co23":{this.source+="}else{";break;}
case"com.co24":{this.source+='{'+entrada(this,node.id,'a')+'}';break;}
case"com.co25":{this.source+='['+entrada(this,node.id,'a')+']';break;}
case"com.co26":{this.source+='('+entrada(this,node.id,'a')+'?'+entrada(this,node.id,'b')+':'+entrada(this,node.id,'c')+')';break;}
case"com.co27":{this.source+='switch('+entrada(this,node.id,'a')+'){';break;}
case"com.co28":{this.source+='case '+entrada(this,node.id,'a')+':';break;}
case"com.co29":{this.source+='case '+entrada(this,node.id,'a')+':{'+entrada(this,node.id,'b')+'}\n';break;}

default:return _ogJSdescendStack.call(this, node);}};}else{throw new Error('Componente no encontrado')}

//---------------------------------fin

const com0=Scratch.BlockType.COMMAND,vgbb=Scratch.BlockType.BUTTON,str0=Scratch.ArgumentType.STRING,bol=Scratch.BlockType.BOOLEAN,rep=Scratch.BlockType.REPORTER,bol1=Scratch.ArgumentType.BOOLEAN,txt=Scratch.ArgumentType.STRING;

if(!Scratch.extensions.unsandboxed){throw new Error('This extension must run unsandboxed');}
class com{getInfo(){return {id:'com',name:'Compilador',color1:'#644400',color2:'#ffff00',color3:'#00ffff',blocks: [
{func:'herr0',blockType:vgbb,text:'Redes pentaquark'},
{opcode:'co0',blockType:com0,text:'{'},{opcode:'co1',blockType:com0,text:'}'},
{opcode:'co2',blockType:com0,text:':'},{opcode:'co3',blockType:com0,text:','},
{opcode:'co4',blockType:com0,text:'('},{opcode:'co5',blockType:com0,text:')'},
{opcode:'co6',blockType:com0,text:'['},{opcode:'co7',blockType:com0,text:']'},
{opcode:'co8',blockType:com0,text:';'},{opcode:'co19',blockType:com0,text:'?'},
{opcode:'co9',blockType:com0,text:'while([a])',arguments:{a:{type:txt}}},
{opcode:'co10',blockType:com0,text:'for([a])',arguments:{a:{type:txt}}},
{opcode:'co16',blockType:com0,text:'if([a])',arguments:{a:{type:txt}}},
{opcode:'co11',blockType:com0,text:'var[a]=[b];',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co12',blockType:com0,text:'let[a]=[b];',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co13',blockType:com0,text:'const[a]=[b];',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co17',blockType:com0,text:'const[a]=TwVar[b];',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co18',blockType:com0,text:'const[a]=TwList[b];',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co14',blockType:com0,text:'linea[a];',arguments:{a:{type:txt}}},//tecnicamente solo este y el siguente bloque son necesarios, lo demas es comodidad y orden
{opcode:'co15',blockType:com0,text:'linea[a]',arguments:{a:{type:txt}}},
{opcode:'co20',blockType:com0,text:'try{'},
{opcode:'co21',blockType:com0,text:'}catch([a]){',arguments:{a:{type:txt}}},
{opcode:'co22',blockType:com0,text:'}finally{'},
{opcode:'co23',blockType:com0,text:'}else{'},
{opcode:'co24',blockType:com0,text:'{[a]}',arguments:{a:{type:txt}}},
{opcode:'co25',blockType:com0,text:['[','[a]',']'],arguments:{a:{type:txt}}},
{opcode:'co26',blockType:com0,text:'([a]?[b]:[c])',arguments:{a:{type:txt},b:{type:txt},c:{type:txt}}},
{opcode:'co27',blockType:com0,text:'switch([a]){',arguments:{a:{type:txt}}},
{opcode:'co28',blockType:com0,text:'case [a]:',arguments:{a:{type:txt}}},
{opcode:'co29',blockType:com0,text:'case [a]:{[b]}',arguments:{a:{type:txt},b:{type:txt}}},

],menus:{}
};}
herr0(){Scratch.openWindow('https://linktr.ee/Penta_quark_neutro');}

}Scratch.extensions.register(new com());})(Scratch);