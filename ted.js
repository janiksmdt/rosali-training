'use strict';
// Ted: kleiner Teddy, der sich freut, wenn Rosali sich steigert
const TED_SVG = `<img src="ted.png" class="tedimg" alt="Ted">`;
// echtes Ted-Video (Higgsfield/Seedance), wird beim Start als Blob geladen, damit es auf dem iPhone sofort und offline abspielt
let tedVid=null;
fetch('ted.mp4').then(r=>r.ok?r.blob():null).then(b=>{if(b)tedVid=URL.createObjectURL(b)}).catch(()=>{});
const TED_CSS = `
.tedwrap{position:fixed;inset:0;z-index:50;display:flex;align-items:flex-end;justify-content:center;overflow:hidden;background:rgba(251,244,241,0);animation:tedbg .3s forwards}
@keyframes tedbg{to{background:rgba(251,244,241,.6)}}
.tedwrap.out{animation:tedbgout .9s .3s forwards}@keyframes tedbgout{from{background:rgba(251,244,241,.6)}to{background:rgba(251,244,241,0)}}
.tedbox{display:flex;flex-direction:column;align-items:center;margin-bottom:calc(env(safe-area-inset-bottom) + 170px);animation:tedenter 1s cubic-bezier(.25,.8,.35,1) both}
@keyframes tedenter{from{transform:translateX(110vw)}to{transform:none}}
.tedwrap.out .tedbox{animation:tedexit 1.2s ease-in forwards}
@keyframes tedexit{from{transform:none}to{transform:translateX(-115vw)}}
.tedimg{width:165px;height:auto;display:block;transform-origin:50% 95%;filter:drop-shadow(0 10px 12px rgba(60,20,30,.18));animation:tedwaddle .25s ease-in-out 4 alternate,tedhop .5s ease-in-out 1.05s 3}
.tedwrap.out .tedimg{animation:tedwaddle .22s ease-in-out infinite alternate}
@keyframes tedwaddle{from{transform:rotate(-7deg) translateY(0)}to{transform:rotate(7deg) translateY(-8px)}}
@keyframes tedhop{0%,100%{transform:translateY(0) scale(1,1)}20%{transform:translateY(0) scale(1.06,.92)}55%{transform:translateY(-46px) scale(.96,1.05) rotate(-4deg)}80%{transform:translateY(0) scale(1.04,.95)}}
.tedcard{width:230px;height:230px;border-radius:30px;overflow:hidden;background:#F0D3D0;box-shadow:0 12px 30px rgba(60,20,30,.2),0 0 0 4px #fff;animation:tedpop .5s cubic-bezier(.2,1.4,.4,1) .55s both}
.tedcard video{width:100%;height:100%;display:block;object-fit:cover}
@keyframes tedpop{0%{transform:rotate(0)}40%{transform:rotate(-4deg) scale(1.04)}100%{transform:none}}
.tedwrap.out .tedcard{animation:tedwaddle .22s ease-in-out infinite alternate}
.tedbubble{background:#fff;border-radius:20px;padding:12px 18px;font-weight:800;font-size:18px;color:#2B1D22;box-shadow:0 6px 22px rgba(60,20,30,.16);margin-bottom:12px;position:relative;text-align:center;max-width:280px;line-height:1.25;animation:tedbub .45s cubic-bezier(.2,1.5,.4,1) .9s both}
@keyframes tedbub{from{transform:scale(.3) translateY(30px);opacity:0}to{transform:none;opacity:1}}
.tedbubble small{display:block;font-size:13.5px;font-weight:700;color:#E0507A;margin-top:3px}
.tedbubble:after{content:"";position:absolute;left:50%;bottom:-8px;margin-left:-8px;border:8px solid transparent;border-top-color:#fff;border-bottom:0}
.confetti{position:fixed;top:-20px;width:9px;height:14px;border-radius:2px;z-index:51;pointer-events:none;animation:cfall linear forwards}
@keyframes cfall{to{transform:translate(var(--dx),110vh) rotate(var(--r))}}
`;
(function(){const st=document.createElement('style');st.textContent=TED_CSS;document.head.appendChild(st)})();
(new Image()).src='ted.png';
const TED_LINES=['Krass Mum, wieder gesteigert!','Krass Mum, schon wieder stärker!','Mum, du bist ne Maschine!','Ted ist mega stolz auf dich, Mum!','Wow Mum, neuer Rekord!'];
function tedBuzz(){
  if(navigator.vibrate){navigator.vibrate([60,50,60,50,120]);return}
  try{let l=document.getElementById('tedHaptic');if(!l){l=document.createElement('label');l.id='tedHaptic';l.style.cssText='position:fixed;left:-99px;top:0;opacity:0;pointer-events:none';l.innerHTML='<input type="checkbox" switch>';document.body.appendChild(l)}l.click()}catch(e){}
}
function tedCheer(sub){
  const old=document.querySelector('.tedwrap');if(old)old.remove();
  const w=document.createElement('div');w.className='tedwrap';
  const line=TED_LINES[Math.floor(Math.random()*TED_LINES.length)];
  const fig=tedVid?`<div class="tedcard"><video src="${tedVid}" autoplay muted playsinline preload="auto"></video></div>`:TED_SVG;
  w.innerHTML=`<div class="tedbox"><div class="tedbubble">${line}${sub?`<small>${sub}</small>`:''}</div>${fig}</div>`;
  document.body.appendChild(w);
  const v=w.querySelector('video');if(v){v.muted=true;const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{})}
  const cols=['#E0507A','#F6A3BA','#F0B44C','#7BC4A4','#8FA8F5','#fff'];
  for(let i=0;i<36;i++){const c=document.createElement('div');c.className='confetti';c.style.left=Math.random()*100+'vw';c.style.background=cols[i%cols.length];
    c.style.setProperty('--dx',(Math.random()*120-60)+'px');c.style.setProperty('--r',(Math.random()*720-360)+'deg');
    c.style.animationDuration=(1.6+Math.random()*1.4)+'s';c.style.animationDelay=(1+Math.random()*.4)+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),4600)}
  tedBuzz();
  let gone=false;const close=()=>{if(gone)return;gone=true;w.classList.add('out');setTimeout(()=>w.remove(),1250)};
  w.addEventListener('click',close);setTimeout(close,v?5900:3900);
}
