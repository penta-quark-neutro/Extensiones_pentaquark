(function(Scratch){'use strict';//por el (pentaquark neutro, penta quark neutro) y neutral auream

//---------------------------------compilado

//codigo extraido y modificado de una extencion de SharkPool apoyada por FurryR, de github...
const exports=vm.exports.i_will_not_ask_for_help_when_these_break();
if(exports){

function entrada(thisl,id,inp){
let a=thisl.target.blocks._blocks[id].inputs[inp].shadow;//funcion por Neutral Auream
let b=thisl.target.blocks._blocks[id].inputs[inp].block;
if(a==b){return thisl.target.blocks._blocks[a].fields.TEXT.value;}else{
let c=thisl.target.blocks._blocks[b];
switch(c.opcode){
case'com_co32':{return '{'+entrada(thisl,c.id,'a')+'}';}
case'com_co33':{return '['+entrada(thisl,c.id,'a')+']';}
case'com_co34':{return entrada(thisl,c.id,'a');}
case'com_co35':{return '('+entrada(thisl,c.id,'a')+'?'+entrada(thisl,c.id,'b')+':'+entrada(thisl,c.id,'c')+')';}
case'com_co37':{return entrada(thisl,c.id,'a')+entrada(thisl,c.id,'b');}
case'motion_xposition':{return 'target.x'}
case'motion_yposition':{return 'target.y'}
case'motion_direction':{return 'target.direction'}
case'looks_size':{return 'target.size'}
case'sound_volume':{return 'target.volume'}
case'com_co39':{return entrada(thisl,c.id,'a')+','+entrada(thisl,c.id,'b');}
case'com_co41':{return '\n';}
case'com_co42':{return entrada(thisl,c.id,'a')+'.'+entrada(thisl,c.id,'b');}
case'com_co43':{return entrada(thisl,c.id,'a')+'('+entrada(thisl,c.id,'b')+')';}
case'com_co44':{return entrada(thisl,c.id,'a')+';\n';}
case'com_co45':{return '...'+entrada(thisl,c.id,'a');}
case'com_co46':{return entrada(thisl,c.id,'a')+'+'+entrada(thisl,c.id,'b');}
case'com_co47':{return entrada(thisl,c.id,'a')+'-'+entrada(thisl,c.id,'b');}
case'com_co48':{return entrada(thisl,c.id,'a')+'*'+entrada(thisl,c.id,'b');}
case'com_co49':{return entrada(thisl,c.id,'a')+'/'+entrada(thisl,c.id,'b');}
case'com_co50':{return entrada(thisl,c.id,'a')+'**'+entrada(thisl,c.id,'b');}
case'com_co51':{return entrada(thisl,c.id,'a')+'&&'+entrada(thisl,c.id,'b');}
case'com_co52':{return entrada(thisl,c.id,'a')+'||'+entrada(thisl,c.id,'b');}
case'com_co53':{return entrada(thisl,c.id,'a')+'&'+entrada(thisl,c.id,'b');}
case'com_co54':{return entrada(thisl,c.id,'a')+'|'+entrada(thisl,c.id,'b');}
case'com_co55':{return entrada(thisl,c.id,'a')+'^'+entrada(thisl,c.id,'b');}
case'com_co57':{return '('+entrada(thisl,c.id,'a')+')';}
case'com_co58':{return entrada(thisl,c.id,'a')+'<<'+entrada(thisl,c.id,'b');}
case'com_co59':{return entrada(thisl,c.id,'a')+'>>'+entrada(thisl,c.id,'b');}
case'com_co60':{return entrada(thisl,c.id,'a')+'>>>'+entrada(thisl,c.id,'b');}
case'com_co61':{return 'true';}
case'com_co62':{return 'false';}
case'com_co63':{return 'undefined';}
case'com_co64':{return 'null';}
case'com_co65':{return '{}';}
case'com_co66':{return '[]';}
case'com_co67':{return entrada(thisl,c.id,'a')+entrada(thisl,c.id,'b')+entrada(thisl,c.id,'c');}
case'com_co68':{return '!'+entrada(thisl,c.id,'a');}
case'com_co69':{return 'Infinity';}
case'com_co70':{return 'NaN';}
case'com_co71':{return entrada(thisl,c.id,'a')+'??'+entrada(thisl,c.id,'b');}
case'com_co72':{return entrada(thisl,c.id,'a')+'?.'+entrada(thisl,c.id,'b');}
default:{throw new Error('No se reconoce el bloque con: opcode:'+c.opcode+' id:'+c.id);}

}}}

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
case"com_co30":return{kind:"com.co30",id:block.id};case"com_co31":return{kind:"com.co31",id:block.id};
case"com_co36":return{kind:"com.co36",id:block.id};case"com_co38":return{kind:"com.co38",id:block.id};
case"com_co40":return{kind:"com.co40",id:block.id};case"com_co56":return{kind:"com.co56",id:block.id};
default:return _ogIRdescendStack.call(this, block);}};
const _ogJSdescendStack = JSGenerator.prototype.descendStackedBlock;
JSGenerator.prototype.descendStackedBlock=function(node){switch(node.kind){
case"com.co0":{this.source+="{";break;}case"com.co1":{this.source+="}\n";break;}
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
case"com.co27":{this.source+='switch('+entrada(this,node.id,'a')+')';break;}
case"com.co28":{this.source+='case '+entrada(this,node.id,'a')+':';break;}
case"com.co29":{this.source+='case '+entrada(this,node.id,'a')+':{'+entrada(this,node.id,'b')+'}\n';break;}
case"com.co30":{this.source+=entrada(this,node.id,'a')+'}\n';break;}
case"com.co31":{this.source+='{'+entrada(this,node.id,'a');break;}
case"com.co36":{this.source+=entrada(this,node.id,'a')+'('+entrada(this,node.id,'b')+');\n';break;}
case"com.co38":{this.source+=entrada(this,node.id,'a')+entrada(this,node.id,'b');break;}
case"com.co40":{this.source+='\n';break;}
case"com.co56":{this.source+='('+entrada(this,node.id,'a')+')';break;}
case"com.co73":{this.source+='default '+entrada(this,node.id,'a')+':';break;}
case"com.co74":{this.source+='default '+entrada(this,node.id,'a')+':{'+entrada(this,node.id,'b')+'}\n';break;}

default:return _ogJSdescendStack.call(this, node);}};

//const _ogIRdescendInput=ScriptTreeGenerator.prototype.descendInput
//const _ogJSdescendInput=JSGenerator.prototype.descendInput;

}else{throw new Error('Componente no encontrado')}

//---------------------------------fin

const com0=Scratch.BlockType.COMMAND,vgbb=Scratch.BlockType.BUTTON,str0=Scratch.ArgumentType.STRING,bol=Scratch.BlockType.BOOLEAN,bol1=Scratch.ArgumentType.BOOLEAN,txt=Scratch.ArgumentType.STRING;
let ato=1,sen=1,oper=1,stru=1,pri=1;
if(!Scratch.extensions.unsandboxed){throw new Error('This extension must run unsandboxed');}
class com{getInfo(){return {id:'com',name:'Compilador',color1:'#644400',color2:'#ffff00',color3:'#00ffff',blocks: [
{func:'herr0',blockType:vgbb,text:'Redes pentaquark'},
{func:'herr1',blockType:vgbb,text:'Atomos'},
{func:'herr2',blockType:vgbb,text:'sentencias'},
{func:'herr3',blockType:vgbb,text:'operadores'},
{func:'herr4',blockType:vgbb,text:'estructura'},
{func:'herr5',blockType:vgbb,text:'valores'},
{opcode:'co0',color1:'#8a7030',blockType:com0,text:'{',hideFromPalette:ato},{opcode:'co1',color1:'#8a7030',blockType:com0,text:'}',hideFromPalette:ato},
{opcode:'co2',color1:'#8a7030',blockType:com0,text:':',hideFromPalette:ato},{opcode:'co3',color1:'#8a7030',blockType:com0,text:',',hideFromPalette:ato},
{opcode:'co4',color1:'#8a7030',blockType:com0,text:'(',hideFromPalette:ato},{opcode:'co5',color1:'#8a7030',blockType:com0,text:')',hideFromPalette:ato},
{opcode:'co6',color1:'#8a7030',blockType:com0,text:'[',hideFromPalette:ato},{opcode:'co7',color1:'#8a7030',blockType:com0,text:']',hideFromPalette:ato},
{opcode:'co8',color1:'#8a7030',blockType:com0,text:';',hideFromPalette:ato},{opcode:'co19',color1:'#8a7030',blockType:com0,text:'?',hideFromPalette:ato},
{opcode:'co9',color1:'#957b44',blockType:com0,text:'while([a])',hideFromPalette:sen,arguments:{a:{type:txt}}},
{opcode:'co10',color1:'#957b44',blockType:com0,text:'for([a])',hideFromPalette:sen,arguments:{a:{type:txt}}},
{opcode:'co16',color1:'#957b44',blockType:com0,text:'if([a])',hideFromPalette:sen,arguments:{a:{type:txt}}},
{opcode:'co23',color1:'#957b44',blockType:com0,text:'}else{',hideFromPalette:sen},
{opcode:'co27',color1:'#957b44',blockType:com0,text:'switch([a])',hideFromPalette:sen,arguments:{a:{type:txt}}},
{opcode:'co28',color1:'#957b44',blockType:com0,text:'case [a]:',hideFromPalette:sen,arguments:{a:{type:txt}}},
{opcode:'co29',color1:'#957b44',blockType:com0,text:'case [a]:{[b]}',hideFromPalette:sen,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co73',color1:'#957b44',blockType:com0,text:'default [a]:',hideFromPalette:sen,arguments:{a:{type:txt}}},
{opcode:'co74',color1:'#957b44',blockType:com0,text:'default [a]:{[b]}',hideFromPalette:sen,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co20',color1:'#957b44',blockType:com0,text:'try{',hideFromPalette:sen},
{opcode:'co21',color1:'#957b44',blockType:com0,text:'}catch([a]){',hideFromPalette:sen,arguments:{a:{type:txt}}},
{opcode:'co22',color1:'#957b44',blockType:com0,text:'}finally{',hideFromPalette:sen},
{opcode:'co11',color1:'#957b44',blockType:com0,text:'var[a]=[b];',hideFromPalette:sen,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co12',color1:'#957b44',blockType:com0,text:'let[a]=[b];',hideFromPalette:sen,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co13',color1:'#957b44',blockType:com0,text:'const[a]=[b];',hideFromPalette:sen,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co17',color1:'#957b44',blockType:com0,text:'const[a]=TwVar[b];',hideFromPalette:sen,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co18',color1:'#957b44',blockType:com0,text:'const[a]=TwList[b];',hideFromPalette:sen,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co14',blockType:com0,text:'linea[a];',arguments:{a:{type:txt}}},//tecnicamente solo este y el siguente bloque son necesarios, lo demas es comodidad y orden
{opcode:'co15',blockType:com0,text:'linea[a]',arguments:{a:{type:txt}}},
{opcode:'co38',blockType:com0,text:'linea[a][b]',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co34',blockType:bol,text:'[a]',arguments:{a:{type:txt}}},
{opcode:'co37',blockType:bol,text:'[a][b]',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co67',blockType:bol,text:'[a][b][c]',arguments:{a:{type:txt},b:{type:txt},c:{type:txt}}},
{opcode:'co46',hideFromPalette:oper,color1:'#5040aa',blockType:bol,text:'[a]+[b]',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co47',hideFromPalette:oper,color1:'#5040aa',blockType:bol,text:'[a]-[b]',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co48',hideFromPalette:oper,color1:'#5040aa',blockType:bol,text:'[a]*[b]',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co49',hideFromPalette:oper,color1:'#5040aa',blockType:bol,text:'[a]/[b]',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co50',hideFromPalette:oper,color1:'#5040aa',blockType:bol,text:'[a]**[b]',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co51',hideFromPalette:oper,color1:'#5040aa',blockType:bol,text:'[a]&&[b]',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co52',hideFromPalette:oper,color1:'#5040aa',blockType:bol,text:'[a]||[b]',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co53',hideFromPalette:oper,color1:'#5040aa',blockType:bol,text:'[a]&[b]',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co54',hideFromPalette:oper,color1:'#5040aa',blockType:bol,text:'[a]|[b]',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co55',hideFromPalette:oper,color1:'#5040aa',blockType:bol,text:'[a]^[b]',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co58',hideFromPalette:oper,color1:'#5040aa',blockType:bol,text:'[a]<<[b]',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co59',hideFromPalette:oper,color1:'#5040aa',blockType:bol,text:'[a]>>[b]',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co60',hideFromPalette:oper,color1:'#5040aa',blockType:bol,text:'[a]>>>[b]',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co71',hideFromPalette:oper,color1:'#5040aa',blockType:bol,text:'[a]??[b]',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co39',hideFromPalette:stru,color1:'#923a00',blockType:bol,text:'[a],[b]',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co42',hideFromPalette:stru,color1:'#923a00',blockType:bol,text:'[a].[b]',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co72',hideFromPalette:stru,color1:'#923a00',blockType:bol,text:'[a]?.[b]',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co56',hideFromPalette:stru,color1:'#923a00',blockType:com0,text:'([a])',arguments:{a:{type:txt}}},
{opcode:'co57',hideFromPalette:stru,color1:'#923a00',blockType:bol,text:'([a])',arguments:{a:{type:txt}}},
{opcode:'co24',hideFromPalette:stru,color1:'#923a00',blockType:com0,text:'{[a]}',arguments:{a:{type:txt}}},
{opcode:'co32',hideFromPalette:stru,color1:'#923a00',blockType:bol,text:'{[a]}',arguments:{a:{type:txt}}},
{opcode:'co25',hideFromPalette:stru,color1:'#923a00',blockType:com0,text:['[','[a]',']'],arguments:{a:{type:txt}}},
{opcode:'co33',hideFromPalette:stru,color1:'#923a00',blockType:bol,text:['[','[a]',']'],arguments:{a:{type:txt}}},
{opcode:'co26',hideFromPalette:stru,color1:'#923a00',blockType:com0,text:'([a]?[b]:[c])',arguments:{a:{type:txt},b:{type:txt},c:{type:txt}}},
{opcode:'co35',hideFromPalette:stru,color1:'#923a00',blockType:bol,text:'([a]?[b]:[c])',arguments:{a:{type:txt},b:{type:txt},c:{type:txt}}},
{opcode:'co30',hideFromPalette:stru,color1:'#923a00',blockType:com0,text:'[a]}',arguments:{a:{type:txt}}},
{opcode:'co31',hideFromPalette:stru,color1:'#923a00',blockType:com0,text:'{[a]',arguments:{a:{type:txt}}},
{opcode:'co36',hideFromPalette:stru,color1:'#923a00',blockType:com0,text:'[a]([b]);',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co43',hideFromPalette:stru,color1:'#923a00',blockType:bol,text:'[a]([b])',arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'co44',hideFromPalette:stru,color1:'#923a00',blockType:bol,text:'[a];',arguments:{a:{type:txt}}},
{opcode:'co45',hideFromPalette:stru,color1:'#923a00',blockType:bol,text:'...[a]',arguments:{a:{type:txt}}},
{opcode:'co68',hideFromPalette:stru,color1:'#923a00',blockType:bol,text:'![a]',arguments:{a:{type:txt}}},
{opcode:'co40',hideFromPalette:stru,color1:'#923a00',blockType:com0,text:'\\n'},
{opcode:'co41',hideFromPalette:stru,color1:'#923a00',blockType:bol,text:'\\n',disableMonitor:1},
{opcode:'co61',hideFromPalette:pri,disableMonitor:1,color1:'#517b00',blockType:bol,text:'true',arguments:{a:{type:txt}}},
{opcode:'co62',hideFromPalette:pri,disableMonitor:1,color1:'#517b00',blockType:bol,text:'false',arguments:{a:{type:txt}}},
{opcode:'co63',hideFromPalette:pri,disableMonitor:1,color1:'#517b00',blockType:bol,text:'undefined',arguments:{a:{type:txt}}},
{opcode:'co64',hideFromPalette:pri,disableMonitor:1,color1:'#517b00',blockType:bol,text:'null',arguments:{a:{type:txt}}},
{opcode:'co69',hideFromPalette:pri,disableMonitor:1,color1:'#517b00',blockType:bol,text:'Infinity',arguments:{a:{type:txt}}},
{opcode:'co70',hideFromPalette:pri,disableMonitor:1,color1:'#517b00',blockType:bol,text:'NaN',arguments:{a:{type:txt}}},
{opcode:'co65',hideFromPalette:pri,disableMonitor:1,color1:'#517b00',blockType:bol,text:'{}',arguments:{a:{type:txt}}},
{opcode:'co66',hideFromPalette:pri,disableMonitor:1,color1:'#517b00',blockType:bol,text:'[]',arguments:{a:{type:txt}}},

],menus:{}
};}
herr0(){Scratch.openWindow('https://linktr.ee/Penta_quark_neutro');}
herr1(){(ato?ato=0:ato=1);Scratch.vm.extensionManager.refreshBlocks();}
herr2(){(sen?sen=0:sen=1);Scratch.vm.extensionManager.refreshBlocks();}
herr3(){(oper?oper=0:oper=1);Scratch.vm.extensionManager.refreshBlocks();}
herr4(){(stru?stru=0:stru=1);Scratch.vm.extensionManager.refreshBlocks();}
herr5(){(pri?pri=0:pri=1);Scratch.vm.extensionManager.refreshBlocks();}
co0(){}co1(){}co2(){}co3(){}co4(){}co5(){}co6(){}co7(){}co8(){}co9(){}
co10(){}co11(){}co12(){}co13(){}co14(){}co15(){}co16(){}co17(){}co18(){}
co19(){}co20(){}co21(){}co22(){}co23(){}co24(){}co25(){}co26(){}co27(){}
co28(){}co29(){}co30(){}co31(){}co32(){}co33(){}co34(){}co35(){}co36(){}
co37(){}co38(){}co39(){}co40(){}co41(){}co42(){}co43(){}co44(){}co45(){}
co46(){}co47(){}co48(){}co49(){}co50(){}co51(){}co52(){}co53(){}co54(){}
co55(){}co56(){}co57(){}co58(){}co59(){}co60(){}co61(){}co62(){}co63(){}
co64(){}co65(){}co66(){}co67(){}co68(){}co69(){}co70(){}co71(){}co72(){}
co73(){}co74(){}

}Scratch.extensions.register(new com());})(Scratch);