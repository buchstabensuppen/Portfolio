(function(){
function want(){try{if(sessionStorage.getItem("xz"))return false;if((sessionStorage.getItem("xhv")||"zoom")!=="zoom")return false}catch(e){}
  return false;var h=location.hash.replace(/^#\/?/,"");if(h&&h!=="work")return false;
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)return false;return true}
var html=document.documentElement,body=document.body,BACK="cubic-bezier(.3,1.5,.5,1)",EASE="cubic-bezier(.3,1.35,.5,1)";
function done(orig,n,kz){try{sessionStorage.setItem("xz","1")}catch(e){}
  if(n&&orig)n.textContent=orig;if(kz)kz.remove();body.style.transform="";body.style.transformOrigin="";html.style.overflow="";
  body.classList.remove("xz-on","xz-chain");html.classList.remove("xz-pre");window.scrollTo(0,0)}
function go(){
  if(!want()){html.classList.remove("xz-pre");return}
  var n=document.querySelector('.head-name [data-site="name"]');
  if(!n||!n.firstChild){html.classList.remove("xz-pre");return}
  scrollTo(0,0);var orig=n.textContent,sp=orig.indexOf(" ");if(sp<0){html.classList.remove("xz-pre");return}
  n.textContent="";var a=document.createElement("span"),b=document.createElement("span");a.className=b.className="xz-w";a.textContent=orig.slice(0,sp);b.textContent=orig.slice(sp+1);n.append(a,document.createTextNode(" "),b);
  var hn=n.closest(".head-name"),dot=hn.querySelector(".dot"),cs=getComputedStyle(n),hr=hn.getBoundingClientRect(),nr=n.getBoundingClientRect();
  var kz=document.createElement("span");kz.className="kz";kz.setAttribute("aria-hidden","true");hn.append(kz);
  var nav=document.querySelector(".head-nav"),limit=(nav?nav.getBoundingClientRect().left:innerWidth)-28;
  var L=[".","Designer","Art Director","Creative Director"],bl=[];
  L.forEach(function(t,i){var e=document.createElement("span");e.className="kb";
    e.style.cssText="top:"+(nr.top-hr.top)+"px;font-size:"+cs.fontSize+";font-weight:"+cs.fontWeight+";letter-spacing:"+cs.letterSpacing+";line-height:"+cs.lineHeight+";color:"+cs.color;
    e.innerHTML=(i?t:"")+'<i class="kd"></i>';kz.append(e);e._w=e.offsetWidth;bl.push(e)});
  var p=nr.right-hr.left,keep=[];
  bl.forEach(function(e,i){if(i&&hr.left+p+e._w>limit){e.remove();return}e.style.left=p+"px";p+=e._w+(i?nr.height*.3:nr.height*.34);keep.push(e)});
  bl=keep;var chainW=p-(nr.height*.3)-(nr.left-hr.left);
  var vw=innerWidth,vh=innerHeight,nx=nr.left,ny=nr.top,nw=nr.width,nh=nr.height;
  var S0=Math.min(vw*.66/nw,8),S1=Math.min(vw*.86/chainW,S0*.72);
  var cam=function(S,ax){return"translate("+(ax-S*nx)+"px,"+(vh*.45-S*nh/2-S*ny)+"px) scale("+S+")"};
  var K0=cam(S0,vw*.07),K1=cam(S1,(vw-S1*chainW)/2);
  html.style.overflow="hidden";body.style.transformOrigin="0 0";body.style.transform=K0;body.classList.add("xz-on");
  requestAnimationFrame(function(){html.classList.remove("xz-pre");
    var D=5000,anims=[];
    anims.push(body.animate([{transform:K0,easing:"cubic-bezier(.5,0,.2,1)"},{transform:K0,offset:1500/D,easing:"cubic-bezier(.5,0,.2,1)"},{transform:K1,offset:3200/D},{transform:K1,offset:3700/D,easing:"cubic-bezier(.65,0,.15,1)"},{transform:"none"}],{duration:D,fill:"both"}));
    if(dot)anims.push(dot.animate([{transform:"scale(0)"},{transform:"scale(1)"}],{duration:300,easing:BACK,fill:"both"}));
    anims.push(a.animate([{transform:"rotate(-90deg)",opacity:0},{transform:"rotate(-90deg)",opacity:1,offset:.01},{transform:"rotate(0)",opacity:1}],{duration:900,delay:250,easing:BACK,fill:"both"}));
    anims.push(b.animate([{transform:"rotate(90deg)",opacity:0},{transform:"rotate(90deg)",opacity:1,offset:.01},{transform:"rotate(0)",opacity:1}],{duration:900,delay:470,easing:BACK,fill:"both"}));
    bl.forEach(function(e,i){if(i===0)anims.push(e.animate([{transform:"scale(0)",visibility:"visible"},{transform:"scale(1)",visibility:"visible"}],{duration:260,delay:1500,easing:BACK,fill:"both"}));
      else anims.push(e.animate([{transform:"rotate(180deg)",visibility:"visible"},{transform:"rotate(0)",visibility:"visible"}],{duration:560,delay:1650+(i-1)*470,easing:EASE,fill:"both"}))});
    setTimeout(function(){body.classList.add("xz-chain")},1500);
    var C=5200,last=0;
    bl.slice().reverse().forEach(function(e,k){var i=bl.length-1-k,d=i?390:200;
      anims.push(e.animate(i===0?[{transform:"scale(1)",visibility:"visible"},{transform:"scale(0)",visibility:"visible"}]:[{transform:"rotate(0)",visibility:"visible"},{transform:"rotate(180deg)",visibility:"hidden",offset:.98},{transform:"rotate(180deg)",visibility:"hidden"}],{duration:d,delay:C+k*300,easing:"cubic-bezier(.5,0,.3,1)",fill:"both"}));last=Math.max(last,C+k*300+d)});
    setTimeout(function(){body.classList.remove("xz-chain")},C+200);
    setTimeout(function(){anims.forEach(function(x){try{x.cancel()}catch(e){}});done(orig,n,kz)},last+700);
  });
}
window.App=window.App||{};window.App.zoomIntro={play:function(){try{sessionStorage.removeItem("xz")}catch(e){}location.reload()}};
if(document.readyState==="complete")setTimeout(go,50);else addEventListener("load",function(){(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){setTimeout(go,50)})});
})();
