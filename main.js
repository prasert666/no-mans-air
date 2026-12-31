import * as T from './three.mjs'
const r=new T.WebGLRenderer({antialias:true}),s=new T.Scene,c=new T.PerspectiveCamera(76,1,.035,100),g=glass.getContext('2d'),ui=document.querySelector('section'),button=document.querySelector('button')
document.body.append(r.domElement)
const {sin,cos,random:R,PI}=Math,rand=n=>(R()-.5)*n,path=d=>1.35*sin(d*.19)+.62*sin(.37*d),V=T.Vector3
s.fog=new T.FogExp2(0x899799,.061);s.background=s.fog.color
s.add(new T.HemisphereLight(0xdce9f5,0x776451,1.35))
let sun=new T.DirectionalLight(0xffefd7,2);sun.position.set(-4,7,-4);s.add(sun)
function texture(draw,n=256){
 let a=document.createElement('canvas');a.width=a.height=n;draw(a.getContext('2d'),n)
 let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;return t
}
function grain(base,stretch){
 return texture((a,n)=>{
 a.fillStyle=base;a.fillRect(0,0,n,n)
 for(let i=0;i<24000;i++){a.fillStyle=R()<.56?'#08050035':'#fff4d51b';a.fillRect(R()*n,R()*n,R()*stretch+1,R()*2)}
 for(let i=0;i<300;i++){a.fillStyle='#100c0633';a.fillRect(R()*n,R()*n,R()*stretch*3,R()*6)}
 })
}
const wood=grain('#695341',32),dirt=grain('#49382b',3),cloth=grain('#85765a',4),cube=new T.BoxGeometry(),ball=new T.SphereGeometry(1,10,7),groups=new Map(),tmp=new T.Object3D()
for(let i=0;i<ball.attributes.position.count;i++){
 let p=ball.attributes.position;for(let k of ['X','Y','Z']){let v=p['get'+k](i);p['set'+k](i,Math.sign(v)*Math.abs(v)**.62)}
}
ball.computeVertexNormals()
function put(x,y,z,w,h,l,color,map=null,rx=0,ry=0,rz=0,geo=cube){
 let key=(map?.id||0)+'/'+geo.id
 if(!groups.has(key))groups.set(key,{geo,map,items:[]})
 tmp.position.set(x,y,z);tmp.rotation.set(rx,ry,rz);tmp.scale.set(w,h,l);tmp.updateMatrix()
 groups.get(key).items.push([tmp.matrix.clone(),new T.Color(color)])
}
function rod(a,b,w,col=0x221f1a){
 let v=b.clone().sub(a),m=a.clone().lerp(b,.5)
 tmp.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize())
 let {x,y,z}=tmp.rotation;put(...m,w,a.distanceTo(b),w,col,null,x,y,z)
}
let lamps=[]
for(let i=-3;i<54;i++){
 let d=i*2,x=path(d),ang=-Math.atan((path(d+1)-path(d-1))/2)
 put(x,-.1,-d,7,.2,2.2,0x998e81,dirt)
 for(let j=0;j<7;j++){
 let q=d+j*.29-1
 if(Math.abs(q-74.4)<2||Math.abs(q-56.5)<2){
 for(let n=0;n<17;n++)put(path(q)+rand(2.6),.022,-q+rand(.3),.08+R()*.23,.03+R()*.055,.08+R()*.15,0x927969,dirt,0,R(),0,ball)
 continue
 }
 put(path(q)+rand(.1),.033+rand(.025),-q,1.26+rand(.16),.08,.258,0x8c8173,wood,rand(.06),ang+rand(.07),rand(.05))
 }
 for(let side of [-1,1]){
 let a=x+side*1.65,H=1.89+rand(.19)
 if(i===15&&side===-1)continue
 put(a+side*1.6,.81,-d,3,1.9,2.55,0x998979,dirt)
 for(let j=0;j<8;j++)put(a+rand(.07),.13+j*.24,-d,2.35,.226,.13,0xada499-j*0x050505,wood,rand(.03),PI/2+ang,rand(.038))
 put(a-side*.17,1,-d,.19,2.32,.2,0x776c61,wood,rand(.09),ang,side*.08)
 for(let j=0;j<6;j++){
 let q=d+(j%3)*.68+(j>=3?.32:0)-1
 put(path(q)+side*(1.72+rand(.19)),H+.25*Math.floor(j/3)+rand(.07),-q,.36,.17,.39,0xd1c9b0,cloth,rand(.18),ang+rand(.3),rand(.15),ball)
 }
 for(let j=0;j<25;j++)put(a-side*(.25+R()*.55),.02,-d+rand(2),R()*.22,R()*.19,R()*.21,0x645546,dirt,0,R(),0,ball)
 if(i%3===0){
 let b=new V(a+side*.65,3.55+rand(.8),-d)
 rod(new V(a,1,-d),b,.105)
 for(let h of [0,.45]){
 let prev=b.clone();prev.y-=h
 for(let k=1;k<=30;k++){
 let t=k/30,p=new V(path(d+6*t)+side*2.3,b.y-h-.48*sin(PI*t),-d-6*t)
 rod(prev,p,.021);if(k%3===0)rod(p.clone().add(new V(0,-.1,.07)),p.clone().add(new V(0,.1,-.07)),.019);prev=p
 }}
 }
 if(R()<.72){
 let base=new V(a+side*(2+R()*11),1,-d),top=base.clone().add(new V(rand(3),3+R()*7,rand(2)))
 rod(base,top,.26)
 for(let j=0;j<9;j++){
 let m=base.clone().lerp(top,.36+R()*.61),end=m.clone().add(new V(rand(3),R()*1.7,rand(3)))
 rod(m,end,.085);rod(end,end.clone().add(new V(rand(1),R(),rand(1))),.04)
 }}
 if(i%6===1&&side===(i%12===1?-1:1)){
 let p=new V(a-side*.35,1.37,-d)
 lamps.push(p);put(p.x,1.56,-d,.2,.08,.2,0x181510);put(p.x,1.19,-d,.2,.07,.2,0x181510)
 }
 }}
for(let {geo,map,items} of groups.values()){
 let mesh=new T.InstancedMesh(geo,new T.MeshStandardMaterial({map,roughness:map===wood?.39:.8,bumpMap:map,bumpScale:map===wood?.012:.006}),items.length)
 items.forEach(([m,col],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,col)});s.add(mesh)
}
const haze=texture(a=>{
 let f=a.createRadialGradient(128,128,0,128,128,128);f.addColorStop(0,'white');f.addColorStop(.45,'#ffffff88');f.addColorStop(1,'#ffffff00');a.fillStyle=f;a.fillRect(0,0,256,256)
})
function sprite(col,size,opacity,add=false){
 let o=new T.Sprite(new T.SpriteMaterial({map:haze,color:col,opacity,transparent:true,depthWrite:false,fog:false,blending:add?T.AdditiveBlending:T.NormalBlending}))
 o.scale.setScalar(size);s.add(o);return o
}
for(let p of lamps){
 let o=new T.Mesh(cube,new T.MeshBasicMaterial({color:0xffdc86}));o.scale.set(.12,.29,.12);o.position.copy(p);s.add(o)
 sprite(0xff891f,1.8,.56,true).position.copy(p)
}
let lamp=new T.PointLight(0xff8832,5,4),flash=new T.PointLight(0xff7822,0,15),fire=sprite(0xff8726,10,0,true)
s.add(lamp,flash)
let clouds=Array.from({length:155},(_,i)=>[sprite(i%3?0xb7af25:0x756e15,3+R()*6,.74),rand(10),R()*5,R()*14])
let smoke=Array.from({length:74},()=>[sprite(0x303638,4+R()*10,.27),rand(28),R()*7,R()*29])
let rain=new Float32Array(1200*6),buf=new T.BufferGeometry()
buf.setAttribute('position',new T.BufferAttribute(rain,3));let drops=new T.LineSegments(buf,new T.LineBasicMaterial({color:0xc2d7de,transparent:true,opacity:.27}));drops.frustumCulled=false;s.add(drops)
let shot=new T.Mesh(cube,new T.MeshBasicMaterial({color:0xffda88}));s.add(shot)
let W,H,mask=document.createElement('canvas'),m=mask.getContext('2d')
const target=new T.WebGLRenderTarget(1,1),post=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,0,1)
const uniforms={sceneTex:{value:target.texture},pulse:{value:0},time:{value:0}}
post.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 v;uniform sampler2D sceneTex;uniform float pulse,time;
 void main(){
 vec2 q=(v-.5)*vec2(4.,2.2);q.x-=smoothstep(-.32,.32,q.x)*2.-1.;
 float k=dot(q,q);
 vec2 p=v+q*vec2(.024,.043)*(k-.9)+.0018*sin(19.*q.yx+q*9.)*k;
 p=.5+(p-.5)*(1.-pulse*.09);
 vec2 a=q*(.0017*k+pulse*.007);
 vec3 col=vec3(texture2D(sceneTex,p+a).r,texture2D(sceneTex,p).g,texture2D(sceneTex,p-a).b);
 col=mix(col,vec3(.69,.78,.72),pulse*.24);
 vec2 screen=v*2.-1.;
 float outer=smoothstep(.26,1.23,dot(screen,screen));
 float edge=max(.58*smoothstep(.25,1.1,k),outer);
 vec2 pixel=1./vec2(textureSize(sceneTex,0));
 vec3 corners=(texture2D(sceneTex,p+pixel*.68).rgb+texture2D(sceneTex,p-pixel*.68).rgb+
 texture2D(sceneTex,p+pixel*vec2(.68,-.68)).rgb+texture2D(sceneTex,p-pixel*vec2(.68,-.68)).rgb)*.25;
 col=mix(col,corners,.46);
 vec2 radius=vec2(.005,.009)*(.14+edge+2.*pulse);
 vec3 blur=vec3(0.);
 for(int i=0;i<10;i++){
 float a=float(i)*2.39996;
 blur+=texture2D(sceneTex,p+radius*sqrt(float(i))*.62*vec2(cos(a),sin(a))).rgb*.1;
 }
 col=mix(col,blur,clamp(.19+.76*edge+pulse,0.,.95));
 col+=max(blur-.32,0.)*.36;
 col*=mix(vec3(1.03,1.,.96),vec3(.62,.81,1.05),edge);
 col+=vec3(.002,.009,.023)*edge;
 col*=1.-.23*outer;
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 
 }` })))
function block(parent,x,y,z,w,h,l,col,map=wood){
 let o=new T.Mesh(cube,new T.MeshStandardMaterial({color:col,map}));o.position.set(x,y,z);o.scale.set(w,h,l);parent.add(o);return o
}
const tree=new T.Group(),ammo=new T.Group()
s.add(tree,ammo)
tree.position.set(path(42)+1.55,2.14,-42)
block(tree,0,3,0,.45,6,.47,0x645343).rotation.y=.4
for(let i=0;i<10;i++){
 let dir=i%2?1:-1
 block(tree,dir*.68,1.1+i*.5,rand(.3),.115,2,.14,0x4e4031).rotation.z=-dir*.9
}
ammo.position.set(path(59)-1.12,.1,-59)
for(let j=0;j<3;j++){
 let y=.22+j*.45
 block(ammo,0,y,0,.64,.42,1.45,0xada665)
 for(let z of [-.54,.54])block(ammo,0,y,z,.67,.45,.085,0x282925,null)
 for(let x of [-.2,0,.2]){let shell=new T.Mesh(new T.CylinderGeometry(.065,.085,.44,12),new T.MeshStandardMaterial({color:0xb69247}));shell.position.set(x,1.55,j*.26-.26);ammo.add(shell)}
}
const debris=Array.from({length:112},(_,i)=>{
 let spark=i%3===0,o=block(s,0,0,0,spark?.018:.035+R()*.12,.07+R()*.42,.055,0x654633)
 if(spark)o.material=new T.MeshBasicMaterial({color:0xffbc47})
 return [o,rand(10),2+R()*9,1+R()*5]
})
const flames=Array.from({length:55},(_,i)=>[sprite(i%3?0xff6812:0xffd75a,1,.9,true),R(),rand(2),rand(1.7)])
let blast=new T.PointLight(0xff6314,0,11);s.add(blast)
function aftermath(t,d){
 let age=t>=13.5?t-13.5:t-9,isAmmo=t>=13.5,origin=isAmmo?ammo.position:tree.position
 tree.rotation.z=.21+1.39*Math.min(1,Math.max(0,age+(isAmmo?5:0))**1.65)
 ammo.visible=!isAmmo
 blast.position.copy(origin);blast.position.y=1.9
 blast.intensity=age<0?0:(isAmmo?55:15)*(1+.3*sin(t*34))*Math.max(0,1-age/3)
 for(let [o,x,y,z] of debris){
 o.visible=age>=0&&age<2.8
 if(!o.visible)continue
 o.position.set(origin.x+(x+(isAmmo?2:-2))*age,1.95+y*age-6*age*age,origin.z+z*age)
 o.rotation.set(age*x,age*z,age*y)
 }
 for(let [o,a,x,z] of flames){
 o.visible=age>=0&&age<3
 if(!o.visible)continue
 let f=(a+age*1.6)%1,b=1+2*Math.exp(-age*3)
 o.position.set(origin.x+x*b*.68+.24*sin(t*9+a*22), (isAmmo?.32:1.75)+f*b*2.35,origin.z+z*b)
 o.scale.set(b*(1-f)*1.25,b*(1-f)*2.65,1);o.material.opacity=(1-f)*Math.min(1,3-age)
 }
}
const film=document.createElement('canvas'),f=film.getContext('2d')
let wipe=-5,blood=-5
const stains=Array.from({length:42},()=>[rand(.16),rand(.29),1+R()**4*12])
function worn(){
 film.width=W;film.height=H
 for(let side of [-1,1]){
 m.save();m.translate(W*(.5+.236*side),H*.46)
 let A=W*.265,B=H*.431
 for(let i=-65;i<=65;i++){
 let a=i*PI/180,x=side*sin(a),y=-cos(a)
 m.beginPath();m.moveTo(x*(A+7),y*(B+7));m.lineTo(x*(A-(i%10?1:9)),y*(B-(i%10?1:9)));m.strokeStyle='#d3c5a988';m.stroke()
 if(i%20===0){m.fillStyle='#ddceaf99';m.font='10px monospace';m.textAlign='center';m.fillText(i+'°',x*(A-21),y*(B-21)+4)}
 }
 for(let i=0;i<1800;i++){
 let a=R()*PI*2,b=R()*30
 m.fillStyle=R()<.5?'#bfa67c44':'#03040388';m.fillRect((A+b)*cos(a),(B+b)*sin(a),1+R()*3,R()*2)
 }
 for(let i=0;i<140;i++){
 let a=rand(6),b=R()*.24
 m.beginPath();m.moveTo(A*cos(a),B*sin(a));m.lineTo(A*(1-b)*cos(a+.05),B*(1-b)*sin(a+.05));m.strokeStyle='#d4e0e41c';m.lineWidth=.6;m.stroke()
 }
 m.restore()
 }
}
const smooth=(a,b,t)=>T.MathUtils.smoothstep(t,a,b)
const storm=new T.DirectionalLight(0xc8dcff,0)
storm.position.set(1,5,4);s.add(storm)
const lightning=[2.5,5.94,8.38,12.95,15.78,19.5,22.64,24.75]
const wreck=new T.Group();s.add(wreck);wreck.position.set(path(30)-1.62,0,-30)
let planks=[]
for(let j=0;j<8;j++){
 let o=block(wreck,0,.13+.24*j,0,2.25,.226,.14,0x897864)
 planks.push(o)
}
const chunks=Array.from({length:44},(_,i)=>{
 let o=new T.Mesh(ball,new T.MeshStandardMaterial({map:i<6?cloth:dirt}))
 wreck.add(o);o.scale.setScalar(i<6?.29:.04+R()*.12);o.scale.y*=.63
 return [o,.5+R()*2,1+R()*3,rand(3)]
})
const mist=Array.from({length:16},()=>[sprite(0x776a57,2,.4),R(),rand(2)])
function collapse(t){
 let age=Math.max(0,t-6.6)
 planks.forEach((o,j)=>{
 let a=Math.max(0,age-.025*j),k=smooth(0,.72,a)
 o.position.set(k*(.85+.52*sin(j*4)),Math.max(.15+j*.025,.13+j*.24+2*a-6*a*a),.45*k*cos(j))
 o.rotation.set(k*j*.37,PI/2+k*.53*sin(j),k*.08)
 })
 chunks.forEach(([o,x,y,z],i)=>{
 let a=Math.min(1.13,age)
 o.position.set(a*x,Math.max(.11,2+(i%2)*.32+y*a-7*a*a),(i%3-1)*.68+z*a)
 o.rotation.x=a*y
 })
 for(let [o,a,z] of mist){o.position.set(wreck.position.x+age*a,1+age*a,-30+z);o.material.opacity=age>0?.49*(1-smooth(0,2,age)):0}
}
const reflected=c.clone(),waterTarget=new T.WebGLRenderTarget(440,260),mirrorMatrix=new T.Matrix4()
const wet=new T.Mesh(new T.PlaneGeometry(16,108),new T.ShaderMaterial({
 transparent:true,depthWrite:false,uniforms:{reflection:{value:waterTarget.texture},projection:{value:mirrorMatrix},clock:uniforms.time},
 vertexShader:`varying vec3 world;varying vec4 coord;uniform mat4 projection;
 void main(){vec4 w=modelMatrix*vec4(position,1.);world=w.xyz;coord=projection*w;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`varying vec3 world;varying vec4 coord;uniform sampler2D reflection;uniform float clock;
 void main(){
 vec2 uv=coord.xy/coord.w*.5+.5;
 vec2 p=world.xz*3.;
 float h=fract(sin(dot(floor(p),vec2(23.4,17.2)))*2791.);
 float t=fract(clock*1.7+h),r=length(fract(p)-.5);
 float ripple=exp(-abs(r-t*.48)*70.)*(1.-t);
 uv.y+=.004*sin(p.y*55.+clock*3.)+.029*ripple;
 uv.x+=.005*sin(p.x*24.+p.y*9.+clock*4.);
 vec3 col=texture2D(reflection,uv).rgb;
 float coverage=smoothstep(-.6,.6,sin(p.x*2.+cos(p.y))+sin(p.y*3.+p.x));
 gl_FragColor=vec4(col+vec3(.21*ripple),(.14+.42*coverage)*(1.-smoothstep(3.,14.,distance(cameraPosition,world))));
 }`
}))
wet.rotation.x=-PI/2;wet.position.set(0,.071,-50);s.add(wet)
function reflect(){
 reflected.copy(c)
 reflected.position.y=.142-c.position.y
 let forward=c.getWorldDirection(new V());forward.y*=-1
 reflected.up.set(0,1,0).applyQuaternion(c.quaternion);reflected.up.y*=-1
 reflected.lookAt(forward.add(reflected.position));reflected.updateMatrixWorld()
 mirrorMatrix.multiplyMatrices(reflected.projectionMatrix,reflected.matrixWorldInverse)
 wet.visible=false
 r.clippingPlanes=[new T.Plane(new V(0,1,0),-.085)]
 r.setRenderTarget(waterTarget);r.render(s,reflected);r.clippingPlanes=[];wet.visible=true
}
const mud=Array.from({length:86},()=>[rand(.95),R()*.51,R()**4*26+1])
function splash(t){
 let a=t>=25.25?t-25.25:t-18.64
 if(a<0)return
 g.save();g.globalAlpha=(t>25.25?1:1-smooth(.5,2.5,a))*.83
 for(let [x,y,b] of mud){
 g.fillStyle='#27190f';g.beginPath()
 for(let n=0;n<32;n++){
 let theta=n*PI/16,rad=b*(1+.19*sin(theta*5+b)+.12*cos(theta*9))
 g.lineTo(W*(.5+x)+rad*cos(theta),H*(1-y*Math.min(1,a*8))+.8*a*b+rad*1.25*sin(theta))
 }
 g.fill()
 }
 g.restore()
}

const rag=document.createElement('canvas');rag.width=380;rag.height=620
{
 const a=rag.getContext('2d')
 a.beginPath();a.moveTo(32,620);a.quadraticCurveTo(93,326,23,176);a.bezierCurveTo(10,139,61,103,54,76);a.quadraticCurveTo(92,15,175,27);a.bezierCurveTo(257,44,274,6,315,103);a.lineTo(352,217);a.lineTo(303,337);a.lineTo(380,620);a.closePath();a.clip()
 let b=a.createLinearGradient(0,0,350,55)
 ;['#1b1913','#807460','#413c31','#9b8e73','#564d3e','#26231e','#726650','#17150f'].forEach((v,i)=>b.addColorStop(i/7,v))
 a.fillStyle=b;a.fillRect(0,0,380,620)
 for(let i=0;i<17;i++){
 let y=i*34
 a.beginPath();a.moveTo(0,y);a.bezierCurveTo(96,y+145,190,y-72,380,y+62)
 a.strokeStyle='#120f0a66';a.lineWidth=7+R()*15;a.shadowColor='#080600';a.shadowBlur=18;a.stroke()
 a.strokeStyle='#cab89452';a.lineWidth=3;a.stroke()
 }
 a.shadowBlur=0
 for(let i=0;i<39000;i++){a.fillStyle=R()<.5?'#fff1c833':'#09080155';a.fillRect(R()*380,R()*620,1+R()*4,1)}
}
function wipeCloth(x,y,k){
 g.save();g.translate(x,y);g.rotate(-.27);g.scale(k,k);g.filter='blur(3px)';g.drawImage(rag,-190,-126);g.restore()
}
function lensFX(t,u,shock){
 let age=t-wipe,k=H/560,progress=Math.min(1,Math.max(0,age/.95)),x=W*(1.17-1.34*progress),y=H*(.9-.48*sin(PI*progress))
 f.clearRect(0,0,W,H)
 for(let side of [-1,1]){
 let a=f.createRadialGradient(W*(.5+side*.17),H*.76,0,W*(.5+side*.17),H*.76,H*.45)
 a.addColorStop(0,'rgba(201,218,208,'+(.31+.15*sin(u*5))+')');a.addColorStop(1,'#c7ddd000')
 f.fillStyle=a;f.fillRect(0,0,W,H)
 }
 if(blood>0){
 f.save();f.translate(W*.84,H*.69);f.scale(k,k)
 for(let [a,b,size] of stains){
 let yy=b*540+Math.min(40,(t-blood)*size)
 f.fillStyle='#570800cc';f.beginPath();f.ellipse(a*830,yy,size,size*1.35,0,0,7);f.fill()
 f.fillStyle='#ffae8855';f.fillRect(a*830-size*.5,yy-size,size*.6,1)
 }
 f.restore()
 }
 if(age>.95&&blood<wipe)blood=-5
 if(age>=0&&age<3){
 f.globalCompositeOperation='destination-out';f.globalAlpha=Math.min(1,(3-age)/2)
 f.beginPath();for(let j=0;j<=progress*100;j++)f.lineTo(W*(1.17-.0134*j),H*(.9-.48*sin(PI*j/100)))
 f.lineWidth=H*.34;f.lineCap='round';f.stroke();f.globalAlpha=1;f.globalCompositeOperation='source-over'
 }
 splash(t)
 g.drawImage(film,0,0)
 if(age>=0&&age<.95)wipeCloth(x,y,k)
 if(shock>.08){
 g.strokeStyle='rgba(220,240,255,'+shock*.67+')';g.lineWidth=1.6
 for(let i=0;i<130;i++){let a=R()*PI*2,l=R()*W*.55;g.beginPath();g.moveTo(W/2+l*cos(a),H*.43+l*sin(a));g.lineTo(W/2+(l+42)*cos(a),H*.43+(l+42)*sin(a));g.stroke()}
 }
}

// Keep the grain on the glass and scenery at the same scale.
const emulsion=document.createElement('canvas'),ec=emulsion.getContext('2d')
emulsion.width=emulsion.height=384
const pixels=ec.createImageData(384,384)
for(let i=0;i<pixels.data.length;i+=4){
 let n=(R()+R()-1)
 pixels.data.fill(n>0?255:0,i,i+3)
 pixels.data[i+3]=Math.abs(n)*(n>0?14:23)
}
ec.putImageData(pixels,0,0)
const grit=g.createPattern(emulsion,'repeat')
function softenRim(){
 const copy=document.createElement('canvas');copy.width=W;copy.height=H
 copy.getContext('2d').drawImage(mask,0,0)
 m.save();m.clearRect(0,0,W,H)
 m.filter='blur('+Math.max(3,H*.009)+'px)';m.drawImage(copy,0,0)
 m.filter='blur(1px)';m.globalAlpha=.27;m.drawImage(copy,0,0)
 m.restore()
 let shade=m.createLinearGradient(0,0,0,H)
 for(let [stop,color] of [[0,'#060910ff'],[.057,'#080d17dd'],[.145,'#10203800'],[.78,'#0b132000'],[1,'#060810fe']])shade.addColorStop(stop,color)
 m.fillStyle=shade;m.fillRect(0,0,W,H)
}
onresize=()=>{
 W=glass.width=mask.width=innerWidth;H=glass.height=mask.height=innerHeight
 r.setSize(W,H);c.aspect=W/H;c.updateProjectionMatrix()
 m.fillStyle='#040504';m.fillRect(0,0,W,H)
 let lens=new Path2D()
 for(let side of [-1,1]){
 let x=W*(.5+.236*side),y=H*.46,A=W*.265,B=H*.431
 lens.moveTo(x+A,y);lens.ellipse(x,y,A,B,0,0,7)
 for(let [b,color] of [[32,'#10100f'],[24,'#252621'],[22,'#0e100e'],[13,'#363730'],[11,'#181917'],[5,'#030504']]){
 m.beginPath();m.ellipse(x,y,A+b,B+b,0,0,7);m.strokeStyle=color;m.lineWidth=4;m.stroke()
 }
 for(let j=0;j<20;j++){let t=j*PI/10;m.beginPath();m.arc(x+(A+18)*cos(t),y+(B+18)*sin(t),3,0,7);m.fillStyle='#42423a';m.fill()}
 }
 m.save();m.clip(lens);m.clearRect(0,0,W,H)
 for(let side of [-1,1]){
 m.save();m.translate(W*(.5+.236*side),H*.46);m.scale(W*.265,H*.431)
 let f=m.createRadialGradient(0,0,.42,0,0,1);f.addColorStop(0,'#11180000');f.addColorStop(.87,'#142b4545');f.addColorStop(1,'#040b16df')
 m.fillStyle=f;m.fillRect(side===1?-.89:-1,-1,1.89,2);m.restore()
 }
 m.restore()
 for(let i=0;i<8;i++){m.beginPath();m.arc(W/2,H*1.12,H*.37-i*6,0,7);m.fillStyle='#080907';m.fill();m.strokeStyle=i%2?'#22231e':'#10110f';m.lineWidth=3;m.stroke()}
 worn();softenRim();m.save();m.clip(lens)
 for(let j=0;j<W*.48;j++){
 let x=R()*W,y=R()*H,b=.4+R()**5*5
 m.beginPath();m.ellipse(x,y,b,b*1.35,0,0,7);m.fillStyle='#07131532';m.fill();m.strokeStyle='#e2faff40';m.lineWidth=.65;m.beginPath();m.arc(x,y,b,1,2.4);m.stroke()
 }
 m.restore();target.setSize(W,H)
};onresize()
let ac,noise,master
function sound(freq,dur,vol,delay=0){
 if(!ac)return
 let o=ac.createBufferSource(),f=ac.createBiquadFilter(),v=ac.createGain(),t=ac.currentTime+delay
 o.buffer=noise;o.loop=true;f.frequency.value=freq;v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.0001,t+dur)
 o.connect(f).connect(v).connect(master);o.start(t);o.stop(t+dur)
}
let eventIndex=0,lastShot=-1
let start=0,next=0,bullet=0,step=0,breath=0,hit=-5
button.onclick=()=>{
 ac??=new AudioContext();ac.resume()
 if(!noise){noise=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);let a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=rand(2)
 master=ac.createDynamicsCompressor();master.connect(ac.destination)}
 sound(5200,110,.105);sound(145,90,.8)
 for(let when of lightning){sound(93,4.4,2.7,when+.39);sound(212,2,.61,when+.64)}
 for(let when of [18.64,25.25]){sound(126,1.4,4,when);sound(1850,.65,.82,when);sound(430,2,.72,when+.13)}
 eventIndex=0;wipe=blood=hit=-5;start=performance.now();next=bullet=step=breath=0;ui.hidden=true
}
function frame(now){
 requestAnimationFrame(frame)
 let t=start?Math.max(0,(now-start)/1000):0,u=now/1000,d=Math.min(t,20)*4,p=t*10.8,X=path(d),shock=start?Math.exp(-6*(t-hit)):0
 let fall=smooth(18.08,18.68,t)-smooth(19.38,20.72,t),last=smooth(24.68,25.31,t),down=fall+last
 let turn=smooth(20.37,21.52,t),glance=smooth(7.59,8.05,t)-smooth(8.27,8.83,t)
 d=Math.min(t,18.57)*4-4.5*Math.min(3.96,Math.max(0,t-21.26))
 X=path(d);collapse(t)
 let bolt=0
 for(let when of lightning){let a=t-when;if(a>=0)bolt+=Math.exp(-a*7)*(.65+.35*cos(a*40))}
 storm.intensity=bolt*7
 let events=[1.1,3.55,6.6,9,13.5,16.3],event=events[eventIndex]
 if(start&&t>=event){
 eventIndex++;hit=event;let direct=event===9||event===13.5
 flash.position.set(X+(R()<.5?-1:1)*2.1,3,-d-2-R()*9)
 if(event===6.6)flash.position.set(wreck.position.x,1.7,-30)
 if(direct){flash.position.copy(event===9?tree.position:ammo.position);flash.position.y=2;for(let i=0;i<9;i++)sound(1400,.36,.48,R()*.85)}
 fire.position.copy(flash.position)
 sound(170,2.9,5);sound(1800,.38,.65);sound(72,4,4,.1)
 }
 let dt=t-hit,stagger=Math.exp(-3.3*dt)*sin(dt*9),dip=Math.exp(-(((t-10.55)*3)**2))
 shock=Math.exp(-6*dt)
 d-=1.1*stagger;X=path(d);aftermath(t,d)
 if(start&&((t>4.65&&wipe<0)||(t>11.8&&wipe<10))){wipe=t;sound(950,1.3,.52)}
 if(start&&t>step&&(t<18.55||t>21.26&&t<25)){step=t+.29;sound(220,.45,1.3);sound(2900,.21,.17)}
 if(start&&t>breath){breath=t+1.24;sound(700,1.35,.61);sound(1220,1.1,.37,.62)}
 if(start&&t>bullet&&t<18){
 lastShot=t
 if((t>2&&t<4&&blood<0)||(t>10&&t<11.7&&blood<9)||(t>14&&blood<13))blood=t
 bullet=t+.13+R()*.68;sound(5100,.13,.43);sound(360,.76,.9)
 shot.position.set(X,1.6+R()*1.6,-d-3-R()*8);shot.scale.set(6,.018,.02);shot.rotation.set(0,rand(1),rand(.39))
 }
 shot.visible=!!start&&t-lastShot<.075&&t>=lastShot
 flash.intensity=shock*490;fire.material.opacity=shock*1.6
 lamp.position.copy(lamps.reduce((a,b)=>Math.abs(a.z+d+2-4*turn)<Math.abs(b.z+d+2-4*turn)?a:b))
 c.position.set(X+.38*stagger+.085*sin(p)+shock*rand(.19),1.49-.38*dip-.35*Math.abs(stagger)+.063*sin(2*p)+shock*rand(.22),-d)
 c.rotation.order='YXZ';c.rotation.set(.019*sin(2*p)+shock*rand(.13),-Math.atan((path(d+4)-X)/4)+.032*sin(p)+.04*sin(u),.21*stagger+.043*sin(p)+shock*rand(.12))
 c.position.y=T.MathUtils.lerp(c.position.y,.195+.012*sin(6*t),down)
 c.position.x+=.29*fall-.3*last
 let angle=-Math.atan((X-path(d-4))/4)
 c.rotation.y=T.MathUtils.lerp(c.rotation.y,PI+angle+.06*sin(p),turn)+2.68*glance
 c.rotation.z+=.78*fall-1.07*last+.11*glance
 c.rotation.x-=.62*(smooth(18.05,18.48,t)-smooth(18.53,18.94,t))+.18*down+.5*(smooth(24.68,25.11,t)-smooth(25.12,25.57,t))
 for(let i=0;i<rain.length;i+=6){
 let x=X+rand(13),y=R()*9,z=-d-R()*16*(turn+glance>.5?-1:1);rain.set([x,y,z,x+.054,y-.41,z+.04],i)
 }
 buf.attributes.position.needsUpdate=true
 smoke.forEach(([o,x,y,z],i)=>{o.position.set(X+x+sin(u+i),3+y+sin(u*.4+i),-d-z-5)})
 let front=117-2.6*Math.min(t,18)-d-1.1*Math.max(0,t-18)
 let gas=(1-smooth(-2,22,front))*(1-.79*smooth(19.8,22,t))+.72*smooth(24.6,26.6,t)
 clouds.forEach(([o,x,y,z],i)=>{o.visible=front<34;o.material.rotation=.15*sin(u+i);o.position.set(path(d+front+z)+x+sin(u+i),y+.65*sin(i+u*1.4),-d-front-z);o.material.opacity=Math.min(.83,(34-front)/12)*(1-.79*smooth(18,19.5,t))})
 s.fog.color.set(0x899799).lerp(new T.Color(0xc5b526),gas);s.fog.density=.061+gas**4*.32;s.fog.color.lerp(new T.Color(0xe4eeff),bolt*.77)
 uniforms.pulse.value=Math.max(shock,.55*bolt,Math.exp(-6*Math.abs(t-18.64)),Math.exp(-6*Math.abs(t-25.25)));uniforms.time.value=u
 reflect();r.setRenderTarget(target);r.render(s,c);r.setRenderTarget(null);r.render(post,eye)
 g.clearRect(0,0,W,H)
 lensFX(t,u,shock)
 g.drawImage(mask,0,-15+4*sin(u*4)+3*sin(p)+shock*rand(14),W,H+30)
 g.save();g.translate(-Math.floor(u*24)*127%384,-Math.floor(u*24)*83%384)
 g.fillStyle=grit;g.fillRect(0,0,W+384,H+384);g.restore()
 if(t>25.85){g.fillStyle='rgba(4,5,4,'+Math.min(1,(t-25.85)/1.65)+')';g.fillRect(0,0,W,H)}
 if(t>=27.5){blood=wipe=hit=-5;ac.close();ac=noise=null;start=0;ui.hidden=false;button.textContent='↻  RUN AGAIN'}
}
requestAnimationFrame(frame)
