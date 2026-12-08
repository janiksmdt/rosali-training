'use strict';
// Ted: kleiner Teddy, der sich freut, wenn Rosali sich steigert
const TED_SVG = `<img src="ted.png" class="tedimg" alt="Ted">`;
// Ted-Video mit Transparenz: ted.mp4 enthält oben das Bild, unten die Maske (grau = Deckkraft).
// Wird auf ein Canvas gezeichnet, damit Ted ohne Rahmen frei über der App steht.
const tedVids={};
for(const [k,f] of [['cheer','ted.mp4'],['end','ted_end.mp4']])fetch(f).then(r=>r.ok?r.blob():null).then(b=>{if(b)tedVids[k]=URL.createObjectURL(b)}).catch(()=>{});
function tedPlay(cv,onEnd,src){
  const v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='auto';v.src=src;
  v.style.cssText='position:fixed;left:0;top:0;width:2px;height:2px;opacity:.01;pointer-events:none';document.body.appendChild(v);
  const ctx=cv.getContext('2d',{willReadFrequently:true});let W=0,H=0,tmp,tctx,stop=false;
  const draw=()=>{if(stop)return;
    if(v.readyState>=2&&v.videoWidth){
      if(!W){W=v.videoWidth;H=v.videoHeight/2;cv.width=W;cv.height=H;tmp=document.createElement('canvas');tmp.width=W;tmp.height=H*2;tctx=tmp.getContext('2d',{willReadFrequently:true})}
      tctx.drawImage(v,0,0);const top=tctx.getImageData(0,0,W,H),bot=tctx.getImageData(0,H,W,H),d=top.data,m=bot.data;
      for(let i=3;i<d.length;i+=4)d[i]=m[i-3];
      ctx.putImageData(top,0,0)}
    if(v.ended){stop=true;v.remove();onEnd&&onEnd();return}
    requestAnimationFrame(draw)};
  const p=v.play();if(p&&p.catch)p.catch(()=>{stop=true;v.remove();onEnd&&onEnd()});
  requestAnimationFrame(draw);
  return {stop(){stop=true;v.pause();v.remove()},video:v};
}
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
.tedv{position:relative;width:125vw;margin:0 -12.5vw calc(env(safe-area-inset-bottom) + 96px)}
.tedv canvas{width:100%;height:auto;display:block;filter:drop-shadow(0 8px 10px rgba(60,20,30,.18))}
.tedv .tedbubble{position:absolute;left:50%;top:-6px;transform:translate(-50%,-100%);animation:tedbubv .45s cubic-bezier(.2,1.5,.4,1) 4.1s both;white-space:normal;width:max-content}
@keyframes tedbubv{from{transform:translate(-50%,-70%) scale(.3);opacity:0}to{transform:translate(-50%,-100%);opacity:1}}
.tedwrap.vid.out{animation:tedfade .6s forwards}@keyframes tedfade{to{opacity:0}}
.tedbubble{background:#fff;border-radius:20px;padding:12px 18px;font-weight:800;font-size:18px;color:#2B1D22;box-shadow:0 6px 22px rgba(60,20,30,.16);margin-bottom:12px;position:relative;text-align:center;max-width:280px;line-height:1.25;animation:tedbub .45s cubic-bezier(.2,1.5,.4,1) .9s both}
@keyframes tedbub{from{transform:scale(.3) translateY(30px);opacity:0}to{transform:none;opacity:1}}
.tedbubble small{display:block;font-size:13.5px;font-weight:700;color:#E0507A;margin-top:3px}
.tedbubble:after{content:"";position:absolute;left:50%;bottom:-8px;margin-left:-8px;border:8px solid transparent;border-top-color:#fff;border-bottom:0}
.confetti{position:fixed;top:-20px;width:9px;height:14px;border-radius:2px;z-index:51;pointer-events:none;animation:cfall linear forwards}
@keyframes cfall{to{transform:translate(var(--dx),110vh) rotate(var(--r))}}
`;
(function(){const st=document.createElement('style');st.textContent=TED_CSS;document.head.appendChild(st)})();
(new Image()).src='ted.png';
const TED_END_LINES=['Training geschafft, Mum! Guck mal, was das mit meinem Po macht 🍑','Mum, das Training wirkt schon! 🍑','Fertig! Ted shaked für dich, Mum 🍑'];
const TED_LINES=['Krass Mum, wieder gesteigert!','Krass Mum, schon wieder stärker!','Mum, du bist ne Maschine!','Ted ist mega stolz auf dich, Mum!','Wow Mum, neuer Rekord!'];
function tedBuzz(){
  if(navigator.vibrate){navigator.vibrate([60,50,60,50,120]);return}
  try{let l=document.getElementById('tedHaptic');if(!l){l=document.createElement('label');l.id='tedHaptic';l.style.cssText='position:fixed;left:-99px;top:0;opacity:0;pointer-events:none';l.innerHTML='<input type="checkbox" switch>';document.body.appendChild(l)}l.click()}catch(e){}
}
function tedCheer(sub,kind,lineOverride){kind=kind||'cheer';const tedVid=tedVids[kind];if(kind!=='cheer'&&!tedVid)return;
  const old=document.querySelector('.tedwrap');if(old)old.remove();
  const w=document.createElement('div');w.className='tedwrap';
  const line=lineOverride||TED_LINES[Math.floor(Math.random()*TED_LINES.length)];
  let player=null;
  if(tedVid){w.classList.add('vid');w.innerHTML=`<div class="tedv"><div class="tedbubble" style="animation-delay:${kind==='end'?.8:4.1}s">${line}${sub?`<small>${sub}</small>`:''}</div><canvas width="640" height="360"></canvas></div>`;document.body.appendChild(w);
    player=tedPlay(w.querySelector('canvas'),()=>setTimeout(close,1300),tedVid)}
  else{w.innerHTML=`<div class="tedbox"><div class="tedbubble">${line}${sub?`<small>${sub}</small>`:''}</div>${TED_SVG}</div>`;document.body.appendChild(w)}
  const cols=['#E0507A','#F6A3BA','#F0B44C','#7BC4A4','#8FA8F5','#fff'];
  for(let i=0;i<36;i++){const c=document.createElement('div');c.className='confetti';c.style.left=Math.random()*100+'vw';c.style.background=cols[i%cols.length];
    c.style.setProperty('--dx',(Math.random()*120-60)+'px');c.style.setProperty('--r',(Math.random()*720-360)+'deg');
    c.style.animationDuration=(1.6+Math.random()*1.4)+'s';c.style.animationDelay=((player?(kind==='end'?.8:4.1):1)+Math.random()*.4)+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),player?7700:4600)}
  tedBuzz();
  let gone=false;function close(){if(gone)return;gone=true;w.classList.add('out');setTimeout(()=>{if(player)player.stop();w.remove()},player?650:1250)}
  w.addEventListener('click',close);setTimeout(close,player?9000:3900);
}
