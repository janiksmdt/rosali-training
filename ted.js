'use strict';
// Ted: kleiner Teddy, der sich freut, wenn Rosali sich steigert
const TED_SVG = `<svg viewBox="0 0 120 132" class="tedsvg" xmlns="http://www.w3.org/2000/svg">
 <defs><clipPath id="tedShirt"><ellipse cx="60" cy="96" rx="30" ry="28"/></clipPath></defs>
 <g class="ted-armL"><ellipse cx="26" cy="82" rx="10" ry="20" fill="#E2C6A2" transform="rotate(35 26 82)"/><circle cx="17" cy="66" r="8.5" fill="#E2C6A2"/></g>
 <g class="ted-armR"><ellipse cx="94" cy="82" rx="10" ry="20" fill="#E2C6A2" transform="rotate(-35 94 82)"/><circle cx="103" cy="66" r="8.5" fill="#E2C6A2"/></g>
 <g class="ted-footL"><ellipse cx="44" cy="120" rx="14" ry="10" fill="#E2C6A2"/><ellipse cx="44" cy="122" rx="8" ry="5.5" fill="#F4EBDD"/></g>
 <g class="ted-footR"><ellipse cx="76" cy="120" rx="14" ry="10" fill="#E2C6A2"/><ellipse cx="76" cy="122" rx="8" ry="5.5" fill="#F4EBDD"/></g>
 <ellipse cx="60" cy="96" rx="30" ry="28" fill="#F7F5F0"/>
 <g clip-path="url(#tedShirt)" fill="#2E3E6E">${[74,82,90,98,106,114,122].map(y=>`<rect x="28" y="${y}" width="64" height="3.2" rx="1.6"/>`).join('')}</g>
 <path d="M38 72 q22 10 44 0" stroke="#E9E4DA" stroke-width="5" fill="none" stroke-linecap="round"/>
 <circle cx="32" cy="20" r="13.5" fill="#E2C6A2"/><circle cx="88" cy="20" r="13.5" fill="#E2C6A2"/>
 <circle cx="32" cy="21" r="7.5" fill="#F4EBDD"/><circle cx="88" cy="21" r="7.5" fill="#F4EBDD"/>
 <circle cx="60" cy="44" r="32" fill="#E8CEAB"/>
 <circle cx="49" cy="30" r="14" fill="#F1DEC2" opacity=".55"/>
 <ellipse cx="60" cy="57" rx="16" ry="13" fill="#F6ECDD"/>
 <circle cx="47" cy="40" r="3.6" fill="#1E1614"/><circle cx="73" cy="40" r="3.6" fill="#1E1614"/>
 <circle cx="48.2" cy="38.8" r="1.1" fill="#fff"/><circle cx="74.2" cy="38.8" r="1.1" fill="#fff"/>
 <ellipse cx="60" cy="51.5" rx="7" ry="5.5" fill="#5A3322"/><ellipse cx="58" cy="50" rx="2.2" ry="1.4" fill="#8A5A44"/>
 <path d="M60 57 v3" stroke="#5A3322" stroke-width="1.6" stroke-linecap="round"/>
 <path d="M52 61 q8 8 16 0 z" fill="#C2594F"/>
 <circle cx="40" cy="53" r="4.5" fill="#F2A0A8" opacity=".45"/><circle cx="80" cy="53" r="4.5" fill="#F2A0A8" opacity=".45"/>
</svg>`;
const TED_CSS = `
.tedwrap{position:fixed;inset:0;z-index:50;display:flex;align-items:flex-end;justify-content:center;pointer-events:auto;background:rgba(251,244,241,0);animation:tedbg .3s forwards}
@keyframes tedbg{to{background:rgba(251,244,241,.55)}}
.tedbox{display:flex;flex-direction:column;align-items:center;margin-bottom:calc(env(safe-area-inset-bottom) + 190px);animation:tedin .55s cubic-bezier(.2,1.4,.4,1) both}
@keyframes tedin{from{transform:translateY(260px) scale(.6)}to{transform:none}}
.tedwrap.out .tedbox{animation:tedout .35s ease-in forwards}.tedwrap.out{animation:tedbgout .35s forwards}
@keyframes tedout{to{transform:translateY(300px) scale(.7);opacity:0}}@keyframes tedbgout{from{background:rgba(251,244,241,.55)}to{background:rgba(251,244,241,0)}}
.tedsvg{width:150px;height:165px;transform-origin:50% 100%;animation:tedmoon 2s linear .5s 1,tedjump .6s ease-in-out 2.5s 1}
@keyframes tedmoon{0%{transform:translateX(70px)}50%{transform:translateX(-70px)}50.01%{transform:translateX(-70px) scaleX(-1)}100%{transform:translateX(0) scaleX(-1)}}
.ted-footL{animation:tedslideL .5s ease-in-out .5s 4}.ted-footR{animation:tedslideR .5s ease-in-out .5s 4}
@keyframes tedslideL{0%,100%{transform:translate(0,0)}25%{transform:translate(9px,-5px)}50%{transform:translate(-9px,0)}}
@keyframes tedslideR{0%,100%{transform:translate(0,0)}50%{transform:translate(-9px,0)}75%{transform:translate(9px,-5px)}}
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
const TED_LINES=['Krass Mum, wieder gesteigert!','Krass Mum, schon wieder stärker!','Mum, du bist ne Maschine!','Ted ist mega stolz auf dich, Mum!','Wow Mum, neuer Rekord!'];
function tedBuzz(){
  if(navigator.vibrate){navigator.vibrate([60,50,60,50,120]);return}
  try{let l=document.getElementById('tedHaptic');if(!l){l=document.createElement('label');l.id='tedHaptic';l.style.cssText='position:fixed;left:-99px;top:0;opacity:0;pointer-events:none';l.innerHTML='<input type="checkbox" switch>';document.body.appendChild(l)}l.click()}catch(e){}
}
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
  tedBuzz();
  let gone=false;const close=()=>{if(gone)return;gone=true;w.classList.add('out');setTimeout(()=>w.remove(),360)};
  w.addEventListener('click',close);setTimeout(close,3600);
}
