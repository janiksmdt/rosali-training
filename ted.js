'use strict';
// Ted: kleiner Teddy, der sich freut, wenn Rosali sich steigert
const TED_SVG = `<svg viewBox="0 0 120 132" class="tedsvg" xmlns="http://www.w3.org/2000/svg">
 <g class="ted-armL"><ellipse cx="26" cy="82" rx="10" ry="20" fill="#B5784F" transform="rotate(35 26 82)"/><circle cx="17" cy="66" r="8" fill="#B5784F"/></g>
 <g class="ted-armR"><ellipse cx="94" cy="82" rx="10" ry="20" fill="#B5784F" transform="rotate(-35 94 82)"/><circle cx="103" cy="66" r="8" fill="#B5784F"/></g>
 <ellipse cx="44" cy="120" rx="13" ry="10" fill="#A86C45"/><ellipse cx="76" cy="120" rx="13" ry="10" fill="#A86C45"/>
 <ellipse cx="44" cy="122" rx="7" ry="5" fill="#E8C6A5"/><ellipse cx="76" cy="122" rx="7" ry="5" fill="#E8C6A5"/>
 <ellipse cx="60" cy="96" rx="30" ry="28" fill="#B5784F"/><ellipse cx="60" cy="100" rx="18" ry="17" fill="#E8C6A5"/>
 <circle cx="32" cy="22" r="13" fill="#B5784F"/><circle cx="88" cy="22" r="13" fill="#B5784F"/>
 <circle cx="32" cy="22" r="7" fill="#E8C6A5"/><circle cx="88" cy="22" r="7" fill="#E8C6A5"/>
 <circle cx="60" cy="44" r="32" fill="#B5784F"/>
 <ellipse cx="60" cy="56" rx="15" ry="12" fill="#E8C6A5"/>
 <path d="M44 40 q5 -7 10 0" stroke="#2B1D22" stroke-width="3.2" fill="none" stroke-linecap="round"/>
 <path d="M66 40 q5 -7 10 0" stroke="#2B1D22" stroke-width="3.2" fill="none" stroke-linecap="round"/>
 <ellipse cx="60" cy="51" rx="5.5" ry="4" fill="#2B1D22"/>
 <path d="M52 58 q8 9 16 0 z" fill="#C63E66"/>
 <circle cx="39" cy="53" r="5" fill="#F28CA9" opacity=".6"/><circle cx="81" cy="53" r="5" fill="#F28CA9" opacity=".6"/>
 <path d="M60 72 l-12 -7 v14 z M60 72 l12 -7 v14 z" fill="#E0507A"/><circle cx="60" cy="72" r="4" fill="#C63E66"/>
</svg>`;
const TED_CSS = `
.tedwrap{position:fixed;inset:0;z-index:50;display:flex;align-items:flex-end;justify-content:center;pointer-events:auto;background:rgba(251,244,241,0);animation:tedbg .3s forwards}
@keyframes tedbg{to{background:rgba(251,244,241,.55)}}
.tedbox{display:flex;flex-direction:column;align-items:center;margin-bottom:calc(env(safe-area-inset-bottom) + 190px);animation:tedin .55s cubic-bezier(.2,1.4,.4,1) both}
@keyframes tedin{from{transform:translateY(260px) scale(.6)}to{transform:none}}
.tedwrap.out .tedbox{animation:tedout .35s ease-in forwards}.tedwrap.out{animation:tedbgout .35s forwards}
@keyframes tedout{to{transform:translateY(300px) scale(.7);opacity:0}}@keyframes tedbgout{from{background:rgba(251,244,241,.55)}to{background:rgba(251,244,241,0)}}
.tedsvg{width:150px;height:165px;animation:tedjump .7s ease-in-out .55s 3;transform-origin:50% 100%}
@keyframes tedjump{0%,100%{transform:translateY(0) scaleY(1)}15%{transform:translateY(0) scaleY(.9)}45%{transform:translateY(-34px) scaleY(1.04)}75%{transform:translateY(0) scaleY(.95)}}
.ted-armL{transform-origin:34px 86px;animation:tedwaveL .35s ease-in-out infinite alternate}
.ted-armR{transform-origin:86px 86px;animation:tedwaveR .35s ease-in-out infinite alternate}
@keyframes tedwaveL{from{transform:rotate(0)}to{transform:rotate(-22deg)}}@keyframes tedwaveR{from{transform:rotate(0)}to{transform:rotate(22deg)}}
.tedbubble{background:#fff;border-radius:20px;padding:12px 18px;font-weight:800;font-size:18px;color:#2B1D22;box-shadow:0 6px 22px rgba(60,20,30,.16);margin-bottom:10px;position:relative;text-align:center;max-width:280px;line-height:1.25}
.tedbubble small{display:block;font-size:13.5px;font-weight:700;color:#E0507A;margin-top:3px}
.tedbubble:after{content:"";position:absolute;left:50%;bottom:-8px;margin-left:-8px;border:8px solid transparent;border-top-color:#fff;border-bottom:0}
.confetti{position:fixed;top:-20px;width:9px;height:14px;border-radius:2px;z-index:51;pointer-events:none;animation:cfall linear forwards}
@keyframes cfall{to{transform:translate(var(--dx),110vh) rotate(var(--r))}}
`;
(function(){const st=document.createElement('style');st.textContent=TED_CSS;document.head.appendChild(st)})();
const TED_LINES=['Juhu, stärker als letztes Mal!','Wow, neuer Rekord!','Ted ist stolz auf dich!','Yeah, du wirst immer stärker!','Mega gemacht!'];
function tedCheer(sub){
  const old=document.querySelector('.tedwrap');if(old)old.remove();
  const w=document.createElement('div');w.className='tedwrap';
  const line=TED_LINES[Math.floor(Math.random()*TED_LINES.length)];
  w.innerHTML=`<div class="tedbox"><div class="tedbubble">${line}${sub?`<small>${sub}</small>`:''}</div>${TED_SVG}</div>`;
  document.body.appendChild(w);
  const cols=['#E0507A','#F6A3BA','#F0B44C','#7BC4A4','#8FA8F5','#fff'];
  for(let i=0;i<36;i++){const c=document.createElement('div');c.className='confetti';c.style.left=Math.random()*100+'vw';c.style.background=cols[i%cols.length];
    c.style.setProperty('--dx',(Math.random()*120-60)+'px');c.style.setProperty('--r',(Math.random()*720-360)+'deg');
    c.style.animationDuration=(1.6+Math.random()*1.4)+'s';c.style.animationDelay=(Math.random()*.4)+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),3600)}
  if(navigator.vibrate)navigator.vibrate([40,40,40]);
  let gone=false;const close=()=>{if(gone)return;gone=true;w.classList.add('out');setTimeout(()=>w.remove(),360)};
  w.addEventListener('click',close);setTimeout(close,2900);
}
