/* ================= MOTOR ================= */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wc=s=>(s||'').trim().split(/\s+/).filter(Boolean).length;
const anim=!matchMedia('(prefers-reduced-motion: reduce)').matches;
let S={},BRUKER=null;
function def(){S.st=S.st||{};S.svar=S.svar||{};S.kort=S.kort||null;S.samling=S.samling||[];S.meter=S.meter||{};S.plans=S.plans||{};S.uke=S.uke||{};}
def();
/* ---------- lagring på server ---------- */
const cacheKey=()=>'fotballskolen:v2:'+(BRUKER?BRUKER.brukernavn:'');
let saveTimer=null,saving=false,dirty=false,retry=0,saveState='ok';
function setSaveState(st){saveState=st;document.querySelectorAll('.lagret').forEach(el=>{el.dataset.s=st;el.textContent=st==='ok'?'✓ Lagret':st==='lagrer'?'Lagrer …':'⚠ Ikke lagret ennå – prøver igjen'})}
function save(){S._t=Date.now();try{localStorage.setItem(cacheKey(),JSON.stringify(S))}catch(e){}dirty=true;clearTimeout(saveTimer);saveTimer=setTimeout(push,700)}
async function push(keep){if(!BRUKER||!dirty)return;if(saving&&!keep)return;saving=true;dirty=false;setSaveState('lagrer');
 try{const r=await fetch('/api/lagre',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',keepalive:!!keep,body:JSON.stringify({data:S})});
  if(r.status===401){saving=false;dirty=true;setSaveState('feil');visLogin('Du er logget ut. Logg inn igjen, så lagres arbeidet ditt.');return}
  if(!r.ok)throw new Error('lagring '+r.status);retry=0;saving=false;if(dirty)push();else setSaveState('ok')}
 catch(e){saving=false;dirty=true;setSaveState('feil');retry=Math.min(retry+1,6);clearTimeout(saveTimer);saveTimer=setTimeout(push,[2,4,8,15,30,30][retry-1]*1000)}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&dirty){clearTimeout(saveTimer);push(true)}});
window.addEventListener('beforeunload',e=>{if(dirty||saving){push(true);e.preventDefault();e.returnValue=''}});
window.addEventListener('online',()=>{if(dirty)push()});

let muted=!!S.muted,auto=!!S.auto;

/* ---------- lyd ---------- */
let AC=null,MASTER=null,REV=null;
function ac(){if(muted)return null;try{if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();MASTER=AC.createGain();MASTER.gain.value=.55;MASTER.connect(AC.destination);
 const len=AC.sampleRate*2.4,b=AC.createBuffer(2,len,AC.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}REV=AC.createConvolver();REV.buffer=b;const rg=AC.createGain();rg.gain.value=.35;REV.connect(rg).connect(MASTER)}
 if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}}
function out(node,wet){node.connect(MASTER);if(wet&&REV){const g=AC.createGain();g.gain.value=wet;node.connect(g).connect(REV)}}
function tone(f,t,d,type,g,wet){const a=AC,o=a.createOscillator(),e=a.createGain();o.type=type||'sine';o.frequency.value=f;e.gain.setValueAtTime(.0001,t);e.gain.exponentialRampToValueAtTime(g,t+.02);e.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(e);out(e,wet);o.start(t);o.stop(t+d+.05)}
function noise(t,d,lo,hi,g,wet){const a=AC,n=a.createBufferSource(),len=Math.max(1,Math.floor(a.sampleRate*d)),b=a.createBuffer(1,len,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<len;i++)x[i]=Math.random()*2-1;n.buffer=b;const f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=(lo+hi)/2;f.Q.value=(lo+hi)/2/(hi-lo);const e=a.createGain();e.gain.setValueAtTime(.0001,t);e.gain.linearRampToValueAtTime(g,t+Math.min(.4,d/3));e.gain.linearRampToValueAtTime(.0001,t+d);n.connect(f).connect(e);out(e,wet);n.start(t);n.stop(t+d)}
function sKlikk(){const a=ac();if(!a)return;tone(880,a.currentTime,.08,'triangle',.08)}
function sRiktig(){const a=ac();if(!a)return;const t=a.currentTime;[659.25,880,1318.5].forEach((f,i)=>tone(f,t+i*.08,.35,'triangle',.12,.2))}
function sFeil(){const a=ac();if(!a)return;const t=a.currentTime;tone(220,t,.18,'square',.05);tone(196,t+.12,.22,'square',.05)}
function sJubel(d){const a=ac();if(!a)return;const t=a.currentTime;noise(t,d||1.8,500,3200,.22,.3);for(let i=0;i<5;i++)noise(t+.1+i*.25,.25,1500,4000,.06)}
function sTog(){const a=ac();if(!a)return;const t=a.currentTime;noise(t,1.4,150,700,.12);tone(659.25,t+.1,.5,'sine',.08,.2);tone(523.25,t+.55,.7,'sine',.08,.2)}
function sRiser(){const a=ac();if(!a)return;const t=a.currentTime;noise(t,.8,1200,5000,.25)}
function sBoom(big){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(big?150:120,t);o.frequency.exponentialRampToValueAtTime(40,t+(big?.6:.35));g.gain.setValueAtTime(big?.9:.6,t);g.gain.exponentialRampToValueAtTime(.001,t+(big?.9:.45));o.connect(g);out(g,.2);o.start(t);o.stop(t+1)}
function sShine(){const a=ac();if(!a)return;const t=a.currentTime;[523.25,659.25,783.99,1046.5,1318.5,1568].forEach((f,i)=>tone(f,t+.15+i*.09,1.2,'sine',.14,.4))}
/* Fotballskolens hymne – egen komposisjon */
const NOTE=n=>440*Math.pow(2,(n-69)/12);
function kor(m,t,d,g){const a=AC;[-7,0,7].forEach(dt=>{const o=a.createOscillator();o.type='sawtooth';o.frequency.value=NOTE(m);o.detune.value=dt;const f1=a.createBiquadFilter();f1.type='bandpass';f1.frequency.value=750;f1.Q.value=4;const f2=a.createBiquadFilter();f2.type='bandpass';f2.frequency.value=1150;f2.Q.value=5;const e=a.createGain();e.gain.setValueAtTime(.0001,t);e.gain.linearRampToValueAtTime(g,t+.18);e.gain.setValueAtTime(g,t+d-.15);e.gain.linearRampToValueAtTime(.0001,t+d+.35);o.connect(f1).connect(e);o.connect(f2).connect(e);out(e,.6);o.start(t);o.stop(t+d+.4)})}
function messing(m,t,d,g){const a=AC,o=a.createOscillator(),f=a.createBiquadFilter(),e=a.createGain();o.type='sawtooth';o.frequency.value=NOTE(m);f.type='lowpass';f.frequency.setValueAtTime(600,t);f.frequency.linearRampToValueAtTime(2600,t+.08);f.frequency.linearRampToValueAtTime(1400,t+d);e.gain.setValueAtTime(.0001,t);e.gain.linearRampToValueAtTime(g,t+.04);e.gain.setValueAtTime(g*.8,t+d-.05);e.gain.linearRampToValueAtTime(.0001,t+d+.2);o.connect(f).connect(e);out(e,.35);o.start(t);o.stop(t+d+.25)}
function pauke(m,t,g){const a=AC,o=a.createOscillator(),e=a.createGain();o.frequency.setValueAtTime(NOTE(m)*1.5,t);o.frequency.exponentialRampToValueAtTime(NOTE(m),t+.08);e.gain.setValueAtTime(g,t);e.gain.exponentialRampToValueAtTime(.0001,t+1.1);o.connect(e);out(e,.3);o.start(t);o.stop(t+1.2);noise(t,.12,80,500,g*.6)}
function hymne(kort){const a=ac();if(!a)return 0;const b=60/72,t0=a.currentTime+.1;
 const CH={D:[50,57,62,66],G:[43,55,59,62],Df:[42,57,62,66],A:[45,57,61,64],Bm:[47,54,59,62]};
 const bars=[['D',[[66,2],[69,2]]],['G',[[71,2],[74,1],[71,1]]],['Df',[[69,3],[66,1]]],['A',[[64,4]]],['Bm',[[66,2],[71,1],[73,1]]],['G',[[74,2],[71,2]]],['A',[[73,2],[76,2]]],['D',[[74,4]]]];
 const use=kort?bars.slice(6):bars;let t=t0;
 if(!kort){for(let i=0;i<16;i++){const n=[62,66,69,74][i%4]+(i>=8?12:0);tone(NOTE(n),t+i*b/2,b*.9,'triangle',.05,.5)}for(let i=0;i<16;i++)pauke(38,t+i*b/4+b*4,.04+i*.012);t+=b*8}
 use.forEach(([c,mel],bi)=>{CH[c].forEach(m=>kor(m,t,b*4,.016));let tt=t;mel.forEach(([m,l])=>{messing(m,tt,b*l*.95,.05);kor(m+12,tt,b*l,.012);tt+=b*l});pauke(c==='A'?45:38,t,.35);if(bi%2)pauke(c==='A'?45:38,t+b*2,.25);t+=b*4});
 pauke(38,t,.5);CH.D.forEach(m=>kor(m,t,b*3,.02));messing(74,t,b*3,.06);messing(78,t,b*3,.04);noise(t,b*3.5,400,3000,.18,.5);
 return (t-t0)+b*3+1}

/* ---------- opplesning ---------- */
let voice=null,canSpeak=false;
function findVoice(){try{const v=speechSynthesis.getVoices();voice=v.find(x=>/^nb|^no/i.test(x.lang))||v.find(x=>/norw|norsk/i.test(x.name))||null}catch(e){voice=null}canSpeak=!!voice;document.querySelectorAll('.spk').forEach(b=>b.hidden=!canSpeak)}
if('speechSynthesis' in window){findVoice();try{speechSynthesis.onvoiceschanged=findVoice}catch(e){}}
function uttal(t){return t.replace(/\bback(en)?\b/gi,(m,e)=>'bekk'+(e||'')).replace(/venstreback/gi,'venstrebekk').replace(/PSG/g,'pe ess ge').replace(/Sporting/g,'Spårting').replace(/Ballon d.Or/g,'Ballong dor').replace(/–/g,' til ').replace(/«|»/g,'')}
function stopSpeak(){try{speechSynthesis.cancel()}catch(e){}document.querySelectorAll('.w.on').forEach(w=>w.classList.remove('on'));document.querySelectorAll('.spk.going').forEach(b=>{b.classList.remove('going');b.textContent='🔊 Les høyt'})}
function speak(root,btn){if(!canSpeak)return;const going=btn&&btn.classList.contains('going');stopSpeak();if(going)return;
 const words=[...root.querySelectorAll('.w')];if(!words.length)return;let text='',map=[];words.forEach((w,i)=>{map.push(text.length);text+=w.textContent+' '});
 const u=new SpeechSynthesisUtterance(uttal(text));u.voice=voice;u.lang=voice.lang;u.rate=.85;
 const scale=uttal(text).length/text.length;
 u.onboundary=e=>{if(e.name&&e.name!=='word')return;const ci=e.charIndex/scale;let k=0;for(let i=0;i<map.length;i++){if(map[i]<=ci+1)k=i}words.forEach(w=>w.classList.remove('on'));words[k]&&words[k].classList.add('on')};
 u.onend=u.onerror=()=>{words.forEach(w=>w.classList.remove('on'));if(btn){btn.classList.remove('going');btn.textContent='🔊 Les høyt'}};
 if(btn){btn.classList.add('going');btn.textContent='⏹ Stopp'}
 try{speechSynthesis.speak(u)}catch(e){}}
function sayShort(t){if(!canSpeak)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(uttal(t));u.voice=voice;u.lang=voice.lang;u.rate=.85;speechSynthesis.speak(u)}catch(e){}}
const wrapW=t=>esc(t).split(/(\s+)/).map(p=>/\s/.test(p)||!p?p:'<span class="w">'+p+'</span>').join('');
const paras=t=>String(t).split(/\n+/).map(p=>p.trim()).filter(Boolean).map(p=>'<p>'+wrapW(p)+'</p>').join('');
const spkBtn=()=>'<button class="spk alt" data-a="speak"'+(canSpeak?'':' hidden')+'>🔊 Les høyt</button>';

/* ---------- spillerfigur og kort ---------- */
const HUD=[['#f0c9a4','#d9ad86'],['#c58c62','#a8714b'],['#6a3f22','#4e2c16'],['#4a2a16','#331c0d']];
const DRAKTER=[['#d7261e','#ffffff'],['#0b2a5b','#da291c'],['#111111','#f4d77a'],['#1c7a45','#ffffff']];
function figur(k){const [c1,c2]=k.farger,g='#f4d77a',L=(k.fot||'Venstre').toLowerCase().startsWith('v'),[sk,sk2]=HUD[k.hud??2],hair='#141010',sock='#0a1636',boot='#f4f4f4',s=L?1:-1;
 const H=[ 'M93 28 Q92 11 110 10 Q128 11 127 28 Q124 20 110 19 Q96 20 93 28 Z',
  'M92 30 Q90 6 110 6 Q130 6 128 30 Q126 16 110 15 Q94 16 92 30 Z',
  'M90 32 Q84 2 110 2 Q136 2 130 32 Q128 12 110 12 Q92 12 90 32 Z'][k.har||0];
 return '<svg viewBox="0 0 220 245" aria-hidden="true"><g class="speed" stroke="'+g+'" stroke-width="5" stroke-linecap="round" opacity=".8"><line x1="8" y1="92" x2="48" y2="92"/><line x1="0" y1="118" x2="44" y2="118"/><line x1="12" y1="144" x2="50" y2="144"/></g>'
 +'<g transform="translate(110 0) scale('+s+' 1) translate(-110 0)"><g class="body">'
 +'<path d="M118 150 L98 186" stroke="'+sk2+'" stroke-width="15" stroke-linecap="round"/><path d="M98 186 L78 202" stroke="'+sock+'" stroke-width="14" stroke-linecap="round"/><path d="M70 200 l-12 6 l4 6 l16 -4 z" fill="'+boot+'" stroke="#10231a" stroke-width="1.5"/>'
 +'<path d="M100 150 L124 182" stroke="'+sk+'" stroke-width="15" stroke-linecap="round"/><path d="M124 182 L146 198" stroke="'+sock+'" stroke-width="14" stroke-linecap="round"/><path d="M146 192 l14 4 l-2 9 l-16 -3 z" fill="'+boot+'" stroke="#10231a" stroke-width="1.5"/>'
 +'<path d="M86 70 L68 98" stroke="'+c1+'" stroke-width="17" stroke-linecap="round"/><path d="M68 98 L76 124" stroke="'+sk2+'" stroke-width="11" stroke-linecap="round"/>'
 +'<path d="M84 60 Q110 52 136 60 L134 128 L86 128 Z" fill="'+c1+'" stroke="rgba(255,255,255,.25)" stroke-width="2" stroke-linejoin="round"/><path d="M98 58 Q110 70 122 58" fill="none" stroke="'+c2+'" stroke-width="6"/><rect x="86" y="126" width="48" height="26" rx="6" fill="#0a1636"/>'
 +'<path d="M134 70 L150 88" stroke="'+c1+'" stroke-width="17" stroke-linecap="round"/><path d="M150 88 L166 66" stroke="'+sk+'" stroke-width="11" stroke-linecap="round"/>'
 +'<rect x="104" y="44" width="12" height="14" rx="4" fill="'+sk2+'"/><ellipse cx="110" cy="32" rx="17" ry="20" fill="'+sk+'"/><ellipse cx="93.5" cy="34" rx="3.2" ry="5" fill="'+sk2+'"/><ellipse cx="126.5" cy="34" rx="3.2" ry="5" fill="'+sk2+'"/>'
 +'<path d="'+H+'" fill="'+hair+'"/>'
 +'<g class="face"><ellipse cx="104" cy="32" rx="2.4" ry="2.1" fill="#fff"/><ellipse cx="116" cy="32" rx="2.4" ry="2.1" fill="#fff"/><circle cx="104.8" cy="32" r="1.4" fill="#120a06"/><circle cx="116.8" cy="32" r="1.4" fill="#120a06"/><path d="M100 27.5 L107 28.5 M113 28.5 L120 27.5" stroke="'+hair+'" stroke-width="2" stroke-linecap="round"/><path d="M104 43 Q110 47 116 43" fill="none" stroke="#2a140a" stroke-width="2" stroke-linecap="round"/></g>'
 +'</g></g>'+(k.nummer?'<text x="110" y="112" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="38" fill="#fff" class="body">'+esc(k.nummer)+'</text>':'')
 +'<g transform="translate('+(L?172:48)+' 214)"><g class="ball"><circle r="14" fill="#fff" stroke="#10231a" stroke-width="2"/><path d="M0 -6 L6 -2 L4 5 L-4 5 L-6 -2 Z" fill="#10231a"/><path d="M0 -6 L0 -14 M6 -2 L13 -5 M4 5 L8 11 M-4 5 L-8 11 M-6 -2 L-13 -5" stroke="#10231a" stroke-width="1.6"/></g></g><ellipse cx="110" cy="234" rx="70" ry="6" fill="rgba(0,0,0,.35)"/></svg>'}
const FLAGG={
 pt:'<svg viewBox="0 0 60 40" width="54" height="36" aria-label="Portugals flagg"><rect width="24" height="40" fill="#046a38"/><rect x="24" width="36" height="40" fill="#da291c"/><circle cx="24" cy="20" r="9" fill="none" stroke="#ffe900" stroke-width="2.4"/><path d="M19.5 15h9v7a4.5 4.5 0 0 1-9 0z" fill="#fff" stroke="#da291c" stroke-width="1.2"/></svg>',
 ec:'<svg viewBox="0 0 60 40" width="54" height="36" aria-label="Ecuadors flagg"><rect width="60" height="20" fill="#ffd100"/><rect y="20" width="60" height="10" fill="#0072ce"/><rect y="30" width="60" height="10" fill="#ef3340"/><ellipse cx="30" cy="20" rx="6" ry="7.5" fill="#6cace4" stroke="#8a6d3b" stroke-width="1.4"/></svg>',
 no:'<svg viewBox="0 0 66 48" width="54" height="39" aria-label="Norges flagg"><rect width="66" height="48" fill="#ba0c2f"/><rect x="18" width="12" height="48" fill="#fff"/><rect y="18" width="66" height="12" fill="#fff"/><rect x="21" width="6" height="48" fill="#00205b"/><rect y="21" width="66" height="6" fill="#00205b"/></svg>',
 st:'<svg viewBox="0 0 60 40" width="54" height="36" aria-label="Linje 5"><rect width="60" height="40" rx="6" fill="#f39200"/><text x="30" y="30" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="30" fill="#fff">5</text></svg>'};
function egetKort(){const k=S.kort||{};const n=Math.min(8,STASJONER.filter(s=>S.st[s.id]&&S.st[s.id].done).length+(S.signert&&!(S.st.paris&&S.st.paris.done)?1:0));
 return {navn:k.navn||'Deg',land:'Stovner',flagg:'st',klubb:'Stovner',posisjon:k.pos||'Midtstopper',kortpos:({Midtstopper:'MS',Back:'B',Midtbane:'MB',Spiss:'SP',Keeper:'K'})[k.pos||'Midtstopper'],nummer:k.nr||'4',fot:k.fot||'Venstre',farger:DRAKTER[k.drakt||0],hud:k.hud??2,har:k.har||0,gull:!!S.signert,
  celler:[['STOPP',n+'/8','Stasjoner du har klart'],['NR',k.nr||'4','Draktnummer'],['FOT',(k.fot||'V').charAt(0),'Foten din'],['POS',({Midtstopper:'MS',Back:'B',Midtbane:'MB',Spiss:'SP',Keeper:'K'})[k.pos||'Midtstopper'],k.pos||'Midtstopper'],['SENG',S.svar.leggetid||'–','Leggetid'],['PLAN',String(Object.keys(S.plans).length),'Hvis–så-planer']],
  kraft:k.kraft||'Aldri gi opp',kraftTekst:S.signert?'Proff i trening. Kontrakten er skrevet under.':'Kortet blir bedre for hver stasjon.'}}
function rareCard(p){return '<div class="rare'+(p.gull?' gull':'')+'"><div class="in"><div class="waves"></div><div class="streak"></div>'
 +'<div class="rtop"><div class="nr">'+esc(p.nummer||p.kortpos)+'<small>'+(p.nummer?esc(p.kortpos||''):'')+'</small></div><div class="rside">'+(FLAGG[p.flagg]||'')+'</div></div>'
 +'<div class="fig">'+figur(p)+'</div><div class="nm">'+esc(p.navn)+'</div>'
 +'<div class="grid">'+p.celler.map(c=>'<div title="'+esc(c[2])+'"><span>'+esc(c[0])+'</span><b'+(String(c[1]).length>2?' class="sm"':'')+'>'+esc(c[1])+'</b></div>').join('')+'</div></div></div>'
 +'<p class="kraftline"><b>Superkraft: '+esc(p.kraft)+'</b> – '+esc(p.kraftTekst)+'</p>'}
function tilt(el){if(!anim||!el)return;const r=el.closest('.rare');if(!r)return;r.addEventListener('pointermove',e=>{const b=r.getBoundingClientRect();const x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;r.style.transform='perspective(900px) rotateY('+(x*18)+'deg) rotateX('+(-y*18)+'deg)';r.style.setProperty('--hx',(x+.5)*100+'%');r.style.setProperty('--hy',(y+.5)*100+'%')});r.addEventListener('pointerleave',()=>{r.style.transform=''})}
let packT=[];function packClear(){packT.forEach(clearTimeout);packT=[]}
function sparks(){const st=$('#stage');for(let i=0;i<26;i++){const s=document.createElement('i');s.className='spark';const a=Math.random()*Math.PI*2,r=140+Math.random()*180;s.style.setProperty('--dx',Math.cos(a)*r+'px');s.style.setProperty('--dy',Math.sin(a)*r+'px');s.style.left='50%';s.style.top='45%';st.appendChild(s);packT.push(setTimeout(()=>s.remove(),1700))}}
function packShow(p,done,knapp,medHymne){const pk=$('#pack'),st=$('#stage');packClear();stopSpeak();pk.hidden=false;pk.classList.remove('show');pk.querySelector('.mute').textContent=muted?'🔇 Lyd av':'🔊 Lyd på';
 const end=()=>{packClear();pk.classList.add('show');st.innerHTML=rareCard(p)+'<div class="ctrl"><button data-p="go">'+esc(knapp||'Videre')+'</button></div>';if(anim)sparks();tilt(st.querySelector('.rare .in'));pk.querySelector('[data-p=go]').focus()};
 const steps=[()=>'<div class="step">'+(FLAGG[p.flagg]||'').replace(/width="\d+" height="\d+"/,'')+'<h3>'+esc(p.land)+'</h3></div>',()=>'<div class="step"><h3>'+esc(p.posisjon)+'</h3></div>',()=>'<div class="step"><h3 class="klubbh" style="background:'+p.farger[0]+';border-bottom:8px solid '+p.farger[1]+'">'+esc(p.klubb)+'</h3></div>'];
 st.innerHTML='<div class="pk" data-p="open" tabindex="0" role="button"><div><b>FOTBALL<br>SKOLEN</b><span>Trykk for å åpne</span></div></div>';st.querySelector('.pk').focus();
 const fin=()=>{packClear();pk.hidden=true;done&&done()};
 pk.onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;const a=b.dataset.p;
  if(a==='skip'){end();sBoom(true);sShine();return}
  if(a==='mute'){toggleMute();b.textContent=muted?'🔇 Lyd av':'🔊 Lyd på';return}
  if(a==='go'){fin();return}
  if(a==='open'&&!b.classList.contains('shake')){b.classList.add('shake');if(medHymne){ac()&&hymne(false)}else sRiser();
   const f=()=>{const fl=pk.querySelector('.flash');fl.classList.remove('on');void fl.offsetWidth;fl.classList.add('on')};
   if(!anim){end();return}
   packT.push(setTimeout(()=>{f();st.innerHTML=steps[0]();sBoom()},700));
   packT.push(setTimeout(()=>{st.innerHTML=steps[1]();sBoom()},2200));
   packT.push(setTimeout(()=>{st.innerHTML=steps[2]();sBoom()},3600));
   packT.push(setTimeout(()=>{f();end();sBoom(true);sShine();sJubel(2.2)},5000))}};
 pk.onkeydown=e=>{if(e.key==='Escape'){fin()}if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('pk')){e.preventDefault();e.target.click()}}}

/* ---------- navigasjon ---------- */
let view={home:true,s:0,i:-1};
const unlocked=i=>S.alle||i===0||(S.st[STASJONER[i-1].id]&&S.st[STASJONER[i-1].id].done);
const curStation=()=>{for(let i=0;i<STASJONER.length;i++){if(!(S.st[STASJONER[i].id]&&S.st[STASJONER[i].id].done))return i}return STASJONER.length};
function toggleMute(){muted=!muted;S.muted=muted;save();if(muted)stopSpeak();document.querySelectorAll('[data-a=mute]').forEach(b=>b.textContent=muted?'🔇':'🔊')}

function home(){stopSpeak();view={home:true};const c=curStation(),done=c>=STASJONER.length;
 const k=egetKort();
 let h='<header class="hero">'+scene('stadion',1)+'<div class="hin"><p class="kick">LINJE 5</p><h1>Fotballskolen</h1><p class="sub">Fra Stovner til toppen.</p>'+hilsenHTML()
 +(done?'<button class="go big" data-a="hymne">🎺 Spill hymnen</button>':'<button class="go big" data-a="start" data-s="'+c+'">'+(c===0&&!S.st.stovner?'Start reisen ▶':'Kjør videre: '+esc(STASJONER[c].navn)+' ▶')+'</button>')+'</div></header>';
 h+='<main class="wrap"><section class="box info"><h2>Slik fungerer det</h2><ol class="how"><li><b>8 stasjoner</b> på linje 5. Fra Stovner til Paris.</li><li>Hver stasjon tar <b>ca. 40 minutter</b>.</li><li>Gjør ferdig én stasjon før du kan reise videre.</li><li>Trykk <b>🔊 Les høyt</b> hvis du vil høre teksten.</li></ol></section>';
 h+='<section class="box"><h2>Kartet</h2><ol class="kart">'+STASJONER.map((s,i)=>{const ok=S.st[s.id]&&S.st[s.id].done,open=unlocked(i),here=i===c;
  return '<li class="'+(ok?'ok':'')+(here?' here':'')+(open?'':' lock')+(s.slutt?' end':'')+'"><button data-a="start" data-s="'+i+'"'+(open?'':' disabled')+'><span class="dot">'+(ok?'✓':s.slutt?'★':i+1)+'</span><span class="sn"><b>'+esc(s.navn.toUpperCase())+'</b><small>'+esc(s.tittel)+' · '+esc(s.dag)+'</small></span><span class="st">'+(ok?'Ferdig':here?'<span class="you">🚇 Du er her</span>':open?'Åpen':'🔒')+'</span></button></li>'}).join('')+'</ol></section>';
 h+='<section class="box"><h2>Plan for uka</h2><div class="dager">'+['Tirsdag','Onsdag','Torsdag'].map(d=>'<div><b>'+d+'</b>'+STASJONER.filter(s=>s.dag===d).map(s=>'<span class="'+(S.st[s.id]&&S.st[s.id].done?'ok':'')+'">'+esc(s.navn)+'</span>').join('')+'</div>').join('')+'</div></section>';
 const sam=['pacho','king','nuno'].filter(x=>S.samling.includes(x));
 h+='<section class="box"><h2>Samlekortene dine</h2><div class="samling">'+(S.kort?'<button class="mini" data-a="vis" data-k="deg">'+miniKort(k)+'</button>':'')+sam.map(x=>'<button class="mini" data-a="vis" data-k="'+x+'">'+miniKort(SPILLERE[x])+'</button>').join('')+(['pacho','king','nuno'].length>sam.length?'<div class="mini tom">?</div>'.repeat(3-sam.length):'')+'</div></section>';
 if(done)h+=ukesjekk();
 h+='<footer class="foot"><p class="lagret" data-s="'+saveState+'"></p><p>Logget inn som <b>'+esc(BRUKER?BRUKER.brukernavn:'')+'</b></p>'+(BRUKER&&BRUKER.rolle==='laerer'?'<p><a class="go lbtn" href="/laerer">Til lærersiden ▶</a></p>':'')+'<button class="lnk" data-a="loggut">Logg ut</button> <span>·</span> <button class="lnk" data-a="mute">'+(muted?'🔇':'🔊')+'</button></footer></main>';
 $('#app').innerHTML=h;setSaveState(saveState);window.scrollTo(0,0)}
function miniKort(p){return '<span class="mk" style="--c1:'+p.farger[0]+';--c2:'+p.farger[1]+'">'+figur(p)+'<b>'+esc(p.navn.split(' ')[0])+'</b></span>'}
function ukesjekk(){const D=['M','T','O','T','F','L','S'],V=['Trente','La meg i tide','Brukte en hvis–så-plan'];
 return '<section class="box"><h2>Ukesjekk</h2><p>Kryss av hver dag. Proffer følger med på vanene sine.</p><div class="uke"><div></div>'+D.map(d=>'<b>'+d+'</b>').join('')+V.map((v,vi)=>'<span>'+v+'</span>'+D.map((d,di)=>{const k=vi+'-'+di;return '<button class="ck'+(S.uke[k]?' on':'')+'" data-a="uke" data-k="'+k+'" aria-label="'+v+' '+d+'">'+(S.uke[k]?'✓':'')+'</button>'}).join('')).join('')+'</div><button class="alt" data-a="ukeny">Ny uke</button></section>'}


/* ---------- hilsen ---------- */
function fornavn(){const n=(S.kort&&S.kort.navn&&S.kort.navn.trim())||((typeof BRUKER!=='undefined'&&BRUKER)?(BRUKER.brukernavn.split(/[._-]/)[0].replace(/\d+$/,'')||BRUKER.brukernavn):'');return n?n.charAt(0).toUpperCase()+n.slice(1):''}
function sidenSist(t){if(!t)return '';const d=new Date(t),n=new Date();const dag=x=>new Date(x.getFullYear(),x.getMonth(),x.getDate());const diff=Math.round((dag(n)-dag(d))/864e5);
 return diff<=0?'tidligere i dag':diff===1?'i går':diff<7?['søndag','mandag','tirsdag','onsdag','torsdag','fredag','lørdag'][d.getDay()]:diff+' dager siden'}
function hilsenHTML(){const n=fornavn(),c=curStation(),forrige=S.forrige;
 const hei='<h2 class="hei">Hei'+(n?', '+esc(n):'')+'!</h2>';let t='';
 if(c>=STASJONER.length)t='<p>Du har reist hele linje 5 og skrevet under kontrakten. Nå er det de ekte valgene som gjelder. Husk å krysse av i ukesjekken.</p>';
 else{const s=STASJONER[c],st=S.st[s.id],nx=STASJONER[c+1],pv=STASJONER[c-1];
  if(c===0&&!(st&&st.i>=0))t='<p>Velkommen til Fotballskolen. Reisen din starter her på <b>Stovner</b>. Første stopp: <b>'+esc(s.tittel)+'</b>.</p>';
  else if(st&&st.i>=0){const n2=s.steg.length;t='<p>'+(forrige?'Sist du var her ('+esc(sidenSist(forrige))+'), stoppet':'Sist stoppet')+' du på <b>'+esc(s.navn)+'</b> – '+esc(s.tittel)+'. Du var kommet til steg '+Math.min(st.i+1,n2)+' av '+n2+'.</p><p>Nå gjør du ferdig '+esc(s.navn)+'.'+(nx?' Neste stopp etter det: <b>'+esc(nx.navn)+'</b> – '+esc(nx.tittel)+'.':' Det er endestasjonen!')+'</p>'}
  else t='<p>'+(forrige?'Sist du var her ('+esc(sidenSist(forrige))+'), ble':'Sist ble')+' du ferdig med <b>'+esc(pv.navn)+'</b>. Bra jobba!</p><p>Nå er du på vei til <b>'+esc(s.navn)+'</b> – '+esc(s.tittel)+'.</p>'}
 return '<div class="hilsen">'+hei+t+'</div>'}
/* ---------- stasjon ---------- */
function stState(id){return S.st[id]=S.st[id]||{i:-1,done:false}}
function openStation(si){if(!unlocked(si))return;const s=STASJONER[si],st=stState(s.id);view={home:false,s:si,i:st.done?-1:st.i};if(view.i>=s.steg.length)view.i=-1;sTog();render()}
function render(){stopSpeak();const s=STASJONER[view.s],n=s.steg.length,i=view.i;
 const top='<div class="bar"><button class="alt" data-a="home" aria-label="Til kartet">🗺 Kart</button><div class="bt"><span class="l5">5</span><span class="btx"><b>'+esc(s.navn.toUpperCase())+'</b><small>'+esc(s.tittel)+'</small></span></div><button class="alt" data-a="mute" aria-label="Lyd av eller på">'+(muted?'🔇':'🔊')+'</button></div><p class="lagret mini-l" data-s="'+saveState+'"></p>'
 +'<div class="prog"><i style="width:'+(i<0?0:Math.round((i)/n*100))+'%"></i></div>';
 let body='';
 if(i<0)body=intro(s,view.s);else if(i>=n)body=slutt(s,view.s);else body='<article class="card st-'+s.steg[i].type+'" data-i="'+i+'">'+stepHTML(s.steg[i],s,i)+'</article>';
 const nav=(i<0||i>=n)?'':'<nav class="nav"><button class="alt" data-a="prev">◀ Tilbake</button><span class="cnt">'+(i+1)+' / '+n+'</span><button class="go" data-a="next" id="next">Neste ▶</button></nav>';
 $('#app').innerHTML='<div class="runner">'+top+'<main class="wrap narrow">'+body+'</main>'+nav+'</div>';setSaveState(saveState);
 window.scrollTo(0,0);if(i>=0&&i<n){afterRender(s.steg[i],s,i);upd()}
 if(i>=0&&i<n&&auto&&canSpeak){const t=$('.card .txt');const b=$('.card .spk');if(t&&b)setTimeout(()=>speak(t,b),350)}}
function intro(s,si){return '<section class="intro"><div class="skilt"><span class="l5">5</span><div><small>Stasjon '+(si+1)+' av 8</small><b>'+esc(s.navn.toUpperCase())+'</b></div></div><h2>'+esc(s.tittel)+'</h2><p class="tid">⏱ ca. '+s.min+' minutter</p><div class="card"><h3>Dette skal du gjøre:</h3><ol class="plan">'+s.plan.map(p=>'<li>'+esc(p)+'</li>').join('')+'</ol></div><button class="go big" data-a="begin">Start ▶</button></section>'}
function slutt(s,si){const next=STASJONER[si+1];const st=stState(s.id);
 if(!st.done){st.done=true;st.i=s.steg.length;save();setTimeout(()=>{sJubel(2);ac()&&hymne(true)},250)}
 const nyDag=next&&next.dag!==s.dag;
 return '<section class="intro fin"><div class="stempel">'+esc(s.navn.toUpperCase())+'<small>✓ KLART</small></div><h2>'+(s.slutt?'Du er fremme!':'Stasjon klar!')+'</h2>'
 +(next?'<p class="big-p">Neste stopp: <b>'+esc(next.navn)+'</b> – '+esc(next.tittel)+'.</p>'+(nyDag?'<p>Det var den siste stasjonen for '+esc(s.dag.toLowerCase())+'. Bra jobba i dag! Neste stasjon er planlagt på '+esc(next.dag.toLowerCase())+'.</p>':'')
  +'<div class="row c"><button class="go big" data-a="start" data-s="'+(si+1)+'">Kjør videre ▶</button><button class="alt" data-a="home">Til kartet</button></div>'
  :'<p class="big-p">Du har reist hele linje 5. Nå starter den virkelige jobben: én uke med planen din.</p><p>Vis planen og kortet ditt til læreren din. Bruk ukesjekken på kartet hver dag.</p><div class="row c"><button class="go big" data-a="home">Til kartet ▶</button></div>')+'</section>'}

/* ---------- steg ---------- */
const K=(s,i)=>s.steg[i].k;
const svar=(s,i)=>S.svar[K(s,i)];
const setSvar=(s,i,v)=>{S.svar[K(s,i)]=v;save()};
function stepHTML(it,s,i){const a=svar(s,i);
 switch(it.type){
 case 'les':return (it.bilde?scene(it.bilde):'')+(it.tag?'<span class="tag'+(it.tag==='FORSKNING'?' f':it.tag.startsWith('ET STILLE')?' q':'')+'">'+esc(it.tag)+'</span>':'')+'<h2>'+esc(it.tittel||'')+'</h2><div class="txt">'+paras(it.t)+'</div><div class="row">'+spkBtn()+'</div>';
 case 'ord':{const seen=a||[];return '<span class="tag">NYE ORD</span><h2>Trykk på hvert ord</h2><p class="hint">Snu alle kortene før du går videre.</p><div class="ordgrid">'+it.ord.map((o,j)=>'<button class="ordk'+(seen.includes(j)?' snudd':'')+'" data-a="ord" data-j="'+j+'"><span class="f">'+esc(o[0])+'</span><span class="b"><b>'+esc(o[0])+'</b>'+esc(o[1])+'</span></button>').join('')+'</div><p class="cntw" id="ordcnt"></p>'}
 case 'gjett':return '<span class="tag g">HVA TROR DU?</span><h2 class="txt">'+wrapW(it.q)+'</h2><div class="opts">'+it.a.map((o,j)=>'<button data-a="gj" data-j="'+j+'" class="'+(a===j?'valgt':'')+'">'+wrapW(o)+'</button>').join('')+'</div>'+(a!=null?'<p class="fb ok">Du tror: <b>'+esc(it.a[a])+'</b>. Gå videre og finn ut svaret!</p>':'')+'<div class="row">'+spkBtn()+'</div>';
 case 'mc':{const tried=(S.svar[K(s,i)+':f'])||[];return '<span class="tag m">SJEKK</span><h2 class="txt">'+wrapW(it.q)+'</h2><div class="opts">'+it.a.map((o,j)=>'<button data-a="mc" data-j="'+j+'" class="'+(a===j?'riktig':tried.includes(j)?'feil':'')+'"'+(a===it.r||tried.includes(j)?' disabled':'')+'>'+wrapW(o)+'</button>').join('')+'</div>'+(a===it.r?'<p class="fb ok">✓ Riktig! '+esc(it.forkl||'')+'</p>':tried.length?'<p class="fb no">Ikke helt. Prøv igjen!</p>':'')+'<div class="row">'+spkBtn()+'</div>'}
 case 'skriv':{const v=a!=null?a.t:it.start;return '<span class="tag s">SKRIV</span><h2 class="txt">'+wrapW(it.q)+'</h2>'+(it.hint?'<p class="hint">'+esc(it.hint)+'</p>':'')+'<textarea id="ta" rows="4" spellcheck="false">'+esc(v)+'</textarea>'+(it.chips&&it.chips.length?'<p class="hint">Trykk for å bruke et forslag:</p><div class="chips">'+it.chips.map(c=>'<button class="chip" data-a="chip">'+esc(c)+'</button>').join('')+'</div>':'')+'<p class="cntw" id="wcnt"></p><div class="row">'+spkBtn()+(it.valgfri?'<button class="alt" data-a="hopp">Hopp over</button>':'')+'</div>'}
 case 'video':return '<span class="tag v">SE FILMEN</span><h2>'+esc(it.tittel)+'</h2>'+(it.stopp?'<p class="hint">Filmen stopper underveis. Da må du svare.</p>':'')+'<div class="vbox"><video controls playsinline preload="metadata" src="'+esc(it.src)+'"></video>'+(it.stopp?'<div class="vstop" hidden><b>'+esc(it.stopp.q)+'</b><div class="opts">'+it.stopp.a.map((o,j)=>'<button data-a="vs" data-j="'+j+'">'+esc(o)+'</button>').join('')+'</div></div>':'')+'</div>'+(S.svar[K(s,i)+':stopp']!=null?'<p class="hint">Du gjettet: '+esc(it.stopp.a[S.svar[K(s,i)+':stopp']])+'</p>':'')+'<p class="hint" id="vmsg"></p><div class="row"><button class="alt" data-a="sett" id="sett" hidden>Jeg har sett filmen</button></div>';
 case 'kort':{const p=SPILLERE[it.spiller],har=S.samling.includes(it.spiller);return '<span class="tag k">NYTT SAMLEKORT</span><h2>Du har fått en pakke!</h2><p>Inne i pakken er et nytt spillerkort. Det er spilleren du skal lese om på denne stasjonen.</p><div class="row c"><button class="go big" data-a="pakke">'+(har?'Se kortet igjen':'Åpne pakken 🎁')+'</button></div>'+(har?'<div class="minirow">'+miniKort(p)+'</div><p class="fb ok">Kortet til '+esc(p.navn)+' ligger i samlingen din.</p>':'')}
 case 'lagkort':return lagkortHTML();
 case 'odds':return '<span class="tag">SANNHET NUMMER 1</span><h2>Bare 4 av 100</h2><div class="prikker" aria-label="100 prikker, 4 er gule">'+Array.from({length:100},(_,j)=>'<i class="'+([17,42,63,88].includes(j)?'gull':'')+'" style="--d:'+(j*12)+'ms"></i>').join('')+'</div><div class="txt">'+paras(`Forskere fulgte unge talenter i en stor klubb i ti år.
Bare 4 av 100 spilte på toppnivå ti år senere.
Mange av de 96 andre var også gode spillere.
Det er sannhet nummer 1. Den er tøff.`)+'</div><div class="row">'+spkBtn()+'</div>';
 case 'valg':return valgHTML(it,s,i);
 case 'meter':return meterHTML(s);
 case 'planvalg':return planvalgHTML();
 case 'trening':return treningHTML(s,i);
 case 'sovn':return sovnHTML(s,i);
 case 'minplan':return minplanHTML();
 case 'kontrakt':return kontraktHTML();
 }return ''}
function canNext(it,s,i){const a=svar(s,i);
 switch(it.type){
 case 'ord':return (a||[]).length>=it.ord.length;
 case 'gjett':return a!=null;
 case 'mc':return a===it.r;
 case 'skriv':return a!=null&&(a.hopp||extra(a.t,it.start)>=need(it));
 case 'video':return !!S.svar[K(s,i)+':sett'];
 case 'kort':return S.samling.includes(it.spiller);
 case 'lagkort':return !!(S.kort&&S.kort.navn&&S.kort.navn.trim());
 case 'valg':return !!(a&&a.ferdig);
 case 'planvalg':return (S.svar.topp||[]).length>=1;
 case 'trening':return !!(a&&a.v&&a.v.length>=2&&a.d&&a.d.length>=1);
 case 'sovn':return !!S.svar.leggetid;
 case 'kontrakt':return !!S.signert;
 default:return true}}
const need=it=>it.min>=6?3:2;
const extra=(t,start)=>{const T=(t||'').trim();return T.startsWith(start.trim())?wc(T.slice(start.trim().length)):wc(T)};
function upd(){const s=STASJONER[view.s],it=s.steg[view.i];const b=$('#next');if(!b)return;const ok=canNext(it,s,view.i);b.disabled=!ok;b.classList.toggle('klar',ok)
 const oc=$('#ordcnt');if(oc){const n=(svar(s,view.i)||[]).length;oc.textContent=n+' av '+it.ord.length+' ord'}
 const w=$('#wcnt');if(w){const a=svar(s,view.i);const n=a&&!a.hopp?extra(a.t,it.start):0;w.textContent=n>=need(it)?'✓ Bra!':'Skriv minst '+need(it)+' ord til ('+n+' av '+need(it)+')'}}
function afterRender(it,s,i){
 if(it.type==='skriv'){const ta=$('#ta');ta.addEventListener('input',()=>{setSvar(s,i,{t:ta.value});upd()});if(!svar(s,i)){}const L=ta.value.length;try{ta.setSelectionRange(L,L)}catch(e){}}
 if(it.type==='video')setupVideo(it,s,i);
 if(it.type==='lagkort')lagkortWire();
 if(it.type==='valg'){const inp=$('#egenplan');if(inp)inp.addEventListener('input',()=>{S.plans[it.id].t=inp.value;const a2=svar(s,i)||{};a2.ferdig=wc(inp.value)>=2;setSvar(s,i,a2);upd()})}
 if(it.type==='kontrakt'){const n=$('#sign');n&&n.addEventListener('input',()=>{const b=$('#signbtn');b.disabled=n.value.trim().length<2})}
}
function setupVideo(it,s,i){const v=$('.vbox video'),box=$('.vstop'),k=K(s,i);const sett=$('#sett');let maxT=0;
 const show=()=>{if(sett)sett.hidden=false};
 if(S.svar[k+':sett'])show();
 v.addEventListener('error',()=>{$('#vmsg').textContent='Filmen vil ikke starte. Spør læreren din om hjelp, eller trykk på knappen når du har sett den.';show()});
 v.addEventListener('ended',()=>{S.svar[k+':sett']=true;save();show();upd();sRiktig()});
 v.addEventListener('timeupdate',()=>{if(v.duration&&v.currentTime>v.duration*.92)show();
  if(it.stopp){const T=it.stopp.t;if(S.svar[k+':stopp']==null){if(v.currentTime>=T){v.pause();v.currentTime=T;if(document.fullscreenElement)try{document.exitFullscreen()}catch(e){}box.hidden=false}maxT=Math.max(maxT,Math.min(v.currentTime,T))}}});
 v.addEventListener('seeking',()=>{if(it.stopp&&S.svar[k+':stopp']==null&&v.currentTime>it.stopp.t)v.currentTime=Math.min(maxT,it.stopp.t)});
 v.addEventListener('play',()=>{if(it.stopp&&S.svar[k+':stopp']==null&&v.currentTime>=it.stopp.t-.05){v.pause();box.hidden=false}});
 box&&box.addEventListener('click',e=>{const b=e.target.closest('[data-a=vs]');if(!b)return;e.stopPropagation();S.svar[k+':stopp']=+b.dataset.j;save();box.hidden=true;$('#vmsg').textContent='Du gjettet: '+it.stopp.a[+b.dataset.j]+'. Se videre!';sKlikk();v.play().catch(()=>{})})}

/* ---------- lag kort ---------- */
function lagkortHTML(){const k=S.kort||(S.kort={navn:'',nr:'4',fot:'Venstre',pos:'Midtstopper',hud:2,har:0,drakt:0,kraft:'Styrke'});
 const sel=(f,arr,lab)=>'<div class="fld"><b>'+lab+'</b><div class="chips">'+arr.map(v=>'<button class="chip'+(String(k[f])===String(v[0])?' on':'')+'" data-a="kf" data-f="'+f+'" data-v="'+esc(v[0])+'">'+v[1]+'</button>').join('')+'</div></div>';
 return '<span class="tag k">DITT KORT</span><h2>Lag ditt eget spillerkort</h2><p>Dette kortet er deg. Det blir bedre for hver stasjon du klarer.</p><div class="lag"><div class="prev" id="kprev">'+rareCard(egetKort())+'</div><div class="form">'
 +'<div class="fld"><b>Fornavnet ditt</b><input id="knavn" maxlength="16" value="'+esc(k.navn)+'" placeholder="Skriv navnet ditt" autocomplete="off"></div>'
 +'<div class="fld"><b>Draktnummer</b><input id="knr" type="number" min="1" max="99" value="'+esc(k.nr)+'" inputmode="numeric"></div>'
 +sel('pos',[['Midtstopper','Midtstopper'],['Back','Back'],['Midtbane','Midtbane'],['Spiss','Spiss'],['Keeper','Keeper']],'Posisjon')
 +sel('fot',[['Venstre','Venstre'],['Høyre','Høyre']],'Beste fot')
 +sel('hud',HUD.map((h,j)=>[j,'<i class="sw" style="background:'+h[0]+'"></i>']),'Hudfarge')
 +sel('har',[[0,'Kort'],[1,'Litt lengre'],[2,'Afro']],'Hår')
 +sel('drakt',DRAKTER.map((d,j)=>[j,'<i class="sw" style="background:linear-gradient(90deg,'+d[0]+' 60%,'+d[1]+' 60%)"></i>']),'Drakt')
 +sel('kraft',[['Styrke','Styrke'],['Fart','Fart'],['Hodespill','Hodespill'],['Lese spillet','Lese spillet'],['Lederskap','Lederskap'],['Aldri gi opp','Aldri gi opp']],'Superkraft')
 +'</div></div>'}
function lagkortWire(){const up=()=>{$('#kprev').innerHTML=rareCard(egetKort());upd()};
 $('#knavn').addEventListener('input',e=>{S.kort.navn=e.target.value.slice(0,16);save();up()});
 $('#knr').addEventListener('input',e=>{let v=parseInt(e.target.value,10);if(isNaN(v))return;v=Math.max(1,Math.min(99,v));S.kort.nr=String(v);save();up()})}

/* ---------- valg (dilemma) ---------- */
function meterSum(){return Object.values(S.meter).reduce((a,b)=>a+b,0)}
const MAXM=STASJONER.find(s=>s.id==='rodtvet').steg.filter(x=>x.type==='valg').reduce((a,v)=>a+Math.max(...v.a.map(o=>o.e))+(v.twist?Math.max(...v.twist.a.map(o=>o.e)):0),0);
function linjeMeter(delta){const pos=Math.max(0,Math.min(1,(meterSum()+MAXM*.25)/(MAXM*1.25)));const S8=['Stovner','','','','','','','Paris'];
 return '<div class="meter"><div class="ml"><i style="width:'+(pos*100)+'%"></i></div>'+S8.map((n,j)=>'<span class="ms'+(n?' lab l'+j:'')+'" style="left:'+(j/7*100)+'%">'+n+'</span>').join('')+'<span class="mt" style="left:'+(pos*100)+'%">🚇</span>'+(delta!=null?'<b class="md '+(delta>0?'pluss':delta<0?'minus':'')+'">'+(delta>0?'+'+delta+' nærmere Paris':delta<0?delta+' tilbake mot Stovner':'Toget står stille')+'</b>':'')+'</div>'}
function valgHTML(it,s,i){const a=svar(s,i)||{};const P=[];
 P.push((it.bilde?scene(it.bilde):'')+'<span class="tag g">'+(it.mini?'HVA VELGER DU?':'TØFT VALG')+'</span><h2>'+esc(it.tittel)+'</h2><div class="txt">'+paras(it.scene)+'</div>');
 P.push('<div class="ask"><b>I denne situasjonen, hva velger du?</b><div class="opts">'+it.a.map((o,j)=>'<button data-a="v1" data-j="'+j+'" class="'+(a.v1===j?'valgt':'')+'"'+(a.v1!=null?' disabled':'')+'>'+wrapW(o.t)+'</button>').join('')+'</div>'+(a.v1!=null?'<p class="fb '+(it.a[a.v1].e>0?'ok':it.a[a.v1].e<0?'no':'')+'">'+esc(it.a[a.v1].fb)+'</p>'+(it.mini?'':linjeMeter(it.a[a.v1].e)):'')+'</div>');
 if(it.mini){if(a.v1!=null&&!a.ferdig){a.ferdig=true;setSvar(s,i,a)}return P.join('')+'<div class="row">'+spkBtn()+'</div>'}
 if(a.v1!=null&&it.twist){P.push('<div class="twist"><span class="tag r">MEN SÅ …</span><div class="txt">'+paras(it.twist.scene)+'</div><div class="ask"><b>Hva gjør du nå?</b><div class="opts">'+it.twist.a.map((o,j)=>'<button data-a="v2" data-j="'+j+'" class="'+(a.v2===j?'valgt':'')+'"'+(a.v2!=null?' disabled':'')+'>'+wrapW(o.t)+'</button>').join('')+'</div>'+(a.v2!=null?'<p class="fb '+(it.twist.a[a.v2].e>0?'ok':it.twist.a[a.v2].e<0?'no':'')+'">'+esc(it.twist.a[a.v2].fb)+'</p>'+linjeMeter(it.twist.a[a.v2].e):'')+'</div></div>')}
 const step3=a.v1!=null&&(!it.twist||a.v2!=null);
 if(step3){const nm=it.hvem;P.push('<div class="ask"><b>Hva tror du '+esc(nm)+' ville gjort?</b><div class="opts">'+it.a.map((o,j)=>'<button data-a="v3" data-j="'+j+'" class="'+(a.v3===j?'valgt':'')+'"'+(a.v3!=null?' disabled':'')+'>'+esc(o.t)+'</button>').join('')+'</div></div>');
  if(a.v3!=null)P.push('<div class="ekte"><span class="tag '+(it.ekte.tag==='FORSKNING'?'f':'e')+'">'+esc(it.ekte.tag)+'</span><div class="txt">'+paras(it.ekte.t)+'</div></div>'+(it.hjelp?'<div class="hjelp"><b>Viktig å vite</b><p>Hvis noen presser eller truer deg, er det ikke din feil. Snakk med en voksen du stoler på.</p><p>Du kan ringe <b>Alarmtelefonen for barn og unge: 116 111</b>. Det er gratis. Er det fare, ring <b>112</b>.</p></div>':''))}
 if(a.v3!=null){const p=S.plans[it.id];P.push('<div class="hvisaa"><span class="tag s">DIN HVIS–SÅ-PLAN</span><p class="hs"><b>'+esc(it.plan.hvis)+'</b> så …</p><div class="opts">'+it.plan.sa.map((o,j)=>'<button data-a="pl" data-j="'+j+'" class="'+(p&&p.j===j?'valgt':'')+'">'+esc(o)+'</button>').join('')+'<button data-a="pl" data-j="-1" class="'+(p&&p.j===-1?'valgt':'')+'">Jeg skriver min egen</button></div>'+(p&&p.j===-1?'<input id="egenplan" placeholder="så …" value="'+esc(p.t||'')+'">':'')+(p?'<p class="planline">✓ Planen din: '+esc(it.plan.hvis+' så '+(p.t||''))+'</p>':'')+'</div>')}
 return P.join('')+'<div class="row">'+spkBtn()+'</div>'}
function meterHTML(){const sum=meterSum(),pos=(sum+MAXM*.25)/(MAXM*1.25);
 const t=pos>.8?'Toget ditt er nesten i Paris! Du tok mange sterke valg.':pos>.55?'Toget ditt er godt på vei. Noen valg var tøffe. Det er helt vanlig.':'Toget ditt står et stykke unna Paris. Det er bra at du var ærlig. Nå vet du hvilke valg du må øve på.';
 return '<span class="tag">DRØMMEMÅLEREN</span><h2>Hvor kom toget ditt?</h2>'+linjeMeter(null)+'<div class="txt">'+paras(t+`
Husk: Valgene i appen er bare trening. De ekte valgene tar du på Stovner. Hver dag.`)+'</div><div class="row">'+spkBtn()+'</div>'}
function planvalgHTML(){const ids=Object.keys(S.plans);const top=S.svar.topp||[];const V=STASJONER.find(s=>s.id==='rodtvet').steg.filter(x=>x.type==='valg');
 return '<span class="tag s">DINE PLANER</span><h2>Velg de 3 viktigste</h2><p>Hvilke hvis–så-planer trenger du mest? Velg opptil 3. De kommer med i planen din til slutt.</p><div class="opts">'+V.filter(v=>S.plans[v.id]).map(v=>{const p=S.plans[v.id];return '<button data-a="topp" data-k="'+v.id+'" class="'+(top.includes(v.id)?'valgt':'')+'">'+esc(v.plan.hvis+' så '+(p.t||''))+'</button>'}).join('')+'</div><p class="cntw">'+top.length+' av 3 valgt</p>'}
function treningHTML(s,i){const a=svar(s,i)||{v:[],d:[]};const V=['30 skudd med svak fot','Pasninger mot en vegg i 10 minutter','Løkkefotball med venner i ballbingen','11+ oppvarming før trening','Dueller med en kompis','Sjonglering: slå rekorden din'],D=['Man','Tir','Ons','Tor','Fre','Lør','Søn'];
 return '<span class="tag s">DIN TRENINGSUKE</span><h2>Lag din egen treningsplan</h2><p>Velg 2 eller 3 ting du skal øve på, i tillegg til treningene med laget.</p><div class="opts">'+V.map(v=>'<button data-a="tv" data-v="'+esc(v)+'" class="'+(a.v.includes(v)?'valgt':'')+'">'+esc(v)+'</button>').join('')+'</div><p><b>Hvilke dager?</b></p><div class="chips">'+D.map(d=>'<button class="chip'+(a.d.includes(d)?' on':'')+'" data-a="td" data-v="'+d+'">'+d+'</button>').join('')+'</div>'+(a.v.length>=2&&a.d.length?'<p class="planline">✓ '+esc(a.v.join(', '))+'. Dager: '+esc(a.d.join(', '))+'.</p>':'')}
function sovnHTML(){const T=['06:30','07:00','07:30','08:00'];const v=S.svar.opp;const lt=S.svar.leggetid;
 return '<span class="tag f">REGN UT</span><h2>Når må du legge deg?</h2><p class="txt">'+wrapW('Når må du stå opp på skoledager?')+'</p><div class="chips big">'+T.map(t=>'<button class="chip'+(v===t?' on':'')+'" data-a="opp" data-v="'+t+'">'+t+'</button>').join('')+'</div>'+(lt?'<div class="sovn"><p>Du trenger minst 9 timer søvn.</p><p class="kl">Legg deg klokka <b>'+lt+'</b></p><p>Legg bort mobilen klokka <b>'+S.svar.mobil+'</b>. Da får hjernen roet seg ned.</p></div>':'')}
function minplanHTML(){const g=k=>{const v=S.svar[k];return v&&!v.hopp?v.t:''};const tr=S.svar[(STASJONER[4].steg.find(x=>x.type==='trening')||{}).k]||{v:[],d:[]};
 const V=STASJONER.find(s=>s.id==='rodtvet').steg.filter(x=>x.type==='valg');const top=(S.svar.topp||[]);
 const svarFor=id=>{for(const s of STASJONER){const j=s.steg.findIndex(x=>x.id===id);if(j>=0){const v=S.svar[s.steg[j].k];return v&&!v.hopp?v.t:''}}return ''};
 return '<span class="tag s">MIN PLAN</span><h2>Planen din</h2><p>Her er alt du har bestemt på reisen.</p><div class="mplan">'
 +'<div><b>🌟 Drømmen</b><p>'+esc(svarFor('drom')||'–')+'</p></div>'
 +'<div><b>⚽ Ekstratrening</b><p>'+esc(tr.v.join(', ')||'–')+(tr.d.length?' ('+esc(tr.d.join(', '))+')':'')+'</p></div>'
 +'<div><b>😴 Leggetid</b><p>'+esc(S.svar.leggetid||'–')+'. Mobilen bort '+esc(S.svar.mobil||'–')+'.</p></div>'
 +'<div><b>🧠 Hvis–så-planene mine</b>'+(top.length?'<ul>'+top.map(id=>{const v=V.find(x=>x.id===id),p=S.plans[id];return v&&p?'<li>'+esc(v.plan.hvis+' så '+(p.t||''))+'</li>':''}).join('')+'</ul>':'<p>–</p>')+'</div>'
 +'<div><b>📚 Skolen</b><p>'+esc(svarFor('fag')||'–')+'</p></div>'
 +'<div><b>🅱️ Plan B</b><p>'+esc(svarFor('planb')||'–')+'</p></div></div><p class="hint">Vil du endre noe? Gå tilbake med kartet og endre svaret.</p>'}
function kontraktHTML(){const n=(S.kort&&S.kort.navn)||'';
 return '<span class="tag k">KONTRAKTEN</span><h2>Kontrakten med meg selv</h2><div class="kontrakt txt">'+paras(`Jeg, ${n||'…'}, vet at det er svært få som blir proffer.
Jeg vet også at det er mulig. Willian og Joshua klarte det.
Derfor lover jeg meg selv:
Jeg går på trening, også når noe annet frister.
Jeg legger meg klokka ${S.svar.leggetid||'…'}.
Jeg bruker hvis–så-planene mine.
Jeg tar skolen på alvor. Det er plan B. Og plan A trenger den også.`)+'</div>'
 +(S.signert?'<p class="sign">'+esc(S.signert)+'</p><p class="fb ok">✓ Skrevet under. Kortet ditt er blitt gull!</p><div class="row c"><button class="alt" data-a="seeget">Se gullkortet</button></div>':'<div class="fld"><b>Skriv navnet ditt for å skrive under</b><input id="sign" autocomplete="off" value=""></div><div class="row c"><button class="go big" id="signbtn" data-a="signer" disabled>✍️ Skriv under</button></div>')+'<div class="row">'+spkBtn()+'</div>'}

/* ---------- klikk ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const A=b.dataset.a;
 if(A==='start'){ac();openStation(+b.dataset.s);return}
 if(A==='home'){home();return}
 if(A==='mute'){toggleMute();return}
 if(A==='hymne'){if(ac())hymne(false);return}
 if(A==='lukk'){$('#modal').hidden=true;return}
 if(A==='kopier'){const t=$('#kopi');const v=t.value;(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>{b.textContent='✓ Kopiert'}).catch(()=>{t.hidden=false;t.select();b.textContent='Merk og kopier teksten'});return}
 if(A==='loggut'){loggUt();return}
 if(A==='vis'){const k=b.dataset.k;const p=k==='deg'?egetKort():SPILLERE[k];packShow(p,null,'Lukk');$('#stage').innerHTML='';const pk=$('#pack');pk.classList.add('show');$('#stage').innerHTML=rareCard(p)+'<div class="ctrl"><button data-p="go">Lukk</button></div>';tilt($('#stage .rare .in'));return}
 if(A==='uke'){S.uke[b.dataset.k]=!S.uke[b.dataset.k];save();b.classList.toggle('on');b.textContent=S.uke[b.dataset.k]?'✓':'';if(S.uke[b.dataset.k])sRiktig();return}
 if(A==='ukeny'){S.uke={};save();home();return}
 if(view.home)return;
 const s=STASJONER[view.s],i=view.i,it=s.steg[i];
 if(A==='begin'){view.i=0;stState(s.id).i=0;save();sKlikk();render();return}
 if(A==='next'){if(!canNext(it,s,i))return;sKlikk();view.i++;const st=stState(s.id);st.i=Math.max(st.i,view.i);if(!st.done)st.i=view.i;save();render();return}
 if(A==='prev'){view.i--;render();return}
 if(A==='speak'){const t=b.closest('.card').querySelector('.txt')?b.closest('.card'):b.closest('.card');speak(t,b);return}
 if(A==='ord'){const j=+b.dataset.j;const a=svar(s,i)||[];if(!a.includes(j)){a.push(j);setSvar(s,i,a)}b.classList.add('snudd');sKlikk();sayShort(it.ord[j][0]+'. '+it.ord[j][1]);upd();if(a.length===it.ord.length)sRiktig();return}
 if(A==='gj'){setSvar(s,i,+b.dataset.j);sKlikk();render();return}
 if(A==='mc'){const j=+b.dataset.j;if(j===it.r){setSvar(s,i,j);sRiktig()}else{const f=S.svar[K(s,i)+':f']||[];f.push(j);S.svar[K(s,i)+':f']=f;save();sFeil()}render();return}
 if(A==='chip'&&it.type==='skriv'){const ta=$('#ta');let v=ta.value;if(!/\s$/.test(v)&&v.length)v+=' ';v+=b.textContent;ta.value=v;setSvar(s,i,{t:v});upd();ta.focus();sKlikk();return}
 if(A==='hopp'){setSvar(s,i,{hopp:true,t:''});view.i++;render();return}
 if(A==='sett'){S.svar[K(s,i)+':sett']=true;save();upd();return}
 if(A==='pakke'){packShow(SPILLERE[it.spiller],()=>{if(!S.samling.includes(it.spiller)){S.samling.push(it.spiller);save()}render()},'Legg i samlingen');return}
 if(A==='kf'){const f=b.dataset.f;let v=b.dataset.v;if(['hud','har','drakt'].includes(f))v=+v;S.kort[f]=v;save();b.parentNode.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===b));$('#kprev').innerHTML=rareCard(egetKort());sKlikk();upd();return}
 if(A==='v1'||A==='v2'||A==='v3'){const a=svar(s,i)||{};const j=+b.dataset.j;a[A]=j;
  if(A==='v1'&&!it.mini){S.meter[it.id+'a']=it.a[j].e}
  if(A==='v2'){S.meter[it.id+'b']=it.twist.a[j].e}
  setSvar(s,i,a);const e=A==='v1'?it.a[j].e:A==='v2'?it.twist.a[j].e:1;(e>0?sRiktig:e<0?sFeil:sKlikk)();render();setTimeout(()=>{const l=[...document.querySelectorAll('.card .ask,.card .twist,.card .ekte,.card .hvisaa')].pop();l&&l.scrollIntoView({behavior:anim?'smooth':'auto',block:'start'})},60);return}
 if(A==='pl'){const j=+b.dataset.j;S.plans[it.id]={j,t:j>=0?it.plan.sa[j]:((S.plans[it.id]&&S.plans[it.id].t)||'')};const a=svar(s,i)||{};if(j>=0)a.ferdig=true;else a.ferdig=!!S.plans[it.id].t.trim();setSvar(s,i,a);sKlikk();render();
  const inp=$('#egenplan');if(inp)inp.focus();
  setTimeout(()=>{const l=$('.hvisaa');l&&l.scrollIntoView({block:'center'})},60);return}
 if(A==='topp'){const k=b.dataset.k;let t=S.svar.topp||[];if(t.includes(k))t=t.filter(x=>x!==k);else if(t.length<3)t.push(k);S.svar.topp=t;save();sKlikk();render();return}
 if(A==='tv'||A==='td'){const a=svar(s,i)||{v:[],d:[]};const arr=A==='tv'?a.v:a.d,v=b.dataset.v;const k=arr.indexOf(v);if(k>=0)arr.splice(k,1);else if(A==='td'||arr.length<3)arr.push(v);setSvar(s,i,a);sKlikk();render();return}
 if(A==='opp'){const v=b.dataset.v;S.svar.opp=v;const [h,m]=v.split(':').map(Number);const tot=(h*60+m-9*60+1440)%1440;const f=x=>String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0');S.svar.leggetid=f(tot);S.svar.mobil=f((tot-30+1440)%1440);save();sRiktig();render();return}
 if(A==='signer'){const n=($('#sign').value||'').trim();if(n.length<2)return;S.signert=n;save();packShow(egetKort(),()=>{render()},'Videre',true);setTimeout(()=>{},0);return}
 if(A==='seeget'){const p=egetKort();packShow(p,null,'Lukk');$('#pack').classList.add('show');$('#stage').innerHTML=rareCard(p)+'<div class="ctrl"><button data-p="go">Lukk</button></div>';tilt($('#stage .rare .in'));return}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#modal').hidden)$('#modal').hidden=true});

/* ---------- velkomst ---------- */
function splash(){if(!splash.ok){splash.ok=1;S.forrige=S.besok||null;S.besok=Date.now();save()}const sp=$('#splash');sp.hidden=false;sp.innerHTML=scene('paris',1)+'<div class="spin"><p class="kick">LINJE 5</p><h1>Fotball<br>skolen</h1>'+(fornavn()?'<p class="sphei">Hei, '+esc(fornavn())+'!</p>':'')+'<p>Fra Stovner til toppen</p><button class="go big" id="kick">Trykk for å starte ▶</button><button class="lnk" id="kickm">Start uten lyd</button></div>';
 const go=m=>{if(m){muted=true;S.muted=true;save()}sp.classList.add('ut');if(!m&&ac()){hymne(true);sJubel(2.5)}setTimeout(()=>{sp.hidden=true},700);home()};
 $('#kick').onclick=()=>go(false);$('#kickm').onclick=()=>go(true);$('#kick').focus()}
boot();

/* ---------- innlogging ---------- */
async function api(path,body){const r=await fetch(path,{method:body?'POST':'GET',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:body?JSON.stringify(body):undefined});let j={};try{j=await r.json()}catch(e){}return {s:r.status,j}}
function lastInn(data){const srv=data||{};let loc=null;try{loc=JSON.parse(localStorage.getItem(cacheKey())||'null')}catch(e){}
 const brukLokal=!!(loc&&loc._t&&(!srv._t||loc._t>srv._t));S=brukLokal?loc:srv;def();if(BRUKER.rolle==='laerer')S.alle=true;muted=!!S.muted;
 if(brukLokal){dirty=true;push()}}
async function boot(){$('#app').innerHTML='<div class="laster"><p>Laster Fotballskolen …</p></div>';
 let r;try{r=await api('/api/meg')}catch(e){r={s:0,j:{}}}
 if(r.s===200){BRUKER=r.j.bruker;lastInn(r.j.data);splash();return}
 if(r.s===401){visLogin();return}
 $('#app').innerHTML='<div class="laster"><p>'+esc(r.j.feil||'Fikk ikke kontakt med serveren. Sjekk nettet.')+'</p><button class="go" id="igjen">Prøv igjen</button></div>';$('#igjen').onclick=()=>location.reload()}
function visLogin(msg){stopSpeak();$('#splash').hidden=true;$('#pack').hidden=true;
 const kode=new URLSearchParams(location.search).get('kode')||'';const ny=!!kode&&!msg;
 $('#app').innerHTML='<div class="login">'+scene('stadion',1)+'<div class="lin"><p class="kick">LINJE 5</p><h1>Fotballskolen</h1><p class="sub">Fra Stovner til toppen</p>'
 +'<div class="lcard"><div class="tabs" role="tablist"><button type="button" role="tab" data-t="inn">Logg inn</button><button type="button" role="tab" data-t="ny">Ny bruker</button></div>'
 +(msg?'<p class="lmsg">'+esc(msg)+'</p>':'')
 +'<form id="lf" novalidate><label>Brukernavn<input id="lu" name="username" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="24"></label>'
 +'<label>Passord<span class="pw"><input id="lp" name="password" type="password" autocomplete="current-password" maxlength="72"><button type="button" class="vis" id="vispw" aria-label="Vis passordet">Vis</button></span></label>'
 +'<label class="nyfelt">Kode fra læreren<input id="lk" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="40" value="'+esc(kode)+'"></label>'
 +'<p class="nyfelt hint2">Lag et brukernavn uten mellomrom, for eksempel <b>adam7</b>. Ikke bruk etternavnet ditt. Passordet må ha minst 4 tegn. Skriv det ned et trygt sted!</p>'
 +'<p class="lerr" id="le" role="alert"></p><button class="go big" id="lb" type="submit">Logg inn ▶</button></form></div>'
 +'<p class="glemt">Glemt passordet? Spør læreren din. Læreren kan lage et nytt.</p></div></div>';
 const setT=t=>{const nyT=t==='ny';document.querySelectorAll('.tabs [data-t]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.t===t)));document.querySelectorAll('.nyfelt').forEach(e=>e.hidden=!nyT);$('#lb').textContent=nyT?'Lag bruker ▶':'Logg inn ▶';$('#lp').setAttribute('autocomplete',nyT?'new-password':'current-password');$('#le').textContent=''};
 setT(ny?'ny':'inn');
 document.querySelectorAll('.tabs [data-t]').forEach(b=>b.onclick=()=>setT(b.dataset.t));
 $('#vispw').onclick=()=>{const p=$('#lp');const s=p.type==='password';p.type=s?'text':'password';$('#vispw').textContent=s?'Skjul':'Vis'};
 $('#lf').onsubmit=async e=>{e.preventDefault();const nyT=$('.tabs [data-t=ny]').getAttribute('aria-selected')==='true';const u=$('#lu').value.trim(),p=$('#lp').value,k=$('#lk').value.trim();
  const err=$('#le');err.textContent='';if(!u||!p){err.textContent='Skriv brukernavn og passord.';return}if(nyT&&!k){err.textContent='Skriv koden du har fått av læreren.';return}
  const b=$('#lb');b.disabled=true;const old=b.textContent;b.textContent='Vent litt …';
  let r;try{r=await api(nyT?'/api/registrer':'/api/logginn',nyT?{brukernavn:u,passord:p,kode:k}:{brukernavn:u,passord:p})}catch(x){r={s:0,j:{feil:'Fikk ikke kontakt med serveren. Sjekk nettet.'}}}
  b.disabled=false;b.textContent=old;
  if(r.s!==200){err.textContent=r.j.feil||'Noe gikk galt. Prøv igjen.';return}
  let m;try{m=await api('/api/meg')}catch(x){m={s:0}}if(m.s!==200){err.textContent='Innloggingen virket ikke. Prøv igjen.';return}
  const forrige=BRUKER&&BRUKER.brukernavn;const lokalt=forrige===m.j.bruker.brukernavn?S:null;BRUKER=m.j.bruker;if(location.search)history.replaceState(null,'',location.pathname);
  if(lokalt&&lokalt._t&&(!m.j.data._t||lokalt._t>m.j.data._t)){S=lokalt;def();dirty=true;push()}else lastInn(m.j.data);
  if(forrige)home();else splash()};
 if(!ny)$('#lu').focus()}
async function loggUt(){const b=document.querySelector('[data-a=loggut]');if(dirty||saving){clearTimeout(saveTimer);await push()}
 if((dirty||saveState==='feil')&&b&&!b.dataset.ok){b.dataset.ok='1';b.textContent='Ikke lagret! Trykk igjen for å logge ut likevel';return}
 try{await api('/api/loggut',{})}catch(e){}try{localStorage.removeItem(cacheKey())}catch(e){}BRUKER=null;S={};def();dirty=false;visLogin()}
