if(window.cadena==undefined){window.cadena=class FloatCadenaMarkov{'use strict'//hecho por el pentaquark neutro y neutral auream
	constructor(estados,dist,estado_inicial){
	if(!Array.isArray(estados)){throw new Error('se esperaba un Array para el estado',{cause:typeof(estados)})}
	if(!Array.isArray(dist)){throw new Error('se esperaba un Array',{cause:typeof(dist)})}
	if(estados.length!=dist.length){throw new Error('los dos Array deben tener el mismo length')}
	if(!dist.every(x=>Array.isArray(x))){throw new Error('dist solo debe contener Arrays con las posibilidades')}
	if(!estados.includes(estado_inicial)){throw new Error('el estado_inicial debe exitir en estados',{cause:estado_inicial})}
		this.estado=estado_inicial;this.cadenas=estados;this.distribucion=dist;this.estadoAnterior=null;}
static fromArray(ar){return new FloatCadenaMarkov(ar[0],ar[1],ar[2])}
get estadodeCambio(){return this.distribucion[this.cadenas.indexOf(this.estado)]}
get estadoMasPosible(){return this.cadenas[this.estadodeCambio.indexOf(Math.max(...this.estadodeCambio))]}
get estadoMenosPosible(){return this.cadenas[this.estadodeCambio.lastIndexOf(Math.min(...this.estadodeCambio))]}
get [Symbol.toStringTag](){return 'FloatCadenaMarkov'}
paso(rnd){rnd=(typeof(rnd)=='number'?rnd:Math.random());let i=0,sum=0,pos=this.distribucion[this.cadenas.indexOf(this.estado)];this.estadoAnterior=this.estado;
	while(i<this.cadenas.length){sum+=pos[i];if(sum>=rnd){this.estado=this.cadenas[i];return !(this.estadoAnterior==this.estado)}i++}
	this.estado=this.cadenas[i-1];return !(this.estadoAnterior==this.estado)}
nPasos(k){let i=0,st=Array(k);while(i<k){this.paso();st[i++]=this.estado;}return st;}
obtenerArray(){return [this.cadenas,this.distribucion,this.estado]}};}
(function(Scratch) {'use strict';//por el (pentaquark neutro, penta quark neutro) y neutral auream
if(!vm.runtime.extensionStorage['exps']){vm.runtime.extensionStorage['exps']={};}
var Objglob={},fun=1,dap=1,obs=1,pun=0,blo=1,adv=1,combol=0;
const AsyncFunction=async function(){}.constructor,GeneratorFunction=function*(){}.constructor,AsyncGeneratorFunction=async function*(){}.constructor;
function ref(){Scratch.vm.extensionManager.refreshBlocks();}

function ExpsCadena(objetivo,vistor){let ff=new Set(vistor);//v1.0.7
try{var gj=JSON.stringify(objetivo)}catch(sec){console.warn(gj);var gj='000XecjsEiC';}
try{if(!ff.has(objetivo)){if(typeof(objetivo)=="object"){
if(objetivo===null){return '"[null]"'}
if(objetivo instanceof SharedArrayBuffer){return '["[sarb]","'+new Uint8Array(objetivo).toHex()+'"]'}
if(objetivo instanceof Iterator){return '["[it]",['+objetivo.toArray().map(t=>ExpsCadena(t))+"]]"}
if(objetivo instanceof BigInt64Array){return '["[bi64a]","'+new Uint8Array(objetivo.buffer).toBase64()+'"]'}
if(objetivo instanceof BigUint64Array){return '["[bui64a]","'+new Uint8Array(objetivo.buffer).toBase64()+'"]'}
if(objetivo instanceof ArrayBuffer){return '["[arb]","'+new Uint8Array(objetivo).toHex()+'"]'}
if(objetivo instanceof Uint8Array){return '["[ui8a]",['+objetivo.toString()+"]]"}
if(objetivo instanceof Uint16Array){return '["[ui16a]",['+objetivo.toString()+"]]"}
if(objetivo instanceof Uint32Array){return '["[ui32a]",['+objetivo.toString()+"]]"}
if(objetivo instanceof Uint8ClampedArray){return '["[ui8ca]",['+objetivo.toString()+"]]"}
if(objetivo instanceof Int8Array){return '["[i8a]",['+objetivo.toString()+"]]"}
if(objetivo instanceof Int16Array){return '["[i16a]",['+objetivo.toString()+"]]"}
if(objetivo instanceof Int32Array){return '["[i32a]",['+objetivo.toString()+"]]"}
if(objetivo instanceof Float16Array){return '["[f16a]",['+objetivo.toString()+"]]"}
if(objetivo instanceof Float32Array){return '["[f32a]",['+objetivo.toString()+"]]"}
if(objetivo instanceof Float64Array){return '["[f64a]",['+objetivo.toString()+"]]"}
if(objetivo instanceof Array){return '["[ga]",['+objetivo.map(t=>ExpsCadena(t))+"]]"}
if(objetivo instanceof Map){return '["[Mp]",['+Array.from(objetivo).map(t=>ExpsCadena(t))+"]]"}
if(objetivo instanceof Set){return '["[St]",['+Array.from(objetivo).map(t=>ExpsCadena(t))+"]]"}
if(objetivo instanceof Date){return '["[dt]",'+'"'+objetivo.toISOString()+'"]'}
if(objetivo instanceof Object){ff.add(objetivo);let cad="{";for(const ENT in objetivo){cad+=","+JSON.stringify(ENT)+":"+ExpsCadena(objetivo[ENT],ff)}return cad.replace(',','')+"}"}
}else{
if(typeof(objetivo)=="bigint"){return '["[bi]","'+objetivo.toString(16)+'"]'}
if(typeof(objetivo)=="function"){if((objetivo.toString()).includes("[native code]")){return '["[EII!]"]'}else{return '["[Fc]",'+JSON.stringify(objetivo.toString())+']'}}
if(typeof(objetivo)=="number"){if(isFinite(objetivo)){return objetivo.toString()}else{if(!isNaN(objetivo)){return '"['+objetivo.toString()+']"'}else{return '"[Na]"'}}}else{
if(typeof(objetivo)=="boolean"){return (objetivo?'true':'false')}else{return JSON.stringify((objetivo?objetivo?.toString?.():'[Udf]'))}}}}else{return '"DETENCION"'}ff=null;}catch(fail){console.error(fail);return gj;}}

function reconstruccion(arg,func){//v1.0.4
if(arg[0]=="[sarb]"){let a=Uint8Array.fromHex(arg[1]),b=new Uint8Array(new SharedArrayBuffer(a.byteLength));b.set(a);return b.buffer}
if(arg[0]=="[it]"){return Iterator.from(arg[1].map(k=>ExpsParseCadena(k,true,func)))}
if(arg[0]=="[bi64a]"){return new BigInt64Array(Uint8Array.fromBase64(arg[1]).buffer)}
if(arg[0]=="[bui64a]"){return new BigUint64Array(Uint8Array.fromBase64(arg[1]).buffer)}
if(arg[0]=="[bi]"){return (arg[1].includes('-')?-BigInt('0x'+arg[1].replace('-','')):BigInt('0x'+arg[1]))}
if(arg[0]=="[arb]"){return Uint8Array.fromHex(arg[1]).buffer}
if(arg[0]=="[ui8a]"){return new Uint8Array(arg[1])}if(arg[0]=="[ui16a]"){return new Uint16Array(arg[1])}if(arg[0]=="[ui32a]"){return new Uint32Array(arg[1])}
if(arg[0]=="[ui8ca]"){return new Uint8ClampedArray(arg[1])}if(arg[0]=="[i8a]"){return new Int8Array(arg[1])}if(arg[0]=="[i16a]"){return new Int16Array(arg[1])}
if(arg[0]=="[i32a]"){return new Int32Array(arg[1])}if(arg[0]=="[f16a]"){return new Float16Array(arg[1])}if(arg[0]=="[f32a]"){return new Float32Array(arg[1])}
if(arg[0]=="[f64a]"){return new Float64Array(arg[1])}if(arg[0]=="[ga]"){return arg[1].map(k=>ExpsParseCadena(k,true,func))}if(arg[0]=="[Mp]"){return new Map(arg[1].map(k=>ExpsParseCadena(k,true,func)))}
if(arg[0]=="[St]"){return new Set(arg[1].map(k=>ExpsParseCadena(k,true,func)))}if(arg[0]=="[dt]"){return new Date(arg[1])}if(arg[0]=='[Fc]'){return (func?eval("const h="+arg[1]+";h"):arg[1])}if(true){return arg}}

function ExpsParseCadena(Cadena,omitir,trusted){var cad2=(omitir?Cadena:JSON.parse(Cadena));if(typeof(cad2)=='object'&&!Array.isArray(cad2)){for(const props in cad2){if(Array.isArray(cad2[props])){cad2[props]=reconstruccion(cad2[props],trusted)}else{
if(cad2[props]=='[EII!]'){Reflect.deleteProperty(cad2,props)}if(cad2[props]=='[Infinity]'){cad2[props]=Infinity}if(cad2[props]=='[-Infinity]'){cad2[props]=-Infinity}if(cad2[props]=='[Na]'){cad2[props]=NaN}
if(cad2[props]=='[Udf]'){cad2[props]=undefined}if(cad2[props]=='[null]'){cad2[props]=null}}
}}else{if(Array.isArray(cad2)){cad2=reconstruccion(cad2,trusted)}else{if(cad2=='[null]'){cad2=null}
if(cad2=='[Infinity]'){cad2=Infinity}if(cad2=='[-Infinity]'){cad2=-Infinity}if(cad2=='[Na]'){cad2=NaN}if(cad2=='[Udf]'){cad2=undefined}}}return cad2}
//---------------------------------bloques de inyeccion y alteracion de fuente

function entrada(thisl,id,inp,shadow){let a=thisl.target.blocks._blocks[id].inputs[inp][shadow];//funcion por Neutral Auream, en shadow debe ir "shadow" o "block" string
return thisl.target.blocks._blocks[a].fields.TEXT.value;}

//codigo extraido y modificado de una extencion de SharkPool apoyada por FurryR, de github...

const exports=vm.exports.i_will_not_ask_for_help_when_these_break();
if(exports){
const {JSGenerator,ScriptTreeGenerator}=exports;
const _ogIRdescendStack=ScriptTreeGenerator.prototype.descendStackedBlock;
ScriptTreeGenerator.prototype.descendStackedBlock=function(block){switch(block.opcode){
case"exps_me147":return{kind:"exps.me147",id:block.id};case"exps_me148":return{kind:"exps.me148",id:block.id};
case"exps_me149":return{kind:"exps.me149",id:block.id};case"exps_me150":return{kind:"exps.me150",id:block.id};
case"exps_me152":return{kind:"exps.me152",id:block.id};case"exps_me153":return{kind:"exps.me153",id:block.id};
case"exps_me154":return{kind:"exps.me154",id:block.id};case"exps_me155":return{kind:"exps.me155",id:block.id};
case"exps_me158":return{kind:"exps.me158",id:block.id};case"exps_me159":return{kind:"exps.me159",id:block.id};
case"exps_me167":return{kind:"exps.me167",id:block.id};case"exps_me168":return{kind:"exps.me168",id:block.id};
case"exps_me169":return{kind:"exps.me169",id:block.id};case"exps_me170":return{kind:"exps.me170",id:block.id};
case"exps_me171":return{kind:"exps.me171",id:block.id};case"exps_me172":return{kind:"exps.me172",id:block.id};
case"exps_me188":return{kind:"exps.me188",id:block.id};case"exps_me189":return{kind:"exps.me189",id:block.id};
case"exps_me190":return{kind:"exps.me190",id:block.id};case"exps_me191":return{kind:"exps.me191",id:block.id};
default:return _ogIRdescendStack.call(this, block);}};

const _ogJSdescendStack = JSGenerator.prototype.descendStackedBlock;
JSGenerator.prototype.descendStackedBlock=function(node){switch(node.kind){
case"exps.me147":{this.source+="break;\n";break;}
case"exps.me148":{this.source+="continue;\n";break;}
case"exps.me149":{this.source+="yield;\n";break;}
case"exps.me150":{this.source+="debugger;\n";break;}
case"exps.me152":{let yy=JSON.parse(((this.source.split('yield* executeInCompatibilityLayer(')).pop()).split(',}, ')[0]+'}').Z;
this.source=this.source.split('yield* executeInCompatibilityLayer(').slice(0,-1).join('yield* executeInCompatibilityLayer(');
this.source+=yy;break;}
case"exps.me153":{this.source+="\n";break;}
case"exps.me154":{window.fuenteTw=this.source;break;}
case"exps.me155":{let func=(((this.source.split('yield* executeInCompatibilityLayer(')).pop()).split('}, ')[1]+'}').split(',')[0]+'(';
let args=((this.source.split('yield* executeInCompatibilityLayer(')).pop()).split('}, ')[0]+'}'+')';
this.source=this.source.split('yield* executeInCompatibilityLayer(').slice(0,-1).join('yield* executeInCompatibilityLayer(');
this.source+=(func+args+(this.source.endsWith(':(')?'),':(this.source.endsWith('(')?')':'')));
this.source+=(this.source.endsWith(',')?'});':';');break;}
case"exps.me158":{let yy=JSON.parse(((this.source.split('yield* executeInCompatibilityLayer(')).pop()).split(',}, ')[0]+'}').Z;
this.source=this.source.split('yield* executeInCompatibilityLayer(').slice(0,-1).join('yield* executeInCompatibilityLayer(');
this.source+=vm.runtime.getTargetForStage().lookupVariableByNameAndType(yy+'','').value;break;}
case"exps.me159":{let yy=JSON.parse(((this.source.split('yield* executeInCompatibilityLayer(')).pop()).split(',}, ')[0]+'}').Z.split(',');
this.source=this.source.split('yield* executeInCompatibilityLayer(').slice(0,-1).join('yield* executeInCompatibilityLayer(');
this.source+=vm.runtime.getTargetForStage().lookupVariableByNameAndType(yy[0]+'','list').value[yy[1]];break;}
case"exps.me167":{this.source+="try{\n";break;}
case"exps.me168":{this.source+="}catch(a){thread.error=a;\n";break;}
case"exps.me169":{this.source+="}finally{\n";break;}
case"exps.me170":{this.source+="}\n";break;}
case"exps.me171":{this.source=this.source.split('yield;').slice(0,-1).join('yield;')+'}';break;}
case"exps.me172":{break;}
case"exps.me188":{this.source+="//"+entrada(this,node.id,'a','shadow')+"\n debugger;";break;}
case"exps.me189":{this.source+=entrada(this,node.id,'Z','shadow');break;}
case"exps.me190":{this.source+=this.target.lookupVariableByNameAndType(entrada(this,node.id,'Z','shadow')+'','').value;break;}
case"exps.me191":{let yy=entrada(this,node.id,'Z','shadow').split(',');this.source+=this.target.lookupVariableByNameAndType(yy[0]+'','list').value[yy[1]];break;}
default:return _ogJSdescendStack.call(this, node);}};}

//---------------------------------fin de bloques de inyeccion y prueba

/*esto es experimental y aun no funciona
Object.defineProperties(ScratchBlocks.Blocks,{exps_me0:function a(){
              this.jsonInit({
                type: 'exps_0',
                inputsInline: true,
                category: 'exps',
                colour: '#984905',
                output: 'String',
                outputShape: 2,
                args0:[{type: 'input_value',name: 'a'},{type: 'input_value',name: 'b'}],
                message0: '[%1%2]',
                tooltip:'prueba'
		})}})
*/
//-------------------------------------------------------------cambia el reporte de datos de los reporteros y boleanos
if(false){function sfSTR(val){return val?.toString?.()}
function teset(target,blockId,value){if(target===this.getEditingTarget()){this.emit('VISUAL_REPORT',{id:blockId,value:sfSTR(value)});}}
Scratch.vm.runtime.visualReport= (a,b,c)=>{Reflect.apply(teset,Scratch.vm.runtime,[a,b,c])}}
//--------------------------------------------------------------------------------------------------------------

const com0=Scratch.BlockType.COMMAND,vgbb=Scratch.BlockType.BUTTON,str0=Scratch.ArgumentType.STRING,bol=Scratch.BlockType.BOOLEAN,rep=Scratch.BlockType.REPORTER,bol1=Scratch.ArgumentType.BOOLEAN,txt=Scratch.ArgumentType.STRING;
if(!Scratch.extensions.unsandboxed){throw new Error('Esta extension solo funcion sin "sandbox"');}
class exps{getInfo(){return {id:'exps',name:'exps',color1:'#984905',color2:'#763613',color3:'#e39668',blocks: [
{func:'herr0',blockType:vgbb,text:'Redes pentaquark'},
{func:'herr1',blockType:vgbb,hideFromPalette:!fun,text:'Mostrar funciones',},{func:'herr2',blockType:vgbb,hideFromPalette:fun,text:'Ocultar funciones'},
{func:'herr3',blockType:vgbb,hideFromPalette:!dap,text:'Mostrar datos y propiedades',},{func:'herr4',blockType:vgbb,hideFromPalette:dap,text:'Ocultar datos y propiedades'},
{func:'herr5',blockType:vgbb,hideFromPalette:!obs,text:'Mostrar Objetos y utiles',},{func:'herr6',blockType:vgbb,hideFromPalette:obs,text:'Ocultar Objetos y utiles'},
{func:'herr11',blockType:vgbb,hideFromPalette:!adv,text:'Mostrar Avanzados',},{func:'herr12',blockType:vgbb,hideFromPalette:adv,text:'Ocultar Avanzados'},
{blockType:"label",text:"Uso de funciones",hideFromPalette:fun},//--------------------------------------------------------------------------------------------------------------------------------
{func:'herr7',blockType:vgbb,hideFromPalette:!pun||fun,text:'Ocultar punto funcion',},{func:'herr8',blockType:vgbb,hideFromPalette:pun||fun,text:'Mostrar punto funcion'},
{func:'herr9',blockType:vgbb,hideFromPalette:!blo||fun,text:'Mostrar forma comando',},{func:'herr10',blockType:vgbb,hideFromPalette:blo||fun,text:'Ocultar forma comando'},
{opcode:'me27',color1:'#983975',blockType:bol,text:'[a]()',hideFromPalette:(fun||pun)||!blo,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me28',color1:'#983975',blockType:bol,text:'[a]([b])',hideFromPalette:(fun||pun)||!blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me29',color1:'#983975',blockType:bol,text:'[a](...[b])',hideFromPalette:(fun||pun)||!blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me33',color1:'#983975',blockType:bol,text:'new[a]()',hideFromPalette:(fun||pun)||!blo,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me34',color1:'#983975',blockType:bol,text:'new[a]([b])',hideFromPalette:(fun||pun)||!blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me35',color1:'#983975',blockType:bol,text:'new[a](...[b])',hideFromPalette:(fun||pun)||!blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me48',color1:'#983975',blockType:bol,text:'[a].[c]()',hideFromPalette:(fun||!pun)||!blo,arguments:{a:{type:txt,defaultValue:''},c:{type:txt,defaultValue:'tr'}}},
{opcode:'me49',color1:'#983975',blockType:bol,text:'[a].[c]([b])',hideFromPalette:(fun||!pun)||!blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''},c:{type:txt,defaultValue:'tr'}}},
{opcode:'me50',color1:'#983975',blockType:bol,text:'[a].[c](...[b])',hideFromPalette:(fun||!pun)||!blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''},c:{type:txt,defaultValue:'tr'}}},
{opcode:'me51',color1:'#983975',blockType:bol,text:'new[a].[c]()',hideFromPalette:(fun||!pun)||!blo,arguments:{a:{type:txt,defaultValue:''},c:{type:txt,defaultValue:'tr'}}},
{opcode:'me52',color1:'#983975',blockType:bol,text:'new[a].[c]([b])',hideFromPalette:(fun||!pun)||!blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''},c:{type:txt,defaultValue:'tr'}}},
{opcode:'me53',color1:'#983975',blockType:bol,text:'new[a].[c](...[b])',hideFromPalette:(fun||!pun)||!blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''},c:{type:txt,defaultValue:'tr'}}},
{opcode:'me55',color1:'#983975',blockType:com0,text:'[a]()',hideFromPalette:(fun||pun)||blo,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me56',color1:'#983975',blockType:com0,text:'[a]([b])',hideFromPalette:(fun||pun)||blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me57',color1:'#983975',blockType:com0,text:'[a](...[b])',hideFromPalette:(fun||pun)||blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me58',color1:'#983975',blockType:com0,text:'new[a]()',hideFromPalette:(fun||pun)||blo,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me59',color1:'#983975',blockType:com0,text:'new[a]([b])',hideFromPalette:(fun||pun)||blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me60',color1:'#983975',blockType:com0,text:'new[a](...[b])',hideFromPalette:(fun||pun)||blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me61',color1:'#983975',blockType:com0,text:'[a].[c]()',hideFromPalette:(fun||!pun)||blo,arguments:{a:{type:txt,defaultValue:''},c:{type:txt,defaultValue:'tr'}}},
{opcode:'me62',color1:'#983975',blockType:com0,text:'[a].[c]([b])',hideFromPalette:(fun||!pun)||blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''},c:{type:txt,defaultValue:'tr'}}},
{opcode:'me63',color1:'#983975',blockType:com0,text:'[a].[c](...[b])',hideFromPalette:(fun||!pun)||blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''},c:{type:txt,defaultValue:'tr'}}},
{opcode:'me64',color1:'#983975',blockType:com0,text:'new[a].[c]()',hideFromPalette:(fun||!pun)||blo,arguments:{a:{type:txt,defaultValue:''},c:{type:txt,defaultValue:'tr'}}},
{opcode:'me65',color1:'#983975',blockType:com0,text:'new[a].[c]([b])',hideFromPalette:(fun||!pun)||blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''},c:{type:txt,defaultValue:'tr'}}},
{opcode:'me66',color1:'#983975',blockType:com0,text:'new[a].[c](...[b])',hideFromPalette:(fun||!pun)||blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''},c:{type:txt,defaultValue:'tr'}}},
{opcode:'me107',color1:'#983975',blockType:bol,text:'[a]?.()',hideFromPalette:(fun||pun)||!blo,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me105',color1:'#983975',blockType:bol,text:'[a]?.([b])',hideFromPalette:(fun||pun)||!blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me106',color1:'#983975',blockType:bol,text:'[a]?.(...[b])',hideFromPalette:(fun||pun)||!blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me108',color1:'#983975',blockType:bol,text:'[a].[b]?.()',hideFromPalette:(fun||!pun)||!blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'}}},
{opcode:'me109',color1:'#983975',blockType:bol,text:'[a].[b]?.([c])',hideFromPalette:(fun||!pun)||!blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:''}}},
{opcode:'me110',color1:'#983975',blockType:bol,text:'[a].[b]?.(...[c])',hideFromPalette:(fun||!pun)||!blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:''}}},
{opcode:'me111',color1:'#983975',blockType:com0,text:'[a]?.()',hideFromPalette:(fun||pun)||blo,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me112',color1:'#983975',blockType:com0,text:'[a]?.([b])',hideFromPalette:(fun||pun)||blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me113',color1:'#983975',blockType:com0,text:'[a]?.(...[b])',hideFromPalette:(fun||pun)||blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me114',color1:'#983975',blockType:com0,text:'[a].[b]?.()',hideFromPalette:(fun||!pun)||blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me115',color1:'#983975',blockType:com0,text:'[a].[b]?.([c])',hideFromPalette:(fun||!pun)||blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:''}}},
{opcode:'me116',color1:'#983975',blockType:com0,text:'[a].[b]?.(...[c])',hideFromPalette:(fun||!pun)||blo,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:''}}},
{opcode:'me37',color1:'#983975',blockType:rep,text:'try{[a](...[b])}',hideFromPalette:fun||pun,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me98',color1:'#983975',blockType:rep,text:'try{[a].[b](...[c])}',hideFromPalette:fun||!pun,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:''}}},
{opcode:'me128',color1:'#983975',blockType:Scratch.BlockType.LOOP,text:['try{[d]=[a](...[b])}catch[c]{','}'],isTerminal:0,branchCount:1,hideFromPalette:fun||pun,arguments:{a:{type:txt},b:{type:txt},c:{type:txt,defaultValue:'variable 2'},d:{type:txt,defaultValue:'variable'}}},
{opcode:'me129',color1:'#983975',blockType:Scratch.BlockType.LOOP,text:['try{[d]=[a].[e](...[b])}catch[c]{','}'],isTerminal:0,branchCount:1,hideFromPalette:fun||!pun,arguments:{a:{type:txt},b:{type:txt},c:{type:txt,defaultValue:'variable 2'},d:{type:txt,defaultValue:'variable'},e:{type:txt}}},
{opcode:'me130',color1:'#983975',blockType:Scratch.BlockType.LOOP,text:['try{[a](...[b])}catch[c]{','}'],isTerminal:0,branchCount:1,hideFromPalette:fun||pun,arguments:{a:{type:txt},b:{type:txt},c:{type:txt,defaultValue:'variable'}}},
{opcode:'me131',color1:'#983975',blockType:Scratch.BlockType.LOOP,text:['try{[a].[e](...[b])}catch[c]{','}'],isTerminal:0,branchCount:1,hideFromPalette:fun||!pun,arguments:{a:{type:txt},b:{type:txt},c:{type:txt,defaultValue:'variable'},e:{type:txt}}},
{opcode:'me15',color1:'#983975',blockType:rep,text:'Apply[a][b][c]',hideFromPalette:fun||!blo,arguments:{a:{type:txt,defaultValue:'funcion'},b:{type:txt,defaultValue:'this'},c:{type:txt,defaultValue:'Array'}}},
{opcode:'me70',color1:'#983975',blockType:com0,text:'Apply[a][b][c]',hideFromPalette:fun||blo,arguments:{a:{type:txt,defaultValue:'funcion'},b:{type:txt,defaultValue:'this'},c:{type:txt,defaultValue:'Array'}}},
{opcode:'me73',color1:'#983975',blockType:rep,text:'[a].bind(...[b])',hideFromPalette:fun,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me117',color1:'#983975',blockType:rep,text:'[a].call([b],...[c])',hideFromPalette:fun,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''},c:{type:txt,defaultValue:''}}},
{opcode:'me36',color1:'#809905',blockType:rep,text:'Function(...[a],[b])',hideFromPalette:fun,arguments:{a:{type:txt,defaultValue:'Args'},b:{type:txt,defaultValue:'Estructura'}}},
{opcode:'me40',color1:'#809905',blockType:rep,text:'AsyncFunction(...[a],[b])',hideFromPalette:fun,arguments:{a:{type:txt,defaultValue:'Args'},b:{type:txt,defaultValue:'Estructura'}}},
{opcode:'me42',color1:'#809905',blockType:rep,text:'GeneratorFunction(...[a],[b])',hideFromPalette:fun,arguments:{a:{type:txt,defaultValue:'Args'},b:{type:txt,defaultValue:'Estructura'}}},
{opcode:'me43',color1:'#809905',blockType:rep,text:'AsyncGeneratorFunction(...[a],[b])',hideFromPalette:fun,arguments:{a:{type:txt,defaultValue:'Args'},b:{type:txt,defaultValue:'Estructura'}}},
{opcode:'me142',color1:'#809905',blockType:bol,text:'([a])=>[b]',hideFromPalette:fun,arguments:{a:{type:txt,defaultValue:'a,b'},b:{type:txt,defaultValue:'a*b'}}},
{opcode:'me143',color1:'#809905',blockType:bol,text:'async ([a])=>[b]',hideFromPalette:fun,arguments:{a:{type:txt,defaultValue:'a,b'},b:{type:txt,defaultValue:'a*b'}}},
{opcode:'me125',color1:'#809905',blockType:rep,text:'class[a]extends[e]constructor[b][c]metodos[d]',hideFromPalette:fun,arguments:{a:{type:txt,defaultValue:'prueba'},b:{type:txt,defaultValue:'A'},c:{type:txt,defaultValue:'super(A)'},d:{type:txt,defaultValue:'metodo(){return this}'},e:{type:txt,defaultValue:''}}},
{opcode:'me123',color1:'#809905',blockType:rep,text:'class[a]constructor[b][c]metodos[d]',hideFromPalette:fun,arguments:{a:{type:txt,defaultValue:'prueba'},b:{type:txt,defaultValue:'A'},c:{type:txt,defaultValue:'this.a=1'},d:{type:txt,defaultValue:'metodo(){return this.a}'}}},
{opcode:'me124',color1:'#809905',blockType:rep,text:'class[a]metodos[d]',hideFromPalette:fun,arguments:{a:{type:txt,defaultValue:'prueba'},d:{type:txt,defaultValue:'metodo(){return this.a}'}}},
{opcode:'me44',blockType:rep,text:'[a].next([b])',hideFromPalette:fun,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me45',blockType:rep,text:'[a].return([b])',hideFromPalette:fun,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'0'}}},
{opcode:'me46',blockType:rep,text:'[a].throw([b])',hideFromPalette:fun,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'Error'}}},
{opcode:'me74',blockType:rep,text:'new Worker[a][b]',hideFromPalette:fun,arguments:{a:{type:txt,defaultValue:'scriptURL'},b:{type:txt,defaultValue:'{opciones}'}}},
{opcode:'me75',blockType:rep,text:'JS a scriptURL[a]',hideFromPalette:fun,arguments:{a:{type:txt,defaultValue:'self.addEventListener("message", function(e){const resultado=1+1;self.postMessage(resultado);});'}}},
{opcode:'me91',blockType:com0,text:'revokeObjectURL[a]',hideFromPalette:fun,arguments:{a:{type:txt,defaultValue:''}}},
{blockType:"label",text:"datos y propiedades",hideFromPalette:dap},//----------------------------------------------------------------------------------------------------------------------
{opcode:'me00',blockType:rep,text:['[','[a]]'],hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:'tr'}}},
{opcode:'me0',blockType:rep,text:['[','[a],[b]]'],hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:'tr'},b:{type:txt,defaultValue:'45'}}},
{opcode:'me01',blockType:rep,text:['[','[a],[b],[c]]'],hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:'tr'},b:{type:txt,defaultValue:'45'},c:{type:txt,defaultValue:'jk'}}},
{opcode:'me10',blockType:rep,text:['[','[a],[b],[c],[d]]'],hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:'1'},b:{type:txt,defaultValue:'2'},c:{type:txt,defaultValue:'3'},d:{type:txt,defaultValue:'4'}}},
{opcode:'me2',blockType:rep,text:'Object.fromEntries[a]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me3',blockType:rep,text:'keys[a]',disableMonitor:1,hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me4',blockType:rep,text:'Object.defineProperties[a][b]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'requiere Object como {K:{value:,writable:,...}'}}},
{opcode:'me5',blockType:rep,text:'Descriptor[a]prop[b].[c]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,menu:'pr'}}},
{opcode:'me6',color1:'#7060d5',blockType:bol,text:'[a].[b]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'}}},
{opcode:'me16',color1:'#7060d5',blockType:bol,text:'[a]?.[b]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'}}},
{opcode:'me93',color1:'#7060d5',blockType:bol,text:'[a].[b].[c]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'pr'}}},
{opcode:'me94',color1:'#7060d5',blockType:bol,text:'[a]?.[b]?.[c]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'pr'}}},
{opcode:'me95',color1:'#7060d5',blockType:bol,text:'[a].[b].[c].[d]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'pr'},d:{type:txt,defaultValue:'kr'}}},
{opcode:'me96',color1:'#7060d5',blockType:bol,text:'[a]?.[b]?.[c]?.[d]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'pr'},d:{type:txt,defaultValue:'kr'}}},
{func:'herr00',blockType:vgbb,hideFromPalette:dap,text:'Alternar forma'},
{opcode:'me7_2',blockType:com0,color1:'#7060d5',text:'[a].[b]=[c]',hideFromPalette:dap||combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me76',blockType:com0,color1:'#7060d5',text:'[a].[b]+=[c]',hideFromPalette:dap||combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me77',blockType:com0,color1:'#7060d5',text:'[a].[b]-=[c]',hideFromPalette:dap||combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me78',blockType:com0,color1:'#7060d5',text:'[a].[b]/=[c]',hideFromPalette:dap||combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me79',blockType:com0,color1:'#7060d5',text:'[a].[b]*=[c]',hideFromPalette:dap||combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me80',blockType:com0,color1:'#7060d5',text:'[a].[b]**=[c]',hideFromPalette:dap||combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me81',blockType:com0,color1:'#7060d5',text:'[a].[b]%=[c]',hideFromPalette:dap||combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me82',blockType:com0,color1:'#7060d5',text:'[a].[b]<<=[c]',hideFromPalette:dap||combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me83',blockType:com0,color1:'#7060d5',text:'[a].[b]>>=[c]',hideFromPalette:dap||combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me84',blockType:com0,color1:'#7060d5',text:'[a].[b]>>>=[c]',hideFromPalette:dap||combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me85',blockType:com0,color1:'#7060d5',text:'[a].[b]&=[c]',hideFromPalette:dap||combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me86',blockType:com0,color1:'#7060d5',text:'[a].[b]|=[c]',hideFromPalette:dap||combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me87',blockType:com0,color1:'#7060d5',text:'[a].[b]^=[c]',hideFromPalette:dap||combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me88',blockType:com0,color1:'#7060d5',text:'[a].[b]||=[c]',hideFromPalette:dap||combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me89',blockType:com0,color1:'#7060d5',text:'[a].[b]&&=[c]',hideFromPalette:dap||combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me90',blockType:com0,color1:'#7060d5',text:'[a].[b]??=[c]',hideFromPalette:dap||combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me188',blockType:bol,color1:'#7060d5',text:'[a].[b]=[c]',hideFromPalette:dap||!combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me173',blockType:bol,color1:'#7060d5',text:'[a].[b]+=[c]',hideFromPalette:dap||!combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me174',blockType:bol,color1:'#7060d5',text:'[a].[b]-=[c]',hideFromPalette:dap||!combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me175',blockType:bol,color1:'#7060d5',text:'[a].[b]/=[c]',hideFromPalette:dap||!combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me176',blockType:bol,color1:'#7060d5',text:'[a].[b]*=[c]',hideFromPalette:dap||!combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me177',blockType:bol,color1:'#7060d5',text:'[a].[b]**=[c]',hideFromPalette:dap||!combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me178',blockType:bol,color1:'#7060d5',text:'[a].[b]%=[c]',hideFromPalette:dap||!combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me179',blockType:bol,color1:'#7060d5',text:'[a].[b]<<=[c]',hideFromPalette:dap||!combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me180',blockType:bol,color1:'#7060d5',text:'[a].[b]>>=[c]',hideFromPalette:dap||!combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me181',blockType:bol,color1:'#7060d5',text:'[a].[b]>>>=[c]',hideFromPalette:dap||!combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me182',blockType:bol,color1:'#7060d5',text:'[a].[b]&=[c]',hideFromPalette:dap||!combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me183',blockType:bol,color1:'#7060d5',text:'[a].[b]|=[c]',hideFromPalette:dap||!combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me184',blockType:bol,color1:'#7060d5',text:'[a].[b]^=[c]',hideFromPalette:dap||!combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me185',blockType:bol,color1:'#7060d5',text:'[a].[b]||=[c]',hideFromPalette:dap||!combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me186',blockType:bol,color1:'#7060d5',text:'[a].[b]&&=[c]',hideFromPalette:dap||!combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me187',blockType:bol,color1:'#7060d5',text:'[a].[b]??=[c]',hideFromPalette:dap||!combol,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'},c:{type:txt,defaultValue:'100'}}},
{opcode:'me8',blockType:bol,text:'[a]in[b]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:'tr'},b:{type:txt,defaultValue:''}}},
{opcode:'me14',blockType:bol,text:'Object.is[a][b]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me32',blockType:rep,text:'getPrototypeOf[a]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me47',blockType:rep,text:'setPrototypeOf[a][b]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me120',blockType:bol,text:'[a]isPrototypeOf[b]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me9',blockType:rep,text:'[a]deleteProperty[b]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'}}},
{opcode:'me9_2',blockType:com0,text:'[a]deleteProperty[b]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'tr'}}},
{opcode:'me11',blockType:rep,text:'stringify[a]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me13',blockType:rep,text:'parse[a]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:'{"valor1":false, "valor2":100}'}}},
{opcode:'me68',blockType:rep,text:'ExpsCadena[a]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me69',blockType:rep,text:'ExpsParseCadena[a]functioneval[b]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:'{"valor1":"[Na]","valor2":["[ui8a]",[0,255]]}'},b:{type:txt,defaultValue:'0'}}},
{opcode:'me17',blockType:rep,text:'values[a]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me18',blockType:rep,text:'entries[a]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me19',blockType:rep,text:'assign[a][b]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me21',blockType:rep,text:'freeze[a]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me21_2',blockType:com0,text:'freeze[a]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me22',blockType:bol,text:'isFrozen[a]?',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me30',blockType:rep,text:'seal[a]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me122',blockType:com0,text:'seal[a]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me31',blockType:bol,text:'isSealed[a]?',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me23',blockType:rep,text:'create[a][b]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me99',blockType:rep,text:'construct([a],[b],[c])',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''},c:{type:txt,defaultValue:''}}},
{opcode:'me24',blockType:com0,text:'toStringTag[a]=[b]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'PersObj'}}},
{opcode:'me67',blockType:rep,text:'structuredClone[a]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me97',blockType:rep,text:'Object.groupBy[a][b]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me100',blockType:rep,text:'Object.assign([a],...[b])',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me102',blockType:rep,text:'Object.preventExtensions[a]',hideFromPalette:dap,arguments:{a:{type:txt,defaultValue:''}}},
{blockType:"label",text:"Objetos y utiles",hideFromPalette:obs},//--------------------------------------------------------------------------------------------------------------------------------
{opcode:'me1',blockType:rep,text:'{}',hideFromPalette:obs,disableMonitor:1},
{opcode:'me161',blockType:rep,text:'{[a]:[b]}',hideFromPalette:obs,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'me162',blockType:rep,text:'{[a]:[b],[c]:[d]}',hideFromPalette:obs,arguments:{a:{type:txt},b:{type:txt},c:{type:txt},d:{type:txt}}},
{opcode:'me163',blockType:rep,text:'{[a]:[b],[c]:[d],[e]:[f]}',hideFromPalette:obs,arguments:{a:{type:txt},b:{type:txt},c:{type:txt},d:{type:txt},e:{type:txt},f:{type:txt}}},
{opcode:'me164',blockType:rep,text:'{[a]:[b],[c]:[d],[e]:[f],[g]:[h]}',hideFromPalette:obs,arguments:{a:{type:txt},b:{type:txt},c:{type:txt},d:{type:txt},e:{type:txt},f:{type:txt},g:{type:txt},h:{type:txt}}},
{opcode:'me165',blockType:rep,text:'performance.now()',hideFromPalette:obs,disableMonitor:1},
{opcode:'me38',blockType:bol,text:'[a]',hideFromPalette:obs,disableMonitor:1,arguments:{a:{type:txt,menu:'vals'}}},
{opcode:'me12',blockType:rep,text:'interno[a]',hideFromPalette:obs,disableMonitor:1,arguments:{a:{type:txt,menu:'in'}}},
{opcode:'me20',blockType:rep,text:'Objeto Global',hideFromPalette:obs,disableMonitor:1},
{opcode:'me25',blockType:rep,text:'{extensionStorage}',hideFromPalette:obs,disableMonitor:1},
{opcode:'me26',blockType:com0,text:'Vaciar {extensionStorage}',hideFromPalette:obs},
{opcode:'me92',blockType:bol,text:'[a]?[b]:[c]',hideFromPalette:obs,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:'1'},c:{type:txt,defaultValue:'0'}}},
{opcode:'me39',blockType:rep,text:'typeof[a]',hideFromPalette:obs,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me54',blockType:bol,text:'[a]instanceof[b]',hideFromPalette:obs,arguments:{a:{type:txt,defaultValue:''},b:{type:txt,defaultValue:''}}},
{opcode:'me121',blockType:bol,text:'isNaN[a]',hideFromPalette:obs,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me41',blockType:com0,text:'[a]',hideFromPalette:obs,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me172',blockType:com0,text:'//[a]',hideFromPalette:obs,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me119',blockType:bol,text:'[a]',hideFromPalette:obs,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me71',blockType:rep,text:'Referencia variable[a]',hideFromPalette:obs,arguments:{a:{type:txt,defaultValue:'mi variable'}}},
{opcode:'me72',blockType:rep,text:'Referencia lista[a]',hideFromPalette:obs,arguments:{a:{type:txt,defaultValue:'lista-1'}}},
{opcode:'me103',blockType:rep,text:'await[a]',hideFromPalette:obs,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me101',blockType:Scratch.BlockType.HAT,extensions:["colours_control"],text:'Si[a]',hideFromPalette:obs,isEdgeActivated:true,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me104',blockType:bol,text:'void[a]',hideFromPalette:obs,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me118',blockType:com0,text:'throw[a]',isTerminal:1,hideFromPalette:obs,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me126',blockType:rep,text:'atob[a]',hideFromPalette:obs,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me127',blockType:rep,text:'btoa[a]',hideFromPalette:obs,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me160',extensions:["colours_control"],blockType:Scratch.BlockType.LOOP,text:['Iniciar en nuevo hilo'],isTerminal:0,branchCount:1,hideFromPalette:obs},
{opcode:'me132',extensions:["colours_control"],blockType:Scratch.BlockType.LOOP,text:['do{','}while[a]'],isTerminal:0,branchCount:1,hideFromPalette:obs,arguments:{a:{type:txt}}},
{opcode:'me133',extensions:["colours_control"],blockType:Scratch.BlockType.LOOP,text:['for(var[a]of[b]){','}'],isTerminal:0,branchCount:1,hideFromPalette:obs,arguments:{a:{type:txt,defaultValue:'variable'},b:{type:txt}}},
{opcode:'me166',extensions:["colours_control"],blockType:Scratch.BlockType.LOOP,text:['for(var[a]in[b]){','}'],isTerminal:0,branchCount:1,hideFromPalette:obs,arguments:{a:{type:txt,defaultValue:'variable'},b:{type:txt}}},
{opcode:'me134',blockType:com0,text:'Notification[a][b]click[c]close[d]error[e]var[f]',hideFromPalette:obs,arguments:{a:{type:txt,defaultValue:'titulo'},b:{type:txt,defaultValue:'{opciones}'},c:{type:txt,defaultValue:'ƒ'},d:{type:txt,defaultValue:'ƒ'},e:{type:txt,defaultValue:'ƒ'},f:{type:txt,defaultValue:'variable'}}},
{opcode:'me147',blockType:com0,color1:'#c0a900',text:'break;',hideFromPalette:obs,isTerminal:1},
{opcode:'me148',blockType:com0,color1:'#c0a900',text:'continue;',hideFromPalette:obs,isTerminal:1},
{opcode:'me149',blockType:com0,color1:'#c0a900',text:'yield;',hideFromPalette:obs},
{opcode:'me167',blockType:com0,color1:'#c0a900',text:'try{',hideFromPalette:obs},
{opcode:'me168',blockType:com0,color1:'#c0a900',text:'}catch(a){thread.error=a;',hideFromPalette:obs},
{opcode:'me169',blockType:com0,color1:'#c0a900',text:'}finally{',hideFromPalette:obs},
{opcode:'me170',blockType:com0,color1:'#c0a900',text:'}',hideFromPalette:obs},
{blockType:"label",text:"Avanzados",hideFromPalette:adv},//--------------------------------------------------------------------------------------------------------------------------------
{opcode:'me135',blockType:rep,color1:'#c0390f',text:'Buscar procedimiento de hilo: pista[a]',hideFromPalette:adv,arguments:{a:{type:txt,defaultValue:'nombre o parte del nombre de la funcion'}}},
{opcode:'me136',blockType:com0,color1:'#c0390f',text:'remplazar procedimiento de hilo:pista[a] rem[b]',hideFromPalette:adv,arguments:{a:{type:txt,defaultValue:'nombre o parte del nombre de la funcion'},b:{type:txt,defaultValue:'ƒ'}}},
{opcode:'me139',blockType:rep,color1:'#c0390f',text:'Buscar procedimiento en[c]:pista[a]',hideFromPalette:adv,arguments:{a:{type:txt,defaultValue:'nombre o parte del nombre de la funcion'},c:{type:txt,defaultValue:'thread'}}},
{opcode:'me140',blockType:com0,color1:'#c0390f',text:'remplazar procedimiento en[c]:pista[a] rem[b]',hideFromPalette:adv,arguments:{a:{type:txt,defaultValue:'nombre o parte del nombre de la funcion'},b:{type:txt,defaultValue:'ƒ'},c:{type:txt,defaultValue:'thread'}}},
{opcode:'me137',blockType:rep,color1:'#c0390f',text:'thread',hideFromPalette:adv,disableMonitor:1},
{opcode:'me138',blockType:rep,color1:'#c0390f',text:'todos los threads',hideFromPalette:adv,disableMonitor:1},
{opcode:'me146',blockType:rep,color1:'#c0390f',text:'threads de este objeto',hideFromPalette:adv,disableMonitor:1},
{opcode:'me141',blockType:rep,color1:'#c0390f',text:'exps',hideFromPalette:adv,disableMonitor:1},
{opcode:'me144',blockType:com0,color1:'#c0390f',text:'remplazar Generador con[a]',hideFromPalette:adv,arguments:{a:{type:txt,defaultValue:'[object Generator] o ƒ o txt'}}},
{opcode:'me145',blockType:com0,color1:'#c0390f',text:'retirar thread[a]',hideFromPalette:adv,arguments:{a:{type:txt,defaultValue:''}}},
{opcode:'me151',blockType:com0,color1:'#c0390f',text:'carga util[Z]',hideFromPalette:1,arguments:{Z:{type:txt,defaultValue:'target.mira="funciona";'}}},
{opcode:'me156',blockType:com0,color1:'#c0390f',text:'carga util var[Z]',hideFromPalette:1,arguments:{Z:{type:txt,defaultValue:'variable'}}},
{opcode:'me157',blockType:com0,color1:'#c0390f',text:'carga util lista[Z]',hideFromPalette:1,arguments:{Z:{type:txt,defaultValue:'lista1,0'}}},
{opcode:'me152',blockType:com0,color1:'#c0390f',text:'inyectar',hideFromPalette:1},
{opcode:'me158',blockType:com0,color1:'#c0390f',text:'inyectar var',hideFromPalette:1},
{opcode:'me159',blockType:com0,color1:'#c0390f',text:'inyectar lista',hideFromPalette:1},
{opcode:'me189',blockType:com0,color1:'#c0390f',text:'Linea[Z]',hideFromPalette:adv,arguments:{Z:{type:txt,defaultValue:'target.mira="funciona";'}}},
{opcode:'me190',blockType:com0,color1:'#c0390f',text:'codigo desde var[Z]',hideFromPalette:adv,arguments:{Z:{type:txt,defaultValue:'variable'}}},
{opcode:'me191',blockType:com0,color1:'#c0390f',text:'codigo desde lista[Z]',hideFromPalette:adv,arguments:{Z:{type:txt,defaultValue:'lista1,0'}}},
{opcode:'me153',blockType:com0,color1:'#c0390f',text:'\\n',hideFromPalette:adv},
{opcode:'me150',blockType:com0,color1:'#c0390f',text:'debugger;',hideFromPalette:adv},
{opcode:'me154',blockType:com0,color1:'#c0390f',text:'extraer codigo hasta este punto en window.fuenteTw',hideFromPalette:adv},
{opcode:'me155',blockType:com0,color1:'#c0390f',text:'romper capa de compatibilidad(Alpha)',hideFromPalette:adv},
{opcode:'me171',blockType:com0,color1:'#c0390f',text:'Borrar yield de bucle (beta)',hideFromPalette:adv},
{opcode:'me188',blockType:bol,text:'test[a]',hideFromPalette:1,arguments:{a:{type:txt,defaultValue:''}}},

],menus:{pr:{acceptReporters:0,items:['value','writable','enumerable','configurable']},
in:{acceptReporters:0,items:['vm','target','util','Scratch','Math','Atomics','Reflect','Object','Symbol','Array','String','window','crypto','Map','Set','WeakMap','WeakSet','WeakRef','twgl','gl','Proxy','navigator','FloatCadenaMarkov','blockly','BigInt','ArrayBuffer','DataView','Number','Uint8ClampedArray','Uint8Array','Uint16Array','Uint32Array','Int8Array','Int16Array','Int32Array','Float16Array','Float32Array','Float64Array','BigInt64Array','BigUint64Array','Iterator','Function','Blob','Date']},
vals:{acceptReporters:0,items:['true','false','Undefined','NaN','null','Infinity']}}
};}
herr0(){Scratch.openWindow('https://linktr.ee/Penta_quark_neutro');}herr00(){(combol?combol=0:combol=1);ref();}
herr1(){fun=0;ref();}herr2(){fun=1;ref();}herr3(){dap=0;ref();}herr4(){dap=1;ref();}herr5(){obs=0;ref();}herr6(){obs=1;ref();}herr7(){pun=0;ref();}herr8(){pun=1;ref();}
herr9(){blo=0;ref();}herr10(){blo=1;ref();}herr11(){adv=0;ref();}herr12(){adv=1;ref();}
me00({a}){return [a];}me0({a,b}){return [a,b];}me01({a,b,c}){return [a,b,c];}me10({a,b,c,d}){return [a,b,c,d];}
me1(){return {};}
me2(ar){return Object.fromEntries(ar.a);}
me3(ar){return Object.getOwnPropertyNames(ar.a);}
me4(ar){return Object.defineProperties(ar.a,ar.b)}
me5(ar){var t=Reflect.getOwnPropertyDescriptor(ar.a,ar.b);switch(ar.c){case'value':return t.value;break;case'writable':return t.writable;break;case'enumerable':return t.enumerable;break;case'configurable':return t.configurable;break;}}
me6(ar){return ar.a[ar.b]}
me7_2({a,b,c}){a[b]=c}
me8(ar){return ar.a in ar.b;}
me9(ar){Reflect.deleteProperty(ar.a,ar.b);return ar.a;}me9_2(ar){Reflect.deleteProperty(ar.a,ar.b);}
me11(ar){return JSON.stringify(ar.a);}
me12(ar,util,blk){switch(ar.a){case'vm':return Scratch.vm;case'target':return util.target;case'util':return util;case'Scratch':return Scratch;case'twgl':return vm.renderer.exports.twgl;case'gl':return vm.renderer._gl;case'blockly':return blk;case'FloatCadenaMarkov':return window.cadena;default:return window[ar.a]}}
me13(ar){return JSON.parse(ar.a);}
me14(ar){return Object.is(ar.a,ar.b);}
me15({a,b,c}){return Reflect.apply(a,b,c);}me70({a,b,c}){Reflect.apply(a,b,c);}
me16({a,b}){return a?.[b]}
me17(ar){return Object.values(ar.a);}
me18(ar){return Object.entries(ar.a);}
me19(ar){return Object.assign(ar.a,ar.b);}
me20(){return Objglob;}
me21(ar){return Object.freeze(ar.a)}me21_2(ar){Object.freeze(ar.a)}
me22(ar){return Object.isFrozen(ar.a)}
me23(ar){return Object.create(ar.a,ar.b);}
me24(ar){ar.a[Symbol.toStringTag]=ar.b.toString();}
me25(ar){return vm.runtime.extensionStorage['exps'];}
me26(ar){vm.runtime.extensionStorage['exps']={};}
me27({a}){return a();}me33({a}){return new a();}
me28({a,b}){return a(b);}me34({a,b}){return new a(b);}
me29({a,b}){return a(...b);}me35({a,b}){return new a(...b);}
me30(ar){return Object.seal(ar.a);}
me31(ar){return Object.isSealed(ar.a);}
me32(ar){return Object.getPrototypeOf(ar.a)}me47(ar){return Object.setPrototypeOf(ar.a,ar.b)}
me36(ar){return Function(...ar.a,ar.b)}me40(ar){return AsyncFunction(...ar.a,ar.b)}
me37({a,b}){try{return a(...b)}catch(c){return c;}}
me38(ar){switch(ar.a){case'true':return true;case'false':return false;case'NaN':return NaN;case'Undefined':return ;case'null':return null;case'Infinity':return Infinity;}}
me39(ar){return typeof(ar.a)}me41(){}me42(ar){return GeneratorFunction(...ar.a,ar.b)}me43(ar){return AsyncGeneratorFunction(...ar.a,ar.b)}me44(ar){return ar.a.next(ar.b)}
me45(ar){return ar.a.return(ar.b)}me46(ar){return ar.a.throw(new Error(ar.b))}
me48({a,c}){return a[c]();}me51({a,c}){return new a[c]();}
me49({a,b,c}){return a[c](b);}me52({a,b,c}){return new a[c](b);}
me50({a,b,c}){return a[c](...b);}me53({a,b,c}){return new a[c](...b);}
me54({a,b}){return (a instanceof b)}
me55({a}){return a();}me58({a}){return new a();}
me56({a,b}){return a(b);}me59({a,b}){return new a(b);}
me57({a,b}){return a(...b);}me60({a,b}){return new a(...b);}
me61({a,c}){return a[c]();}me64({a,c}){return new a[c]();}
me62({a,b,c}){return a[c](b);}me65({a,b,c}){return new a[c](b);}
me63({a,b,c}){return a[c](...b);}me66({a,b,c}){return new a[c](...b);}
me67(ar){return structuredClone(ar.a)}
me68(ar){return ExpsCadena(ar.a)}
me69(ar){return ExpsParseCadena(ar.a,false,ar.b)}
me71(ar,util){return util.target.lookupVariableByNameAndType(ar.a+'','')}
me72(ar,util){return util.target.lookupVariableByNameAndType(ar.a+'','list')}
me73(ar){return ar.a.bind(...ar.b)}
me74(ar){return (new Worker(ar.a,ar.b))}
me75(ar){return URL.createObjectURL(new Blob([ar.a],{type:'text/javascript'}))}
me76({a,b,c}){a[b]+=c}me77({a,b,c}){a[b]-=c}me78({a,b,c}){a[b]/=c}me79({a,b,c}){a[b]*=c}me80({a,b,c}){a[b]**=c}me81({a,b,c}){a[b]%=c}me82({a,b,c}){a[b]<<=c}me83({a,b,c}){a[b]>>=c}me84({a,b,c}){a[b]>>>=c}
me85({a,b,c}){a[b]&=c}me86({a,b,c}){a[b]|=c}me87({a,b,c}){a[b]^=c}me88({a,b,c}){a[b]||=c}me89({a,b,c}){a[b]&&=c}me90({a,b,c}){a[b]??=c}
me91(ar){URL.revokeObjectURL(ar.a)}
me92(ar){return (ar.a?ar.b:ar.c)}
me93(ar){return ar.a[ar.b][ar.c]}
me94(ar){return ar.a?.[ar.b]?.[ar.c]}
me95(ar){return ar.a[ar.b][ar.c][ar.d]}
me96(ar){return ar.a?.[ar.b]?.[ar.c]?.[ar.d]}
me97(ar){return Object.groupBy(ar.a,ar.b)}
me98({a,b,c}){try{return a[b](...c)}catch(d){return d;}}
me99(ar){return Reflect.construct(ar.a,ar.b,ar.c)}
me100(ar){return Object.assign(ar.a,...ar.b)}
me101(ar){return ar.a}
me102(ar){return Object.preventExtensions(ar.a)}
async me103(ar){return await ar.a;}
me104(ar){void ar.a}
me105(ar){return ar.a?.(ar.b)}
me106(ar){return ar.a?.(...ar.b)}
me107(ar){return ar.a?.()}
me108(ar){return ar.a[ar.b]?.()}
me109(ar){return ar.a[ar.b]?.(ar.c)}
me110(ar){return ar.a[ar.b]?.(...ar.c)}
me111(ar){return ar.a?.()}
me112(ar){return ar.a?.(ar.b)}
me113(ar){return ar.a?.(...ar.b)}
me114(ar){return ar.a[ar.b]?.()}
me115(ar){return ar.a[ar.b]?.(ar.c)}
me116(ar){return ar.a[ar.b]?.(...ar.c)}
me117(ar){return ar.a.call(ar.b,...ar.c)}
me118(ar){throw ar.a}
me119(ar){return ar.a}
me120(ar){return ar.a.isPrototypeOf(ar.b)}
me121(ar){return isNaN(ar.a)}
me122(ar){Object.seal(ar.a)}
me123(ar){return (Function('return class '+ar.a+'{constructor('+ar.b+'){'+ar.c+'}'+ar.d+'}'))()}
me124(ar){return (Function('return class '+ar.a+'{'+ar.d+'}'))()}
me125(ar){return (Function('Ext','return class '+ar.a+' extends Ext {constructor('+ar.b+'){'+ar.c+'}'+ar.d+'}'))(ar.e)}
me126(ar){return atob(ar.a)}
me127(ar){return btoa(ar.a)}
me128(ar,util){try{util.target.lookupVariableByNameAndType(ar.d+'','').value=ar.a(...ar.b)}catch(e){util.target.lookupVariableByNameAndType(ar.c+'','').value=e;util.startBranch(1,false)}}
me129(ar,util){try{util.target.lookupVariableByNameAndType(ar.d+'','').value=ar.a[ar.e](...ar.b)}catch(e){util.target.lookupVariableByNameAndType(ar.c+'','').value=e;util.startBranch(1,false)}}
me130(ar,util){try{ar.a(...ar.b)}catch(e){util.target.lookupVariableByNameAndType(ar.c+'','').value=e;util.startBranch(1,false)}}
me131(ar,util){try{ar.a[ar.e](...ar.b)}catch(e){util.target.lookupVariableByNameAndType(ar.c+'','').value=e;util.startBranch(1,false)}}
me132(ar,util){if(ar.a){util.startBranch(1,true);util.thread[util.thread.peekStack()]=1;}else{if(!util.thread[util.thread.peekStack()]){util.startBranch(1,false)}else{delete util.thread[util.thread.peekStack()]}}}
me133(ar,util){let Ident=util.thread.peekStack();
if(!util.thread[Ident]){util.thread[Ident]=[ar.b[Symbol['iterator']]?.(),false];if(!util.thread[Ident][0]){delete util.thread[Ident];}}
if(util.thread[Ident][1]==false){let vals=util.thread[Ident][0].next();(vals.done?0:util.target.lookupVariableByNameAndType(ar.a+'','').value=vals.value);util.thread[Ident][1]=vals.done;(vals.done?(delete util.thread[Ident]):util.startBranch(1,true));}else
{delete util.thread[Ident];}}
me134(ar,util){let j=util.target.lookupVariableByNameAndType(ar.f+'',''),k=new Notification(ar.a,ar.b);
k.addEventListener("click",(event)=>{if(typeof(ar.c)=='function'){j.value=ar.c()}else{j.value=ar.c}});
k.addEventListener("close",(event)=>{if(typeof(ar.d)=='function'){j.value=ar.d()}else{j.value=ar.d}});
k.addEventListener("error",(event)=>{if(typeof(ar.e)=='function'){j.value=ar.e()}else{j.value=ar.e}});
}
me135(ar,util){let i=util.thread.procedures;return (Object.keys(i).length>0?i[Object.keys(i).find(s=>(s).includes(ar.a))]:undefined)}
me136(ar,util){let i=util.thread.procedures;i[Object.keys(i).find(s=>(s).includes(ar.a))]=ar.b}
me137(ar,util){return util.thread}
me138(ar,util){return Scratch.vm.runtime.threads}
me139(ar,util){let i=ar.c.procedures;return (Object.keys(i).length>0?i[Object.keys(i).find(s=>(s).includes(ar.a))]:undefined)}
me140(ar,util){let i=ar.c.procedures;i[Object.keys(i).find(s=>(s).includes(ar.a))]=ar.b}
me141(){return exps}
me142(ar){return Function('return ('+ar.a+')=>'+ar.b)()}
me143(ar){return Function('return async ('+ar.a+')=>'+ar.b)()}
me144(ar,util){
if(typeof(ar.a)=='string'){util.thread.generator=(GeneratorFunction('a0','a1',ar.a))(util.thread,Scratch.vm)}
if(typeof(ar.a)=='object'){util.thread.generator=ar.a}
if(typeof(ar.a)=='function'){util.thread.generator=ar.a(util.thread,Scratch.vm)}
}
me145(ar){Scratch.vm.runtime.sequencer.retireThread(ar.a);}
me146(ar,util){return Scratch.vm.runtime.threads.filter(k=>k.target.id==util.target.id)}
me147(){}me148(){}me149(){}me150(){}me151(ar){}me152(){}me153(){}me154(){}me155(){}me156(){}me157(){}me158(){}me159(){}
me160(ar,util){if(util.thread.target.blocks.getBranch(util.thread.peekStack(), 0)){util.sequencer.runtime._pushThread(util.thread.target.blocks.getBranch(util.thread.peekStack(), 0),util.target,{});}}//sacado de controlPLus de CubesterYT en github
me161(ar){return {[ar.a]:ar.b}}
me162(ar){return {[ar.a]:ar.b,[ar.c]:ar.d}}
me163(ar){return {[ar.a]:ar.b,[ar.c]:ar.d,[ar.e]:ar.f}}
me164(ar){return {[ar.a]:ar.b,[ar.c]:ar.d,[ar.e]:ar.f,[ar.g]:ar.h}}
me165(ar){return performance.now()}
me166(ar,util){let Ident=util.thread.peekStack();
if(!util.thread[Ident]){try{Object.keys(ar.b)}catch{delete util.thread[Ident];return 0;}util.thread[Ident]=[Object.keys(ar.b),0]}
if(util.thread[Ident][1]<util.thread[Ident][0].length){util.target.lookupVariableByNameAndType(ar.a+'','').value=util.thread[Ident][0][util.thread[Ident][1]++];util.startBranch(1,true);}else
{delete util.thread[Ident];}}
me167(){}me168(){}me169(){}me170(){}me171(){}me172(){}
me188(ar){return ar.a[ar.b]=ar.c}
me173(ar){return ar.a[ar.b]+=ar.c}
me174(ar){return ar.a[ar.b]-=ar.c}
me175(ar){return ar.a[ar.b]/=ar.c}
me176(ar){return ar.a[ar.b]*=ar.c}
me177(ar){return ar.a[ar.b]**=ar.c}
me178(ar){return ar.a[ar.b]%=ar.c}
me179(ar){return ar.a[ar.b]<<=ar.c}
me180(ar){return ar.a[ar.b]>>=ar.c}
me181(ar){return ar.a[ar.b]>>>=ar.c}
me182(ar){return ar.a[ar.b]&=ar.c}
me183(ar){return ar.a[ar.b]|=ar.c}
me184(ar){return ar.a[ar.b]^=ar.c}
me185(ar){return ar.a[ar.b]||=ar.c}
me186(ar){return ar.a[ar.b]&&=ar.c}
me187(ar){return ar.a[ar.b]??=ar.c}
me188(ar){}
me189(){}me190(){}me191(){}

}Scratch.extensions.register(new exps());})(Scratch);
