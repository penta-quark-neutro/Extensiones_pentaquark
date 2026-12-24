(function(Scratch) {'use strict';//por el (pentaquark neutro, penta quark neutro) y neutral auream
const txt=Scratch.ArgumentType.STRING,rep=Scratch.BlockType.REPORTER,num=Scratch.ArgumentType.NUMBER,vgbb=Scratch.BlockType.BUTTON,eva=Scratch.BlockType.BOOLEAN,com=Scratch.BlockType.COMMAND;
const vm=Scratch.vm,runtime=vm.runtime,grrad=Math.PI/180;let Gvec=[],ops=1,vecs=1,prop=1,glo=1,cc=1,cuat=1,oct=1,sed=1,geo=1,tup=1;
function unosobrez(RE,IM){return [(((RE))/((RE*RE)+(IM*IM))),((-(IM))/((RE*RE)+(IM*IM)))];}
function expz(z){let p=Math.exp(z[0]);return [Math.cos(z[1])*p,Math.sin(z[1])*p];}
function multz(z1,z2){return [((z1[0]*z2[0])-(z1[1]*z2[1])),((z1[0]*z2[1])+(z1[1]*z2[0]))];}
function divz(z1,z2){var vadz=(z2[0]**2)+(z2[1]**2);return [((z1[0]*z2[0])+(z1[1]*z2[1]))/vadz,((z1[1]*z2[0])-(z1[0]*z2[1]))/vadz];}
function zelevN(z,N){let dat3=1/N,dat1=Math.atan2(z[1],z[0]),dat2=Math.pow(Math.hypot(z[0],z[1]),1/dat3);return [(Math.cos((dat1)/dat3))*dat2,(Math.sin((dat1)/dat3))*dat2];}
function ref(){Scratch.vm.extensionManager.refreshBlocks();}
if(!vm.runtime.extensionStorage['vectorr']){vm.runtime.extensionStorage['vectorr']=[]}
if(!Scratch.extensions.unsandboxed){throw new Error('unsandboxed');}
class vectorr{getInfo(){return{id:'vectorr',name:'vectorr',color1:'#a4a4a4',color2:'#ff00ff',color3:'#00ff00',blocks:[
{func:'herr0',blockType:vgbb,text:'Redes pentaquark',},
{func:'herr1',blockType:vgbb,hideFromPalette:!ops,text:'Mostrar operadores matematicos',},{func:'herr2',blockType:vgbb,hideFromPalette:ops,text:'Ocultar operadores matematicos',},
{func:'herr3',blockType:vgbb,hideFromPalette:!vecs,text:'Mostrar vectores',},{func:'herr4',blockType:vgbb,hideFromPalette:vecs,text:'Ocultar vectores',},
{func:'herr19',blockType:vgbb,hideFromPalette:!tup,text:'Mostrar tuplas y accesores',},{func:'herr20',blockType:vgbb,hideFromPalette:tup,text:'Ocultar tuplas y accesores',},
{func:'herr5',blockType:vgbb,hideFromPalette:!prop,text:'Mostrar Obj.vec',},{func:'herr6',blockType:vgbb,hideFromPalette:prop,text:'Ocultar Obj.vec',},
{func:'herr7',blockType:vgbb,hideFromPalette:!glo,text:'Mostrar global',},{func:'herr8',blockType:vgbb,hideFromPalette:glo,text:'Ocultar global',},
{func:'herr9',blockType:vgbb,hideFromPalette:!cc,text:'Mostrar Complejos',},{func:'herr10',blockType:vgbb,hideFromPalette:cc,text:'Ocultar Complejos',},
{func:'herr11',blockType:vgbb,hideFromPalette:!cuat,text:'Mostrar Cuaterniones',},{func:'herr12',blockType:vgbb,hideFromPalette:cuat,text:'Ocultar Cuaterniones',},
{func:'herr13',blockType:vgbb,hideFromPalette:!oct,text:'Mostrar Octoniones',},{func:'herr14',blockType:vgbb,hideFromPalette:oct,text:'Ocultar Octoniones',},
{func:'herr15',blockType:vgbb,hideFromPalette:!sed,text:'Mostrar Sedeniones',},{func:'herr16',blockType:vgbb,hideFromPalette:sed,text:'Ocultar Sedeniones',},
{func:'herr17',blockType:vgbb,hideFromPalette:!geo,text:'Mostrar Detectores Geometricos',},{func:'herr18',blockType:vgbb,hideFromPalette:geo,text:'Ocultar Detectores Geometricos',},
{blockType:"label",text:"Operadores matematicos",hideFromPalette:ops},//--------------------------------------------------------------------------------------------------------------------------------
{opcode:'m',blockType:rep,text:'[a]+[b]',hideFromPalette:ops,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'r',blockType:rep,text:'[a]-[b]',hideFromPalette:ops,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'muVE',blockType:rep,text:'[a]*[b]',hideFromPalette:ops,arguments:{a:{type:txt},b:{type:num,defaultValue:'5'}}},
{opcode:'prod',blockType:rep,text:'[a]•[b]',hideFromPalette:ops,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'cruz',blockType:rep,text:'3D[a]X[b]',hideFromPalette:ops,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'Hadamard',blockType:rep,text:'[a]⊙[b]',hideFromPalette:ops,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'invemul',blockType:rep,text:'[a]^-1',hideFromPalette:ops,arguments:{a:{type:txt}}},
{opcode:'negvec',blockType:rep,text:'-[a]',hideFromPalette:ops,arguments:{a:{type:txt}}},
{opcode:'Kr',blockType:rep,text:'[a]⊗[b]',hideFromPalette:ops,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'dsit',blockType:rep,text:'[a]dist[b]',hideFromPalette:ops,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'dsit4',blockType:rep,text:'[a]dist L1[b]',hideFromPalette:ops,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'dsit2',blockType:rep,text:'2D[a]dist[b]lista',hideFromPalette:ops,arguments:{a:{type:txt},b:{type:txt,defaultValue:'[[],[]...]'}}},
{opcode:'dsit3',blockType:rep,text:'punto[a]dist[b][c]linea',hideFromPalette:ops,arguments:{a:{type:txt},b:{type:txt},c:{type:txt}}},
{opcode:'pmedio',blockType:rep,text:'[a]punto medio[b]',hideFromPalette:ops,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'pmedioN',blockType:rep,text:'punto medio[a]N puntos',hideFromPalette:ops,arguments:{a:{type:txt,defaultValue:'[[],[]...]'}}},
{opcode:'lerp',blockType:rep,text:'IterpoLineal[a][b]alpha[c]',hideFromPalette:ops,arguments:{a:{type:txt},b:{type:txt},c:{type:num,defaultValue:'0.5'}}},
{opcode:'smdr',blockType:rep,text:'Σ[a]',hideFromPalette:ops,arguments:{a:{type:txt}}},
{opcode:'prto',blockType:rep,text:'∏[a]',hideFromPalette:ops,arguments:{a:{type:txt}}},
{opcode:'med1',blockType:rep,text:'media aritmetica[a]',hideFromPalette:ops,arguments:{a:{type:txt}}},
{opcode:'med2',blockType:rep,text:'media geometrica[a]',hideFromPalette:ops,arguments:{a:{type:txt}}},
{opcode:'med3',blockType:rep,text:'media armonica[a]',hideFromPalette:ops,arguments:{a:{type:txt}}},
{opcode:'med4',blockType:rep,text:'media cuadratica[a]',hideFromPalette:ops,arguments:{a:{type:txt}}},
{opcode:'med5',blockType:rep,text:'desviacion tipica[a]',hideFromPalette:ops,arguments:{a:{type:txt}}},
{opcode:'nor',blockType:rep,text:'||[a]||',hideFromPalette:ops,arguments:{a:{type:txt}}},
{opcode:'norl1',blockType:rep,text:'L1||[a]||',hideFromPalette:ops,arguments:{a:{type:txt}}},
{opcode:'norp',blockType:rep,text:'P[b]||[a]||',hideFromPalette:ops,arguments:{a:{type:txt},b:{type:num,defaultValue:'3'}}},
{opcode:'norm',blockType:rep,text:'L∞||[a]||',hideFromPalette:ops,arguments:{a:{type:txt}}},
{opcode:'unit',blockType:rep,text:'versor[a]',hideFromPalette:ops,arguments:{a:{type:txt}}},
{opcode:'angu',blockType:rep,text:'Θ°[a]',hideFromPalette:ops,arguments:{a:{type:txt}}},
{opcode:'Refj',blockType:rep,text:'Reflexion[a]normal[b]K[c]',hideFromPalette:ops,arguments:{a:{type:txt},b:{type:txt},c:{type:num,defaultValue:'2'}}},
{opcode:'proyvec',blockType:rep,text:'Proyeccion vectorial[a][b]',hideFromPalette:ops,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'proyesc',blockType:rep,text:'Proyeccion escalar[a][b]',hideFromPalette:ops,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'Rotacion',blockType:rep,text:'3DRotar[a]en eje[b][c]grados',hideFromPalette:ops,arguments:{a:{type:txt},b:{type:num},c:{type:num,defaultValue:'45'}}},
{opcode:'Rotacion2',blockType:rep,text:'3DRotar lista[a]en eje[b][c]grados',hideFromPalette:ops,arguments:{a:{type:txt},b:{type:num},c:{type:num,defaultValue:'45'}}},
{blockType:"label",text:"vectores",hideFromPalette:vecs},//--------------------------------------------------------------------------------------------------------------------------------
{opcode:'pt',blockType:eva,text:['[a][','[b]]'],hideFromPalette:vecs,arguments:{a:{type:txt},b:{type:txt,defaultValue:'2'}}},
{opcode:'att',blockType:eva,text:'[a].at[b]',hideFromPalette:vecs,arguments:{a:{type:txt},b:{type:txt,defaultValue:'2'}}},
{opcode:'withh',blockType:rep,text:'[a].with[b][c]',hideFromPalette:vecs,arguments:{a:{type:txt},b:{type:txt,defaultValue:'0'},c:{type:txt,defaultValue:'2'}}},
{opcode:'arr',blockType:rep,text:'arr[a]',hideFromPalette:vecs,arguments:{a:{type:txt,defaultValue:'1,5,8'}}},
{opcode:'arrf',blockType:rep,text:'Array.from[a]',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'arrfA',blockType:rep,text:'Array.fromAsync[a]',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'le',blockType:rep,text:'length[a]',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'rpt',blockType:rep,text:['[a][','[b]]=[c]'],hideFromPalette:vecs,arguments:{a:{type:txt},b:{type:txt,defaultValue:'0'},c:{type:txt,defaultValue:'10'}}},
{opcode:'rpt2',blockType:com,text:['[a][','[b]]=[c]'],hideFromPalette:vecs,arguments:{a:{type:txt},b:{type:txt,defaultValue:'0'},c:{type:txt,defaultValue:'10'}}},
{opcode:'rpt3',blockType:com,text:['[a][','[b]][tip][c]'],hideFromPalette:vecs,arguments:{a:{type:txt},b:{type:txt,defaultValue:'0'},c:{type:txt,defaultValue:'10'},tip:{type:txt,menu:'Asig'}}},
{opcode:'gen0',blockType:rep,text:'Array[a]',hideFromPalette:vecs,arguments:{a:{type:num,defaultValue:'12'}}},
{opcode:'gen',blockType:rep,text:'Array[a]B[b]',hideFromPalette:vecs,arguments:{a:{type:num,defaultValue:'12'},b:{type:num,defaultValue:'3'}}},
{opcode:'gen2',blockType:rep,text:'Array[a]rand B[b]C[c]',hideFromPalette:vecs,arguments:{a:{type:num,defaultValue:'12'},b:{type:num,defaultValue:'70'},c:{type:num,defaultValue:'10'}}},
{opcode:'arentries',blockType:rep,text:'[a].entries',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'aritera',blockType:rep,text:['[a][','Symbol.iterator]()'],hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'arnex',blockType:rep,text:'[a].next',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'pu',blockType:com,text:'[a].push[b]',hideFromPalette:vecs,arguments:{a:{type:txt},b:{type:txt,defaultValue:'9'}}},
{opcode:'unsh',blockType:com,text:'[a].unshift[b]',hideFromPalette:vecs,arguments:{a:{type:txt},b:{type:txt,defaultValue:'9'}}},
{opcode:'pu2',blockType:com,text:'[a].push(...[b])',hideFromPalette:vecs,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'unsh2',blockType:com,text:'[a].unshift(...[b])',hideFromPalette:vecs,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'sh',blockType:rep,text:'shift[a]',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'po',blockType:rep,text:'pop[a]',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'fl',blockType:rep,text:'[a].flat[b]',hideFromPalette:vecs,arguments:{a:{type:txt},b:{type:txt,defaultValue:'5'}}},
{opcode:'fill',blockType:rep,text:'[a].fill[b]',hideFromPalette:vecs,arguments:{a:{type:txt},b:{type:txt,defaultValue:'5'}}},
{opcode:'fill2',blockType:com,text:'[a].fill[b]',hideFromPalette:vecs,arguments:{a:{type:txt},b:{type:txt,defaultValue:'5'}}},
{opcode:'fill3',blockType:com,text:'[a].fill[b][c][d]',hideFromPalette:vecs,arguments:{a:{type:txt},b:{type:txt,defaultValue:'5'},c:{type:num,defaultValue:'0'},d:{type:num,defaultValue:'2'}}},
{opcode:'sl',blockType:rep,text:'[a].splice[b][c]',hideFromPalette:vecs,arguments:{a:{type:txt},b:{type:num,defaultValue:'1'},c:{type:num,defaultValue:'1'}}},
{opcode:'sl2',blockType:com,text:'[a].splice[b][c]',hideFromPalette:vecs,arguments:{a:{type:txt},b:{type:num,defaultValue:'1'},c:{type:num,defaultValue:'1'}}},
{opcode:'sli',blockType:rep,text:'[a].slice[b][c]',hideFromPalette:vecs,arguments:{a:{type:txt},b:{type:num,defaultValue:'1'},c:{type:num,defaultValue:'1'}}},
{opcode:'in',blockType:rep,text:'[c].indexOf[a][b]',hideFromPalette:vecs,arguments:{a:{type:txt,defaultValue:'K'},b:{type:num,defaultValue:'0'},c:{type:txt}}},
{opcode:'lain',blockType:rep,text:'[c].lastIndexOf[a][b]',hideFromPalette:vecs,arguments:{a:{type:txt,defaultValue:'K'},b:{type:num,defaultValue:'-1'},c:{type:txt}}},
{opcode:'arrcopy',blockType:rep,text:'[a].copyWithin[b][c][d]',hideFromPalette:vecs,arguments:{a:{type:txt},b:{type:num,defaultValue:'1'},c:{type:num,defaultValue:'1'},d:{type:num,defaultValue:'1'}}},
{opcode:'ma',blockType:rep,text:'[a].map[ou][b]',hideFromPalette:vecs,arguments:{a:{type:txt},ou:{type:txt,menu:'outs'},b:{type:txt,defaultValue:'3'}}},
{opcode:'flma',blockType:rep,text:'[a].flatMap[b]',hideFromPalette:vecs,arguments:{a:{type:txt},b:{type:txt,defaultValue:'ƒ'}}},
{opcode:'fore',blockType:com,text:'[a].forEach[ou][b]',hideFromPalette:vecs,arguments:{a:{type:txt},ou:{type:txt,menu:'outs2'},b:{type:txt,defaultValue:'3'}}},
{opcode:'Fil',blockType:rep,text:'[a].filter[ou][b]',hideFromPalette:vecs,arguments:{a:{type:txt},ou:{type:txt,menu:'Filt'},b:{type:txt,defaultValue:'3'}}},
{opcode:'reduc',blockType:rep,text:'[a].reduce[ou][b]',hideFromPalette:vecs,arguments:{a:{type:txt},ou:{type:txt,menu:'redu'},b:{type:txt,defaultValue:'0'}}},
{opcode:'reducR',blockType:rep,text:'[a].reduceRigth[ou][b]',hideFromPalette:vecs,arguments:{a:{type:txt},ou:{type:txt,menu:'redu'},b:{type:txt,defaultValue:'0'}}},
{opcode:'some',blockType:eva,text:'[a].some[ou][b]',hideFromPalette:vecs,arguments:{a:{type:txt},ou:{type:txt,menu:'Filt'},b:{type:txt,defaultValue:'3'}}},
{opcode:'every',blockType:eva,text:'[a].every[ou][b]',hideFromPalette:vecs,arguments:{a:{type:txt},ou:{type:txt,menu:'Filt'},b:{type:txt,defaultValue:'3'}}},
{opcode:'find',blockType:rep,text:'[a].find[ou][b]',hideFromPalette:vecs,arguments:{a:{type:txt},ou:{type:txt,menu:'Filt'},b:{type:txt,defaultValue:'3'}}},
{opcode:'findIndex',blockType:rep,text:'[a].findIndex[ou][b]',hideFromPalette:vecs,arguments:{a:{type:txt},ou:{type:txt,menu:'Filt'},b:{type:txt,defaultValue:'3'}}},
{opcode:'findlast',blockType:rep,text:'[a].findLast[ou][b]',hideFromPalette:vecs,arguments:{a:{type:txt},ou:{type:txt,menu:'Filt'},b:{type:txt,defaultValue:'3'}}},
{opcode:'findlastindex',blockType:rep,text:'[a].findLastIndex[ou][b]',hideFromPalette:vecs,arguments:{a:{type:txt},ou:{type:txt,menu:'Filt'},b:{type:txt,defaultValue:'3'}}},
{opcode:'co',blockType:rep,text:'[a].concat[b]',hideFromPalette:vecs,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'incl',blockType:eva,text:'[a].includes[b]',hideFromPalette:vecs,arguments:{a:{type:txt},b:{type:txt,defaultValue:'5'}}},
{opcode:'rev',blockType:rep,text:'[a].reverse',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'torev',blockType:rep,text:'[a].toReversed',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'join',blockType:rep,text:'[a].join[b]',hideFromPalette:vecs,arguments:{a:{type:txt},b:{type:txt,defaultValue:'-'}}},
{opcode:'sort',blockType:rep,text:'[a].sort',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'tosort',blockType:rep,text:'[a].toSorted',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'esarr',blockType:eva,text:'isArray[a]',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'uin1',blockType:rep,text:'new Uint8Array[a]',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'uin10',blockType:rep,text:'new Uint8ClampedArray[a]',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'uin2',blockType:rep,text:'new Uint16Array[a]',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'uin3',blockType:rep,text:'new Uint32Array[a]',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'uin4',blockType:rep,text:'new int8Array[a]',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'uin5',blockType:rep,text:'new int16Array[a]',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'uin6',blockType:rep,text:'new int32Array[a]',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'uin7',blockType:rep,text:'new Float16Array[a]',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'uin8',blockType:rep,text:'new Float32Array[a]',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'uin9',blockType:rep,text:'new Float64Array[a]',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'uin11',blockType:rep,text:'new BigInt64Array[a]',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{opcode:'uin12',blockType:rep,text:'new BigUint64Array[a]',hideFromPalette:vecs,arguments:{a:{type:txt}}},
{blockType:"label",text:"tuplas y accesores",hideFromPalette:tup},//--------------------------------------------------------------------------------------------------------------------------------
{opcode:'cu',blockType:rep,text:'[a]',hideFromPalette:tup,arguments:{a:{type:txt}}},
{opcode:'cu2',blockType:rep,text:'[a][b]',hideFromPalette:tup&&cc,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'cu3',blockType:rep,text:'[a][b][c]',hideFromPalette:tup,arguments:{a:{type:txt},b:{type:txt},c:{type:txt}}},
{opcode:'cu4',blockType:rep,text:'[a][b][c][d]',hideFromPalette:tup&&cuat,arguments:{a:{type:txt},b:{type:txt},c:{type:txt},d:{type:txt}}},
{opcode:'cu6',blockType:rep,text:'[a][b][c][d][e]',hideFromPalette:tup,arguments:{a:{type:txt},b:{type:txt},c:{type:txt},d:{type:txt},e:{type:txt}}},
{opcode:'cu7',blockType:rep,text:'[a][b][c][d][e][f]',hideFromPalette:tup,arguments:{a:{type:txt},b:{type:txt},c:{type:txt},d:{type:txt},e:{type:txt},f:{type:txt}}},
{opcode:'cu8',blockType:rep,text:'[a][b][c][d][e][f][g]',hideFromPalette:tup,arguments:{a:{type:txt},b:{type:txt},c:{type:txt},d:{type:txt},e:{type:txt},f:{type:txt},g:{type:txt}}},
{opcode:'cu5',blockType:rep,text:'[a][b][c][d][e][f][g][h]',hideFromPalette:tup&&oct,arguments:{a:{type:txt},b:{type:txt},c:{type:txt},d:{type:txt},e:{type:txt},f:{type:txt},g:{type:txt},h:{type:txt}}},
{opcode:'pt2',blockType:rep,text:['[a][','[b]][','[c]]'],hideFromPalette:tup,arguments:{a:{type:txt},b:{type:txt},c:{type:txt}}},
{opcode:'pt3',blockType:rep,text:['[a][','[b]][','[c]][','[d]]'],hideFromPalette:tup,arguments:{a:{type:txt},b:{type:txt},c:{type:txt},d:{type:txt}}},
{opcode:'pt4',blockType:rep,text:['[a][','[b]][','[c]][','[d]][','[e]]'],hideFromPalette:tup,arguments:{a:{type:txt},b:{type:txt},c:{type:txt},d:{type:txt},e:{type:txt}}},
{opcode:'rpt4',blockType:com,text:['[a][','[b]]=[c],[','[d]]=[e]'],hideFromPalette:tup,arguments:{a:{type:txt},b:{type:txt},c:{type:txt},d:{type:txt},e:{type:txt}}},
{opcode:'rpt5',blockType:com,text:['[a][','[b]]=[c],[','[d]]=[e],[','[f]]=[g]'],hideFromPalette:tup,arguments:{a:{type:txt},b:{type:txt},c:{type:txt},d:{type:txt},e:{type:txt},f:{type:txt},g:{type:txt}}},
{opcode:'rpt6',blockType:com,text:['[a][','[b]]=[c],[','[d]]=[e],[','[f]]=[g],[[h]',']=[i]'],hideFromPalette:tup,arguments:{a:{type:txt},b:{type:txt},c:{type:txt},d:{type:txt},e:{type:txt},f:{type:txt},g:{type:txt},h:{type:txt},i:{type:txt}}},
{opcode:'rpt18',blockType:com,text:['[a][','[b]][','[c]',']=[d]'],hideFromPalette:tup,arguments:{a:{type:txt},b:{type:txt},c:{type:txt},d:{type:txt}}},
{opcode:'rpt19',blockType:com,text:['[a][','[b]][','[c]','][','[d]',']=[e]'],hideFromPalette:tup,arguments:{a:{type:txt},b:{type:txt},c:{type:txt},d:{type:txt},e:{type:txt}}},
{opcode:'rpt20',blockType:com,text:['[a][','[b]][','[c]','][','[d]','][','[e]',']=[f]'],hideFromPalette:tup,arguments:{a:{type:txt},b:{type:txt},c:{type:txt},d:{type:txt},e:{type:txt},f:{type:txt}}},
{opcode:'rpt7',blockType:com,text:'〚...[a]〛=〚...[b]〛',hideFromPalette:true,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'rpt8',blockType:rep,text:['++[a][','[b]]'],hideFromPalette:tup,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'rpt9',blockType:rep,text:['--[a][','[b]]'],hideFromPalette:tup,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'rpt10',blockType:rep,text:['[a][','[b]]++'],hideFromPalette:tup,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'rpt11',blockType:rep,text:['[a][','[b]]--'],hideFromPalette:tup,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'rpt12',blockType:com,text:['++[a][','[b]]'],hideFromPalette:tup,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'rpt13',blockType:com,text:['--[a][','[b]]'],hideFromPalette:tup,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'rpt14',blockType:com,text:['[a][','[b]]++'],hideFromPalette:tup,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'rpt15',blockType:com,text:['[a][','[b]]--'],hideFromPalette:tup,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'rpt16',blockType:rep,text:'lista[a]',hideFromPalette:tup,arguments:{a:{type:txt,defaultValue:'lista_1'}}},
{opcode:'rpt17',blockType:com,text:'lista[a]=[b]',hideFromPalette:tup,arguments:{a:{type:txt,defaultValue:'lista_1'},b:{type:txt}}},
{blockType:"label",text:"Obj.vec o propiedad",hideFromPalette:prop},//--------------------------------------------------------------------------------------------------------------------------------
{opcode:'tagtp1m',blockType:com,text:'añadir[t]tp1 NR',hideFromPalette:prop,arguments:{t:{type:txt,defaultValue:'K'}}},
{opcode:'tagtp1mc',blockType:com,text:'añadir[t]tp1',hideFromPalette:prop,arguments:{t:{type:txt,defaultValue:'K'}}},
{opcode:'tagtp1',blockType:rep,text:'tp1',hideFromPalette:prop,disableMonitor:1},
{opcode:'tagtp1ig',blockType:com,text:'tp1=[t]',hideFromPalette:prop,arguments:{t:{type:txt}}},
{opcode:'tagtp1c',blockType:eva,text:'contiene?[t]tp1',hideFromPalette:prop,arguments:{t:{type:txt}}},
{opcode:'s1',blockType:rep,text:'ID',hideFromPalette:prop,disableMonitor:1},
{opcode:'s2',blockType:rep,text:'DRAWID',hideFromPalette:prop,disableMonitor:1},
{opcode:'s12',blockType:rep,text:'Referencia object',hideFromPalette:prop,disableMonitor:1},
{opcode:'Gv5',blockType:rep,text:'runtime Targets',hideFromPalette:prop,disableMonitor:1},
{opcode:'s3',blockType:rep,text:'Obj.filter(ID)[a].tp1',hideFromPalette:prop,arguments:{a:{type:txt}}},
{opcode:'s4',blockType:eva,text:'tocando Obj.tp1.includes[a]?',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'K'}}},
{opcode:'s9',blockType:eva,text:'tocando Obj.tp1.includes[a]?de lista[targets]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'K'},targets:{type:txt,defaultValue:'[DrawID,...]'}}},
{opcode:'s5',blockType:rep,text:'tp1 de toda cosa tocada',hideFromPalette:prop,disableMonitor:1},
{opcode:'s6',blockType:rep,text:'coordenadas',hideFromPalette:prop,disableMonitor:1},
{opcode:'s45',blockType:rep,text:'coordenadas de[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'referencia'}}},
{opcode:'s7',blockType:com,text:'Ir a[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'[]'}}},
{opcode:'s8',blockType:com,text:'mover[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'[]'}}},
{opcode:'s28',blockType:com,text:'apuntar a[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'[]'}}},
{blockType:"label",text:"Control de referencias",hideFromPalette:prop},//--------------------------------------------------------------------------------------------------------------------------------
{opcode:'s29',blockType:eva,text:'tocando [a]?',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'referencia'}}},
{opcode:'s30',blockType:rep,text:'tocando de lista[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'[referencia,...]'}}},
{opcode:'s10',blockType:com,text:'Ir multiples[b]a XY[a]',hideFromPalette:prop,arguments:{a:{type:txt},b:{type:txt,defaultValue:'[referencia,...]'}}},
{opcode:'s11',blockType:com,text:'mover multiples[b] XY[a]',hideFromPalette:prop,arguments:{a:{type:txt},b:{type:txt,defaultValue:'[referencia,...]'}}},
{opcode:'s16',blockType:com,text:'Ir a coord[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'referencia'}}},
{opcode:'s19',blockType:com,text:'[a]ir a coord[b]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'referencia'},b:{type:txt,defaultValue:'[]'}}},
{opcode:'s31',blockType:com,text:'[a]ir a[b]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'referencia'},b:{type:txt,defaultValue:'referencia'}}},
{opcode:'s13',blockType:rep,text:'distancia a[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'referencia'}}},
{opcode:'s14',blockType:rep,text:'distancia lista[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'[referencia,...]'}}},
{opcode:'s15',blockType:rep,text:'distancia entre[a][b]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'referencia'},b:{type:txt,defaultValue:'referencia'}}},
{opcode:'s17',blockType:rep,text:'punto medio[a][b]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'referencia'},b:{type:txt,defaultValue:'referencia'}}},
{opcode:'s18',blockType:rep,text:'punto medio[a]N ref',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'[referencia,...]'}}},
{opcode:'s20',blockType:com,text:'dar direccion[b]a[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'referencia'},b:{type:txt,defaultValue:'90'}}},
{opcode:'s21',blockType:com,text:'apuntar a[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'referencia'}}},
{opcode:'s22',blockType:com,text:'dar direccion de[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'referencia'}}},
{opcode:'s25',blockType:com,text:'dar direccion y posicion de[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'referencia'}}},
{opcode:'s48',blockType:com,text:'mi direccion y posicion a[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'referencia'}}},
{opcode:'s23',blockType:com,text:'[b]apuntar a[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'referencia'},b:{type:txt,defaultValue:'referencia'}}},
{opcode:'s24',blockType:com,text:'Eliminar[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'referencia'}}},
{opcode:'s38',blockType:com,text:'Eliminar lista[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'[referencia,...]'}}},
{opcode:'s26',blockType:com,text:'mostrar[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'referencia'}}},
{opcode:'s27',blockType:com,text:'esconder[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'referencia'}}},
{opcode:'s46',blockType:com,text:'mostrar lista[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'[referencia,...]'}}},
{opcode:'s47',blockType:com,text:'esconder lista[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'[referencia,...]'}}},
{opcode:'s32',blockType:com,text:'Detener[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'referencia'}}},
{opcode:'s33',blockType:com,text:'Pausar[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'referencia'}}},
{opcode:'s34',blockType:com,text:'Despausar[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'referencia'}}},
{opcode:'s35',blockType:com,text:'Detener lista[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'[referencia,...]'}}},
{opcode:'s36',blockType:com,text:'Pausar lista[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'[referencia,...]'}}},
{opcode:'s37',blockType:com,text:'Despausar lista[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'[referencia,...]'}}},
{opcode:'s39',blockType:com,text:'Pausar todo excepto[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'referencia'}}},
{opcode:'s40',blockType:com,text:'Pausar todo excepto lista[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'[referencia,...]'}}},
{opcode:'s41',blockType:com,text:'Detener todo excepto[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'referencia'}}},
{opcode:'s42',blockType:com,text:'Detener todo excepto lista[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'[referencia,...]'}}},
{opcode:'s43',blockType:com,text:'Despausar todo',hideFromPalette:prop},
{opcode:'s44',blockType:com,text:'Despausar todo excepto lista[a]',hideFromPalette:prop,arguments:{a:{type:txt,defaultValue:'[referencia,...]'}}},
{blockType:"label",text:"Global (Descontinuado)",hideFromPalette:glo},//--------------------------------------------------------------------------------------------------------------------------------
{opcode:'Gv1',blockType:com,text:'push[t]Gv',hideFromPalette:glo,arguments:{t:{type:txt,defaultValue:'L'}}},
{opcode:'Gv4',blockType:com,text:'concat[t]Gv',hideFromPalette:glo,arguments:{t:{type:txt,defaultValue:'L'}}},
{opcode:'Gv2',blockType:rep,text:'Gv',hideFromPalette:glo,disableMonitor:1},
{opcode:'Gv3',blockType:com,text:'Gv=[t]',hideFromPalette:glo,arguments:{t:{type:txt}}},
{blockType:"label",text:"Vector global almacenado (Descontinuado)",hideFromPalette:glo},//---------------------------------------------------------------------------------------------------------
{opcode:'Gv6',blockType:com,text:'push[t]VGP',hideFromPalette:glo,arguments:{t:{type:txt,defaultValue:'L'}}},
{opcode:'Gv8',blockType:rep,text:'VGP',hideFromPalette:glo,disableMonitor:1},
{opcode:'Gv9',blockType:com,text:'VGP=[t]',hideFromPalette:glo,arguments:{t:{type:txt}}},
{blockType:"label",text:"Complejos",hideFromPalette:cc},//--------------------------------------------------------------------------------------------------------------------------------
{opcode:'cc1',blockType:rep,text:'ℂ[a]+[b]',hideFromPalette:cc,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'cc2',blockType:rep,text:'ℂ[a]-[b]',hideFromPalette:cc,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'cc3',blockType:rep,text:'ℂ[a]*[b]',hideFromPalette:cc,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'cc27',blockType:rep,text:'ℂ[a]*[b]',hideFromPalette:cc,arguments:{a:{type:txt},b:{type:num}}},
{opcode:'cc31',blockType:rep,text:'ℂ[a]*[b]i',hideFromPalette:cc,arguments:{a:{type:txt},b:{type:num}}},
{opcode:'cc4',blockType:rep,text:'ℂ[a]/[b]',hideFromPalette:cc,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'cc6',blockType:rep,text:'ℂ conj[a]',hideFromPalette:cc,arguments:{a:{type:txt}}},
{opcode:'cc7',blockType:rep,text:'ℂ LN[a]',hideFromPalette:cc,arguments:{a:{type:txt}}},
{opcode:'cc8',blockType:rep,text:'ℂ e^[a]',hideFromPalette:cc,arguments:{a:{type:txt}}},
{opcode:'cc29',blockType:rep,text:'ℂ e^iθ[a]',hideFromPalette:cc,arguments:{a:{type:num}}},
{opcode:'cc9',blockType:rep,text:'ℂ arg[a]',hideFromPalette:cc,arguments:{a:{type:txt}}},
{opcode:'cc11',blockType:rep,text:'ℂ||[a]||',hideFromPalette:cc,arguments:{a:{type:txt}}},
{opcode:'cc19',blockType:rep,text:'ℂ Gamma[a]',hideFromPalette:cc,arguments:{a:{type:txt}}},
{opcode:'cc21',blockType:rep,text:'ℂ seno[a]',hideFromPalette:cc,arguments:{a:{type:txt}}},
{opcode:'cc22',blockType:rep,text:'ℂ coseno[a]',hideFromPalette:cc,arguments:{a:{type:txt}}},
{opcode:'cc23',blockType:rep,text:'ℂ tangente[a]',hideFromPalette:cc,arguments:{a:{type:txt}}},
{opcode:'cc24',blockType:rep,text:'ℂ arcsen[a]',hideFromPalette:cc,arguments:{a:{type:txt}}},
{opcode:'cc25',blockType:rep,text:'ℂ arccos[a]',hideFromPalette:cc,arguments:{a:{type:txt}}},
{opcode:'cc26',blockType:rep,text:'ℂ arctan[a]',hideFromPalette:cc,arguments:{a:{type:txt}}},
{opcode:'cc10',blockType:eva,text:'¿[a]es ℂ?',hideFromPalette:cc,arguments:{a:{type:txt}}},
{opcode:'cc12',blockType:com,text:'ℂ[a]+[b]_salida[c]',hideFromPalette:cc,arguments:{a:{type:txt},b:{type:txt},c:{type:txt}}},
{opcode:'cc13',blockType:com,text:'ℂ[a]-[b]_salida[c]',hideFromPalette:cc,arguments:{a:{type:txt},b:{type:txt},c:{type:txt}}},
{opcode:'cc14',blockType:com,text:'ℂ[a]*[b]_salida[c]',hideFromPalette:cc,arguments:{a:{type:txt},b:{type:txt},c:{type:txt}}},
{opcode:'cc28',blockType:com,text:'ℂ[a]*[b]_salida[c]',hideFromPalette:cc,arguments:{a:{type:txt},b:{type:num},c:{type:txt}}},
{opcode:'cc32',blockType:com,text:'ℂ[a]*[b]i_salida[c]',hideFromPalette:cc,arguments:{a:{type:txt},b:{type:num},c:{type:txt}}},
{opcode:'cc15',blockType:com,text:'ℂ[a]/[b]_salida[c]',hideFromPalette:cc,arguments:{a:{type:txt},b:{type:txt},c:{type:txt}}},
{opcode:'cc16',blockType:com,text:'ℂ conj[a]_salida[c]',hideFromPalette:cc,arguments:{a:{type:txt},c:{type:txt}}},
{opcode:'cc17',blockType:com,text:'ℂ LN[a]_salida[c]',hideFromPalette:cc,arguments:{a:{type:txt},c:{type:txt}}},
{opcode:'cc18',blockType:com,text:'ℂ e^[a]_salida[c]',hideFromPalette:cc,arguments:{a:{type:txt},c:{type:txt}}},
{opcode:'cc30',blockType:com,text:'ℂ e^iθ[a]_salida[c]',hideFromPalette:cc,arguments:{a:{type:txt},c:{type:num}}},
{opcode:'cc20',blockType:com,text:'ℂ Gamma[a]_salida[c]',hideFromPalette:cc,arguments:{a:{type:txt},c:{type:txt}}},
{blockType:"label",text:"Cuaterniones",hideFromPalette:cuat},//--------------------------------------------------------------------------------------------------------------------------------
{opcode:'cua1',blockType:rep,text:'ℍ[a]+[b]',hideFromPalette:cuat,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'cua2',blockType:rep,text:'ℍ[a]-[b]',hideFromPalette:cuat,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'cua3',blockType:rep,text:'ℍ[v1]*[v2]',hideFromPalette:cuat,arguments:{v1:{type:txt},v2:{type:txt}}},
{opcode:'cua23',blockType:rep,text:'ℍ[v1]*[e]',hideFromPalette:cuat,arguments:{v1:{type:txt},e:{type:num}}},
{opcode:'cua4',blockType:rep,text:'ℍ[v1]/[v2]',hideFromPalette:cuat,arguments:{v1:{type:txt},v2:{type:txt}}},
{opcode:'cua6',blockType:rep,text:'ℍ conj[a]',hideFromPalette:cuat,arguments:{a:{type:txt}}},
{opcode:'cua7',blockType:rep,text:'ℍ LN[V]',hideFromPalette:cuat,arguments:{V:{type:txt}}},
{opcode:'cua8',blockType:rep,text:'ℍ e^[V]',hideFromPalette:cuat,arguments:{V:{type:txt}}},
{opcode:'cua10',blockType:rep,text:'ℍ||[V]||',hideFromPalette:cuat,arguments:{V:{type:txt}}},
{opcode:'cua18',blockType:rep,text:'ℍ Distg[a][b]',hideFromPalette:cuat,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'cua25',blockType:rep,text:'ℍ θ[a]',hideFromPalette:cuat,arguments:{a:{type:txt}}},
{opcode:'cua19',blockType:rep,text:'rotar R3[a]con ℍu[b]',hideFromPalette:cuat,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'cua20',blockType:rep,text:'rotar varios R3[a]con ℍu[b]',hideFromPalette:cuat,arguments:{a:{type:txt,defaultValue:'[...]'},b:{type:txt}}},
{opcode:'cua9',blockType:eva,text:'¿[a]es ℍ?',hideFromPalette:cuat,arguments:{a:{type:txt}}},
{opcode:'cua11',blockType:com,text:'ℍ[a]+[b]_salida[c]',hideFromPalette:cuat,arguments:{a:{type:txt},b:{type:txt},c:{type:txt}}},
{opcode:'cua12',blockType:com,text:'ℍ[a]-[b]_salida[c]',hideFromPalette:cuat,arguments:{a:{type:txt},b:{type:txt},c:{type:txt}}},
{opcode:'cua13',blockType:com,text:'ℍ[v1]*[v2]_salida[c]',hideFromPalette:cuat,arguments:{v1:{type:txt},v2:{type:txt},c:{type:txt}}},
{opcode:'cua24',blockType:com,text:'ℍ[v1]*[e]_salida[c]',hideFromPalette:cuat,arguments:{v1:{type:txt},e:{type:num},c:{type:txt}}},
{opcode:'cua14',blockType:com,text:'ℍ[v1]/[v2]_salida[c]',hideFromPalette:cuat,arguments:{v1:{type:txt},v2:{type:txt},c:{type:txt}}},
{opcode:'cua15',blockType:com,text:'ℍ conj[a]_salida[c]',hideFromPalette:cuat,arguments:{a:{type:txt},c:{type:txt}}},
{opcode:'cua16',blockType:com,text:'ℍ LN[V]_salida[k]',hideFromPalette:cuat,arguments:{V:{type:txt},k:{type:txt}}},
{opcode:'cua17',blockType:com,text:'ℍ e^[V]_salida[c]',hideFromPalette:cuat,arguments:{V:{type:txt},c:{type:txt}}},
{opcode:'cua21',blockType:com,text:'rotar R3[a]con ℍu[b]_salida[c]',hideFromPalette:cuat,arguments:{a:{type:txt},b:{type:txt},c:{type:txt}}},
{opcode:'cua22',blockType:com,text:'rotar varios R3[a]con ℍu[b]_salida[c]',hideFromPalette:cuat,arguments:{a:{type:txt},b:{type:txt,defaultValue:'[...]'},c:{type:txt}}},
{blockType:"label",text:"Octoniones",hideFromPalette:oct},//--------------------------------------------------------------------------------------------------------------------------------
{opcode:'octa1',blockType:rep,text:'𝕆[a]+[b]',hideFromPalette:oct,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'octa2',blockType:rep,text:'𝕆[a]-[b]',hideFromPalette:oct,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'octa3',blockType:rep,text:'𝕆[v1]*[v2]',hideFromPalette:oct,arguments:{v1:{type:txt},v2:{type:txt}}},
{opcode:'octa18',blockType:rep,text:'𝕆[v1]*[e]',hideFromPalette:oct,arguments:{v1:{type:txt},e:{type:num}}},
{opcode:'octa4',blockType:rep,text:'𝕆[v1]/[v2]',hideFromPalette:oct,arguments:{v1:{type:txt},v2:{type:txt}}},
{opcode:'octa6',blockType:rep,text:'𝕆 conj[a]',hideFromPalette:oct,arguments:{a:{type:txt}}},
{opcode:'octa10',blockType:rep,text:'𝕆 LN[V]',hideFromPalette:oct,arguments:{V:{type:txt}}},
{opcode:'octa8',blockType:rep,text:'𝕆 e^[v]',hideFromPalette:oct,arguments:{v:{type:txt}}},
{opcode:'octa9',blockType:rep,text:'𝕆||[v]||',hideFromPalette:oct,arguments:{v:{type:txt}}},
{opcode:'octa20',blockType:rep,text:'𝕆 θ[v]',hideFromPalette:oct,arguments:{v:{type:txt}}},
{opcode:'octa7',blockType:eva,text:'¿[a]es 𝕆?',hideFromPalette: oct,arguments:{a:{type:txt}}},
{opcode:'octa11',blockType:com,text:'𝕆[a]+[b]_salida[c]',hideFromPalette:oct,arguments:{a:{type:txt},b:{type:txt},c:{type:txt}}},
{opcode:'octa12',blockType:com,text:'𝕆[a]-[b]_salida[c]',hideFromPalette:oct,arguments:{a:{type:txt},b:{type:txt},c:{type:txt}}},
{opcode:'octa13',blockType:com,text:'𝕆[v1]*[v2]_salida[c]',hideFromPalette:oct,arguments:{v1:{type:txt},v2:{type:txt},c:{type:txt}}},
{opcode:'octa19',blockType:com,text:'𝕆[v1]*[e]_salida[c]',hideFromPalette:oct,arguments:{v1:{type:txt},e:{type:num},c:{type:txt}}},
{opcode:'octa14',blockType:com,text:'𝕆[v1]/[v2]_salida[c]',hideFromPalette:oct,arguments:{v1:{type:txt},v2:{type:txt},c:{type:txt}}},
{opcode:'octa15',blockType:com,text:'𝕆 conj[a]_salida[c]',hideFromPalette:oct,arguments:{a:{type:txt},c:{type:txt}}},
{opcode:'octa16',blockType:com,text:'𝕆 LN[V]_salida[c]',hideFromPalette:oct,arguments:{V:{type:txt},c:{type:txt}}},
{opcode:'octa17',blockType:com,text:'𝕆 e^[v]_salida[k]',hideFromPalette:oct,arguments:{v:{type:txt},k:{type:txt}}},
{blockType:"label",text:"Sedeniones",hideFromPalette:sed},//--------------------------------------------------------------------------------------------------------------------------------
{opcode:'sed1',blockType:rep,text:'𝕊[v]+[w]',hideFromPalette:sed,arguments:{v:{type:txt},w:{type:txt}}},
{opcode:'sed2',blockType:rep,text:'𝕊[v]-[w]',hideFromPalette:sed,arguments:{v:{type:txt},w:{type:txt}}},
{opcode:'sed5',blockType:rep,text:'𝕊[v]*[k]',hideFromPalette:sed,arguments:{v:{type:txt},k:{type:txt}}},
{opcode:'sed3',blockType:rep,text:'𝕊 conj[v]',hideFromPalette:sed,arguments:{v:{type:txt}}},
{opcode:'sed4',blockType:eva,text:'¿[a]es 𝕊?',hideFromPalette:sed,arguments:{a:{type:txt}}},
{opcode:'sed6',blockType:com,text:'𝕊[v]+[w]_salida[c]',hideFromPalette:sed,arguments:{v:{type:txt},w:{type:txt},c:{type:txt}}},
{opcode:'sed7',blockType:com,text:'𝕊[v]-[w]_salida[c]',hideFromPalette:sed,arguments:{v:{type:txt},w:{type:txt},c:{type:txt}}},
{opcode:'sed8',blockType:com,text:'𝕊[v]*[k]_salida[c]',hideFromPalette:sed,arguments:{v:{type:txt},k:{type:txt},c:{type:txt}}},
{opcode:'sed9',blockType:com,text:'𝕊 conj[v]_salida[c]',hideFromPalette:sed,arguments:{v:{type:txt},c:{type:txt}}},
{blockType:"label",text:"Deteccion Geometrica",hideFromPalette:geo},//--------------------------------------------------------------------------------------------------------------------------------
{opcode:'ppoli',blockType:rep,text:'¿punto[P]en[polygon]poligono?',hideFromPalette:geo,arguments:{P:{type:txt},polygon:{type:txt,defaultValue:'[[x,y],[x,y],...]'}}},
{opcode:'geo0',blockType:eva,text:'¿punto[a]en(x,y,r[b]circulo)?',hideFromPalette:geo,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'geo1',blockType:eva,text:'¿punto[a]en(x,y,an,al[b]rectangulo)?',hideFromPalette:geo,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'geo4',blockType:eva,text:'¿punto[a]en(x,y,l[b]cuadrado)?',hideFromPalette:geo,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'geo2',blockType:eva,text:'¿punto[a]en(x,y,z,r[b]esfera)?',hideFromPalette:geo,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'geo3',blockType:eva,text:'¿punto[a]en(x,y,z,an,al,pr[b]ortoedro)?',hideFromPalette:geo,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'geo5',blockType:eva,text:'¿punto[a]en(x,y,z,l[b]cubo)?',hideFromPalette:geo,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'geo6',blockType:rep,text:'punto[a]normal contra(x,y[b]circulo)',hideFromPalette:geo,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'geo7',blockType:rep,text:'punto[as]normal contra(x,y,an,al[bs]rectangulo)?',hideFromPalette:geo,arguments:{as:{type:txt},bs:{type:txt}}},
{opcode:'geo8',blockType:rep,text:'punto[a]normal contra(x,y,l[b]cuadrado)?',hideFromPalette:geo,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'geo9',blockType:eva,text:'¿circulo[a]en[b]circulo (x,y,r)?',hideFromPalette:geo,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'geo10',blockType:eva,text:'¿rectangulo[cu]en[du]rectangulo (x,y,an,al)?',hideFromPalette:geo,arguments:{cu:{type:txt},du:{type:txt}}},
{opcode:'geo11',blockType:eva,text:'¿cuadrado[cu]en[du]cuadrado (x,y,l)?',hideFromPalette:geo,arguments:{cu:{type:txt},du:{type:txt}}},
{opcode:'geo14',blockType:eva,text:'¿cuadrado[cu]en[du]rectangulo?',hideFromPalette:geo,arguments:{cu:{type:txt},du:{type:txt}}},
{opcode:'geo12',blockType:eva,text:'¿circulo[a]en[b]rectangulo?',hideFromPalette:geo,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'geo13',blockType:eva,text:'¿circulo[a]en[b]cuadrado?',hideFromPalette:geo,arguments:{a:{type:txt},b:{type:txt}}},
{opcode:'geo15',blockType:rep,text:'punto[a]en lista[b]de[c]',hideFromPalette:geo,arguments:{a:{type:txt},b:{type:txt},c:{type:txt,menu:'figs'}}},
{opcode:'geo16',blockType:rep,text:'circulo[a]en lista[b]de[c]',hideFromPalette:geo,arguments:{a:{type:txt},b:{type:txt},c:{type:txt,menu:'figs'}}},
{opcode:'geo17',blockType:rep,text:'cuadrado[a]en lista[b]de[c]',hideFromPalette:geo,arguments:{a:{type:txt},b:{type:txt},c:{type:txt,menu:'figs'}}},
{opcode:'geo18',blockType:rep,text:'rectangulo[a]en lista[b]de[c]',hideFromPalette:geo,arguments:{a:{type:txt},b:{type:txt},c:{type:txt,menu:'figs'}}},
{opcode:'geo19',blockType:rep,text:'interseccion recta([a][b])recta([c][d])',hideFromPalette:geo,arguments:{a:{type:txt},b:{type:txt},c:{type:txt},d:{type:txt}}},
{opcode:'geo20',blockType:rep,text:'interseccion SegRect([a][b])SegRect([c][d])',hideFromPalette:geo,arguments:{a:{type:txt},b:{type:txt},c:{type:txt},d:{type:txt}}},
{blockType:"label",text:"para exps",hideFromPalette:!Array.from(vm.extensionManager._loadedExtensions.keys()).includes('exps')},//--------------------------------------------------------------------------------------------------------------------------------
{opcode:'tvectorr',blockType:rep,text:'vectorr',hideFromPalette:!Array.from(vm.extensionManager._loadedExtensions.keys()).includes('exps'),disableMonitor:1},

],menus:{
outs:{acceptReporters:0,items:['+','-','*','/','**','%','LogB','sen','cos','tan','sign','abs','rampa','lim+','lim-','int','arcsen','arccos','arctan','e^','Ln','Log10','Log2','|','&','^','~','<<','>>','>>>','tofixed','[x]','ƒ->','parse','stringify','senh','cosh','tanh','asenh','acosh','atanh','min','max','fround','f16round','round','trunc']},
outs2:{acceptReporters:0,items:['+','-','*','/','**','%','LogB','sen','cos','tan','sign','abs','rampa','lim+','lim-','int','arcsen','arccos','arctan','e^','Ln','Log10','Log2','|','&','^','~','<<','>>','>>>','tofixed','ƒ->','senh','cosh','tanh','asenh','acosh','atanh']},
Filt:{acceptReporters:0,items:['==','===','<','>','>=','<=','!=','includes','!includes','Reflect.has','!Reflect.has','typeof','!isNaN','isNaN','[x]','ƒ->','instanceof']},
Asig:{acceptReporters:1,items:['=','+=','-=','/=','*=','**=','<<=','??=','%=','>>=','>>>=','|=','&=','^=','||=','&&=']},
figs:{acceptReporters:0,items:['circulos','cuadrados','rectangulos']},
redu:{acceptReporters:1,items:['+','-','*','/','**','|','&','^','max','min']}}
};}
sed1({v,w}){return [v[0]+w[0],v[1]+w[1],v[2]+w[2],v[3]+w[3],v[4]+w[4],v[5]+w[5],v[6]+w[6],v[7]+w[7],v[8]+w[8],v[9]+w[9],v[10]+w[10],v[11]+w[11],v[12]+w[12],v[13]+w[13],v[14]+w[14],v[15]+w[15]]}
sed2({v,w}){return [v[0]-w[0],v[1]-w[1],v[2]-w[2],v[3]-w[3],v[4]-w[4],v[5]-w[5],v[6]-w[6],v[7]-w[7],v[8]-w[8],v[9]-w[9],v[10]-w[10],v[11]-w[11],v[12]-w[12],v[13]-w[13],v[14]-w[14],v[15]-w[15]]}
sed3({v}){return [v[0],-v[1],-v[2],-v[3],-v[4],-v[5],-v[6],-v[7],-v[8],-v[9],-v[10],-v[11],-v[12],-v[13],-v[14],-v[15]]}
sed4({a}){return (a.every((r)=>!isNaN(Number(r)))&&a.length==16)}
sed5({v,k}){return [
(v[0]*k[0])-(v[1]*k[1])-(v[2]*k[2])-(v[3]*k[3])-(v[4]*k[4])-(v[5]*k[5])-(v[6]*k[6])-(v[7]*k[7])-(v[8]*k[8])-(v[9]*k[9])-(v[10]*k[10])-(v[11]*k[11])-(v[12]*k[12])-(v[13]*k[13])-(v[14]*k[14])-(v[15]*k[15])
,(v[0]*k[1])+(v[1]*k[0])+(v[2]*k[3])-(v[3]*k[2])+(v[4]*k[5])-(v[5]*k[4])-(v[6]*k[7])+(v[7]*k[6])+(v[8]*k[9])-(v[9]*k[8])-(v[10]*k[11])+(v[11]*k[10])-(v[12]*k[13])+(v[13]*k[12])+(v[14]*k[15])-(v[15]*k[14])
,(v[0]*k[2])-(v[1]*k[3])+(v[2]*k[0])+(v[3]*k[1])+(v[4]*k[6])+(v[5]*k[7])-(v[6]*k[4])-(v[7]*k[5])+(v[8]*k[10])+(v[9]*k[11])-(v[10]*k[8])-(v[11]*k[9])-(v[12]*k[14])-(v[13]*k[15])+(v[14]*k[12])+(v[15]*k[13])
,(v[0]*k[3])+(v[1]*k[2])-(v[2]*k[1])+(v[3]*k[0])+(v[4]*k[7])-(v[5]*k[6])+(v[6]*k[5])-(v[7]*k[4])+(v[8]*k[11])-(v[9]*k[10])+(v[10]*k[9])-(v[11]*k[8])-(v[12]*k[15])+(v[13]*k[14])-(v[14]*k[13])+(v[15]*k[12])
,(v[0]*k[4])-(v[1]*k[5])-(v[2]*k[6])-(v[3]*k[7])+(v[4]*k[0])+(v[5]*k[1])+(v[6]*k[2])+(v[7]*k[3])+(v[8]*k[12])+(v[9]*k[13])+(v[10]*k[14])+(v[11]*k[15])-(v[12]*k[8])-(v[13]*k[9])-(v[14]*k[10])-(v[15]*k[11])
,(v[0]*k[5])+(v[1]*k[4])-(v[2]*k[7])+(v[3]*k[6])-(v[4]*k[1])+(v[5]*k[0])-(v[6]*k[3])+(v[7]*k[2])+(v[8]*k[13])-(v[9]*k[12])+(v[10]*k[15])-(v[11]*k[14])+(v[12]*k[9])-(v[13]*k[8])+(v[14]*k[11])-(v[15]*k[10])
,(v[0]*k[6])+(v[1]*k[7])+(v[2]*k[4])-(v[3]*k[5])-(v[4]*k[2])+(v[5]*k[3])+(v[6]*k[0])-(v[7]*k[1])+(v[8]*k[14])-(v[9]*k[15])-(v[10]*k[12])+(v[11]*k[13])+(v[12]*k[10])-(v[13]*k[11])-(v[14]*k[8])+(v[15]*k[9])
,(v[0]*k[7])-(v[1]*k[6])+(v[2]*k[5])+(v[3]*k[4])-(v[4]*k[3])-(v[5]*k[2])+(v[6]*k[1])+(v[7]*k[0])+(v[8]*k[15])+(v[9]*k[14])-(v[10]*k[13])-(v[11]*k[12])+(v[12]*k[11])+(v[13]*k[10])-(v[14]*k[9])-(v[15]*k[8])
,(v[0]*k[8])-(v[1]*k[9])-(v[2]*k[10])-(v[3]*k[11])-(v[4]*k[12])-(v[5]*k[13])-(v[6]*k[14])-(v[7]*k[15])+(v[8]*k[0])+(v[9]*k[1])+(v[10]*k[2])+(v[11]*k[3])+(v[12]*k[4])+(v[13]*k[5])+(v[14]*k[6])+(v[15]*k[7])
,(v[0]*k[9])+(v[1]*k[8])-(v[2]*k[11])+(v[3]*k[10])-(v[4]*k[13])+(v[5]*k[12])+(v[6]*k[15])-(v[7]*k[14])-(v[8]*k[1])+(v[9]*k[0])-(v[10]*k[3])+(v[11]*k[2])-(v[12]*k[5])+(v[13]*k[4])+(v[14]*k[7])-(v[15]*k[6])
,(v[0]*k[10])+(v[1]*k[11])+(v[2]*k[8])-(v[3]*k[9])-(v[4]*k[14])-(v[5]*k[15])+(v[6]*k[12])+(v[7]*k[13])-(v[8]*k[2])+(v[9]*k[3])+(v[10]*k[0])-(v[11]*k[1])-(v[12]*k[6])-(v[13]*k[7])+(v[14]*k[4])+(v[15]*k[5])
,(v[0]*k[11])-(v[1]*k[10])+(v[2]*k[9])+(v[3]*k[8])-(v[4]*k[15])+(v[5]*k[14])-(v[6]*k[13])+(v[7]*k[12])-(v[8]*k[3])-(v[9]*k[2])+(v[10]*k[1])+(v[11]*k[0])-(v[12]*k[7])+(v[13]*k[6])-(v[14]*k[5])+(v[15]*k[4])
,(v[0]*k[12])+(v[1]*k[13])+(v[2]*k[14])+(v[3]*k[15])+(v[4]*k[8])-(v[5]*k[9])-(v[6]*k[10])-(v[7]*k[11])-(v[8]*k[4])+(v[9]*k[5])+(v[10]*k[6])+(v[11]*k[7])+(v[12]*k[0])-(v[13]*k[1])-(v[14]*k[2])-(v[15]*k[3])
,(v[0]*k[13])-(v[1]*k[12])+(v[2]*k[15])-(v[3]*k[14])+(v[4]*k[9])+(v[5]*k[8])+(v[6]*k[11])-(v[7]*k[10])-(v[8]*k[5])-(v[9]*k[4])+(v[10]*k[7])-(v[11]*k[6])+(v[12]*k[1])+(v[13]*k[0])+(v[14]*k[3])-(v[15]*k[2])
,(v[0]*k[14])-(v[1]*k[15])-(v[2]*k[12])+(v[3]*k[13])+(v[4]*k[10])-(v[5]*k[11])+(v[6]*k[8])+(v[7]*k[9])-(v[8]*k[6])-(v[9]*k[7])-(v[10]*k[4])+(v[11]*k[5])+(v[12]*k[2])-(v[13]*k[3])+(v[14]*k[0])+(v[15]*k[1])
,(v[0]*k[15])+(v[1]*k[14])-(v[2]*k[13])-(v[3]*k[12])+(v[4]*k[11])+(v[5]*k[10])-(v[6]*k[9])+(v[7]*k[8])-(v[8]*k[7])+(v[9]*k[6])-(v[10]*k[5])-(v[11]*k[4])+(v[12]*k[3])+(v[13]*k[2])-(v[14]*k[1])+(v[15]*k[0])
]}
sed6({v,w,c}){c[0]=v[0]+w[0],c[1]=v[1]+w[1],c[2]=v[2]+w[2],c[3]=v[3]+w[3],c[4]=v[4]+w[4],c[5]=v[5]+w[5],c[6]=v[6]+w[6],c[7]=v[7]+w[7],c[8]=v[8]+w[8],c[9]=v[9]+w[9],c[10]=v[10]+w[10],c[11]=v[11]+w[11],c[12]=v[12]+w[12],c[13]=v[13]+w[13],c[14]=v[14]+w[14],c[15]=v[15]+w[15]}
sed7({v,w,c}){c[0]=v[0]-w[0],c[1]=v[1]-w[1],c[2]=v[2]-w[2],c[3]=v[3]-w[3],c[4]=v[4]-w[4],c[5]=v[5]-w[5],c[6]=v[6]-w[6],c[7]=v[7]-w[7],c[8]=v[8]-w[8],c[9]=v[9]-w[9],c[10]=v[10]-w[10],c[11]=v[11]-w[11],c[12]=v[12]-w[12],c[13]=v[13]-w[13],c[14]=v[14]-w[14],c[15]=v[15]-w[15]}
sed9({v,c}){c[0]=v[0],c[1]=-v[1],c[2]=-v[2],c[3]=-v[3],c[4]=-v[4],c[5]=-v[5],c[6]=-v[6],c[7]=-v[7],c[8]=-v[8],c[9]=-v[9],c[10]=-v[10],c[11]=-v[11],c[12]=-v[12],c[13]=-v[13],c[14]=-v[14],c[15]=-v[15]}
sed8({v,k,c}){
c[0]=(v[0]*k[0])-(v[1]*k[1])-(v[2]*k[2])-(v[3]*k[3])-(v[4]*k[4])-(v[5]*k[5])-(v[6]*k[6])-(v[7]*k[7])-(v[8]*k[8])-(v[9]*k[9])-(v[10]*k[10])-(v[11]*k[11])-(v[12]*k[12])-(v[13]*k[13])-(v[14]*k[14])-(v[15]*k[15])
,c[1]=(v[0]*k[1])+(v[1]*k[0])+(v[2]*k[3])-(v[3]*k[2])+(v[4]*k[5])-(v[5]*k[4])-(v[6]*k[7])+(v[7]*k[6])+(v[8]*k[9])-(v[9]*k[8])-(v[10]*k[11])+(v[11]*k[10])-(v[12]*k[13])+(v[13]*k[12])+(v[14]*k[15])-(v[15]*k[14])
,c[2]=(v[0]*k[2])-(v[1]*k[3])+(v[2]*k[0])+(v[3]*k[1])+(v[4]*k[6])+(v[5]*k[7])-(v[6]*k[4])-(v[7]*k[5])+(v[8]*k[10])+(v[9]*k[11])-(v[10]*k[8])-(v[11]*k[9])-(v[12]*k[14])-(v[13]*k[15])+(v[14]*k[12])+(v[15]*k[13])
,c[3]=(v[0]*k[3])+(v[1]*k[2])-(v[2]*k[1])+(v[3]*k[0])+(v[4]*k[7])-(v[5]*k[6])+(v[6]*k[5])-(v[7]*k[4])+(v[8]*k[11])-(v[9]*k[10])+(v[10]*k[9])-(v[11]*k[8])-(v[12]*k[15])+(v[13]*k[14])-(v[14]*k[13])+(v[15]*k[12])
,c[4]=(v[0]*k[4])-(v[1]*k[5])-(v[2]*k[6])-(v[3]*k[7])+(v[4]*k[0])+(v[5]*k[1])+(v[6]*k[2])+(v[7]*k[3])+(v[8]*k[12])+(v[9]*k[13])+(v[10]*k[14])+(v[11]*k[15])-(v[12]*k[8])-(v[13]*k[9])-(v[14]*k[10])-(v[15]*k[11])
,c[5]=(v[0]*k[5])+(v[1]*k[4])-(v[2]*k[7])+(v[3]*k[6])-(v[4]*k[1])+(v[5]*k[0])-(v[6]*k[3])+(v[7]*k[2])+(v[8]*k[13])-(v[9]*k[12])+(v[10]*k[15])-(v[11]*k[14])+(v[12]*k[9])-(v[13]*k[8])+(v[14]*k[11])-(v[15]*k[10])
,c[6]=(v[0]*k[6])+(v[1]*k[7])+(v[2]*k[4])-(v[3]*k[5])-(v[4]*k[2])+(v[5]*k[3])+(v[6]*k[0])-(v[7]*k[1])+(v[8]*k[14])-(v[9]*k[15])-(v[10]*k[12])+(v[11]*k[13])+(v[12]*k[10])-(v[13]*k[11])-(v[14]*k[8])+(v[15]*k[9])
,c[7]=(v[0]*k[7])-(v[1]*k[6])+(v[2]*k[5])+(v[3]*k[4])-(v[4]*k[3])-(v[5]*k[2])+(v[6]*k[1])+(v[7]*k[0])+(v[8]*k[15])+(v[9]*k[14])-(v[10]*k[13])-(v[11]*k[12])+(v[12]*k[11])+(v[13]*k[10])-(v[14]*k[9])-(v[15]*k[8])
,c[8]=(v[0]*k[8])-(v[1]*k[9])-(v[2]*k[10])-(v[3]*k[11])-(v[4]*k[12])-(v[5]*k[13])-(v[6]*k[14])-(v[7]*k[15])+(v[8]*k[0])+(v[9]*k[1])+(v[10]*k[2])+(v[11]*k[3])+(v[12]*k[4])+(v[13]*k[5])+(v[14]*k[6])+(v[15]*k[7])
,c[9]=(v[0]*k[9])+(v[1]*k[8])-(v[2]*k[11])+(v[3]*k[10])-(v[4]*k[13])+(v[5]*k[12])+(v[6]*k[15])-(v[7]*k[14])-(v[8]*k[1])+(v[9]*k[0])-(v[10]*k[3])+(v[11]*k[2])-(v[12]*k[5])+(v[13]*k[4])+(v[14]*k[7])-(v[15]*k[6])
,c[10]=(v[0]*k[10])+(v[1]*k[11])+(v[2]*k[8])-(v[3]*k[9])-(v[4]*k[14])-(v[5]*k[15])+(v[6]*k[12])+(v[7]*k[13])-(v[8]*k[2])+(v[9]*k[3])+(v[10]*k[0])-(v[11]*k[1])-(v[12]*k[6])-(v[13]*k[7])+(v[14]*k[4])+(v[15]*k[5])
,c[11]=(v[0]*k[11])-(v[1]*k[10])+(v[2]*k[9])+(v[3]*k[8])-(v[4]*k[15])+(v[5]*k[14])-(v[6]*k[13])+(v[7]*k[12])-(v[8]*k[3])-(v[9]*k[2])+(v[10]*k[1])+(v[11]*k[0])-(v[12]*k[7])+(v[13]*k[6])-(v[14]*k[5])+(v[15]*k[4])
,c[12]=(v[0]*k[12])+(v[1]*k[13])+(v[2]*k[14])+(v[3]*k[15])+(v[4]*k[8])-(v[5]*k[9])-(v[6]*k[10])-(v[7]*k[11])-(v[8]*k[4])+(v[9]*k[5])+(v[10]*k[6])+(v[11]*k[7])+(v[12]*k[0])-(v[13]*k[1])-(v[14]*k[2])-(v[15]*k[3])
,c[13]=(v[0]*k[13])-(v[1]*k[12])+(v[2]*k[15])-(v[3]*k[14])+(v[4]*k[9])+(v[5]*k[8])+(v[6]*k[11])-(v[7]*k[10])-(v[8]*k[5])-(v[9]*k[4])+(v[10]*k[7])-(v[11]*k[6])+(v[12]*k[1])+(v[13]*k[0])+(v[14]*k[3])-(v[15]*k[2])
,c[14]=(v[0]*k[14])-(v[1]*k[15])-(v[2]*k[12])+(v[3]*k[13])+(v[4]*k[10])-(v[5]*k[11])+(v[6]*k[8])+(v[7]*k[9])-(v[8]*k[6])-(v[9]*k[7])-(v[10]*k[4])+(v[11]*k[5])+(v[12]*k[2])-(v[13]*k[3])+(v[14]*k[0])+(v[15]*k[1])
,c[15]=(v[0]*k[15])+(v[1]*k[14])-(v[2]*k[13])-(v[3]*k[12])+(v[4]*k[11])+(v[5]*k[10])-(v[6]*k[9])+(v[7]*k[8])-(v[8]*k[7])+(v[9]*k[6])-(v[10]*k[5])-(v[11]*k[4])+(v[12]*k[3])+(v[13]*k[2])-(v[14]*k[1])+(v[15]*k[0])}
//--------------------------------------------------------------------------------------------------------------------------------------octaniones
octa1({a,b}){return [a[0]+b[0],a[1]+b[1],a[2]+b[2],a[3]+b[3],a[4]+b[4],a[5]+b[5],a[6]+b[6],a[7]+b[7]]}
octa2({a,b}){return [a[0]-b[0],a[1]-b[1],a[2]-b[2],a[3]-b[3],a[4]-b[4],a[5]-b[5],a[6]-b[6],a[7]-b[7]]}
octa3({v1,v2}){return [
(v1[0]*v2[0])-(v1[1]*v2[1])-(v1[2]*v2[2])-(v1[3]*v2[3])-(v1[4]*v2[4])-(v1[5]*v2[5])-(v1[6]*v2[6])-(v1[7]*v2[7]),
(v1[0]*v2[1])+(v1[1]*v2[0])-(v1[2]*v2[3])+(v1[3]*v2[2])-(v1[4]*v2[5])+(v1[5]*v2[4])+(v1[6]*v2[7])-(v1[7]*v2[6]),
(v1[0]*v2[2])+(v1[1]*v2[3])+(v1[2]*v2[0])-(v1[3]*v2[1])-(v1[4]*v2[6])-(v1[5]*v2[7])+(v1[6]*v2[4])+(v1[7]*v2[5]),
(v1[0]*v2[3])-(v1[1]*v2[2])+(v1[2]*v2[1])+(v1[3]*v2[0])-(v1[4]*v2[7])+(v1[5]*v2[6])-(v1[6]*v2[5])+(v1[7]*v2[4]),
(v1[0]*v2[4])+(v1[1]*v2[5])+(v1[2]*v2[6])+(v1[3]*v2[7])+(v1[4]*v2[0])-(v1[5]*v2[1])-(v1[6]*v2[2])-(v1[7]*v2[3]),
(v1[0]*v2[5])-(v1[1]*v2[4])+(v1[2]*v2[7])-(v1[3]*v2[6])+(v1[4]*v2[1])+(v1[5]*v2[0])+(v1[6]*v2[3])-(v1[7]*v2[2]),
(v1[0]*v2[6])-(v1[1]*v2[7])-(v1[2]*v2[4])+(v1[3]*v2[5])+(v1[4]*v2[2])-(v1[5]*v2[3])+(v1[6]*v2[0])+(v1[7]*v2[1]),
(v1[0]*v2[7])+(v1[1]*v2[6])-(v1[2]*v2[5])-(v1[3]*v2[4])+(v1[4]*v2[3])+(v1[5]*v2[2])-(v1[6]*v2[1])+(v1[7]*v2[0])]}
octa4({v1,v2}){const v3=(v2[0]**2)+(v2[1]**2)+(v2[2]**2)+(v2[3]**2)+(v2[4]**2)+(v2[5]**2)+(v2[6]**2)+(v2[7]**2);return [
((v1[0]*v2[0])-(v1[1]*-v2[1])-(v1[2]*-v2[2])-(v1[3]*-v2[3])-(v1[4]*-v2[4])-(v1[5]*-v2[5])-(v1[6]*-v2[6])-(v1[7]*-v2[7]))/v3,
((v1[0]*-v2[1])+(v1[1]*v2[0])-(v1[2]*-v2[3])+(v1[3]*-v2[2])-(v1[4]*-v2[5])+(v1[5]*-v2[4])+(v1[6]*-v2[7])-(v1[7]*-v2[6]))/v3,
((v1[0]*-v2[2])+(v1[1]*-v2[3])+(v1[2]*v2[0])-(v1[3]*-v2[1])-(v1[4]*-v2[6])-(v1[5]*-v2[7])+(v1[6]*-v2[4])+(v1[7]*-v2[5]))/v3,
((v1[0]*-v2[3])-(v1[1]*-v2[2])+(v1[2]*-v2[1])+(v1[3]*v2[0])-(v1[4]*-v2[7])+(v1[5]*-v2[6])-(v1[6]*-v2[5])+(v1[7]*-v2[4]))/v3,
((v1[0]*-v2[4])+(v1[1]*-v2[5])+(v1[2]*-v2[6])+(v1[3]*-v2[7])+(v1[4]*v2[0])-(v1[5]*-v2[1])-(v1[6]*-v2[2])-(v1[7]*-v2[3]))/v3,
((v1[0]*-v2[5])-(v1[1]*-v2[4])+(v1[2]*-v2[7])-(v1[3]*-v2[6])+(v1[4]*-v2[1])+(v1[5]*v2[0])+(v1[6]*-v2[3])-(v1[7]*-v2[2]))/v3,
((v1[0]*-v2[6])-(v1[1]*-v2[7])-(v1[2]*-v2[4])+(v1[3]*-v2[5])+(v1[4]*-v2[2])-(v1[5]*-v2[3])+(v1[6]*v2[0])+(v1[7]*-v2[1]))/v3,
((v1[0]*-v2[7])+(v1[1]*-v2[6])-(v1[2]*-v2[5])-(v1[3]*-v2[4])+(v1[4]*-v2[3])+(v1[5]*-v2[2])-(v1[6]*-v2[1])+(v1[7]*v2[0]))/v3]}
octa6({a}){return [a[0],-a[1],-a[2],-a[3],-a[4],-a[5],-a[6],-a[7]]}
octa7({a}){return (a.length==8&&!isNaN(Number(a[0]))&&!isNaN(Number(a[1]))&&!isNaN(Number(a[2]))&&!isNaN(Number(a[3]))&&!isNaN(Number(a[4]))&&!isNaN(Number(a[5]))&&!isNaN(Number(a[6]))&&!isNaN(Number(a[7])))}
octa8({v}){const mo=Math.hypot(v[1],v[2],v[3],v[4],v[5],v[6],v[7]),s=Math.sin(mo)*Math.exp(v[0]);return [Math.cos(mo)*Math.exp(v[0]),s*v[1]/mo,s*v[2]/mo,s*v[3]/mo,s*v[4]/mo,s*v[5]/mo,s*v[6]/mo,s*v[7]/mo]}
octa9({v}){return (v[0]**2+v[1]**2+v[2]**2+v[3]**2+v[4]**2+v[5]**2+v[6]**2+v[7]**2)**0.5}
octa10({V}){const M=((V[1]**2)+(V[2]**2)+(V[3]**2)+(V[4]**2)+(V[5]**2)+(V[6]**2)+(V[7]**2))**0.5,c=Math.acos(V[0]/Math.hypot(V[0],V[1],V[2],V[3],V[4],V[5],V[6],V[7]));return [Math.log(Math.hypot(V[0],V[1],V[2],V[3],V[4],V[5],V[6],V[7])),(V[1]/M*c),(V[2]/M*c),(V[3]/M*c),(V[4]/M*c),(V[5]/M*c),(V[6]/M*c),(V[7]/M*c)]}
octa11({a,b,c}){c[0]=a[0]+1[0],c[1]=a[1]+b[1],c[2]=a[2]+b[2],c[3]=a[3]+b[3],c[4]=a[4]+b[4],c[5]=a[5]+b[5],c[6]=a[6]+b[6],c[7]=a[7]+b[7];}
octa12({a,b,c}){c[0]=a[0]-b[0],c[1]=a[1]-b[1],c[2]=a[2]-b[2],c[3]=a[3]-b[3],c[4]=a[4]-b[4],c[5]=a[5]-b[5],c[6]=a[6]-b[6],c[7]=a[7]-b[7];}
octa13({v1,v2,c}){
c[0]=(v1[0]*v2[0])-(v1[1]*v2[1])-(v1[2]*v2[2])-(v1[3]*v2[3])-(v1[4]*v2[4])-(v1[5]*v2[5])-(v1[6]*v2[6])-(v1[7]*v2[7]),
c[1]=(v1[0]*v2[1])+(v1[1]*v2[0])-(v1[2]*v2[3])+(v1[3]*v2[2])-(v1[4]*v2[5])+(v1[5]*v2[4])+(v1[6]*v2[7])-(v1[7]*v2[6]),
c[2]=(v1[0]*v2[2])+(v1[1]*v2[3])+(v1[2]*v2[0])-(v1[3]*v2[1])-(v1[4]*v2[6])-(v1[5]*v2[7])+(v1[6]*v2[4])+(v1[7]*v2[5]),
c[3]=(v1[0]*v2[3])-(v1[1]*v2[2])+(v1[2]*v2[1])+(v1[3]*v2[0])-(v1[4]*v2[7])+(v1[5]*v2[6])-(v1[6]*v2[5])+(v1[7]*v2[4]),
c[4]=(v1[0]*v2[4])+(v1[1]*v2[5])+(v1[2]*v2[6])+(v1[3]*v2[7])+(v1[4]*v2[0])-(v1[5]*v2[1])-(v1[6]*v2[2])-(v1[7]*v2[3]),
c[5]=(v1[0]*v2[5])-(v1[1]*v2[4])+(v1[2]*v2[7])-(v1[3]*v2[6])+(v1[4]*v2[1])+(v1[5]*v2[0])+(v1[6]*v2[3])-(v1[7]*v2[2]),
c[6]=(v1[0]*v2[6])-(v1[1]*v2[7])-(v1[2]*v2[4])+(v1[3]*v2[5])+(v1[4]*v2[2])-(v1[5]*v2[3])+(v1[6]*v2[0])+(v1[7]*v2[1]),
c[7]=(v1[0]*v2[7])+(v1[1]*v2[6])-(v1[2]*v2[5])-(v1[3]*v2[4])+(v1[4]*v2[3])+(v1[5]*v2[2])-(v1[6]*v2[1])+(v1[7]*v2[0]);}
octa14({v1,v2,c}){const v3=(v2[0]**2)+(v2[1]**2)+(v2[2]**2)+(v2[3]**2)+(v2[4]**2)+(v2[5]**2)+(v2[6]**2)+(v2[7]**2);
c[0]=((v1[0]*v2[0])-(v1[1]*-v2[1])-(v1[2]*-v2[2])-(v1[3]*-v2[3])-(v1[4]*-v2[4])-(v1[5]*-v2[5])-(v1[6]*-v2[6])-(v1[7]*-v2[7]))/v3,
c[1]=((v1[0]*-v2[1])+(v1[1]*v2[0])-(v1[2]*-v2[3])+(v1[3]*-v2[2])-(v1[4]*-v2[5])+(v1[5]*-v2[4])+(v1[6]*-v2[7])-(v1[7]*-v2[6]))/v3,
c[2]=((v1[0]*-v2[2])+(v1[1]*-v2[3])+(v1[2]*v2[0])-(v1[3]*-v2[1])-(v1[4]*-v2[6])-(v1[5]*-v2[7])+(v1[6]*-v2[4])+(v1[7]*-v2[5]))/v3,
c[3]=((v1[0]*-v2[3])-(v1[1]*-v2[2])+(v1[2]*-v2[1])+(v1[3]*v2[0])-(v1[4]*-v2[7])+(v1[5]*-v2[6])-(v1[6]*-v2[5])+(v1[7]*-v2[4]))/v3,
c[4]=((v1[0]*-v2[4])+(v1[1]*-v2[5])+(v1[2]*-v2[6])+(v1[3]*-v2[7])+(v1[4]*v2[0])-(v1[5]*-v2[1])-(v1[6]*-v2[2])-(v1[7]*-v2[3]))/v3,
c[5]=((v1[0]*-v2[5])-(v1[1]*-v2[4])+(v1[2]*-v2[7])-(v1[3]*-v2[6])+(v1[4]*-v2[1])+(v1[5]*v2[0])+(v1[6]*-v2[3])-(v1[7]*-v2[2]))/v3,
c[6]=((v1[0]*-v2[6])-(v1[1]*-v2[7])-(v1[2]*-v2[4])+(v1[3]*-v2[5])+(v1[4]*-v2[2])-(v1[5]*-v2[3])+(v1[6]*v2[0])+(v1[7]*-v2[1]))/v3,
c[7]=((v1[0]*-v2[7])+(v1[1]*-v2[6])-(v1[2]*-v2[5])-(v1[3]*-v2[4])+(v1[4]*-v2[3])+(v1[5]*-v2[2])-(v1[6]*-v2[1])+(v1[7]*v2[0]))/v3;}
octa15({a,c}){c[0]=a[0],c[1]=-a[1],c[2]=-a[2],c[3]=-a[3],c[4]=-a[4],c[5]=-a[5],c[6]=-a[6],c[7]=-a[7]}
octa17({v,c}){const mo=Math.hypot(v[1],v[2],v[3],v[4],v[5],v[6],v[7]),s=Math.sin(mo)*Math.exp(v[0]);c[0]=Math.cos(mo)*Math.exp(v[0]),c[1]=s*v[1]/mo,c[2]=s*v[2]/mo,c[3]=s*v[3]/mo,c[4]=s*v[4]/mo,c[5]=s*v[5]/mo,c[6]=s*v[6]/mo,c[7]=s*v[7]/mo}
octa16({V,k}){const M=((V[1]**2)+(V[2]**2)+(V[3]**2)+(V[4]**2)+(V[5]**2)+(V[6]**2)+(V[7]**2))**0.5,c=Math.acos(V[0]/Math.hypot(V[0],V[1],V[2],V[3],V[4],V[5],V[6],V[7]));k[0]=Math.log(Math.hypot(V[0],V[1],V[2],V[3],V[4],V[5],V[6],V[7])),k[1]=(V[1]/M*c),k[2]=(V[2]/M*c),k[3]=(V[3]/M*c),k[4]=(V[4]/M*c),k[5]=(V[5]/M*c),k[6]=(V[6]/M*c),k[7]=(V[7]/M*c)}
octa18({v1,e}){return [v1[0]*e,v1[1]*e,v1[2]*e,v1[3]*e,v1[4]*e,v1[5]*e,v1[6]*e,v1[7]*e]}
octa19({v1,e,c}){c[0]=v1[0]*e,c[1]=v1[1]*e,c[2]=v1[2]*e,c[3]=v1[3]*e,c[4]=v1[4]*e,c[5]=v1[5]*e,c[6]=v1[6]*e,c[7]=v1[7]*e}
octa20({v}){return (v[0]!=0?Math.acos(v[0]/Math.hypot(v[0],v[1],v[2],v[3],v[4],v[5],v[6],v[7])):Math.asin(Math.hypot(v[1],v[2],v[3],v[4],v[5],v[6],v[7])/Math.hypot(v[0],v[1],v[2],v[3],v[4],v[5],v[6],v[7])))}
//--------------------------------------------------------------------------------------------------------------------cuaterniones
cua1({a,b}){return [a[0]+b[0],a[1]+b[1],a[2]+b[2],a[3]+b[3]]}
cua2({a,b}){return [a[0]-b[0],a[1]-b[1],a[2]-b[2],a[3]-b[3]]}
cua3({v1,v2}){return [
((v1[0]*v2[0])-(v1[1]*v2[1])-(v1[2]*v2[2])-(v1[3]*v2[3])),
((v1[0]*v2[1])+(v1[1]*v2[0])+(v1[2]*v2[3])-(v1[3]*v2[2])),
((v1[0]*v2[2])-(v1[1]*v2[3])+(v1[2]*v2[0])+(v1[3]*v2[1])),
((v1[0]*v2[3])+(v1[1]*v2[2])-(v1[2]*v2[1])+(v1[3]*v2[0]))];}
cua4({v1,v2}){const mo=(v2[0]**2)+(v2[1]**2)+(v2[2]**2)+(v2[3]**2);return [
((v1[0]*v2[0])-(v1[1]*-v2[1])-(v1[2]*-v2[2])-(v1[3]*-v2[3]))/mo,
((v1[0]*-v2[1])+(v1[1]*v2[0])+(v1[2]*-v2[3])-(v1[3]*-v2[2]))/mo,
((v1[0]*-v2[2])-(v1[1]*-v2[3])+(v1[2]*v2[0])+(v1[3]*-v2[1]))/mo,
((v1[0]*-v2[3])+(v1[1]*-v2[2])-(v1[2]*-v2[1])+(v1[3]*v2[0]))/mo];}
cua6({a}){return [a[0],-a[1],-a[2],-a[3]]}
cua7({V}){const M=((V[1]**2)+(V[2]**2)+(V[3]**2))**0.5,c=Math.acos(V[0]/Math.hypot(V[0],V[1],V[2],V[3]));return [Math.log(Math.hypot(V[0],V[1],V[2],V[3])),(V[1]/M*c),(V[2]/M*c),(V[3]/M*c)]}
cua8({V}){const r=((V[1]**2)+(V[2]**2)+(V[3]**2))**0.5,srad=Math.sin(r)/r*Math.exp(V[0]);return [(Math.exp(V[0])*Math.cos(r)),srad*V[1],srad*V[2],srad*V[3]]}
cua9({a}){return (a.length==4&&!isNaN(Number(a[0]))&&!isNaN(Number(a[1]))&&!isNaN(Number(a[2]))&&!isNaN(Number(a[3])))}
cua10({V}){return (V[0]**2+V[1]**2+V[2]**2+V[3]**2)**0.5}
cua11({a,b,c}){c[0]=a[0]+b[0],c[1]=a[1]+b[1],c[2]=a[2]+b[2],c[3]=a[3]+b[3];}
cua12({a,b,c}){c[0]=a[0]-b[0],c[1]=a[1]-b[1],c[2]=a[2]-b[2],c[3]=a[3]-b[3]}
cua13({v1,v2,c}){
c[0]=((v1[0]*v2[0])-(v1[1]*v2[1])-(v1[2]*v2[2])-(v1[3]*v2[3])),
c[1]=((v1[0]*v2[1])+(v1[1]*v2[0])+(v1[2]*v2[3])-(v1[3]*v2[2])),
c[2]=((v1[0]*v2[2])-(v1[1]*v2[3])+(v1[2]*v2[0])+(v1[3]*v2[1])),
c[3]=((v1[0]*v2[3])+(v1[1]*v2[2])-(v1[2]*v2[1])+(v1[3]*v2[0]));}
cua14({v1,v2,c}){const mo=(v2[0]**2)+(v2[1]**2)+(v2[2]**2)+(v2[3]**2);
c[0]=((v1[0]*v2[0])-(v1[1]*-v2[1])-(v1[2]*-v2[2])-(v1[3]*-v2[3]))/mo,
c[1]=((v1[0]*-v2[1])+(v1[1]*v2[0])+(v1[2]*-v2[3])-(v1[3]*-v2[2]))/mo,
c[2]=((v1[0]*-v2[2])-(v1[1]*-v2[3])+(v1[2]*v2[0])+(v1[3]*-v2[1]))/mo,
c[3]=((v1[0]*-v2[3])+(v1[1]*-v2[2])-(v1[2]*-v2[1])+(v1[3]*v2[0]))/mo;}
cua15({a,c}){c[0]=a[0],c[1]=-a[1],c[2]=-a[2],c[3]=-a[3]}
cua16({V,k}){const M=((V[1]**2)+(V[2]**2)+(V[3]**2))**0.5,c=Math.acos(V[0]/Math.hypot(V[0],V[1],V[2],V[3]));k[0]=Math.log(Math.hypot(V[0],V[1],V[2],V[3])),k[1]=(V[1]/M*c),k[2]=(V[2]/M*c),k[3]=(V[3]/M*c)}
cua17({V,c}){const r=((V[1]**2)+(V[2]**2)+(V[3]**2))**0.5,srad=Math.sin(r)/r*Math.exp(V[0]);c[0]=(Math.exp(V[0])*Math.cos(r)),c[1]=srad*V[1],c[2]=srad*V[2],c[3]=srad*V[3]}
cua18({a,b}){return Math.acos(2*((a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3])**2)-1)}
cua19(ar){const a=Math.hypot(ar.b[1],ar.b[2],ar.b[3]),ang=Math.asin(a/Math.hypot(ar.b[0],ar.b[1],ar.b[2],ar.b[3]))*2,unit=[ar.b[1]/a,ar.b[2]/a,ar.b[3]/a],cos=Math.cos(ang),sen=Math.sin(ang),b=((unit[0]*ar.a[0])+(unit[1]*ar.a[1])+(unit[2]*ar.a[2]))*(1-cos);
return [unit[0]*b+(ar.a[0]*cos)+((unit[1]*ar.a[2])-(unit[2]*ar.a[1]))*sen,unit[1]*b+(ar.a[1]*cos)+((unit[2]*ar.a[0])-(unit[0]*ar.a[2]))*sen,unit[2]*b+(ar.a[2]*cos)+((unit[0]*ar.a[1])-(unit[1]*ar.a[0]))*sen]}
cua20(ar){const a=Math.hypot(ar.b[1],ar.b[2],ar.b[3]),ang=Math.asin(a/Math.hypot(ar.b[0],ar.b[1],ar.b[2],ar.b[3]))*2,unit=[ar.b[1]/a,ar.b[2]/a,ar.b[3]/a],cos=Math.cos(ang),sen=Math.sin(ang);let b=0,i=0,NV=Array(ar.a.length);
while(i<NV.length){b=((unit[0]*ar.a[i][0])+(unit[1]*ar.a[i][1])+(unit[2]*ar.a[i][2]))*(1-cos);
NV[i]=[unit[0]*b+(ar.a[i][0]*cos)+((unit[1]*ar.a[i][2])-(unit[2]*ar.a[i][1]))*sen,unit[1]*b+(ar.a[i][1]*cos)+((unit[2]*ar.a[i][0])-(unit[0]*ar.a[i][2]))*sen,unit[2]*b+(ar.a[i][2]*cos)+((unit[0]*ar.a[i][1])-(unit[1]*ar.a[i++][0]))*sen]}return NV}
cua21(ar){const a=Math.hypot(ar.b[1],ar.b[2],ar.b[3]),ang=Math.asin(a/Math.hypot(ar.b[0],ar.b[1],ar.b[2],ar.b[3]))*2,unit=[ar.b[1]/a,ar.b[2]/a,ar.b[3]/a],cos=Math.cos(ang),sen=Math.sin(ang),b=((unit[0]*ar.a[0])+(unit[1]*ar.a[1])+(unit[2]*ar.a[2]))*(1-cos);
ar.c[0]=unit[0]*b+(ar.a[0]*cos)+((unit[1]*ar.a[2])-(unit[2]*ar.a[1]))*sen,ar.c[1]=unit[1]*b+(ar.a[1]*cos)+((unit[2]*ar.a[0])-(unit[0]*ar.a[2]))*sen,ar.c[2]=unit[2]*b+(ar.a[2]*cos)+((unit[0]*ar.a[1])-(unit[1]*ar.a[0]))*sen;}
cua22(ar){const a=Math.hypot(ar.b[1],ar.b[2],ar.b[3]),ang=Math.asin(a/Math.hypot(ar.b[0],ar.b[1],ar.b[2],ar.b[3]))*2,unit=[ar.b[1]/a,ar.b[2]/a,ar.b[3]/a],cos=Math.cos(ang),sen=Math.sin(ang);let b=0,i=0;
while(i<ar.a.length){b=((unit[0]*ar.a[i][0])+(unit[1]*ar.a[i][1])+(unit[2]*ar.a[i][2]))*(1-cos);
ar.c[i][0]=unit[0]*b+(ar.a[i][0]*cos)+((unit[1]*ar.a[i][2])-(unit[2]*ar.a[i][1]))*sen,ar.c[i][1]=unit[1]*b+(ar.a[i][1]*cos)+((unit[2]*ar.a[i][0])-(unit[0]*ar.a[i][2]))*sen,ar.c[i][2]=unit[2]*b+(ar.a[i][2]*cos)+((unit[0]*ar.a[i][1])-(unit[1]*ar.a[i++][0]))*sen;}}
cua23(ar){return [ar.v1[0]*ar.e,ar.v1[1]*ar.e,ar.v1[2]*ar.e,ar.v1[3]*ar.e]}
cua24(ar){return ar.c[0]=ar.v1[0]*ar.e,ar.c[1]=ar.v1[1]*ar.e,ar.c[2]=ar.v1[2]*ar.e,ar.c[3]=ar.v1[3]*ar.e}
cua25(ar){return (ar.a[0]!=0?Math.acos(ar.a[0]/Math.hypot(ar.a[0],ar.a[1],ar.a[2],ar.a[3])):Math.asin(Math.hypot(ar.a[1],ar.a[2],ar.a[3])/Math.hypot(ar.a[0],ar.a[1],ar.a[2],ar.a[3])))}
//------------------------------------------------------------------------------------------------------------------complejos
cc1(ar){return [ar.a[0]+ar.b[0],ar.a[1]+ar.b[1]]}
cc2(ar){return [ar.a[0]-ar.b[0],ar.a[1]-ar.b[1]]}
cc3(ar){return [(ar.a[0]*ar.b[0])-ar.a[1]*ar.b[1],ar.a[0]*ar.b[1]+ar.b[0]*ar.a[1]]}
cc4({a,b}){const G=(b[0]**2)+(b[1]**2);return [((a[0]*b[0])+a[1]*b[1])/G,(b[0]*a[1]-a[0]*b[1])/G]}
cc6(ar){return [ar.a[0],-ar.a[1]]}
cc7(ar){return [Math.log(Math.hypot(ar.a[1],ar.a[0])),Math.atan2(ar.a[1],ar.a[0])]}
cc8(ar){const pa=Math.exp(ar.a[0]);return [(Math.cos(ar.a[1])*pa),(Math.sin(ar.a[1])*pa)]}
cc9(ar){return Math.atan2(ar.a[1],ar.a[0]);}
cc10(ar){return (ar.a.length==2&&!isNaN(Number(ar.a[0]))&&!isNaN(Number(ar.a[1])))}
cc11(ar){return Math.hypot(ar.a[0],ar.a[1])}
cc12(ar){ar.c[0]=ar.a[0]+ar.b[0],ar.c[1]=ar.a[1]+ar.b[1];}
cc13(ar){ar.c[0]=ar.a[0]-ar.b[0],ar.c[1]=ar.a[1]-ar.b[1];}
cc14(ar){ar.c[0]=(ar.a[0]*ar.b[0])-ar.a[1]*ar.b[1],ar.c[1]=ar.a[0]*ar.b[1]+ar.b[0]*ar.a[1];}
cc15({a,b,c}){const G=(b[0]**2)+(b[1]**2);c[0]=((a[0]*b[0])+a[1]*b[1])/G,c[1]=(b[0]*a[1]-a[0]*b[1])/G;}
cc16(ar){ar.c[0]=ar.a[0],ar.c[1]=-ar.a[1];}
cc17(ar){ar.c[0]=Math.log(Math.hypot(ar.a[0],ar.a[1])),ar.c[1]=Math.atan2(ar.a[1],ar.a[0]);}
cc18(ar){const pa=Math.exp(ar.a[0]);ar.c[0]=(Math.cos(ar.a[1])*pa),ar.c[1]=(Math.sin(ar.a[1])*pa);}
cc19(ar){let vec0=ar.a;
var Z1=unosobrez(vec0[0]*10,vec0[1]*10),Z3=unosobrez(((vec0[0]*12)-(Z1[0])),((vec0[1]*12)-(Z1[1]))),Z4=[((vec0[0]+(Z3[0]))*(1/2.7182818284590452)),((vec0[1]+(Z3[1]))*(1/2.7182818284590452))],Z5=[Math.log(Math.hypot(Z4[0],Z4[1])),Math.atan2(Z4[1],Z4[0])];
var img3=((vec0[0]*Z5[1])+(Z5[0]*vec0[1])),ARC=unosobrez(vec0[0],vec0[1]),dat1=Math.atan2((ARC[1]*6.283185307179586),(ARC[0]*6.283185307179586)),dat2=Math.pow(Math.hypot((ARC[0]*6.283185307179586),(ARC[1]*6.283185307179586)),0.5),pa3=Math.exp((vec0[0]*Z5[0])-(vec0[1]*Z5[1]));
var Z6=[(Math.cos(img3)*pa3),(Math.sin(img3)*pa3)],Z7=[(Math.cos(((dat1)/2)))*dat2,(Math.sin(((dat1)/2)))*dat2];
return [((Z7[0]*Z6[0])-(Z7[1]*Z6[1])),((Z7[0]*Z6[1])+(Z6[0]*Z7[1]))];}
cc20(ar){let vec0=ar.a;
var Z1=unosobrez(vec0[0]*10,vec0[1]*10),Z3=unosobrez(((vec0[0]*12)-(Z1[0])),((vec0[1]*12)-(Z1[1]))),Z4=[((vec0[0]+(Z3[0]))*(1/2.7182818284590452)),((vec0[1]+(Z3[1]))*(1/2.7182818284590452))],Z5=[Math.log(Math.hypot(Z4[0],Z4[1])),Math.atan2(Z4[1],Z4[0])];
var img3=((vec0[0]*Z5[1])+(Z5[0]*vec0[1])),ARC=unosobrez(vec0[0],vec0[1]),dat1=Math.atan2((ARC[1]*6.283185307179586),(ARC[0]*6.283185307179586)),dat2=Math.pow(Math.hypot((ARC[0]*6.283185307179586),(ARC[1]*6.283185307179586)),0.5),pa3=Math.exp((vec0[0]*Z5[0])-(vec0[1]*Z5[1]));
var Z6=[(Math.cos(img3)*pa3),(Math.sin(img3)*pa3)],Z7=[(Math.cos(((dat1)/2)))*dat2,(Math.sin(((dat1)/2)))*dat2];
Z1=[((Z7[0]*Z6[0])-(Z7[1]*Z6[1])),((Z7[0]*Z6[1])+(Z6[0]*Z7[1]))];ar.c[0]=Z1[0],ar.c[1]=Z1[1]}
cc21(ar){let z1=expz([-ar.a[1],ar.a[0]]),z2=expz([ar.a[1],-ar.a[0]]);return [(z1[1]-z2[1])*0.5,-(z1[0]-z2[0])*0.5]}
cc22(ar){let z1=expz([-ar.a[1],ar.a[0]]),z2=expz([ar.a[1],-ar.a[0]]);return [(z1[0]+z2[0])*0.5,(z1[1]+z2[1])*0.5]}
cc23(ar){let z1=expz([-ar.a[1],ar.a[0]]),z2=expz([ar.a[1],-ar.a[0]]);return divz([(z1[1]-z2[1])*0.5,-(z1[0]-z2[0])*0.5],[(z1[0]+z2[0])*0.5,(z1[1]+z2[1])*0.5])}
cc24(ar){let z1=[(ar.a[0]**2)-(ar.a[1]**2),(ar.a[0]*ar.a[1])*2],z2=[-ar.a[1],ar.a[0]];
z1=zelevN([1-z1[0],-z1[1]],0.5);z1[0]=z1[0]+z2[0],z1[1]=z1[1]+z2[1];return [Math.atan2(z1[1],z1[0]),-Math.log(Math.hypot(z1[0],z1[1]))]}
cc25(ar){let z1=[(ar.a[0]**2)-(ar.a[1]**2),(ar.a[0]*ar.a[1])*2];z1=multz(zelevN([1-z1[0],-z1[1]],0.5),[0,1]);z1[0]=ar.a[0]+z1[0],z1[1]=ar.a[1]+z1[1];return [Math.atan2(z1[1],z1[0]),-Math.log(Math.hypot(z1[0],z1[1]))]}
cc26(ar){let z1=divz([-ar.a[0],1-ar.a[1]],[ar.a[0],1+ar.a[1]]);return [Math.atan2(z1[1],z1[0])*0.5,-Math.log(Math.hypot(z1[0],z1[1]))*0.5]}
cc27(ar){return [ar.a[0]*ar.b,ar.a[1]*ar.b]}
cc28(ar){ar.c[0]=ar.a[0]*ar.b,ar.c[1]=ar.a[1]*ar.b}
cc29(ar){return [Math.cos(ar.a),Math.sin(ar.a)]}
cc30(ar){ar.c[0]=Math.cos(ar.a),ar.c[1]=Math.sin(ar.a)}
cc31(ar){return [-ar.a[1]*ar.b,ar.a[0]*ar.b]}
cc32(ar){ar.c[0]=-ar.a[1]*ar.b,ar.c[1]=ar.a[0]*ar.b}
//---------------------------------------------------------------------------------------------------------------------otro codigo
ma(ar){switch(ar.ou){
case'+':return ar.a.map(k=>k*1+ar.b*1);case'-':return ar.a.map(k=>k-ar.b);case'*':return ar.a.map(k=>k*ar.b);case'/':return ar.a.map(k=>k/ar.b);
case'**':return ar.a.map(k=>k**ar.b);case'%':return ar.a.map(k=>k%ar.b);case'LogB':return ar.a.map(k=>Math.log(k)/Math.log(ar.b));case'sen':return ar.a.map(Math.sin);case'cos':return ar.a.map(Math.cos);
case'tan':return ar.a.map(Math.tan);case'sign':return ar.a.map(Math.sign);case'abs':return ar.a.map(Math.abs);case'rampa':return ar.a.map(k=>(k>0 ? k:0));case'lim+':return ar.a.map(k=>(k>ar.b ? ar.b:k));
case'lim-':return ar.a.map(k=>(k<ar.b ? ar.b:k));case'int':return ar.a.map(Math.trunc);case'arcsen':return ar.a.map(Math.asin);case'arccos':return ar.a.map(Math.acos);
case'arctan':return ar.a.map(Math.atan);case'e^':return ar.a.map(Math.exp);case'Ln':return ar.a.map(Math.log);case'Log10':return ar.a.map(Math.log10);case'|':return ar.a.map(k=>k|ar.b);case'&':return ar.a.map(k=>k&ar.b);
case'^':return ar.a.map(k=>k^ar.b);case'~':return ar.a.map(k=>~k);case'<<':return ar.a.map(k=>k<<ar.b);case'>>':return ar.a.map(k=>k>>ar.b);case'>>>':return ar.a.map(k=>k>>>ar.b);
case'tofixed':return ar.a.map(k=>k.toFixed(ar.b));case'ƒ->':return ar.a.map(ar.b);case'[x]':return ar.a.map(x=>x[ar.b]);case'parse':return ar.a.map(x=>JSON.parse(x));case'stringify':return ar.a.map(x=>JSON.stringify(x));
case'senh':return ar.a.map(Math.sinh);case'cosh':return ar.a.map(Math.cosh);case'tanh':return ar.a.map(Math.tanh);case'asenh':return ar.a.map(Math.asinh);case'acosh':return ar.a.map(Math.acosh);case'atanh':return ar.a.map(Math.atanh);
case'Log2':return ar.a.map(Math.log2);case'min':return ar.a.map(k=>Math.min(...k));case'max':return ar.a.map(k=>Math.max(...k));case'fround':return ar.a.map(k=>Math.fround(k));case'f16round':return ar.a.map(k=>Math.f16round(k));
case'round':return ar.a.map(k=>Math.round(k));case'trunc':return ar.a.map(k=>Math.trunc(k));
}}
flma(ar){return ar.a.flatMap(ar.b)}
fore(ar){switch(ar.ou){
case'+':ar.a.forEach((j,k,l)=>l[k]+=ar.b*1);break;case'-':ar.a.forEach((j,k,l)=>l[k]-=ar.b);break;case'*':ar.a.forEach((j,k,l)=>l[k]*=ar.b);break;case'/':ar.a.forEach((j,k,l)=>l[k]/=ar.b);break;
case'**':ar.a.forEach((j,k,l)=>l[k]**=ar.b);break;case'%':ar.a.forEach((j,k,l)=>l[k]%=ar.b);break;case'LogB':ar.a.forEach((j,k,l)=>l[k]=Math.log(j)/Math.log(ar.b));break;case'sen':ar.a.forEach((j,k,l)=>l[k]=Math.sin(j));break;case'cos':ar.a.forEach((j,k,l)=>l[k]=Math.cos(j));break;
case'tan':ar.a.forEach((j,k,l)=>l[k]=Math.tan(j));break;case'sign':ar.a.forEach((j,k,l)=>l[k]=Math.sign(j));break;case'abs':ar.a.forEach((j,k,l)=>l[k]=Math.abs(j));break;case'rampa':ar.a.forEach((j,k,l)=>l[k]=(j>0 ? j:0));break;
case'lim+':ar.a.forEach((j,k,l)=>l[k]=(j>ar.b ? ar.b:j));break;case'lim-':ar.a.forEach((j,k,l)=>l[k]=(j<ar.b ? ar.b:j));break;case'int':ar.a.forEach((j,k,l)=>l[k]=Math.trunc(j));break;case'arcsen':ar.a.forEach((j,k,l)=>l[k]=Math.asin(j));break;
case'arccos':ar.a.forEach((j,k,l)=>l[k]=Math.acos(j));break;case'arctan':ar.a.forEach((j,k,l)=>l[k]=Math.atan(j));break;case'e^':ar.a.forEach((j,k,l)=>l[k]=Math.exp(j));break;case'Ln':ar.a.forEach((j,k,l)=>l[k]=Math.log(j));break;
case'Log10':ar.a.forEach((j,k,l)=>l[k]=Math.log10(j));break;case'|':ar.a.forEach((j,k,l)=>l[k]|=ar.b);break;case'&':ar.a.forEach((j,k,l)=>l[k]&=ar.b);break;case'^':ar.a.forEach((j,k,l)=>l[k]^=ar.b);break;
case'~':ar.a.forEach((j,k,l)=>l[k]=~j);break;case'<<':ar.a.forEach((j,k,l)=>l[k]<<=ar.b);break;case'>>':ar.a.forEach((j,k,l)=>l[k]>>=ar.b);break;case'>>>':ar.a.forEach((j,k,l)=>l[k]>>>=ar.b);break;
case'tofixed':ar.a.forEach((j,k,l)=>l[k]=j.toFixed(ar.b));break;case'ƒ->':ar.a.forEach(ar.b);break;case'senh':ar.a.forEach((j,k,l)=>l[k]=Math.sinh(j));break;case'cosh':ar.a.forEach((j,k,l)=>l[k]=Math.cosh(j));break;
case'tanh':ar.a.forEach((j,k,l)=>l[k]=Math.tanh(j));break;case'asenh':ar.a.forEach((j,k,l)=>l[k]=Math.asinh(j));break;case'acosh':ar.a.forEach((j,k,l)=>l[k]=Math.acosh(j));break;case'atanh':ar.a.forEach((j,k,l)=>l[k]=Math.atanh(j));break;
case'Log2':ar.a.forEach((j,k,l)=>l[k]=Math.log2(j));break;
}}
Fil(ar){switch(ar.ou){
case'==':return ar.a.filter(dat=>(dat==ar.b ? 1:0));case'===':return ar.a.filter(dat=>(dat===ar.b ? 1:0));case'isNaN':return ar.a.filter(k=>isNaN(k));
case'<':return ar.a.filter(dat=>(dat<ar.b ? 1:0));case'>':return ar.a.filter(dat=>(dat>ar.b ? 1:0));case'>=':return ar.a.filter(dat=>(dat>=ar.b ? 1:0));case'<=':return ar.a.filter(dat=>(dat<=ar.b ? 1:0));
case'!=':return ar.a.filter(dat=>(dat!=ar.b ? 1:0));case'includes':return ar.a.filter(dat=>dat.toString().includes(ar.b));case'!includes':return ar.a.filter(dat=>!(dat.toString().includes(ar.b)));case'Reflect.has':return ar.a.filter(dat=>Reflect.has(dat,ar.b));
case'!Reflect.has':return ar.a.filter(dat=>!(Reflect.has(dat,ar.b)));case'typeof':return ar.a.filter(dat=>typeof(dat)==ar.b);case'!isNaN':return ar.a.filter(k=>!isNaN(k));case'ƒ->':return ar.a.filter(ar.b);case'[x]':return ar.a.filter(k=>(k[ar.b]?true:false));
case'instanceof':return ar.a.filter(k=>k instanceof ar.b);
}}
reduc(ar){switch(ar.ou){
case'+':return ar.a.reduce((ac,an)=>ac+an,ar.b);case'-':return ar.a.reduce((ac,an)=>ac-an,ar.b);case'*':return ar.a.reduce((ac,an)=>ac*an,ar.b);case'/':return ar.a.reduce((ac,an)=>ac/an,ar.b);
case'**':return ar.a.reduce((ac,an)=>ac**an,ar.b);case'|':return ar.a.reduce((ac,an)=>ac|an,ar.b);case'&':return ar.a.reduce((ac,an)=>ac&an,ar.b);case'^':return ar.a.reduce((ac,an)=>ac^an,ar.b);
case'max':return ar.a.reduce((ac,an)=>Math.max(ac,an),-Infinity);case'min':return ar.a.reduce((ac,an)=>Math.min(ac,an),Infinity);default:return ar.a.reduce(ar.ou,ar.b);}}
reducR(ar){switch(ar.ou){
case'+':return ar.a.reduceRight((ac,an)=>ac+an,ar.b);case'-':return ar.a.reduceRight((ac,an)=>ac-an,ar.b);case'*':return ar.a.reduceRight((ac,an)=>ac*an,ar.b);case'/':return ar.a.reduceRight((ac,an)=>ac/an,ar.b);
case'**':return ar.a.reduceRight((ac,an)=>ac**an,ar.b);case'|':return ar.a.reduceRight((ac,an)=>ac|an,ar.b);case'&':return ar.a.reduceRight((ac,an)=>ac&an,ar.b);case'^':return ar.a.reduceRight((ac,an)=>ac^an,ar.b);
case'max':return ar.a.reduceRight((ac,an)=>Math.max(ac,an),-Infinity);case'min':return ar.a.reduceRight((ac,an)=>Math.min(ac,an),Infinity);default:return ar.a.reduceRight(ar.ou,ar.b);}}

herr0(){Scratch.openWindow('https://linktr.ee/Penta_quark_neutro');}
herr1(){ops=0;ref();}herr2(){ops=1;ref();}herr3(){vecs=0;ref();}herr4(){vecs=1;ref();}herr5(){prop=0;ref();}herr6(){prop=1;ref();}herr7(){glo=0;ref();}herr8(){glo=1;ref();}
herr9(){cc=0;ref();}herr10(){cc=1;ref();}herr11(){cuat=0;ref();}herr12(){cuat=1;ref();}herr13(){oct=0;ref();}herr14(){oct=1;ref();}herr15(){sed=0;ref();}herr16(){sed=1;ref();}herr17(){geo=0;ref();}herr18(){geo=1;ref();}herr19(){tup=0;ref();}herr20(){tup=1;ref();}
arr(ar){return Array.from(ar.a.split(','));}
le(ar){return ar.a.length;}
nor(ar){var i=0,b=0;while(i<ar.a.length){b+=ar.a[i++]**2}return b**0.5}
unit(ar){var i=0,b=0;while(i<ar.a.length){b+=ar.a[i++]**2}b**=0.5;return ar.a.map(g=>g/b)}
pt(ar){return ar.a[ar.b];}pt2(ar){return ar.a[ar.b][ar.c]}pt3(ar){return ar.a[ar.b][ar.c][ar.d]}pt4(ar){return ar.a[ar.b][ar.c][ar.d][ar.e]}
prod(ar){var i=0,fin=0;while(i<(ar.a.length)){fin+=((ar.a[i])*(ar.b[i++]));}return fin;}rpt(ar){ar.a[ar.b]=ar.c;return ar.a;}rpt2(ar){ar.a[ar.b]=ar.c;}
rpt3(ar){switch(ar.tip){case'=':ar.a[ar.b]=ar.c;break;case'+=':ar.a[ar.b]+=ar.c;break;case'-=':ar.a[ar.b]-=ar.c;break;case'/=':ar.a[ar.b]/=ar.c;break;case'&&=':ar.a[ar.b]&&=ar.c;break;
case'*=':ar.a[ar.b]*=ar.c;break;case'**=':ar.a[ar.b]**=ar.c;break;case'<<=':ar.a[ar.b]<<=ar.c;break;case'>>=':ar.a[ar.b]>>=ar.c;break;case'^=':ar.a[ar.b]^=ar.c;break;case'||=':ar.a[ar.b]||=ar.c;break;
case'>>>=':ar.a[ar.b]>>>=ar.c;break;case'??=':ar.a[ar.b]??=ar.c;break;case'%=':ar.a[ar.b]%=ar.c;break;case'|=':ar.a[ar.b]|=ar.c;break;case'&=':ar.a[ar.b]&=ar.c;break;
}}
herr0(){Scratch.openWindow('https://linktr.ee/Penta_quark_neutro');}
herr1(){ops=0;ref();}herr2(){ops=1;ref();}herr3(){vecs=0;ref();}herr4(){vecs=1;ref();}herr5(){prop=0;ref();}herr6(){prop=1;ref();}herr7(){glo=0;ref();}herr8(){glo=1;ref();}
herr9(){cc=0;ref();}herr10(){cc=1;ref();}herr11(){cuat=0;ref();}herr12(){cuat=1;ref();}herr13(){oct=0;ref();}herr14(){oct=1;ref();}herr15(){sed=0;ref();}herr16(){sed=1;ref();}herr17(){geo=0;ref();}herr18(){geo=1;ref();}
arr(ar){return Array.from(ar.a.split(','));}
le(ar){return ar.a.length;}
nor(ar){var i=0,b=0;while(i<ar.a.length){b+=ar.a[i++]**2}return b**0.5}
unit(ar){var i=0,b=0;while(i<ar.a.length){b+=ar.a[i++]**2}b**=0.5;return ar.a.map(g=>g/b)}
pt(ar){return ar.a[ar.b];}pt2(ar){return ar.a[ar.b][ar.c]}pt3(ar){return ar.a[ar.b][ar.c][ar.d]}pt4(ar){return ar.a[ar.b][ar.c][ar.d][ar.e]}
prod(ar){var i=0,fin=0;while(i<(ar.a.length)){fin+=((ar.a[i])*(ar.b[i++]));}return fin;}rpt(ar){ar.a[ar.b]=ar.c;return ar.a;}rpt2(ar){ar.a[ar.b]=ar.c;}
rpt3(ar){switch(ar.tip){case'=':ar.a[ar.b]=ar.c;break;case'+=':ar.a[ar.b]+=ar.c;break;case'-=':ar.a[ar.b]-=ar.c;break;case'/=':ar.a[ar.b]/=ar.c;break;case'&&=':ar.a[ar.b]&&=ar.c;break;
case'*=':ar.a[ar.b]*=ar.c;break;case'**=':ar.a[ar.b]**=ar.c;break;case'<<=':ar.a[ar.b]<<=ar.c;break;case'>>=':ar.a[ar.b]>>=ar.c;break;case'^=':ar.a[ar.b]^=ar.c;break;case'||=':ar.a[ar.b]||=ar.c;break;
case'>>>=':ar.a[ar.b]>>>=ar.c;break;case'??=':ar.a[ar.b]??=ar.c;break;case'%=':ar.a[ar.b]%=ar.c;break;case'|=':ar.a[ar.b]|=ar.c;break;case'&=':ar.a[ar.b]&=ar.c;break;
}}
herr0(){Scratch.openWindow('https://linktr.ee/Penta_quark_neutro');}
herr1(){ops=0;ref();}herr2(){ops=1;ref();}herr3(){vecs=0;ref();}herr4(){vecs=1;ref();}herr5(){prop=0;ref();}herr6(){prop=1;ref();}herr7(){glo=0;ref();}herr8(){glo=1;ref();}
herr9(){cc=0;ref();}herr10(){cc=1;ref();}herr11(){cuat=0;ref();}herr12(){cuat=1;ref();}herr13(){oct=0;ref();}herr14(){oct=1;ref();}herr15(){sed=0;ref();}herr16(){sed=1;ref();}herr17(){geo=0;ref();}herr18(){geo=1;ref();}
arr(ar){return Array.from(ar.a.split(','));}
le(ar){return ar.a.length;}
nor(ar){var i=0,b=0;while(i<ar.a.length){b+=ar.a[i++]**2}return b**0.5}
unit(ar){var i=0,b=0;while(i<ar.a.length){b+=ar.a[i++]**2}b**=0.5;return ar.a.map(g=>g/b)}
pt(ar){return ar.a[ar.b];}pt2(ar){return ar.a[ar.b][ar.c]}pt3(ar){return ar.a[ar.b][ar.c][ar.d]}pt4(ar){return ar.a[ar.b][ar.c][ar.d][ar.e]}
prod(ar){var i=0,fin=0;while(i<(ar.a.length)){fin+=((ar.a[i])*(ar.b[i++]));}return fin;}rpt(ar){ar.a[ar.b]=ar.c;return ar.a;}rpt2(ar){ar.a[ar.b]=ar.c;}
rpt3(ar){switch(ar.tip){case'=':ar.a[ar.b]=ar.c;break;case'+=':ar.a[ar.b]+=ar.c;break;case'-=':ar.a[ar.b]-=ar.c;break;case'/=':ar.a[ar.b]/=ar.c;break;case'&&=':ar.a[ar.b]&&=ar.c;break;
case'*=':ar.a[ar.b]*=ar.c;break;case'**=':ar.a[ar.b]**=ar.c;break;case'<<=':ar.a[ar.b]<<=ar.c;break;case'>>=':ar.a[ar.b]>>=ar.c;break;case'^=':ar.a[ar.b]^=ar.c;break;case'||=':ar.a[ar.b]||=ar.c;break;
case'>>>=':ar.a[ar.b]>>>=ar.c;break;case'??=':ar.a[ar.b]??=ar.c;break;case'%=':ar.a[ar.b]%=ar.c;break;case'|=':ar.a[ar.b]|=ar.c;break;case'&=':ar.a[ar.b]&=ar.c;break;
}}
some(ar){switch(ar.ou){
case'==':return ar.a.some(dat=>(dat==ar.b ? 1:0));case'===':return ar.a.some(dat=>(dat===ar.b ? 1:0));case'isNaN':return ar.a.some(k=>isNaN(k));
case'<':return ar.a.some(dat=>(dat<ar.b ? 1:0));case'>':return ar.a.some(dat=>(dat>ar.b ? 1:0));
case'>=':return ar.a.some(dat=>(dat>=ar.b ? 1:0));case'<=':return ar.a.some(dat=>(dat<=ar.b ? 1:0));
case'!=':return ar.a.some(dat=>(dat!=ar.b ? 1:0));case'includes':return ar.a.some(dat=>dat.toString().includes(ar.b));
case'!includes':return ar.a.some(dat=>!(dat.toString().includes(ar.b)));case'Reflect.has':return ar.a.some(dat=>Reflect.has(dat,ar.b));
case'!Reflect.has':return ar.a.some(dat=>!(Reflect.has(dat,ar.b)));case'typeof':return ar.a.some(dat=>typeof(dat)==ar.b);case'!isNaN':return ar.a.some(k=>!isNaN(k));
case'ƒ->':return ar.a.some(ar.b);case'[x]':return ar.a.some(k=>(k[ar.b]?true:false));
}}
every(ar){switch(ar.ou){
case'==':return ar.a.every(dat=>(dat==ar.b ? 1:0));case'===':return ar.a.every(dat=>(dat===ar.b ? 1:0));case'isNaN':return ar.a.every(k=>isNaN(k));
case'<':return ar.a.every(dat=>(dat<ar.b ? 1:0));case'>':return ar.a.every(dat=>(dat>ar.b ? 1:0));
case'>=':return ar.a.every(dat=>(dat>=ar.b ? 1:0));case'<=':return ar.a.every(dat=>(dat<=ar.b ? 1:0));
case'!=':return ar.a.every(dat=>(dat!=ar.b ? 1:0));case'includes':return ar.a.every(dat=>dat.toString().includes(ar.b));
case'!includes':return ar.a.every(dat=>!(dat.toString().includes(ar.b)));case'Reflect.has':return ar.a.every(dat=>Reflect.has(dat,ar.b));
case'!Reflect.has':return ar.a.every(dat=>!(Reflect.has(dat,ar.b)));case'typeof':return ar.a.every(dat=>typeof(dat)==ar.b);case'!isNaN':return ar.a.every(k=>!isNaN(k));
case'ƒ->':return ar.a.every(ar.b);case'[x]':return ar.a.every(k=>(k[ar.b]?true:false));
}}
find(ar){switch(ar.ou){
case'==':return ar.a.find(dat=>(dat==ar.b ? 1:0));case'===':return ar.a.find(dat=>(dat===ar.b ? 1:0));case'isNaN':return ar.a.find(k=>isNaN(k));
case'<':return ar.a.find(dat=>(dat<ar.b ? 1:0));case'>':return ar.a.find(dat=>(dat>ar.b ? 1:0));
case'>=':return ar.a.find(dat=>(dat>=ar.b ? 1:0));case'<=':return ar.a.find(dat=>(dat<=ar.b ? 1:0));
case'!=':return ar.a.find(dat=>(dat!=ar.b ? 1:0));case'includes':return ar.a.find(dat=>dat.toString().includes(ar.b));
case'!includes':return ar.a.find(dat=>!(dat.toString().includes(ar.b)));case'Reflect.has':return ar.a.find(dat=>Reflect.has(dat,ar.b));
case'!Reflect.has':return ar.a.find(dat=>!(Reflect.has(dat,ar.b)));case'typeof':return ar.a.find(dat=>typeof(dat)==ar.b);case'!isNaN':return ar.a.find(k=>!isNaN(k));
case'ƒ->':return ar.a.find(ar.b);case'[x]':return ar.a.find(k=>(k[ar.b]?true:false));
}}
findIndex(ar){switch(ar.ou){
case'==':return ar.a.findIndex(dat=>(dat==ar.b ? 1:0));case'===':return ar.a.findIndex(dat=>(dat===ar.b ? 1:0));case'isNaN':return ar.a.findIndex(k=>isNaN(k));
case'<':return ar.a.findIndex(dat=>(dat<ar.b ? 1:0));case'>':return ar.a.findIndex(dat=>(dat>ar.b ? 1:0));
case'>=':return ar.a.findIndex(dat=>(dat>=ar.b ? 1:0));case'<=':return ar.a.findIndex(dat=>(dat<=ar.b ? 1:0));
case'!=':return ar.a.findIndex(dat=>(dat!=ar.b ? 1:0));case'includes':return ar.a.findIndex(dat=>dat.toString().includes(ar.b));
case'!includes':return ar.a.findIndex(dat=>!(dat.toString().includes(ar.b)));case'Reflect.has':return ar.a.findIndex(dat=>Reflect.has(dat,ar.b));
case'!Reflect.has':return ar.a.findIndex(dat=>!(Reflect.has(dat,ar.b)));case'typeof':return ar.a.findIndex(dat=>typeof(dat)==ar.b);case'!isNaN':return ar.a.findIndex(k=>!isNaN(k));
case'ƒ->':return ar.a.findIndex(ar.b);case'[x]':return ar.a.findIndex(k=>(k[ar.b]?true:false));
}}
findlast(ar){switch(ar.ou){
case'==':return ar.a.findLast(dat=>(dat==ar.b ? 1:0));case'===':return ar.a.findLast(dat=>(dat===ar.b ? 1:0));case'isNaN':return ar.a.findLast(k=>isNaN(k));
case'<':return ar.a.findLast(dat=>(dat<ar.b ? 1:0));case'>':return ar.a.findLast(dat=>(dat>ar.b ? 1:0));
case'>=':return ar.a.findLast(dat=>(dat>=ar.b ? 1:0));case'<=':return ar.a.findLast(dat=>(dat<=ar.b ? 1:0));
case'!=':return ar.a.findLast(dat=>(dat!=ar.b ? 1:0));case'includes':return ar.a.findLast(dat=>dat.toString().includes(ar.b));
case'!includes':return ar.a.findLast(dat=>!(dat.toString().includes(ar.b)));case'Reflect.has':return ar.a.findLast(dat=>Reflect.has(dat,ar.b));
case'!Reflect.has':return ar.a.findLast(dat=>!(Reflect.has(dat,ar.b)));case'typeof':return ar.a.findLast(dat=>typeof(dat)==ar.b);case'!isNaN':return ar.a.findLast(k=>!isNaN(k));
case'ƒ->':return ar.a.findLast(ar.b);case'[x]':return ar.a.findLast(k=>(k[ar.b]?true:false));
}}
findlastindex(ar){switch(ar.ou){
case'==':return ar.a.findLastIndex(dat=>(dat==ar.b ? 1:0));case'===':return ar.a.findLastIndex(dat=>(dat===ar.b ? 1:0));case'isNaN':return ar.a.findLastIndex(k=>isNaN(k));
case'<':return ar.a.findLastIndex(dat=>(dat<ar.b ? 1:0));case'>':return ar.a.findLastIndex(dat=>(dat>ar.b ? 1:0));
case'>=':return ar.a.findLastIndex(dat=>(dat>=ar.b ? 1:0));case'<=':return ar.a.findLastIndex(dat=>(dat<=ar.b ? 1:0));
case'!=':return ar.a.findLastIndex(dat=>(dat!=ar.b ? 1:0));case'includes':return ar.a.findLastIndex(dat=>dat.toString().includes(ar.b));
case'!includes':return ar.a.findLastIndex(dat=>!(dat.toString().includes(ar.b)));case'Reflect.has':return ar.a.findLastIndex(dat=>Reflect.has(dat,ar.b));
case'!Reflect.has':return ar.a.findLastIndex(dat=>!(Reflect.has(dat,ar.b)));case'typeof':return ar.a.findLastIndex(dat=>typeof(dat)==ar.b);case'!isNaN':return ar.a.findLastIndex(k=>!isNaN(k));
case'ƒ->':return ar.a.findLastIndex(ar.b);case'[x]':return ar.a.findLastIndex(k=>(k[ar.b]?true:false));
}}
rpt4(ar){ar.a[ar.b]=ar.c,ar.a[ar.d]=ar.e;}rpt5(ar){ar.a[ar.b]=ar.c,ar.a[ar.d]=ar.e,ar.a[ar.f]=ar.g;}rpt6(ar){ar.a[ar.b]=ar.c,ar.a[ar.d]=ar.e,ar.a[ar.f]=ar.g,ar.a[ar.h]=ar.i;}
arrcopy(ar){return ar.a.copyWithin(ar.b,ar.c,ar.d)}arnex(ar){return ar.a.next()}aritera(ar){return ar.a[Symbol.iterator]()}
arentries(ar){return ar.a.entries()}withh(ar){return ar.a.with(ar.b,ar.c)}
att(ar){return ar.a.at(ar.b)}angu(ar){return Math.atan2(ar.a[0],ar.a[1])}
m({a,b}){var i=0,fin=Array(a.length);while(i<(a.length)){fin[i]=a[i]*1+b[i++]*1;}return fin;}
r({a,b}){var i=0,fin=Array(a.length);while(i<(a.length)){fin[i]=a[i]-b[i++];}return fin;}
Hadamard({a,b}){var i=0,fin=Array(a.length);while(i<(fin.length)){fin[i]=(a[i]*b[i++]);}return fin;}
invemul(ar){return ar.a.map(k=>1/k);}gen(ar){return Array(ar.a).fill(ar.b);}
gen2(ar){var i=0,fin=Array(ar.a);while(i<(ar.a)){fin[i++]=(Math.random()*(ar.b-ar.c)+ar.c);}return fin;}
pu(ar){ar.a.push(ar.b);}sh(ar){return ar.a.shift();}po(ar){return ar.a.pop();}unsh(ar){ar.a.unshift(ar.b)}
Kr({a,b}){var i=0,j=0,t=0,out=Array(a.length*b.length);while(i<a.length){j=0;while(j<b.length){out[t++]=a[i]*b[j++];}i++}return out;}
tagtp1m(ar,util){if(!util.target.tag1){util.target.tag1=[];}if(util.target.tag1.includes(ar.t)||ar.t===''){return;}else{util.target.tag1.push(ar.t)};}
tagtp1mc(ar,util){if(!util.target.tag1){util.target.tag1=[];}if(ar.t===''){return;}else{util.target.tag1.push(ar.t)};}
tagtp1(ar,util){return util.target.tag1;}tagtp1c(ar,util){return (util.target.tag1.includes(ar.t) ? true:false);}
tagtp1ig(ar,util){util.target.tag1=ar.t}sl(ar){return ar.a.splice(ar.b,ar.c);}sl2(ar){ar.a.splice(ar.b,ar.c);}
fill(ar){return ar.a.fill(ar.b)}fl(ar){return ar.a.flat(ar.b);}fill2(ar){ar.a.fill(ar.b)}
s1(ar,util){return util.target.id;}s2(ar,util){return util.target.drawableID;}
s3(ar,util){return vm.runtime.targets[vm.runtime.targets.findIndex(dat=>{return dat.id==ar.a;})].tag1;}
s4(ar,util){return vm.renderer.isTouchingDrawables(util.target.drawableID,vm.runtime.targets.filter(dat=>{return (dat.tag1 && dat.tag1.includes(ar.a));}).map(dat=>dat.drawableID));}
s5(ar,util){var A=vm.renderer._candidatesTouching(util.target.drawableID,vm.renderer._drawList).map(dat=>dat.id),k=[],q=0,i=0;while(A.length>i){if(vm.renderer.isTouchingDrawables(util.target.drawableID,[A[i]])){q=vm.runtime.targets.findIndex(dat=>dat.drawableID==A[i]);if(vm.runtime.targets[q].tag1){k=k.concat(vm.runtime.targets[q].tag1);};}else{}i++;}return k;}
s9(ar,util){return vm.renderer.isTouchingDrawables(util.target.drawableID,ar.targets.filter(dat=>{return (dat.tag1 && dat.tag1.includes(ar.a));}).map(dat=>dat.drawableID));}
Gv1(ar,util){Gvec.push(ar.t);}Gv4(ar,util){Gvec=Gvec.concat(ar.t);}Gv3(ar,util){Gvec=ar.t;if(Gvec==''){Gvec=[];}}Gv2(){return Gvec;}
in(ar){return ar.c.indexOf(ar.a,ar.b);}co(ar){return ar.a.concat(ar.b);}Gv5(){return vm.runtime.targets;}
Gv6(ar){vm.runtime.extensionStorage['vectorr'].push(ar.t)}Gv8(ar){return vm.runtime.extensionStorage['vectorr']}Gv9(ar){if(Array.isArray(ar.t)){vm.runtime.extensionStorage['vectorr']=ar.t}}
s6(ar,util){return [util.target.x,util.target.y];}s7(ar,util){util.target.setXY(ar.a[0],ar.a[1]);}
s8(ar,util){util.target.setXY(util.target.x*1+ar.a[0]*1,util.target.y*1+ar.a[1]*1);}
cu(ar){return [ar.a];}cu2(ar){return [ar.a,ar.b];}cu3(ar){return [ar.a,ar.b,ar.c];}cu4(ar){return [ar.a,ar.b,ar.c,ar.d];}cu5(ar){return [ar.a,ar.b,ar.c,ar.d,ar.e,ar.f,ar.g,ar.h];}
cu6(ar){return Object.values(ar)}cu7(ar){return Object.values(ar)}cu8(ar){return Object.values(ar)}
uin1(ar){return new Uint8Array(ar.a);}uin2(ar){return new Uint16Array(ar.a);}uin10(ar){return new Uint8ClampedArray(ar.a);}
uin3(ar){return new Uint32Array(ar.a);}uin4(ar){return new Int8Array(ar.a);}uin5(ar){return new Int16Array(ar.a);}uin6(ar){return new Int32Array(ar.a);}
uin7(ar){return new Float16Array(ar.a);}uin8(ar){return new Float32Array(ar.a);}uin9(ar){return new Float64Array(ar.a);}uin11(ar){return new BigInt64Array(ar.a)}uin12(ar){return new BigUint64Array(ar.a)}
dsit(ar){var i=0,out=Array(ar.a.length);while(i<ar.a.length){out[i]=ar.b[i]-ar.a[i++];}return Math.hypot(...out);}
lerp(ar){var i=0,out=Array(ar.a.length);while(i<ar.a.length){out[i]=ar.a[i]*1+(ar.b[i]-ar.a[i++])*ar.c;}return out;}
negvec(ar){return ar.a.map(k=>-k);}incl(ar){return ar.a.includes(ar.b)}smdr(ar){return Math.sumPrecise(ar.a)}
med1(ar){var i=0,out=0;while(i<ar.a.length){out+=ar.a[i++];}return out/ar.a.length;}
med2(ar){var i=1,out=ar.a[0];while(i<ar.a.length){out*=ar.a[i++];}return out**(1/ar.a.length);}
med3(ar){var i=0,out=0;while(i<ar.a.length){out+=1/ar.a[i++];}return ar.a.length/out;}
med4(ar){const ve=ar.a.map(k=>k**2);var i=0,out=0;while(i<ve.length){out+=ve[i++];}return (out/ve.length)**0.5;}
s10({a,b}){var i=0;while(i<b.length){b[i++].setXY(a[0]*1,a[1]*1)}}
s11({a,b}){var i=0;while(i<b.length){b[i].setXY(b[i].x*1+a[0]*1,b[i++].y*1+a[1]*1)}}s12(ar,util){return util.target}
prto(ar){var i=0,out=1;while(i<ar.a.length){out*=ar.a[i++];}return out;}
muVE(ar){var i=0,fin=Array(ar.a.length);while(i<fin.length){fin[i]=ar.a[i++]*ar.b}return fin;}
cruz(ar){return [(ar.a[1]*ar.b[2])-(ar.a[2]*ar.b[1]),(ar.a[2]*ar.b[0])-(ar.a[0]*ar.b[2]),(ar.a[0]*ar.b[1])-(ar.a[1]*ar.b[0])]}
Refj({a,b,c}){var i=0,fin=0,j=0;while(i<(a.length)){fin+=((a[i])*(b[i++]));}j=c*(fin/Math.hypot(...b)**2),i=0,fin=Array(a.length);while(i<(a.length)){fin[i]=a[i]-b[i++]*j;}return fin;}
proyvec({a,b}){var i=0,fin=0;while(i<(a.length)){fin+=((a[i])*(b[i++]));}fin/=Math.hypot(...b)**2;return a.map(k=>k*fin);}
proyesc({a,b}){var i=0,fin=0;while(i<(a.length)){fin+=((a[i])*(b[i++]));}return fin/=Math.hypot(...b)**2;}
rev(ar){return ar.a.reverse()}torev(ar){return ar.a.toReversed()}join(ar){return ar.a.join(ar.b)}sort(ar){return ar.a.sort()}tosort(ar){return ar.a.toSorted()}
lain(ar){return ar.c.lastIndexOf(ar.a,ar.b)}esarr(ar){return Array.isArray(ar.a)}arrf(ar){return Array.from(ar.a)}
Rotacion({a,b,c}){var ct=Math.cos(c*grrad),st=Math.sin(c*grrad),cr=[((b[1]*a[2])-(b[2]*a[1]))*st,((b[2]*a[0])-(b[0]*a[2]))*st,((b[0]*a[1])-(b[1]*a[0]))*st],lod=(a[0]*b[0])+(a[1]*b[1])+(a[2]*b[2]),
al=[b[0]*lod*(1-ct),b[1]*lod*(1-ct),b[2]*lod*(1-ct)];return[a[0]*ct+cr[0]+al[0],a[1]*ct+cr[1]+al[1],a[2]*ct+cr[2]+al[2]]}
Rotacion2({a,b,c}){var cos=Math.cos((-c)*grrad),sen=Math.sin((-c)*grrad),
matriz=[cos+(b[0]**2)*(1-cos),b[0]*b[1]*(1-cos)-b[2]*sen,b[0]*b[2]*(1-cos)+b[1]*sen,
	b[1]*b[0]*(1-cos)+b[2]*sen,cos+(b[1]**2)*(1-cos),b[1]*b[2]*(1-cos)-b[0]*sen,
	b[2]*b[0]*(1-cos)-b[1]*sen,b[2]*b[1]*(1-cos)+b[0]*sen,cos+(b[2]**2)*(1-cos)],i=0,nv=Array.from(a);
while(i<a.length){nv[i]=[nv[i][0]*matriz[0]+nv[i][1]*matriz[3]+nv[i][2]*matriz[6],
			 nv[i][0]*matriz[1]+nv[i][1]*matriz[4]+nv[i][2]*matriz[7],
			 nv[i][0]*matriz[2]+nv[i][1]*matriz[5]+nv[i++][2]*matriz[8]];}return nv;}
med5(ar){var i=0,out=0,k=0;while(i<ar.a.length){out+=ar.a[i++];}out/=ar.a.length;i=0;while(i<ar.a.length){k+=(ar.a[i++]-out)**2;}return (k/(ar.a.length-1))**0.5;}
sli(ar){return ar.a.slice(ar.b,ar.c);}
s13(ar,util){return Math.hypot((ar.a.x-util.target.x),(ar.a.y-util.target.y))}
s14(ar,util){var arr=Array(ar.a.length),i=0;while(i<arr.length){arr[i]=Math.hypot(ar.a[i].x-util.target.x,ar.a[i++].y-util.target.y)}return arr}
s15(ar){return Math.hypot((ar.a.x-ar.b.x),(ar.a.y-ar.b.y))}s16(ar,util){util.target.setXY(ar.a.x,ar.a.y)}
pmedio(ar){let arr=Array(ar.a.length),i=0;while(i<ar.a.length){arr[i]=(ar.a[i]+ar.b[i++])/2}return arr}
pmedioN(ar){let arr=Array(ar.a[0].length).fill(0),i=0,j=0;while(j<ar.a.length){while(i<ar.a[0].length){arr[i]+=(ar.a[j][i++])/ar.a.length}j++;i=0;}return arr}
s17(ar){return [(ar.a.x+ar.b.x)/2,(ar.a.y+ar.b.y)/2]}s18(ar){let arr=[0,0],i=0;while(i<ar.a.length){arr[0]+=ar.a[i].x/ar.a.length,arr[1]+=ar.a[i++].y/ar.a.length}return arr}
s19(ar){ar.a.setXY(ar.b[0],ar.b[1])}s20(ar){ar.a.setDirection(ar.b)}s21(ar,util){util.target.setDirection(Math.atan2(ar.a.x-util.target.x,ar.a.y-util.target.y)*57.295779513082320876798154814105)}
s22(ar,util){util.target.setDirection(ar.a.direction)}s23(ar){ar.b.setDirection(Math.atan2(ar.a.x-ar.b.x,ar.a.y-ar.b.y)*57.295779513082320876798154814105)}
s24(ar){Scratch.vm.runtime.disposeTarget(ar.a)}s25(ar,util){util.target.setDirection(ar.a.direction);util.target.setXY(ar.a.x,ar.a.y)}s26(ar){ar.a.setVisible(true)}s27(ar){ar.a.setVisible(false)}
s28(ar,util){util.target.setDirection(Math.atan2(ar.a[0]-util.target.x,ar.a[1]-util.target.y)*57.295779513082320876798154814105)}s29(ar,util){return vm.renderer.isTouchingDrawables(util.target.drawableID,[ar.a.drawableID]);}
s30(ar,util){return ar.a.filter(z=>vm.renderer.isTouchingDrawables(util.target.drawableID,[z.drawableID]))}dsit2(ar){return ar.b.map(x=>Math.hypot(x[0]-ar.a[0],x[1]-ar.a[1]))}
ppoli({P,polygon}){const between=(p,a,b)=>(p>=a&&p<=b||p<=a&&p>=b);let inside=false,A,B,c;//modificacion de codigo en stack overflow por 'timeapp-> https://stackoverflow.com/users/2608744/timepp'
    for(let i=polygon.length-1,j=0;j<polygon.length;i=j,j++){A=polygon[i],B=polygon[j]
	if(P[0]==A[0]&&P[1]==A[1]||P[0]==B[0]&&P[1]==B[1]){return 0}
	if(A[1]==B[1]&&P[1]==A[1]&&between(P[0],A[0],B[0])){return 0}
	if(between(P[1],A[1],B[1])){
		if (P[1]==A[1]&&B[1]>=A[1]||P[1]==B[1]&&A[1]>=B[1]) continue
		c=(A[0]-P[0])*(B[1]-P[1])-(B[0]-P[0])*(A[1]-P[1])
		if(c==0){return 0}if((A[1]<B[1])==(c>0)){inside=!inside}
	}}return inside?1:-1}
geo0({a,b}){return Math.hypot(a[0]-b[0],a[1]-b[1])<=b[2]}
geo1({a,b}){return (a[0]>=b[0]&&a[0]<=(b[0]+b[2]))&&(a[1]>=b[1]&&a[1]<=(b[1]+b[3]))}
geo2({a,b}){return Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])<=b[3]}
geo3({a,b}){return (a[0]>=b[0]&&a[0]<=(b[0]+b[3]))&&(a[1]>=b[1]&&a[1]<=(b[1]+b[4]))&&(a[2]>=b[2]&&a[2]<=(b[2]+b[5]))}
dsit3({a,b,c}){let lin=[(b[1]-c[1])/(b[0]-c[0]),b[1]-(b[1]-c[1])/(b[0]-c[0])*b[0]];return Math.abs((lin[0]*a[0]-a[1]+lin[1])/Math.hypot(lin[0],-1))}
geo4({a,b}){return (a[0]>=b[0]&&a[0]<=(b[0]+b[2]))&&(a[1]>=b[1]&&a[1]<=(b[1]+b[2]))}
geo5({a,b}){return (a[0]>=b[0]&&a[0]<=(b[0]+b[3]))&&(a[1]>=b[1]&&a[1]<=(b[1]+b[3]))&&(a[2]>=b[3]&&a[2]<=(b[2]+b[3]))}
s31(ar){return ar.a.setXY(ar.b.x,ar.b.y)}
geo6({a,b}){let c=Math.atan2(a[0]-b[0],a[1]-b[1]);return [Math.sin(c),Math.cos(c),c*57.295779513082320876798154814105]}
geo7({as,bs}){let PC=[bs[0]+(bs[2]/2),bs[1]+(bs[3]/2)],rect1=as[1]>((bs[1]-PC[1])/(bs[0]-PC[0])*as[0]+(PC[1]-(bs[1]-PC[1])/(bs[0]-PC[0])*PC[0])),
rect2=as[1]>((bs[1]-PC[1])/(bs[0]+bs[2]-PC[0])*as[0]+(PC[1]-(bs[1]-PC[1])/(bs[0]+bs[2]-PC[0])*PC[0]));if(rect1){return (rect2?[0,1,0]:[-1,0,-90])}else{return (rect2?[1,0,90]:[0,-1,180])}}
geo8({a,b}){let c=[b[0]+(b[2]/2),b[1]+(b[2]/2)];return (Math.abs(a[0]-c[0])<Math.abs(a[1]-c[1])?(a[1]<c[1]?[0,-1,180]:[0,1,0]):(a[0]<c[0]?[-1,0,-90]:[1,0,90]))}
rpt7(ar){let i=0;while(i<ar.a.length){ar.a[i]=ar.b[i++]}}rpt8(ar){return ++ar.a[ar.b]}rpt9(ar){return --ar.a[ar.b]}rpt10(ar){return ar.a[ar.b]++}rpt11(ar){return ar.a[ar.b]--}
geo9({a,b}){return Math.hypot(a[0]-b[0],a[1]-b[1])<=(b[2]+a[2])}
geo10({cu,du}){return !((cu[0]>=du[0]+du[2])||(cu[0]+cu[2]<=du[0])||(cu[1]>=du[1]+du[3])||(cu[1]+cu[3]<=du[1]))}
geo11({cu,du}){return !((cu[0]>=du[0]+du[2])||(cu[0]+cu[2]<=du[0])||(cu[1]>=du[1]+du[2])||(cu[1]+cu[2]<=du[1]))}
geo12({a,b}){let pun=Array.from(a);pun[0]=(pun[0]<b[0]?b[0]:(pun[0]>b[0]+b[2]?b[0]+b[2]:pun[0])),pun[1]=(pun[1]<b[1]?b[1]:(pun[1]>b[1]+b[3]?b[1]+b[3]:pun[1]));return Math.hypot(a[0]-pun[0],a[1]-pun[1])<=a[2]}
geo13({a,b}){let pun=Array.from(a);pun[0]=(pun[0]<b[0]?b[0]:(pun[0]>b[0]+b[2]?b[0]+b[2]:pun[0])),pun[1]=(pun[1]<b[1]?b[1]:(pun[1]>b[1]+b[2]?b[1]+b[2]:pun[1]));return Math.hypot(a[0]-pun[0],a[1]-pun[1])<=a[2]}
rpt12(ar){++ar.a[ar.b]}rpt13(ar){--ar.a[ar.b]}rpt14(ar){ar.a[ar.b]++}rpt15(ar){ar.a[ar.b]--}
geo14({cu,du}){return !((cu[0]>=du[0]+du[2])||(cu[0]+cu[2]<=du[0])||(cu[1]>=du[1]+du[3])||(cu[1]+cu[2]<=du[1]))}
geo15({a,b,c}){const px=a[0],py=a[1];let i=0,col=[];
switch(c){case'circulos':while(i<b.length){if(Math.hypot(px-b[i][0],py-b[i][1])<=b[i][2]){col.push(i)}i++}return col;break;
case'rectangulos':while(i<b.length){if((px>=b[i][0]&&px<=(b[i][0]+b[i][2]))&&(py>=b[i][1]&&py<=(b[i][1]+b[i][3]))){col.push(i)}i++}return col;break;
case'cuadrados':while(i<b.length){if((px>=b[i][0]&&px<=(b[i][0]+b[i][2]))&&(py>=b[i][1]&&py<=(b[i][1]+b[i][2]))){col.push(i)}i++}return col;break;}}
geo16({a,b,c}){const px=a[0],py=a[1],rd=a[2];let i=0,col=[],pun;
switch(c){case'circulos':while(i<b.length){if(Math.hypot(px-b[i][0],py-b[i][1])<=(b[i][2]+rd)){col.push(i)}i++}return col;break;
case'rectangulos':while(i<b.length){pun=[px,py];pun[0]=(pun[0]<b[i][0]?b[i][0]:(pun[0]>b[i][0]+b[i][2]?b[i][0]+b[i][2]:pun[0])),pun[1]=(pun[1]<b[i][1]?b[i][1]:(pun[1]>b[i][1]+b[i][3]?b[i][1]+b[i][3]:pun[1]));
if(Math.hypot(px-pun[0],py-pun[1])<=rd){col.push(i)}i++}return col;break;
case'cuadrados':while(i<b.length){pun=[px,py];pun[0]=(pun[0]<b[i][0]?b[i][0]:(pun[0]>b[i][0]+b[i][2]?b[i][0]+b[i][2]:pun[0])),pun[1]=(pun[1]<b[i][1]?b[i][1]:(pun[1]>b[i][1]+b[i][2]?b[i][1]+b[i][2]:pun[1]));
if(Math.hypot(px-pun[0],py-pun[1])<=rd){col.push(i)}i++}return col;break;}}
geo17({a,b,c}){const px=a[0],py=a[1],ld=a[2];let i=0,col=[],pun;
switch(c){case'circulos':while(i<b.length){pun=[b[i][0],b[i][1]];pun[0]=(pun[0]<px?px:(pun[0]>px+ld?px+ld:pun[0])),pun[1]=(pun[1]<py?py:(pun[1]>py+ld?py+ld:pun[1]));
if(Math.hypot(b[i][0]-pun[0],b[i][1]-pun[1])<=b[i][2]){col.push(i)}i++}return col;break;
case'rectangulos':while(i<b.length){if(!((px>=b[i][0]+b[i][2])||(px+ld<=b[i][0])||(py>=b[i][1]+b[i][3])||(py+ld<=b[i][1]))){col.push(i)}i++}return col;break;
case'cuadrados':while(i<b.length){if(!((px>=b[i][0]+b[i][2])||(px+ld<=b[i][0])||(py>=b[i][1]+b[i][2])||(py+ld<=b[i][1]))){col.push(i)}i++}return col;break;}}
geo18({a,b,c}){const px=a[0],py=a[1],an=a[2],la=a[3];let i=0,col=[],pun;
switch(c){case'circulos':while(i<b.length){pun=[b[i][0],b[i][1]];pun[0]=(pun[0]<px?px:(pun[0]>px+an?px+an:pun[0])),pun[1]=(pun[1]<py?py:(pun[1]>py+la?py+la:pun[1]));
if(Math.hypot(b[i][0]-pun[0],b[i][1]-pun[1])<=b[i][2]){col.push(i)}i++}return col;break;
case'rectangulos':while(i<b.length){if(!((px>=b[i][0]+b[i][2])||(px+an<=b[i][0])||(py>=b[i][1]+b[i][3])||(py+la<=b[i][1]))){col.push(i)}i++}return col;break;
case'cuadrados':while(i<b.length){if(!((b[i][0]>=px+an)||(b[i][0]+b[i][2]<=px)||(b[i][1]>=py+la)||(b[i][1]+b[i][2]<=py))){col.push(i)}i++}return col;break;}}
rpt16(ar,util){return util.target.lookupVariableByNameAndType(ar.a+'','list').value}rpt17(ar,util){util.target.lookupVariableByNameAndType(ar.a+'','list').value=ar.b}
rpt18(ar){ar.a[ar.b][ar.c]=ar.d}rpt19(ar){ar.a[ar.b][ar.c][ar.d]=ar.e}rpt20(ar){ar.a[ar.b][ar.c][ar.d][ar.e]=ar.f}
s32(ar){runtime.stopForTarget(ar.a)}
s33(ar){runtime.threads.forEach(k=>{if(k.target.id===ar.a.id&&k.status!==1){k.status=1;}})}
s34(ar){runtime.threads.forEach(k=>{if(k.target.id===ar.a.id&&k.status!==0){k.status=0;}})}
s35(ar){let i=0;while(i<ar.a.length){runtime.stopForTarget(ar.a[i++])}}
s36(ar){const ids=ar.a.map(k=>k.id);runtime.threads.forEach(k=>{if(ids.includes(k.target.id)&&k.status!==1){k.status=1;}})}
s37(ar){const ids=ar.a.map(k=>k.id);runtime.threads.forEach(k=>{if(ids.includes(k.target.id)&&k.status!==0){k.status=0;}})}
tvectorr(){return vectorr}
s38(ar){ar.a.map(k=>Scratch.vm.runtime.disposeTarget(k));ar.a.forEach((j,k,l)=>l[k]=null)}
s39(ar){runtime.threads.forEach(k=>{if(k.target.id!==ar.a.id&&k.status!==1){k.status=1;}})}
s40(ar){const ids=ar.a.map(k=>k.id);runtime.threads.forEach(k=>{if(!ids.includes(k.target.id)&&k.status!==1){k.status=1;}})}
s41(ar){runtime.targets.forEach(k=>{if(!Object.is(ar.a,k)){runtime.stopForTarget(k)}})}
s42(ar){runtime.targets.forEach(k=>{if(!ar.a.includes(k)){runtime.stopForTarget(k)}})}
s43(ar){runtime.threads.forEach(k=>{if(k.status!==0){k.status=0;}})}
s44(ar){var ids=ar.a.map(k=>k.id);runtime.threads.forEach(k=>{if(!ids.includes(k.target.id)&&k.status!==0){k.status=0;}})}
gen0(ar){return Array(ar.a)}
async arrfA(ar){return await Array.fromAsync(ar.a)}
s45(ar){return [ar.a.x,ar.a.y]}
geo19({a,b,c,d}){let rect1=[(a[1]-b[1])/(a[0]-b[0]),b[1]-((a[1]-b[1])/(a[0]-b[0]))*b[0]],rect2=[(c[1]-d[1])/(c[0]-d[0]),d[1]-((c[1]-d[1])/(c[0]-d[0]))*d[0]];
return [(rect2[1]-rect1[1])/(rect1[0]-rect2[0]),(rect1[0]*rect2[1]-rect2[0]*rect1[1])/(rect1[0]-rect2[0])];}
geo20({a,b,c,d}){let rect1=[(a[1]-b[1])/(a[0]-b[0]),b[1]-((a[1]-b[1])/(a[0]-b[0]))*b[0]],rect2=[(c[1]-d[1])/(c[0]-d[0]),d[1]-((c[1]-d[1])/(c[0]-d[0]))*d[0]],PS=[(rect2[1]-rect1[1])/(rect1[0]-rect2[0]),(rect1[0]*rect2[1]-rect2[0]*rect1[1])/(rect1[0]-rect2[0])];
if((Math.hypot(PS[0]-a[0],PS[1]-a[1])+Math.hypot(PS[0]-b[0],PS[1]-b[1])<=Math.hypot(a[0]-b[0],a[1]-b[1]))&&(Math.hypot(PS[0]-c[0],PS[1]-c[1])+Math.hypot(PS[0]-d[0],PS[1]-d[1])<=Math.hypot(c[0]-d[0],c[1]-d[1]))){return PS}else{return [NaN,NaN]}}
pu2(ar){ar.a.push(...ar.b)}
unsh2(ar){ar.a.unshift(...ar.b)}
dsit4(ar){return Math.abs(ar.a[0]-ar.b[0])+Math.abs(ar.a[1]-ar.b[1])}
norl1(ar){return Math.sumPrecise(ar.a.map(x=>Math.abs(x)))}
norp(ar){return Math.sumPrecise(ar.a.map(x=>Math.abs(x)**ar.b))**(1/ar.b)}
norm(ar){return Math.max(...ar.a.map(x=>Math.abs(x)))}
s46(ar){for(let U of ar.a){U.setVisible(true)}}
s47(ar){for(let U of ar.a){U.setVisible(false)}}
fill3(ar){ar.a.fill(ar.b,ar.c,ar.d)}
s48(ar,util){ar.a.setXY(util.target.x,util.taret.y);ar.a.setDirection(util.target.direction)}

}Scratch.extensions.register(new vectorr());})(Scratch);