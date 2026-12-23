(function(Scratch){'use strict';//por el (pentaquark neutro, penta quark neutro) y neutral auream

//---------------------------------compilado

function entrada(thisl,id,inp,shadow){let a=thisl.target.blocks._blocks[id].inputs[inp][shadow];//funcion por Neutral Auream, en shadow debe ir "shadow" o "block" string
return thisl.target.blocks._blocks[a].fields.TEXT.value;}

//codigo extraido y modificado de una extencion de SharkPool apoyada por FurryR, de github...
const exports=vm.exports.i_will_not_ask_for_help_when_these_break();
if(exports){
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
case"com_co18":return{kind:"com.co18",id:block.id};
default:return _ogIRdescendStack.call(this, block);}};
const _ogJSdescendStack = JSGenerator.prototype.descendStackedBlock;
JSGenerator.prototype.descendStackedBlock=function(node){switch(node.kind){
case"com.co0":{this.source+="{";break;}
case"com.co1":{this.source+="}";break;}
case"com.co2":{this.source+=":";break;}
case"com.co3":{this.source+=",";break;}
case"com.co4":{this.source+="(";break;}
case"com.co5":{this.source+=")";break;}
case"com.co6":{this.source+="[";break;}
case"com.co7":{this.source+="]";break;}
case"com.co8":{this.source+=";";break;}
case"com.co9":{this.source+="while("+entrada(this,node.id,'a','shadow')+")";break;}
case"com.co10":{this.source+="for("+entrada(this,node.id,'a','shadow')+")";break;}
case"com.co11":{this.source+='var '+entrada(this,node.id,'a','shadow')+'='+entrada(this,node.id,'b','shadow')+';\n';break;}
case"com.co12":{this.source+='let '+entrada(this,node.id,'a','shadow')+'='+entrada(this,node.id,'b','shadow')+';\n';break;}
case"com.co13":{this.source+='const '+entrada(this,node.id,'a','shadow')+'='+entrada(this,node.id,'b','shadow')+';\n';break;}
case"com.co14":{this.source+=entrada(this,node.id,'a','shadow')+';\n';break;}
case"com.co15":{this.source+=entrada(this,node.id,'a','shadow');break;}
case"com.co16":{this.source+="if("+entrada(this,node.id,'a','shadow')+")";break;}
case"com.co17":{this.source+='const '+entrada(this,node.id,'a','shadow')+'=target.lookupVariableByNameAndType("'+entrada(this,node.id,'b','shadow')+'","");\n';break;}
case"com.co18":{this.source+='const '+entrada(this,node.id,'a','shadow')+'=target.lookupVariableByNameAndType("'+entrada(this,node.id,'b','shadow')+'","list");\n';break;}
default:return _ogJSdescendStack.call(this, node);}};}

//---------------------------------fin

const com0=Scratch.BlockType.COMMAND,vgbb=Scratch.BlockType.BUTTON,str0=Scratch.ArgumentType.STRING,bol=Scratch.BlockType.BOOLEAN,rep=Scratch.BlockType.REPORTER,bol1=Scratch.ArgumentType.BOOLEAN,txt=Scratch.ArgumentType.STRING;
let ato=1;
function ref(){Scratch.vm.extensionManager.refreshBlocks();}
if(!Scratch.extensions.unsandboxed){throw new Error('This extension must run unsandboxed');}
class com{getInfo(){return {id:'com',name:'Compilado',color1:'#644400',color2:'#ffff00',color3:'#00ffff',blocks: [
{func:'herr0',blockType:vgbb,text:'Redes pentaquark'},
{func:'herr1',blockType:vgbb,text:'Atomicos',hideFromPalette:ato},//----------------------------------------------------------
{opcode:'co0',blockType:com0,text:'{'},{opcode:'co1',blockType:com0,text:'}'},
{opcode:'co2',blockType:com0,text:':'},{opcode:'co3',blockType:com0,text:','},
{opcode:'co4',blockType:com0,text:'('},{opcode:'co5',blockType:com0,text:')'},
{opcode:'co6',blockType:com0,text:'['},{opcode:'co7',blockType:com0,text:']'},
{opcode:'co8',blockType:com0,text:';'},
{opcode:'co9',blockType:com0,text:'while([a])',arguments:{a:{type:txt}}},
{opcode:'co10',blockType:com0,text:'for([a])',arguments:{a:{type:txt}}},
{opcode:'co16',blockType:com0,text:'if([a])',arguments:{a:{type:txt}}},
{opcode:'co11',blockType:com0,text:'var[a]=[b];',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co12',blockType:com0,text:'let[a]=[b];',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co13',blockType:com0,text:'const[a]=[b];',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co17',blockType:com0,text:'const[a]=TwVar[b];',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co18',blockType:com0,text:'const[a]=TwList[b];',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co14',blockType:com0,text:'linea[a];',arguments:{a:{type:txt}}},
{opcode:'co15',blockType:com0,text:'linea[a]',arguments:{a:{type:txt}}},

],menus:{}
};}
herr0(){Scratch.openWindow('https://linktr.ee/Penta_quark_neutro');}herr1(){(ato==1?ato=0:ato=1);ref();}

}Scratch.extensions.register(new com());})(Scratch);