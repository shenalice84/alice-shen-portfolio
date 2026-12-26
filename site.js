const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
all('[data-en]').forEach(e=>e.dataset.zh=e.textContent);
function language(en){document.documentElement.lang=en?'en':'zh-Hant';$('#lang').textContent=en?'中文':'EN';all('[data-en]').forEach(e=>e.textContent=e.dataset[en?'en':'zh']);try{localStorage.setItem('as-lang',en?'en':'zh')}catch{}}
$('#lang').onclick=()=>language(document.documentElement.lang!=='en');try{if(localStorage.getItem('as-lang')==='en')language(true)}catch{}
if($('#morph')){const A=[100,180,120,130,140,70,160,25,180,70,200,130,220,180,200,180,180,180,160,180],S=[215,45,110,5,75,100,160,115,245,130,210,215,105,185,100,183,95,181,90,179];let frame;
function draw(t){const v=A.map((n,i)=>n+(S[i]-n)*t);$('#morph').setAttribute('d','M'+v.slice(0,2).join(' ')+' C'+v.slice(2,8).join(' ')+' C'+v.slice(8,14).join(' ')+' C'+v.slice(14).join(' '));$('#cross').style.opacity=1-t}
function animate(){cancelAnimationFrame(frame);if(matchMedia('(prefers-reduced-motion: reduce)').matches){draw(1);return}const start=performance.now();function tick(now){const p=Math.min(1,(now-start)/1800);draw(p*p*(3-2*p));if(p<1)frame=requestAnimationFrame(tick)}frame=requestAnimationFrame(tick)}$('#replay').onclick=animate;animate();
}
if($('#total')){function chart(w){
let v=w?[880,1040,620,730,980,1150,840]:[60,110,150,80,210,230],l=w?['12/10','12/11','12/12','12/13','12/14','12/15','12/16']:['00','04','08','12','16','20'];
$('#total').textContent=v.reduce((a,b)=>a+b).toLocaleString('en-US');$('.bars').innerHTML=v.map(n=>'<i style="height:'+n/Math.max(...v)*100+'%"></i>').join('');$('#axis').textContent=w?'12/10 — 12/16':'12/16 · 00:00 — 24:00';$('#values').textContent=v.map((n,i)=>l[i]+(w?'':'h')+' · '+n).join(' / ')}
chart(0);all('.demo').forEach((e,i)=>{let buttons=e.querySelectorAll('button');buttons.forEach((b,j)=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));if(i)chart(j);else $('.event').style.display=j?'none':'flex'})})

}