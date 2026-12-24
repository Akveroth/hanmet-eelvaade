(()=>{
let viewer,lib,active,failed=false
function mount(){
 const host=document.querySelector('.technical .model')
 if(host===active)return
 active=host
 if(!host||failed)return
 lib??=import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js')
 lib.then(T=>{
 if(active!==host)return
 viewer??=create(T)
 viewer(host,chain,part)
 }).catch(e=>{failed=true; console.warn(e)})
}
new MutationObserver(mount).observe(document.body,{childList:true,subtree:true})
mount()
function create(T){
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
const canvas=renderer.domElement,scene=new T.Scene(),camera=new T.OrthographicCamera(-6,6,4,-4,.1,100)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.setPixelRatio(Math.min(2,devicePixelRatio))
const studio=document.createElement('canvas')
studio.width=512;studio.height=256
let ctx=studio.getContext('2d')
ctx.fillStyle='#283543';ctx.fillRect(0,0,512,256)
for(let [x,y,w,h,c] of [[0,0,512,64,'#b3cde1'],[0,64,512,42,'#687384'],[0,150,512,106,'#48525a'],[20,50,155,65,'white'],[220,35,90,65,'white'],[390,65,105,75,'#e3eeff'],[0,165,512,12,'#bcc4c8']]){
ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
scene.environment=new T.CanvasTexture(studio);scene.environment.mapping=T.EquirectangularReflectionMapping
scene.environment.colorSpace=T.SRGBColorSpace
for(let [x,y,z,i,c] of [[-4,7,4,2.3,0xfff5e3],[4,3,-4,3.2,0xdbeeff],[-5,1,-3,1.1,0xffffff]]){
let l=new T.DirectionalLight(c,i);l.position.set(x,y,z);if(y===7){l.castShadow=true;l.shadow.mapSize.set(1024,1024);Object.assign(l.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.1,far:24});l.shadow.camera.updateProjectionMatrix();l.shadow.normalBias=.019;l.shadow.bias=-.0003}scene.add(l)}
const steel=0xb6c4cf,dark=0x29343d,black=0x101720,orange=0xff6816,light=0xe6eef5
const cube=new T.BoxGeometry(),round=new T.CylinderGeometry(1,1,1,40),hex=new T.CylinderGeometry(1,1,1,6)
function build(chain){
let group=new T.Group(),batches=new Map(),id=2
function add(geo,c,x,y,z,a,b,d,rx=0,rz=0){
 const key=[id,geo.id,c].join('/')
 if(!batches.has(key))batches.set(key,{geo,c,id,ms:[]})
 let o=new T.Object3D()
 o.position.set(x,y,z);o.scale.set(a,b,d);o.rotation.set(rx,0,rz);o.updateMatrix()
 batches.get(key).ms.push(o.matrix)
}
const box=(x,y,z,a,b,d,c,r=0)=>add(cube,c,x,y,z,a,b,d,r)
const cyl=(x,y,z,r,l,c,axis='x',g=round)=>add(g,c,x,y,z,r,l,r,axis==='z'?Math.PI/2:0,axis==='x'?Math.PI/2:0)
box(.85,-.57,0,8.5,.13,1.68,dark)
for(let s of [-1,1]){
 let z=s*.82
 box(.85,-.11,z,8.5,.96,.07,0x536578)
 box(.85,.39,z,8.6,.065,.23,steel)
 box(.85,-.56,z,8.6,.09,.2,steel)
 for(let i=0;i<=6;i++){
 let x=-3.34+i*1.395
 box(x,-.095,z*1.06,.09,.9,.09,dark)
 for(let y of [-.47,.28])cyl(x,y,z*1.13,.047,.05,light,'z',hex)
 if(i%2===1){
 box(x,-.97,z*.84,.19,.78,.18,dark)
 box(x,-1.37,z*.84,.5,.09,.39,steel)
 for(let t of [-1,1])cyl(x+t*.17,-1.3,z*.84,.047,.06,dark,'y',hex)
 }}
 for(let i=0;i<20;i++)cyl(-3.2+i*.425,.44,z,.037,.04,dark,'y',hex)
}
for(let x of [-3.42,5.11]){
 box(x,-.08,0,.13,1.12,1.86,orange)
 cyl(x+(x<0?-.08:.08),0,0,.39,.13,dark)
 for(let s of [-1,1])for(let y of [-.5,.32])cyl(x+(x<0?-.08:.08),y,s*.74,.057,.065,steel,'x',hex)
}
id=0
for(let [x,r,l,c] of [[-3.69,.23,.34,steel],[-4,.53,.48,orange],[-4.26,.44,.1,black],[-4.37,.37,.16,steel],[-4.87,.34,.92,dark],[-5.34,.38,.13,black],[-5.43,.32,.08,dark],[-5.48,.28,.03,black]])cyl(x,0,0,r,l,c)
for(let j=0;j<28;j++){
 let t=j*Math.PI/14
 box(-4.87,.35*Math.cos(t),.35*Math.sin(t),.78,.085,.026,0x45515c,t)
 if(j%4===0)cyl(-4.25,.47*Math.cos(t),.47*Math.sin(t),.046,.075,light,'x',hex)
}
for(let j=-3;j<=3;j++)box(-5.51,j*.066,0,.021,.023,.51-Math.abs(j)*.05,steel)
box(-4.85,.39,0,.42,.22,.45,dark)
box(-4.85,.515,0,.46,.04,.48,steel)
box(-4,.06,0,.49,.75,1.03,orange)
id=1
if(chain){
 for(let s of [-1,1]){
 let z=s*.48
 box(.85,.04,z,8.25,.1,.1,black)
 for(let i=0;i<38;i++){
 let x=-3.19+i*.217
 cyl(x,.12,z,.092,.135,steel,'z')
 for(let t of [-1,1]){
 box(x+.1,.12,z+t*.078,.25,.115,.03,i%2?steel:dark)
 cyl(x,.12,z+t*.1,.038,.05,light,'z',hex)
 }}}
 for(let i=0;i<10;i++){
 let x=-3.1+i*.86
 box(x,.27,0,.075,.31,1.45,steel)
 box(x,.42,0,.145,.045,1.46,light)
 box(x,.135,0,.12,.06,1.46,orange)
 }
}else{
 cyl(.85,.07,0,.155,8.55,steel)
 const pts=[],ix=[]
 for(let j=0;j<=560;j++){
 let t=j*Math.PI/40,x=-3.28+8.22*j/560,k=4*j
 for(let dx of [0,.046])for(let r of [.15,.63])pts.push(x+dx,.07+Math.cos(t)*r,Math.sin(t)*r)
 if(j)for(let [a,b] of [[0,1],[1,3],[3,2],[2,0]])ix.push(k+a-4,k+b-4,k+b,k+b,k+a,k+a-4)
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(ix);g.computeVertexNormals()
 add(g,light,0,0,0,1,1,1)
}
for(let {geo,c,id,ms} of batches.values()){
 let mat=new T.MeshStandardMaterial({color:c,metalness:c===orange?.35:.72,roughness:c===light?.21:.34,side:T.DoubleSide})
 let m=new T.InstancedMesh(geo,mat,ms.length)
 ms.forEach((a,i)=>m.setMatrixAt(i,a));m.receiveShadow=m.castShadow=true;m.userData.id=id;group.add(m)
}
return group
}
let models=[],obj,yaw=-.64,pitch=.54,zoom=1,drag
function draw(){
 if(!canvas.isConnected)return
 let w=canvas.clientWidth,h=canvas.clientHeight
 if(!w||!h)return
 renderer.setSize(w,h,false)
 let a=Math.abs(Math.sin(yaw)),b=Math.abs(Math.cos(yaw))
 let span=Math.max(11.6*b+2.2*a,((11.4*a+2*b)*Math.sin(pitch)+2.26*Math.cos(pitch))*w/h)/zoom
 camera.right=span/2;camera.left=-camera.right;camera.top=span*h/w/2;camera.bottom=-camera.top
 camera.position.set(20*Math.sin(yaw)*Math.cos(pitch),20*Math.sin(pitch)-.25,20*Math.cos(yaw)*Math.cos(pitch))
 camera.lookAt(0,-.25,0);camera.updateProjectionMatrix();renderer.render(scene,camera)
}
new ResizeObserver(draw).observe(canvas)
canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,yaw,pitch,e.pointerId];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(drag&&drag[4]===e.pointerId){
 yaw=drag[2]-(e.clientX-drag[0])*.011;pitch=Math.min(1.52,Math.max(.02,drag[3]+(e.clientY-drag[1])*.009));draw()}}
canvas.onlostpointercapture=()=>drag=null
return (host,type,selected)=>{
 if(obj)scene.remove(obj)
 obj=models[type]??=build(type);scene.add(obj)
 obj.children.forEach(m=>{m.material.emissive.setHex(m.userData.id===selected?0xb84200:0);m.material.emissiveIntensity=selected===1?.47:.85})
 const tools=host.querySelector('.orbit')
 host.prepend(canvas);canvas.setAttribute('aria-label',host.querySelector('img').alt)
 tools.onclick=e=>{
 let k=e.target.closest('button')?.value
 if(k==='0'){yaw=-.64;pitch=.54;zoom=1}
 else if(k)zoom=Math.min(2,Math.max(.75,zoom+Number(k)))
 draw()}
 draw();host.classList.add('ready')
}
}
})()
if(new URLSearchParams(location.search).get('vaade')==='3d'){
 const go=()=>{document.querySelector('.technical [data-chain="1"]')?.click();document.querySelector('.technical')?.scrollIntoView({block:'start',behavior:'instant'})}
 requestAnimationFrame(go)
}
