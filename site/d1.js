(function(){
var RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
var BACK="cubic-bezier(.3,1.5,.5,1)",SNAP="cubic-bezier(.7,0,.2,1)";
function init(){
  var ask=document.querySelector("dialog.ask");if(!ask||ask._d1)return;var ul=ask.querySelector("ul");if(!ul||!ul.children.length)return;ask._d1=1;
  var btns=[].slice.call(ul.querySelectorAll("button")),n=btns.length;
  var data=btns.map(function(b){return{t:b.querySelector(".q").textContent,n:b.querySelector(".n")?b.querySelector(".n").textContent:""}});
  var wrap=document.createElement("div");wrap.className="d1";
  var box=document.createElement("div");box.className="d1-box";var pv=document.createElement("i");pv.className="d1-pv";box.append(pv);
  var sel=document.createElement("div");sel.className="d1-sel";var note=document.createElement("div");note.className="d1-note";
  var bl=data.map(function(d,i){var e=document.createElement("button");e.type="button";e.className="d1-bl";e.textContent=d.t;e.style.cssText+="border:0;background:none;cursor:pointer;text-align:left;padding:0;font-family:inherit";e.tabIndex=-1;box.append(e);
    e.addEventListener("click",function(){btns[i].click()});return e});
  var ss=data.map(function(d,i){var s=document.createElement("button");s.type="button";s.textContent=d.t.replace(/\.$/,"");s.setAttribute("aria-pressed","false");
    s.addEventListener("mouseenter",function(){go(i)});s.addEventListener("focus",function(){go(i)});s.addEventListener("click",function(){btns[i].click()});sel.append(s);return s});
  wrap.append(box,sel,note);ul.before(wrap);ul.classList.add("d1-off");
  var cur=-1;
  function go(i,quiet){if(cur===i)return;
    bl.forEach(function(x,j){x.getAnimations().forEach(function(a){a.cancel()});
      if(j===i){x.style.visibility="visible";x.style.opacity="1";if(!RM&&!quiet)x.animate([{transform:"rotate(-100deg)",opacity:0},{transform:"rotate(-100deg)",opacity:1,offset:.01},{transform:"rotate(0)",opacity:1}],{duration:560,easing:BACK})}
      else if(j===cur&&!RM&&!quiet){x.style.visibility="visible";x.style.opacity="0";x.animate([{transform:"rotate(0)",opacity:1,visibility:"visible"},{transform:"rotate(-100deg)",opacity:1,visibility:"visible",offset:.95},{transform:"rotate(-100deg)",opacity:0,visibility:"visible"}],{duration:300,easing:SNAP}).onfinish=function(){x.style.visibility="hidden"}}
      else{x.style.opacity="0";x.style.visibility="hidden"}});
    ss.forEach(function(s,j){s.setAttribute("aria-pressed",j===i?"true":"false")});note.textContent=data[i].n;cur=i}
  function reset(){cur=-1;bl.forEach(function(x){x.style.opacity="0";x.style.visibility="hidden"});setTimeout(function(){go(0)},120)}
  new MutationObserver(function(){if(ask.open)reset()}).observe(ask,{attributes:true,attributeFilter:["open"]});
  if(ask.open)reset();
}
if(document.readyState!=="loading")setTimeout(init,0);else addEventListener("DOMContentLoaded",init);
addEventListener("load",function(){setTimeout(init,50)});
var t=0,iv=setInterval(function(){init();if(++t>40||(document.querySelector("dialog.ask")&&document.querySelector("dialog.ask")._d1))clearInterval(iv)},250);
})();
