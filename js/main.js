function rnd(a,b){return a+Math.random()*(b-a)}
var pg=[].slice.call(document.querySelectorAll(".page")),cur=0,pv=document.getElementById("pv"),nx=document.getElementById("nx");
function show(n){if(typeof art2!=="undefined"&&art2)ocultar();cur=n;pg.forEach(function(p,i){p.classList.toggle("on",i===n)});pv.disabled=n===0;nx.disabled=n===pg.length-1;size();window.scrollTo(0,0)}
pv.onclick=function(){if(cur>0)show(cur-1)};nx.onclick=function(){if(cur<pg.length-1)show(cur+1)};
document.addEventListener("keydown",function(e){if(!document.getElementById("ov").hidden||(e.target.closest&&e.target.closest(".p,.sstage,input,.pl")))return;if(e.key==="ArrowLeft")pv.onclick();if(e.key==="ArrowRight")nx.onclick()});
function pop(b){b.classList.remove("pop");void b.offsetWidth;b.classList.add("pop")}
function live(t){document.getElementById("live").textContent=t}

/* ---- Página 1: humo y salpicadura ---- */
var cv=document.getElementById("cv"),cx=cv.getContext("2d"),im=document.getElementById("im"),W=0,H=0,S=1,P=[],R=[],D=[],run=false,last=0;
var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function size(){var r=cv.getBoundingClientRect();if(!r.width)return;W=cv.width=Math.round(r.width);H=cv.height=Math.round(r.height);S=W/363}
window.addEventListener("resize",size);window.addEventListener("orientationchange",size);im.addEventListener("load",size);
var VOL=[[0.40,0.31,1]];
function puff(e){P.push({x:e[0]*W+rnd(-3,3)*S,y:e[1]*H,vx:rnd(.1,.4)*S*(reduce?0:1),vy:-rnd(.35,.7)*S*e[2],r:rnd(3,6)*S*e[2],g:rnd(.05,.1)*S,age:0,life:rnd(3.5,5.5),a:.7,c:[225,220,212],d:[120,115,110]})}
function splash(x,y){
 for(var k=0;k<3;k++)R.push({x:x,y:y,t:k*.18,age:0,life:1.6});
 for(var i=0;i<(reduce?6:16);i++)D.push({x:x,y:y,y0:y,vx:rnd(-1.3,1.3)*S,vy:-rnd(2.4,4.4)*S,r:rnd(1.3,2.6)*S,age:0,life:1.4});
}
function go(){if(!run){run=true;last=performance.now();requestAnimationFrame(loop)}}
function burst(kind){
 size();
 if(kind==="lago"){for(var q=0;q<3;q++)setTimeout(function(){splash(rnd(.2,.8)*W,rnd(.68,.9)*H)},q*380);go();return}
 var n=reduce?10:34,i=0;
 var t=setInterval(function(){VOL.forEach(puff);if(++i>=n)clearInterval(t)},40);go();
}
function loop(t){
 var dt=Math.min((t-last)/1000,.05);last=t;cx.clearRect(0,0,W,H);
 for(var i=P.length-1;i>=0;i--){var p=P[i];p.age+=dt;
  if(p.age>=p.life){P.splice(i,1);continue}
  var u=p.age/p.life;p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.r+=p.g*dt*60;p.vx+=.004*S;
  var al=p.a*(u<.12?u/.12:1-(u-.12)/.88);if(al<0)al=0;
  var m=Math.min(1,u*2.2),c=[0,1,2].map(function(j){return Math.round(p.d[j]+(p.c[j]-p.d[j])*m)});
  var g=cx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);
  g.addColorStop(0,"rgba("+c+","+al+")");g.addColorStop(1,"rgba("+c+",0)");
  cx.fillStyle=g;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.2832);cx.fill();
 }
 for(var a=R.length-1;a>=0;a--){var r=R[a];if(r.t>0){r.t-=dt;continue}
  r.age+=dt;if(r.age>=r.life){R.splice(a,1);continue}
  var v=r.age/r.life;cx.strokeStyle="rgba(255,255,255,"+(.85*(1-v))+")";cx.lineWidth=(2.4*(1-v)+.5)*S;
  cx.beginPath();cx.ellipse(r.x,r.y,(2+v*46)*S,(2+v*46)*S*.38,0,0,6.2832);cx.stroke()}
 for(var b=D.length-1;b>=0;b--){var d=D[b];d.age+=dt;d.vy+=.18*S*dt*60;d.x+=d.vx*dt*60;d.y+=d.vy*dt*60;
  if(d.age>=d.life||d.y>d.y0+2*S){D.splice(b,1);continue}
  cx.fillStyle="rgba(240,250,255,"+(1-d.age/d.life)+")";cx.beginPath();cx.arc(d.x,d.y,d.r,0,6.2832);cx.fill()}
 if(P.length||R.length||D.length)requestAnimationFrame(loop);else{run=false;cx.clearRect(0,0,W,H)}
}
function wire(id,kind,msg){var b=document.getElementById(id);b.onclick=function(){pop(b);burst(kind);live(msg)}}
wire("b-vol","vol","El volcán echa humo.");
wire("b-lago","lago","El agua del lago salpica.");

/* ---- Página 2: madre e hijo (hilo) ---- */
var art=document.getElementById("art"),art2=document.getElementById("art2"),
 MP=[].slice.call(document.querySelectorAll("#mk path")),BL=[].slice.call(document.querySelectorAll("#bl path")),tm=[];
function clr(){tm.forEach(clearTimeout);tm=[];[[MP,1],[BL,1.02]].forEach(function(g){g[0].forEach(function(p){p.getAnimations().forEach(function(a){a.cancel()});p.style.strokeDashoffset=g[1]})})}
function drawIn(svg,paths,ini,dur,spread){svg.style.transition="opacity .25s";svg.style.opacity=1;paths.forEach(function(p){p.animate([{strokeDashoffset:ini},{strokeDashoffset:0}],{duration:dur,delay:Math.random()*spread,easing:"ease-out",fill:"forwards"})})}
function fade(){[art,art2].forEach(function(s){s.style.transition="opacity .25s";s.style.opacity=0})}
function ocultar(){clr();[art,art2].forEach(function(s){s.style.transition="none";s.style.opacity=0})}
clr();
/* Se fue: aparece mientras se mantiene presionado */
var bf=document.getElementById("b-fue"),holding=false;
function on(){if(holding)return;holding=true;bf.classList.add("hold");ocultar();drawIn(art2,BL,1.02,reduce?1:550,reduce?1:250);live("Me sentí muy triste.")}
function off(){if(!holding)return;holding=false;bf.classList.remove("hold");fade();tm.push(setTimeout(clr,280))}
bf.addEventListener("pointerdown",function(e){e.preventDefault();on()});
["pointerup","pointercancel","pointerleave"].forEach(function(ev){bf.addEventListener(ev,off)});
window.addEventListener("pointerup",off);window.addEventListener("blur",off);
bf.addEventListener("keydown",function(e){if(e.key===" "||e.key==="Enter"){e.preventDefault();on()}});
bf.addEventListener("keyup",function(e){if(e.key===" "||e.key==="Enter")off()});
bf.addEventListener("contextmenu",function(e){e.preventDefault()});
/* Mamá: aparece un momento y el hilo se deshace */
var bm=document.getElementById("b-mama");
bm.onclick=function(){pop(bm);ocultar();drawIn(art,MP,1,reduce?1:500,200);
 tm.push(setTimeout(function(){MP.forEach(function(p){p.animate([{strokeDashoffset:0},{strokeDashoffset:-1}],{duration:rnd(800,1500),delay:Math.random()*900,easing:"ease-in",fill:"forwards"})})},1000));
 tm.push(setTimeout(fade,3500));tm.push(setTimeout(clr,3800));live("Mamá se fue.")};
var bb=document.getElementById("b-boda");bb.onclick=function(){pop(bb);live("Mi madre se casó.")};
var bp=document.getElementById("b-papa");bp.onclick=function(){pop(bp)};

/* ---- Página 3: arroz con leche en stop motion ---- */
var FR_DIR="assets/img/",FR_EXT="png";
var FR=[];for(var n=1;n<=23;n++)FR.push(FR_DIR+encodeURIComponent("Wireframe - "+n)+"."+FR_EXT);
var sm=document.getElementById("sm"),ss=document.getElementById("ss"),hint=document.getElementById("hint"),sl=document.getElementById("sl"),sd=document.getElementById("sd"),imgs=[],shown=0;
FR.forEach(function(u){var im=new Image();im.src=u;im.alt="";im.draggable=false;im.className="fr";ss.insertBefore(im,hint);imgs.push(im)});
function showF(n){if(n===shown)return;if(shown)imgs[shown-1].classList.remove("act");imgs[n-1].classList.add("act");shown=n}
var ST=[
{d:"Primero revuelve el agua con la canela.",t:"Haz círculos con el mouse presionado.",g:"circle",f:[1,2,3],turns:1.5},
{d:"Ahora echa el arroz.",t:"Arrastra hacia abajo.",g:"down",f:[4,5,6,7]},
{d:"Revuelve despacio.",t:"Haz círculos con el mouse presionado.",g:"circle",f:[8,9,10,11],turns:1.5},
{d:"Tapa la olla.",t:"Arrastra hacia abajo.",g:"down",f:[12,13,14]},
{d:"Hay que esperar un rato.",t:"Mantén el mouse presionado.",g:"hold",f:[14,15],sec:1.5},
{d:"Ahora la leche.",t:"Arrastra hacia abajo.",g:"down",f:[15,16,17]},
{d:"Revuelve otra vez.",t:"Haz círculos con el mouse presionado.",g:"circle",f:[18,19],turns:1},
{d:"Levanta la cuchara y mira cómo quedó.",t:"Arrastra hacia arriba.",g:"up",f:[20,21,22,23]}];
var HINT={
circle:'<ellipse cx="216" cy="165" rx="95" ry="58" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="12 12" stroke-linecap="round"/><polygon points="301,160 321,160 311,180" fill="#fff"/>',
down:'<line x1="216" y1="70" x2="216" y2="200" stroke="#fff" stroke-width="6" stroke-dasharray="12 12" stroke-linecap="round"/><polygon points="194,198 238,198 216,232" fill="#fff"/>',
up:'<line x1="216" y1="238" x2="216" y2="108" stroke="#fff" stroke-width="6" stroke-dasharray="12 12" stroke-linecap="round"/><polygon points="194,110 238,110 216,76" fill="#fff"/>',
hold:'<circle cx="216" cy="154" r="38" fill="rgba(0,0,0,.25)" stroke="#fff" stroke-opacity=".4" stroke-width="8"/><circle id="ring" cx="216" cy="154" r="38" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-dasharray="239" stroke-dashoffset="239" transform="rotate(-90 216 154)"/>'};
var si=0,p=0,drag=false,hold=false,locked=false,started=false,a0=0,y0=0,p0=0,lt=0,tk=false;
ST.forEach(function(){sd.appendChild(document.createElement("span"))});
/* Al revolver, las imágenes giran con la mano (varios cambios por vuelta); al arrastrar, siguen el recorrido */
function upd(){var s=ST[si],f=s.f,n=f.length,i=Math.min(n-1,Math.floor(p*n));
 if(s.g==="circle"&&p<1)i=Math.floor(p*s.turns*Math.max(n,4))%n;showF(f[i]);var r=document.getElementById("ring");if(r)r.style.strokeDashoffset=239*(1-Math.min(p,1))}
var nube=document.getElementById("nube"),tip=document.getElementById("tip");
function bubIn(){nube.classList.remove("aparece");void nube.offsetWidth;nube.classList.add("aparece")}
function setStep(){sl.innerHTML='<span class="sr">Abuela: </span>'+ST[si].d;tip.textContent=ST[si].t;bubIn();hint.innerHTML=HINT[ST[si].g];ss.className="sstage "+(ST[si].g==="hold"?"hold":"");upd()}
function start(){si=0;p=0;locked=false;[].forEach.call(sd.children,function(d){d.className=""});setStep()}
function finish(){locked=true;hint.innerHTML="";sl.innerHTML='<span class="sr">Juan: </span>¡Listo! Así hace la abuela su arroz con leche.';bubIn();tip.innerHTML='<button class="again" id="ag">Hacerlo otra vez</button><button class="again" id="sg">Seguir leyendo</button>';document.getElementById("ag").onclick=start;document.getElementById("sg").onclick=function(){started=false;closeOv();show(cur+1)}}
function complete(){if(locked)return;locked=true;drag=false;hold=false;ss.classList.remove("dragging");p=1;upd();sd.children[si].className="on";
 setTimeout(function(){si++;if(si>=ST.length){finish();return}p=0;locked=false;setStep()},550)}
function piv(r){var sc=Math.max(r.width/432,r.height/308);return[r.left+r.width/2,r.top+r.height/2+.05*308*sc]}
function ang(e,r){var c=piv(r);return Math.atan2(e.clientY-c[1],e.clientX-c[0])}
function kick(){if(!tk){tk=true;lt=performance.now();requestAnimationFrame(tick)}}
function tick(t){var dt=(t-lt)/1000;lt=t;if(locked){tk=false;return}
 var s=ST[si].sec||2.5;p+=hold?dt/s:-dt/(s*1.2);p=Math.max(0,Math.min(1,p));upd();
 if(p>=1){tk=false;complete();return}if(hold||p>0)requestAnimationFrame(tick);else tk=false}
ss.addEventListener("pointerdown",function(e){if(locked)return;e.preventDefault();ss.setPointerCapture(e.pointerId);var r=ss.getBoundingClientRect();
 drag=true;y0=e.clientY;p0=p;a0=ang(e,r);ss.classList.add("dragging");if(ST[si].g==="hold"){hold=true;kick()}});
ss.addEventListener("pointermove",function(e){if(!drag||locked)return;var g=ST[si].g,r=ss.getBoundingClientRect();
 if(g==="down"||g==="up"){var d=(e.clientY-y0)/(r.height*.3);p=Math.max(0,Math.min(1,p0+(g==="down"?d:-d)));upd();if(p>=1)complete()}
 else if(g==="circle"){var c=piv(r);if(Math.hypot(e.clientX-c[0],e.clientY-c[1])<r.height*.1){a0=ang(e,r);return}
  var a=ang(e,r),d=a-a0;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;a0=a;p=Math.min(1,p+Math.abs(d)/(2*Math.PI*ST[si].turns));upd();if(p>=1)complete()}});
function up(){drag=false;hold=false;ss.classList.remove("dragging")}
["pointerup","pointercancel"].forEach(function(ev){ss.addEventListener(ev,up)});
ss.addEventListener("keydown",function(e){if(locked)return;var k=e.key;if(k!==" "&&k!=="Enter"&&k.indexOf("Arrow")!==0)return;e.preventDefault();
 if(ST[si].g==="hold"){hold=true;kick()}else{p=Math.min(1,p+.07);upd();if(p>=1)complete()}});
ss.addEventListener("keyup",function(e){if(ST[si].g==="hold")hold=false});
var ba=document.getElementById("b-arroz"),ov=document.getElementById("ov");
function openOv(){ov.hidden=false;document.body.style.overflow="hidden";ba.classList.add("seen");if(!started){started=true;start()}ss.focus({preventScroll:true})}
function closeOv(){ov.hidden=true;document.body.style.overflow="";ba.focus()}
ba.onclick=function(){pop(ba);openOv();live("Prepara el arroz con leche.")};
document.getElementById("back").onclick=closeOv;
/* Foto asomada de la página 3: tocar o deslizar hacia la izquierda abre la preparación */
var pk=document.getElementById("pk"),kx=null;
pk.addEventListener("pointerdown",function(e){kx=e.clientX;pk.setPointerCapture(e.pointerId)});
pk.addEventListener("pointerup",function(e){if(kx===null)return;var d=e.clientX-kx;kx=null;if(d<10)openOv()});
pk.addEventListener("pointercancel",function(){kx=null});
pk.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();openOv()}});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!ov.hidden)closeOv()});

/* ---- Página 4: fotos (arrastrar y soltar) y zoom ---- */
(function(){
 var $=function(i){return document.getElementById(i)},inn=$("p5"),wide=$("wide"),pls=[].slice.call(wide.querySelectorAll(".pl")),w1=$("p1"),fin=$("pfin"),b2=$("back2"),lines=[].slice.call(document.querySelectorAll("#dlg .l"));
 var scr=1,zoomed=false,pan=false,moved=false,sup=false,cur=null,sx=0,sy=0,dx=0,x0=0,y0=0,zc=6,tms=[],ct;

 /* Dos composiciones, en unidades de 1440 de ancho: [x, y, ancho]
    · wide: panorámica (escritorio, tableta, móvil horizontal)
    · tall: lienzo alto (móvil vertical, ver responsive.css) */
 var mq=window.matchMedia("(max-width:800px) and (orientation:portrait)");
 var LAY={
  wide:{pos:{p1:[1380,640,400],p2:[1640,270,300],pfin:[2060,580,520],p4:[2540,270,360],p5b:[2660,800,250]},
        tapa:{p2:[1930,420,380],p4:[2200,400,380],p1:[1920,740,400],p5b:[2200,740,340]}},
  tall:{pos:{p1:[1300,1850,540],p2:[1840,380,520],pfin:[2440,760,640],p4:[1880,1180,520],p5b:[2000,1680,420]},
        tapa:{p2:[2330,620,520],p4:[2560,980,520],p1:[2330,1000,540],p5b:[2560,560,400]}}};
 var L=mq.matches?LAY.tall:LAY.wide;

 function IW(){return inn.getBoundingClientRect().width}
 function IH(){return inn.getBoundingClientRect().height}
 function maxY(){var u=IW()/1440;return Math.max(984,u?IH()/u-40:984)}
 function tx(px,anim){wide.style.transition=anim?"":"none";wide.style.transform="translateX("+(px/(2*IW())*100)+"%)"}
 function go(n){var antes=scr;scr=n;tx(n===2?-IW():0,true);inn.classList.toggle("s2",n===2);
  if(n===antes)return;clearTimeout(ct);if(n===2)ct=setTimeout(tapar,950);else destapar()}
 /* Después de la transición, las fotos pequeñas tapan la de San Pablo */
 function poner(p,v){place(p,v[0],v[1]);p.style.setProperty("--w",v[2])}
 function applyLay(){pls.forEach(function(p){p.style.zIndex="";poner(p,L.pos[p.id])})}
 function tapar(){if(zoomed||cur)return;mv();["p2","p4","p1","p5b"].forEach(function(id){var p=$(id);p.style.zIndex=++zc;poner(p,L.tapa[id])})}
 function destapar(){mv();applyLay()}
 function gv(p,k){return parseFloat(p.style.getPropertyValue(k))}
 function place(p,x,y){p.style.setProperty("--x",x);p.style.setProperty("--y",y)}
 function mv(){pls.forEach(function(p){p.classList.add("mv")});tms.push(setTimeout(function(){pls.forEach(function(p){p.classList.remove("mv")})},1000))}
 function zoom(){if(zoomed)return;zoomed=true;mv();pls.forEach(function(p){if(p!==fin)p.classList.add("dim")});fin.classList.add("z");fin.setAttribute("aria-label","Foto de San Pablo ampliada");
  lines.forEach(function(l,i){tms.push(setTimeout(function(){l.classList.add("on")},900+i*1100))})}
 function unzoom(){if(!zoomed)return;zoomed=false;tms.forEach(clearTimeout);tms=[];lines.forEach(function(l){l.classList.remove("on")});mv();fin.classList.remove("z");pls.forEach(function(p){p.classList.remove("dim")})}
 function wig(p){p.classList.remove("wig");void p.offsetWidth;p.classList.add("wig")}
 function nudge(p,mx,my){place(p,Math.max(Math.min(gv(p,"--x"),1480),Math.min(2840,gv(p,"--x")+mx)),Math.max(40,Math.min(maxY(),gv(p,"--y")+my)))}

 /* Cambio de orientación / tamaño: se reinicia la escena con la composición adecuada */
 function onLay(){
  L=mq.matches?LAY.tall:LAY.wide;
  tms.forEach(clearTimeout);tms=[];clearTimeout(ct);
  zoomed=false;lines.forEach(function(l){l.classList.remove("on")});
  fin.classList.remove("z");
  pls.forEach(function(p){p.classList.remove("dim");p.classList.remove("mv")});
  scr=1;inn.classList.remove("s2");tx(0,false);applyLay()}
 if(mq.addEventListener)mq.addEventListener("change",onLay);else if(mq.addListener)mq.addListener(onLay);

 pls.forEach(function(p){
  p.addEventListener("pointerdown",function(e){if(zoomed)return;cur=p;moved=false;sx=e.clientX;sy=e.clientY;dx=0;x0=gv(p,"--x");y0=gv(p,"--y");pan=(p===w1&&scr===1);
   if(scr===2){zc++;p.style.zIndex=zc}p.setPointerCapture(e.pointerId)});
  p.addEventListener("pointermove",function(e){if(cur!==p)return;var mx=e.clientX-sx,my=e.clientY-sy;if(!moved&&Math.hypot(mx,my)<6)return;moved=true;
   if(pan){dx=Math.max(-IW(),Math.min(0,mx));tx(dx,false);return}
   p.classList.add("drag");var u=IW()/1440,nx=x0+mx/u,ny=y0+my/u;
   place(p,Math.max(Math.min(x0,1480),Math.min(2840,nx)),Math.max(40,Math.min(maxY(),ny)))});
  function up(){if(cur!==p)return;cur=null;p.classList.remove("drag");sup=moved||pan;setTimeout(function(){sup=false},60);
   if(pan){pan=false;if(!moved||dx<-IW()*.2)go(2);else go(1)}}
  p.addEventListener("pointerup",up);p.addEventListener("pointercancel",up);
  p.addEventListener("click",function(){if(sup||scr!==2||zoomed)return;if(p===fin)zoom();else wig(p)});
  p.addEventListener("keydown",function(e){var k=e.key;if(zoomed)return;
   if(k==="Enter"||k===" "){e.preventDefault();if(p===w1&&scr===1)go(2);else if(scr===2){if(p===fin)zoom();else wig(p)}}
   else if(scr===2&&k.indexOf("Arrow")===0){e.preventDefault();nudge(p,k==="ArrowLeft"?-30:k==="ArrowRight"?30:0,k==="ArrowUp"?-30:k==="ArrowDown"?30:0)}})});
 b2.onclick=function(){if(zoomed)unzoom();else go(1)};
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&zoomed)unzoom()});
 applyLay();
})();
show(0);