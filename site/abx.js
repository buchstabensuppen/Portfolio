(function(){
var RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
var BACK="cubic-bezier(.3,1.5,.5,1)",SNAP="cubic-bezier(.7,0,.2,1)",OUT="cubic-bezier(.2,.8,.2,1)";
var cl=function(v){return Math.max(0,Math.min(1,v))};
function words(el){ if(el._abx)return el._abx; var t=el.textContent,parts=t.split(/(\s+)/),f=document.createDocumentFragment(),ws=[];
  parts.forEach(function(p){ if(!p)return; if(/^\s+$/.test(p)){f.append(document.createTextNode(" "));return}
    var s=document.createElement("span");s.className="abx-w";s.textContent=p;f.append(s);ws.push(s)});
  el.textContent="";el.append(f);el._abx=ws;return ws}
function lines(el){ /* wrap whole text in one clipping line so it can slide up */
  if(el._abxl)return el._abxl;var t=el.textContent;el.textContent="";var l=document.createElement("span");l.className="abx-l";var i=document.createElement("span");i.textContent=t;l.append(i);el.append(l);el._abxl=i;return i}
function rnd(i,a){var x=Math.sin(i*12.9898+a*78.233)*43758.5453;return x-Math.floor(x)}
function run(el,keys,o){ return el.animate(keys,Object.assign({fill:"backwards"},o)) }

/* one motion per chapter */
var MOTION=[
 /* 0 Pocket-sized creative department: words swing out of a dot like blades */
 function(d,b){ words(d).forEach(function(w,i){ run(w,[{transform:"rotate(-100deg)",opacity:0},{transform:"rotate(-100deg)",opacity:1,offset:.01},{transform:"rotate(0)",opacity:1}],{duration:700,delay:i*190,easing:BACK})}); b&&slideB(b,900)},
 /* 1 complicated into simple: words arrive scattered and snap into the line */
 function(d,b){ words(d).forEach(function(w,i){ var a=(rnd(i,1)-.5)*70,x=(rnd(i,2)-.5)*90,y=(rnd(i,3)-.5)*60;
   run(w,[{transform:"translate("+x+"px,"+y+"px) rotate("+a+"deg)",opacity:0},{opacity:1,offset:.15},{transform:"none",opacity:1}],{duration:900,delay:i*55,easing:SNAP})}); b&&slideB(b,1400)},
 /* 2 small and big: "small" shrinks, "big" swells, then both settle */
 function(d,b){ var ws=words(d); ws.forEach(function(w,i){ var tx=w.textContent.toLowerCase().replace(/\W/g,""),s=tx==="small"?.55:tx==="big"?1.28:1;
   run(w,[{transform:"scale("+s+")",opacity:0},{transform:"scale("+s+")",opacity:1,offset:.25},{transform:"scale("+s+")",offset:.6},{transform:"none",opacity:1}],{duration:1400,delay:i*120,easing:BACK})}); b&&slideB(b,1200)},
 /* 3 small when small, big when the idea needs it: two lines rise, "Big" drops in */
 function(d,b){ var ws=words(d); var half=ws.findIndex(function(w){return /^Big$/.test(w.textContent)});
   ws.forEach(function(w,i){ if(i>=half&&half>0) run(w,[{transform:"translateY(-1.1em) scale(1.35)",opacity:0},{opacity:1,offset:.2},{transform:"none",opacity:1}],{duration:800,delay:700+(i-half)*110,easing:BACK});
     else run(w,[{transform:"translateY(.6em) scale(.8)",opacity:0},{transform:"none",opacity:1}],{duration:600,delay:i*90,easing:OUT})}); b&&slideB(b,1300)},
 /* 4 ten people / one good brain: ten quick pops, then a single calm line */
 function(d,b){ var ws=words(d); ws.forEach(function(w,i){ var fast=i<ws.length/2;
   run(w,[{transform:"scale(0)",opacity:0},{transform:"scale(1.15)",opacity:1,offset:.7},{transform:"none",opacity:1}],{duration:fast?260:700,delay:fast?i*70:700+(i-ws.length/2)*160,easing:fast?OUT:BACK})})},
 /* 5 the idea decides the size: "size" grows last */
 function(d,b){ var ws=words(d); ws.forEach(function(w,i){ var last=i===ws.length-1;
   run(w,last?[{transform:"scale(.4)",opacity:0},{transform:"scale(1.5)",opacity:1,offset:.55},{transform:"none",opacity:1}]:[{transform:"translateX(-.6em)",opacity:0},{transform:"none",opacity:1}],{duration:last?1100:520,delay:i*230+(last?200:0),easing:last?BACK:OUT})}); b&&slideB(b,1600)},
 /* 6 swiss pocket knife: words fold open one after another, 180 degrees */
 function(d,b){ words(d).forEach(function(w,i){ run(w,[{transform:"rotate(180deg)",opacity:0},{transform:"rotate(180deg)",opacity:1,offset:.01},{transform:"rotate(0)",opacity:1}],{duration:620,delay:i*330,easing:BACK})})},
 /* 7 small talk, preferably about big things: small first, then "big things" swell and settle */
 function(d,b){ var ws=words(d); ws.forEach(function(w,i){ var big=/^(big|things\.?)$/i.test(w.textContent);
   run(w,big?[{transform:"scale(.3)",opacity:0},{transform:"scale(1.3)",opacity:1,offset:.5},{transform:"none",opacity:1}]:[{transform:"translateY(.5em)",opacity:0},{transform:"none",opacity:1}],{duration:big?900:560,delay:big?900+i*70:i*130,easing:big?BACK:OUT})}); b&&slideB(b,1500)}
];
/* calm: the dots on the left do the moving, the type only arrives quietly */
MOTION=[function(d,b){ var ws=words(d); ws.forEach(function(w,i){ run(w,[{transform:"translateY(.28em)",opacity:0},{transform:"none",opacity:1}],{duration:480,delay:Math.min(i*22,500),easing:OUT})}); b&&run(lines(b),[{transform:"translateY(.6em)",opacity:0},{transform:"none",opacity:1}],{duration:560,delay:320,easing:OUT}) }];
function slideB(b,delay){ var i=lines(b); run(i,[{transform:"translateY(110%)"},{transform:"none"}],{duration:800,delay:delay,easing:OUT}); }

function pulse(i){ return; var sc=document.querySelectorAll(".ab2-sc.on");sc.forEach(function(s){ if(RM)return;
  s.animate([{transform:"scale(.94)"},{transform:"scale(1.03)",offset:.55},{transform:"scale(1)"}],{duration:900,easing:BACK}) }) }

var state=[];
function setup(){ var lk=document.querySelector(".ab2-ch .links"); if(lk){var row=lk.closest(".ab2-ch");if(row)row.remove()}
  var chs=document.querySelectorAll(".ab2-ch"); if(!chs.length)return; if(RM){return} if(chs[0]._abxS)return;
  chs.forEach(function(c,i){ c._abxS=1; var d=c.querySelector(".d"),b=c.querySelector(".b"); if(!d)return; words(d); if(b){lines(b)}
    c.classList.add("abx-pre"); state[i]={el:c,on:false,d:d,b:b} });
  check() }
function check(){ var vh=innerHeight; state.forEach(function(s,i){ if(!s)return; var r=s.el.getBoundingClientRect();
  var inView=r.top<vh*.62&&r.bottom>vh*.25, far=r.top>vh*.98||r.bottom<vh*.02;
  if(inView&&!s.on){ s.on=true; s.el.classList.remove("abx-pre"); MOTION[(s.el.dataset.abx!=null&&s.el.dataset.abx!==""?+s.el.dataset.abx:i)%MOTION.length](s.d,s.b); pulse(i) }
  else if(far&&s.on){ s.on=false; s.el.classList.add("abx-pre") } }) }
addEventListener("scroll",check,{passive:true});addEventListener("resize",check);
var iv=setInterval(function(){ if(document.querySelector(".ab2-ch")&&!document.querySelector(".ab2-ch")._abxS){setup()} },300);

/* clock in the footer, on the line of "Fold it back up." */
function clock(){ var h=document.querySelector(".head-cities"); if(!h)return; var tx=h.textContent.trim();
  [".foot-line",".ender-line"].forEach(function(sel){ var f=document.querySelector(sel); if(!f)return;
    var c=f.querySelector(".foot-clock"); if(!c){c=document.createElement("span");c.className="foot-clock";f.prepend(c)}
    if(c.textContent!==tx)c.textContent=tx }) }
clock();setInterval(clock,1000);
})();
