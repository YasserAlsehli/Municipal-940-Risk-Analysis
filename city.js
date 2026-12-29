(()=>{
const cv=document.querySelector('#scene'),c=cv.getContext('2d'),pi=Math.PI,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let theta=.59,tilt=.565,C,S,T,U,hold=null;
function pt(x,y,z){return [360+x*C-y*S,293+(x*S+y*C)*T-z*U]}
function poly(points,fill,stroke,width=1,open=false){
 c.beginPath();for(const p of points)c.lineTo(...p);
 if(!open)c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
}
function polygon(ps,...etc){poly(ps.map(p=>pt(...p)),...etc)}
function line(ps,col,w=1){polygon(ps,null,col,w,true)}
function dot(p,r,col,glow=0){c.beginPath();c.arc(...p,r,0,pi*2);c.fillStyle=col;c.shadowColor=col;c.shadowBlur=glow*2;c.fill();c.shadowBlur=0}
function gradient(x1,y1,x2,y2,...cols){let g=c.createLinearGradient(x1,y1,x2,y2);cols.forEach((color,i)=>g.addColorStop(i/(cols.length-1),color));return g}
function light(x,y,rx,ry,col){c.save();c.translate(x,y);c.scale(rx,ry);let g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,col);g.addColorStop(1,'#0d5a9100');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}
function ring(x,y,z,w,d,r=0){let l=x-w/2,a=y-d/2,b=x+w/2,f=y+d/2;return [[l+r,a,z],[b-r,a,z],[b,a+r,z],[b,f-r,z],[b-r,f,z],[l+r,f,z],[l,f-r,z],[l,a+r,z]]}
function box(x,y,z,w,d,h,top,front,side,edge='',r=0){
 let b=ring(x,y,z,w,d,r),t=ring(x,y,z+h,w,d,r);
 for(let j=0;j<8;j++){let k=(j+1)%8;
 if(pt(...b[j])[0]<=pt(...b[k])[0])continue;
 polygon([b[j],b[k],t[k],t[j]],j%4===0?front:side,edge,.65)}
 polygon(t,top,edge,.85)
}
const teal=['#3aeee2','#0e999a','#0a727c'],stone=['#f0f8ef','#a4c5cf','#6087a3'],metal=['#658bac','#2e5676','#183c5d'],glass=['#2c7095','#183b60','#0b294b'];
function cylinder(x,y,z,r,h,top,colors,edge){
 let [a,b]=pt(x,y,z),q=b-U*h;
 c.beginPath();c.ellipse(a,b,r,r*T,0,0,pi);
 c.lineTo(a-r,q);c.ellipse(a,q,r,r*T,0,pi,0,true);c.closePath();
 c.fillStyle=gradient(a-r,b,a+r,b,...colors);c.fill();
 if(edge){c.strokeStyle=edge;c.lineWidth=1;c.stroke()}
 c.beginPath();c.ellipse(a,q,r,r*T,0,0,2*pi);c.fillStyle=top;c.fill();if(edge)c.stroke()
}
function tree(x,y,h){
 let s=h/35;cylinder(x,y,2,1.6*s,14*s,'#645148',['#503c40','#b9a891']);
 for(let i=0;i<3;i++){
 let r=(10-i*1.8)*s,z=(13+i*7)*s;
 for(let j=0;j<10;j++){
 let a=j*pi/5,b=a+pi/5;
 if(Math.sin((a+b)/2+theta)<-.15)continue;
 polygon([[x+r*Math.cos(a),y+r*Math.sin(a),z],[x+r*Math.cos(b),y+r*Math.sin(b),z],[x,y,z+15*s]],['#0e8177','#0e9b85','#19baa0','#26c4a5','#177b75'][Math.floor((Math.cos(a+theta)+1)*2)])
 }}
}
const stops=[[151,-127,88],[-154,-123,118],[-149,129,47],[142,128,60],[0,0,121]];
const roads=[[151,-94],[151,-64],[72,-64],[-72,-64],[-150,-64],[-150,-90],[-150,-64],[-72,-64],[-72,64],[-150,64],[-150,97],[-150,64],[-72,64],[72,64],[143,64],[143,101],[143,64],[72,64],[0,64],[0,36]];
const targets=[1,5,10,15,19];
const slate=['#446278','#263c57','#152c43'],pale=['#aec4cf','#7393a6','#4a6a85'];
function tower(x,y,w,d,h,i,style=0){
 const active=selected===i,accent=active?'#ffbe60':i>=0?'#55efcd':'#74a8cf',base=style===2?pale:slate;
 box(x,y,3,w+6,d+5,5,...base,'#50768a',2);
 box(x,y,8,w,d,h-9,...(style===2?stone:glass),'#4d8cab',1);
 const floors=Math.max(1,Math.floor((h-14)/10));
 const col=style===2?'#25465c':'#57a4c1';
 for(let j=0;j<floors;j++){
  const z=12+j*((h-12)/floors);
  for(let k=0;k<2;k++){
   const len=k?d:w, n=Math.floor(len/7),pitch=(len-4)/n;
   for(let a=0;a<n;a++){
    let l=-len/2+2+pitch*a,r=l+pitch*.70;
    const coords=(t,v)=>k?[x+w/2+.2,y+t,v]:[x+t,y+d/2+.2,v];
    const shade=(Math.abs(x+2*y+j*19+a*7+k*3)%17);
    polygon([coords(l,z),coords(r,z),coords(r,z+5.8),coords(l,z+5.8)],shade<3?'#ffe3a6':shade<7?(k?'#3a7293':col):style===2?'#246187':(k?'#0b253b':'#0c324d'))
   }
  }
 }
 if(style===1){
  for(let k=-1;k<=1;k++){
   const t=k*(w/2-1);
   line([[x+t,y+d/2+.6,10],[x+t,y+d/2+.6,h]],'#b9d3df',2.3)
  }
 }
 box(x,y,h-1,w+2,d+2,2,accent,accent,accent);
 box(x,y,h+1,w+4,d+4,3,...base,'#7897ab',2);
 box(x,y,h+4,w-3,d-3,1,...glass);
 if(style===1){
  box(x,y,h+5,w*.64,d*.6,6,...metal,'#62869b');
  box(x,y,h+11,w*.62,d*.58,2,accent,accent,accent)
 }else{
  box(x-w*.17,y-3,h+5,w*.32,d*.35,4,...metal);
  for(let s of [-4,4])cylinder(x+w*.21,y+s,h+5,3,3,'#b3d6d9',['#577285','#253a4f'])
 }
 if(i>=0){
  box(x,y+d/2+1,8,12,3,11,'#274556','#123343','#375270');
  box(x,y+d/2+3,19,17,7,2,accent,accent,accent);
  const [u,v]=pt(x,y,h+6);light(u,v,46,28,active?'#fcb63b55':'#1dc7d733');
 }
}
function car(x,y,vertical,paint){
 const b=(z,w,h,d,p)=>box(x,y,z,vertical?h:w,vertical?w:h,d,...p);
 b(1,14,7,4,paint);b(5,8,6,3,glass);b(8,6,6,.8,paint)
}
function ground(){
 light(360,353,325,190,'#0bb5b24d');
 const edge='#366282';
 box(0,0,-34,454,403,17,...glass,edge,14);
 box(0,0,-17,452,401,2,...teal,'#6dd9f7',13);
 box(0,0,-15,451,400,14,...slate,edge,13);
 box(0,0,-1,447,396,1,'#102939','#112a42','#133c58','#447b94',12);
 for(let k of [-1,1]){
  const x=k*72,y=k*64;
  for(let j=-182;j<184;j+=13){
   line([[x,j,0],[x,j+6,0]],'#86adbe',1);
   line([[j,y,0],[j+6,y,0]],'#86adbe',1);
  }
  for(let g of [-1,1]){
   for(let n=-9;n<10;n+=4){
    line([[x+n,64*g+17,0],[x+n+2,64*g+17,0]],'#96b0bc',4);
    line([[x+17,y+n,0],[x+17,y+n+2,0]],'#96b0bc',4)
   }
  }
 }
 for(let x of [-144,0,144])for(let y of [-128,0,128]){
  const main=stops.findIndex(([a,b])=>Math.abs(a-x)<60&&Math.abs(b-y)<58);
  box(x,y,0,113,97,3,'#37586a','#23516b','#1e4757','#508298',6);
  box(x,y,3,105,89,1,main<0?'#284958':'#345766','#315566','#1d3844','#476782',4);
  if(main===selected){
   c.shadowColor='#ef9135';c.shadowBlur=14;
   polygon(ring(x,y,4,111,95,6),null,'#ffc572',2.4);
   c.shadowBlur=0
  }
 }
 line(roads.map(([x,y])=>[x,y,4]),'#185469',6);
 c.shadowBlur=8;c.shadowColor='#4be5d3';
 line(roads.slice(0,targets[selected]+1).map(([x,y])=>[x,y,4]),'#54ecdc',2.3);c.shadowBlur=0;
 for(let x of [-72,72])for(let y of [-64,64])dot(pt(x,y,4),3,'#ccfff4',7);
}
const objects=[];
function add(x,y,fn){objects.push({x,y,fn})}
function building(x,y,w,d,h,i=-1,sty=0){add(x,y,()=>tower(x,y,w,d,h,i,sty))}
function trees(x,y,n,step=14){for(let i=0;i<n;i++){let a=x+i*step;add(a,y,()=>tree(a,y,17+i%3*4))}}
for(const [i,[x,y,h]] of stops.entries()){
 building(x,y,i===4?56:50,i===4?50:42,h,i,i===4||i===1?1:2);
 if(i===4){
  building(-40,0,18,40,62);building(40,0,18,40,62);
  add(0,27,()=>{for(let j=0;j<4;j++)box(0,31+j*3,4,29+j*2,4,4-j,...stone)});
  trees(-44,36,2);trees(29,36,2)
 }else{
  const bx=x+(x<0?41:-41);building(bx,y-4,19,38,i%2?32:27);
  trees(x-31,y+34,2);trees(x+14,y+34,2);
 }
}
building(-13,-131,41,47,47);building(28,-143,23,26,64);building(28,-108,24,21,22,-1,2);trees(-44,-94,4);
building(-161,-6,32,51,46,-1,2);building(-117,-18,33,28,29);trees(-130,26,3);
building(124,-12,36,39,34);building(166,-7,24,50,52);trees(102,32,6);
for(const x of [-36,36])building(x,122,20,45,23,-1,2);
add(0,125,()=>{cylinder(0,125,4,20,3,'#36bcbb',['#64d7de','#204f6f']);cylinder(0,125,7,12,1,'#4bcdd4',['#44aeb8','#139ead']);cylinder(0,125,8,3,14,'#e5fbfd',['#6beadb','#adf4ee'])});trees(-42,165,7);
for(let [x,y,v,color] of [[-62,-147,true,stone],[81,111,true,teal],[-80,26,true,stone],[97,-73,false,stone],[-111,74,false,teal],[116,74,false,stone],[26,-55,false,metal]])add(x,y,()=>car(x,y,v,color));
for(let x of [-91,91])for(let y of [-86,-32,33,86]){
 add(x,y,()=>{line([[x,y,4],[x,y,19],[x-Math.sign(x)*6,y,19]],'#a2c5cd',1.2);dot(pt(x-Math.sign(x)*6,y,19),1.9,'#ffe9ad',9)})
}
const pins=all('.pin'),base=document.createElement('canvas');base.width=cv.width;base.height=cv.height;
const buffer=base.getContext('2d'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
let travel=[],start=0,frame=0,visible=true;
function render(){
 C=Math.cos(theta);S=Math.sin(theta);T=Math.sin(tilt);U=Math.cos(tilt);
 c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,720,550);c.lineJoin='round';
 ground();
 objects.sort((a,b)=>(a.x-b.x)*S+(a.y-b.y)*C).forEach(o=>o.fn());
 stops.forEach(([x,y,z],i)=>{
  let [a,b]=pt(x,y,z+15);
  pins[i].style.left=(a/7.2)+'%';
  pins[i].style.top=((b-20)/5.5)+'%';
 });
 buffer.clearRect(0,0,1440,1100);buffer.drawImage(cv,0,0);
 const k=targets[selected],j=selected?targets[selected-1]:0;
 travel=roads.slice(j,k+1).map(([x,y])=>pt(x,y,4));
 cancelAnimationFrame(frame);start=performance.now();if(!hold&&visible&&!reduced.matches)frame=requestAnimationFrame(pulse)
}
function pulse(now){
 if(!visible||reduced.matches||hold)return;
 const t=(now-start)/1000;if(t>3.5){c.clearRect(0,0,720,550);c.drawImage(base,0,0,720,550);return}
 const distances=travel.slice(1).map(([x,y],k)=>Math.hypot(x-travel[k][0],y-travel[k][1]));
 let dist=Math.min(1,t/2.6)*distances.reduce((s,d)=>s+d,0);
 let p=travel[travel.length-1];
 for(let j=0;j<distances.length;j++){
  const d=distances[j];
  if(dist<=d){p=travel[j].map((a,k)=>a+(travel[j+1][k]-a)*dist/d);break}
  dist-=d
 }
 c.clearRect(0,0,720,550);c.drawImage(base,0,0,720,550);
 dot(p,8+Math.sin(t*7)*2,'#ffb83e70');dot(p,4,'#ffcc69',10);dot(p,1.7,'white');
 frame=requestAnimationFrame(pulse)
}
const vista=$('.vista');
cv.onpointerdown=e=>{if(e.isPrimary){hold=[e.clientX,theta];cv.setPointerCapture(e.pointerId)}};
cv.onpointermove=e=>{if(!hold)return;theta=clamp(hold[1]+(e.clientX-hold[0])*.003,.34,.92);render()};
cv.onlostpointercapture=()=>{hold=null;render()};
$('#reset').onclick=()=>{theta=.59;render()};
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)render()}).observe(vista);
window.drawCity=render;render()
})();
