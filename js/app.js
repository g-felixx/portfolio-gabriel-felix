/* Lógica do site. Os textos, marcas e arquivos ficam em js/data.js. */
const $=s=>document.querySelector(s);
const ini=n=>(MARCAS.find(m=>m.nome===n)||{}).sig||n.slice(0,2).toUpperCase();
const grad=(h,i)=>`linear-gradient(${150+i*23}deg,hsl(${h},78%,46%),hsl(${130+((h-130+45+i*7)%160)},70%,24%))`;
const playSvg='<svg viewBox="0 0 54 54"><circle cx="27" cy="27" r="26" fill="rgba(255,255,255,.2)" stroke="#fff" stroke-width="1.5"/><path d="M22 18l16 9-16 9z" fill="#fff"/></svg>';

/* anel colorido girando: precisa registrar o ângulo como propriedade animável */
try{if(window.CSS&&CSS.registerProperty){CSS.registerProperty({name:'--a',syntax:'<angle>',inherits:false,initialValue:'200deg'});document.documentElement.classList.add('anim-ring');}}catch(_){}

/* WhatsApp e Instagram vêm de CONFIG (js/data.js) */
document.querySelectorAll('[data-wa]').forEach(a=>a.href='https://wa.me/'+CONFIG.whatsapp+'?text='+encodeURIComponent(CONFIG.mensagemWhatsapp));
document.querySelectorAll('[data-ig]').forEach(a=>a.href=CONFIG.instagram);

/* mídia: capa (aparece enquanto o vídeo carrega), vídeo e foto a partir do nome do arquivo */
const urlCapa=v=>v.capa||(v.arquivo?CONFIG.pastaCapas+v.arquivo+'.jpg':'');
const urlVideo=v=>v.src||(v.arquivo?CONFIG.pastaVideos+v.arquivo+'.mp4':'');
const urlFoto=f=>f.src||(f.arquivo?CONFIG.pastaFotos+f.arquivo+'.jpg':'');
/* a imagem fica sobre o degradê; se o arquivo não existir, ela some e o degradê continua */
const coverImg=u=>u?`<img class="cover" src="${u}" alt="" loading="lazy" decoding="async" onerror="this.remove()">`:'';
const videoItem=(m,v,i)=>({tipo:'video',marca:m,t:v.titulo,v:v.views,capa:urlCapa(v),src:urlVideo(v),n:i});
const fotoItem=(m,f,i)=>({tipo:'foto',marca:m,t:f.titulo,capa:urlFoto(f),src:urlFoto(f),n:i});

/* stats do perfil */
$('#stats').innerHTML=PERFIL_STATS.map(s=>`<div><b data-count>${s[0]}</b><small>${s[1]}</small></div>`).join('');
$('#nums').innerHTML=GERAIS.map(g=>`<div><b data-count>${g[0]}</b><span>${g[1]}</span></div>`).join('');
$('#nums').style.setProperty('--n',GERAIS.length);$('#nums').style.setProperty('--m',GERAIS.length<=3?GERAIS.length:2);

/* stories */
let filtro='todas';
const vistas=new Set();
function drawStories(){
  $('#stories').innerHTML=`<button class="story" data-f="todas"><div class="ring"><i style="background:var(--text);color:var(--bg)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg></i></div><span>Todas</span></button>`+
  MARCAS.map(m=>`<button class="story" data-s="${m.id}" data-new="${vistas.has(m.id)?0:1}" aria-label="Ver stories de ${m.nome}"><div class="ring"><i style="background:${grad(m.hue,0)}">${m.sig}</i></div><span>${m.curto||m.nome}</span></button>`).join('');
}
$('#stories').addEventListener('click',e=>{
  const b=e.target.closest('.story');if(!b)return;
  if(b.dataset.s)location.hash='story-'+b.dataset.s;
  else $('#reels').scrollIntoView({behavior:'smooth',block:'center'});
});

/* reels com rolagem automática */
function reelHTML(m,v,i,attr){
  return `<button class="reel" ${attr||`data-case="${m.id}"`} aria-label="${v.titulo}, ${m.nome}">
    <div class="poster" style="background:${grad(m.hue,i)}"></div>${coverImg(urlCapa(v))}
    <div class="rtop"><span>${m.nome}</span><em>${v.views}</em></div>
    <div class="play">${playSvg}</div>
    <div class="rbot"><b>${v.titulo}</b><small>${m.nicho}</small></div></button>`;
}
let auto,paused=false,loopW=0;
function drawReels(){
  const el=$('#reels');
  const lista=[];
  (filtro==='todas'?MARCAS:MARCAS.filter(m=>m.id===filtro)).forEach(m=>m.videos.forEach((v,i)=>lista.push([m,v,i])));
  if(filtro==='todas'){ // intercala marcas para variar o fluxo
    lista.sort((a,b)=>a[2]-b[2]);
  }
  const one=lista.map(x=>reelHTML(...x)).join('');
  const w=lista.length*212;
  const copies=Math.max(2,Math.ceil((el.clientWidth||1200)/w)+1);
  el.innerHTML=one.repeat(copies);
  el.scrollLeft=0;loopW=w;
  $('#reels-title').textContent=filtro==='todas'?'Todas as marcas':MARCAS.find(m=>m.id===filtro).nome+' · '+MARCAS.find(m=>m.id===filtro).nicho;
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function tick(){
  const el=$('#reels');
  if(!paused&&!reduce&&el&&!$('#home').classList.contains('hidden')&&loopW){
    el.scrollLeft+=0.6;
    if(el.scrollLeft>=loopW)el.scrollLeft-=loopW;
  }
  auto=requestAnimationFrame(tick);
}
const rl=$('#reels');
['mouseenter','touchstart','focusin'].forEach(ev=>rl.addEventListener(ev,()=>paused=true,{passive:true}));
['mouseleave','focusout'].forEach(ev=>rl.addEventListener(ev,()=>paused=false));
rl.addEventListener('touchend',()=>setTimeout(()=>paused=false,2500),{passive:true});
rl.addEventListener('click',e=>{const b=e.target.closest('[data-case]');if(b)location.hash=b.dataset.case;});

/* página de case */
let CASE_M=null;
function drawCase(id){
  const m=MARCAS.find(x=>x.id===id);if(!m)return false;
  const idx=MARCAS.indexOf(m),prox=MARCAS[(idx+1)%MARCAS.length],ant=MARCAS[(idx-1+MARCAS.length)%MARCAS.length];
  const top=m.videos[0],topSrc=urlVideo(top),topCapa=urlCapa(top);
  CASE_M=m;
  $('#case').innerHTML=`<div class="wrap">
   <button class="back" id="voltar">← Voltar para todas as marcas</button>
   <div class="case-head">
     ${topSrc?`<div class="reel hero" aria-label="Vídeo destaque"><div class="poster" style="background:${grad(m.hue,0)}"></div><video controls playsinline preload="metadata" poster="${topCapa}" src="${topSrc}" onerror="this.remove()"></video></div>`:
     `<div class="reel" aria-label="Vídeo destaque">
       <div class="poster" style="background:${grad(m.hue,0)}"></div>${coverImg(topCapa)}
       <div class="rtop"><span>${m.nome}</span><em>${top.views}</em></div><div class="play">${playSvg}</div>
       <div class="rbot"><b>${top.titulo}</b><small>Vídeo destaque</small></div></div>`}
     <div>
       <p class="kicker">Case · ${m.nicho}</p>
       <h1>${m.nome}</h1>
       <div class="meta"><span>Nicho: ${m.nicho}</span><span>${m.periodo}</span><span>${m.videos.length} vídeos em destaque</span></div>
       <div class="nums" style="grid-template-columns:repeat(3,1fr)">${m.resultados.map(r=>`<div style="padding:22px 16px"><b data-count style="font-size:clamp(26px,4vw,40px)">${r[0]}</b><span>${r[1]}</span></div>`).join('')}</div>
       <div class="cta"><button class="btn" data-go="contato">Quero um resultado assim</button></div>
     </div></div></div>
   <section><div class="wrap two"><div><p class="kicker">Desafio</p><h2>Ponto de partida</h2></div><p class="lead" style="margin:0;max-width:none;font-size:18px;color:var(--text)">${m.desafio}</p></div></section>
   <section><div class="wrap two"><div><p class="kicker">Estratégia</p><h2>O que foi feito</h2></div><ul>${m.estrategia.map(s=>`<li><b>${s[0]}</b><span>${s[1]}</span></li>`).join('')}</ul></div></section>
   <section><div class="wrap"><p class="kicker">Mais vídeos</p><h2>Outros destaques de ${m.nome}</h2></div>
     <div class="reels" style="margin-top:26px">${m.videos.slice(1).map((v,i)=>reelHTML(m,v,i+1,`data-vi="${i+1}"`)).join('')}</div></section>
   <section><div class="wrap"><p class="kicker">Próximos cases</p>
     <div class="more">
       <button data-case="${ant.id}"><span class="dot" style="background:${grad(ant.hue,0)}">${ini(ant.nome)}</span><span><small>Anterior</small><b>${ant.nome} · ${ant.nicho}</b></span></button>
       <button data-case="${prox.id}"><span class="dot" style="background:${grad(prox.hue,0)}">${ini(prox.nome)}</span><span><small>Próximo</small><b>${prox.nome} · ${prox.nicho}</b></span></button>
     </div></div></section>`;
  initCounts($('#case'));observeReveal($('#case'));
  return true;
}
$('#case').addEventListener('click',e=>{
  if(e.target.closest('#voltar'))location.hash='';
  const b=e.target.closest('[data-case]');if(b){location.hash=b.dataset.case;return;}
  const vb=e.target.closest('[data-vi]');
  if(vb&&CASE_M){gLista=CASE_M.videos.map((v,i)=>videoItem(CASE_M,v,i));gPos=+vb.dataset.vi;openLb();}
});

/* galeria */
const camSvg='<svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
const vidSvg='<svg viewBox="0 0 24 24"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/></svg>';
const porMarca=MARCAS.map((m,mi)=>{
  const fs=(m.fotos||[]).map((f,i)=>fotoItem(m,f,i)),vs=m.videos.map((v,i)=>videoItem(m,v,i));
  const a=mi%2?vs:fs,b=mi%2?fs:vs,l=[]; // alterna foto e vídeo
  for(let i=0;i<Math.max(a.length,b.length);i++){if(a[i])l.push(a[i]);if(b[i])l.push(b[i]);}
  return l;
});
const GAL=[];
for(let i=0,mx=Math.max(...porMarca.map(l=>l.length));i<mx;i++)porMarca.forEach(l=>{if(l[i])GAL.push(l[i]);});
GAL.forEach((g,i)=>g.n=i);
function tileHTML(g,tall){
  return `<button class="tile${tall?' tall':''}" data-g="${g.n}" aria-label="${g.tipo==='foto'?'Foto':'Vídeo'}: ${g.t}, ${g.marca.nome}">
    <div class="poster" style="background:${grad(g.marca.hue,g.n)}"></div>${coverImg(g.capa)}
    <span class="kind">${g.tipo==='foto'?camSvg:vidSvg}</span>
    ${g.tipo==='video'?`<div class="bigplay">${playSvg}</div>`:''}
    <div class="cap"><b>${g.t}</b><small>${g.marca.curto||g.marca.nome}</small></div></button>`;
}
$('#gal-prev').innerHTML=GAL.slice(0,7).map((g,i)=>tileHTML(g,i===0)).join('');
$('#gal-prev').addEventListener('click',e=>{if(e.target.closest('[data-g]'))location.hash='galeria';});
$('#ver-galeria').addEventListener('click',()=>location.hash='galeria');

let gTipo='tudo',gMarca='todas',gLista=[],gPos=0;
function drawGalPage(){
  $('#f-tipo').innerHTML=[['tudo','Tudo'],['foto','Fotos'],['video','Vídeos']].map(([k,l])=>`<button class="chip" data-t="${k}" aria-pressed="${gTipo===k}">${l}</button>`).join('');
  $('#f-marca').innerHTML=`<button class="chip" data-m="todas" aria-pressed="${gMarca==='todas'}">Todas as marcas</button>`+MARCAS.map(m=>`<button class="chip" data-m="${m.id}" aria-pressed="${gMarca===m.id}">${m.curto||m.nome}</button>`).join('');
  gLista=GAL.filter(g=>(gTipo==='tudo'||g.tipo===gTipo)&&(gMarca==='todas'||g.marca.id===gMarca));
  const nf=(gTipo!=='tudo')+(gMarca!=='todas');
  $('#f-n').textContent=nf;$('#f-n').classList.toggle('hidden',!nf);
  $('#f-sum').textContent=nf?[gTipo==='foto'?'Fotos':gTipo==='video'?'Vídeos':'',gMarca!=='todas'?MARCAS.find(m=>m.id===gMarca).nome:''].filter(Boolean).join(' · ')+' · '+gLista.length+' itens':gLista.length+' itens';
  $('#fs-ok').textContent=gLista.length?'Ver '+gLista.length+' itens':'Nenhum item';
  $('#gal-full').innerHTML=gLista.length?gLista.map((g,i)=>tileHTML(g,i%9===0&&gLista.length>6)).join(''):'<p class="lead">Nenhum item com esse filtro.</p>';
  observeReveal($('#gal-full'));
}
$('#galeria-page').addEventListener('click',e=>{
  if(e.target.closest('#gp-voltar')){location.hash='';return;}
  const g=e.target.closest('[data-g]');
  if(g){gPos=gLista.findIndex(x=>x.n===+g.dataset.g);openLb();}
});
const fs=$('#fs'),openFs=()=>{fs.classList.remove('hidden');$('#fs-ok').focus({preventScroll:true});},closeFs=()=>fs.classList.add('hidden');
$('#f-open').addEventListener('click',openFs);
$('#fs-x').addEventListener('click',closeFs);
$('#fs-ok').addEventListener('click',closeFs);
$('#fs-clear').addEventListener('click',()=>{gTipo='tudo';gMarca='todas';drawGalPage();});
fs.addEventListener('click',e=>{
  if(e.target===fs){closeFs();return;}
  const t=e.target.closest('[data-t]'),m=e.target.closest('[data-m]');
  if(t){gTipo=t.dataset.t;drawGalPage();}else if(m){gMarca=m.dataset.m;drawGalPage();}
});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!fs.classList.contains('hidden'))closeFs();});
function openLb(){
  const g=gLista[gPos];if(!g)return;
  const box=$('#lb-img');
  box.className='lb-img'+(g.print?' print':g.tipo==='video'?' video':'');
  const base=`<div class="poster" style="background:${grad(g.marca.hue,g.n)}"></div>`;
  if(g.tipo==='video'&&g.src)box.innerHTML=base+coverImg(g.capa)+`<video class="cover on-top" controls autoplay playsinline poster="${g.capa}" src="${g.src}" onerror="this.remove()"></video>`;
  else if(g.tipo==='foto'&&g.src)box.innerHTML=base+coverImg(g.src);
  else box.innerHTML=base+coverImg(g.capa)+(g.tipo==='video'?`<div class="bigplay">${playSvg}</div>`:`<div class="bigplay" style="opacity:.55">${camSvg.replace('<svg','<svg width="72" height="72" fill="none" stroke="#fff" stroke-width="1.5"')}</div>`);
  $('#lb-t').textContent=g.t;
  $('#lb-s').textContent=g.marca.nome+' · '+(g.tipo==='foto'?'Foto':'Vídeo'+(g.v?' · '+g.v+' views':''));
  $('#lb').classList.remove('hidden');$('#lb-x').focus();
}
const closeLb=()=>{$('#lb').classList.add('hidden');$('#lb-img').innerHTML='';};
const stepLb=d=>{gPos=(gPos+d+gLista.length)%gLista.length;openLb();};
$('#lb-x').addEventListener('click',closeLb);
$('#lb-prev').addEventListener('click',()=>stepLb(-1));
$('#lb-next').addEventListener('click',()=>stepLb(1));
$('#lb').addEventListener('click',e=>{if(e.target.id==='lb')closeLb();});
addEventListener('keydown',e=>{
  if($('#lb').classList.contains('hidden'))return;
  if(e.key==='Escape')closeLb();else if(e.key==='ArrowLeft')stepLb(-1);else if(e.key==='ArrowRight')stepLb(1);
});

/* stories em tela cheia: 2 vídeos por marca, depois abre o case */
const SV={m:null,i:0,down:false,held:false,x0:0,y0:0,hold:0},SV_N=2;
const svBox=$('#story-view'),svStage=$('#sv-stage');
let svMuted=true;
const svIcon=()=>$('#sv-mute').innerHTML=svMuted
  ?'<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6M21 9l-5 6"/></svg>'
  :'<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
function svRender(){
  const m=SV.m,v=m.videos[SV.i];
  $('#sv-bars').innerHTML=Array.from({length:SV_N},(_,k)=>`<i class="${k<SV.i?'done':k===SV.i?'on':''}"><b></b></i>`).join('');
  $('#sv-poster').style.background=grad(m.hue,SV.i*2);
  $('#sv-av').style.background=grad(m.hue,0);$('#sv-av').style.color='#fff';$('#sv-av').textContent=m.sig;
  $('#sv-name').textContent=m.nome;$('#sv-niche').textContent=m.nicho;
  $('#sv-t').textContent=v.titulo;$('#sv-v').textContent=v.views+' visualizações';
  $('#sv-play').innerHTML=playSvg;svIcon();
  svBox.classList.remove('paused');
  const on=$('#sv-bars .on'),bar=on&&on.querySelector('b'),media=$('#sv-media'),capa=urlCapa(v),src=urlVideo(v);
  media.innerHTML='';
  if(src){
    /* a capa já aparece na hora; o vídeo toca por cima quando carrega, e a barra espera ele começar */
    media.innerHTML=coverImg(capa);
    const el=document.createElement('video');
    el.className='cover';el.src=src;el.poster=capa;el.muted=svMuted;el.playsInline=true;el.autoplay=true;el.preload='auto';
    on.classList.add('wait');
    const solta=()=>on.classList.remove('wait');
    el.addEventListener('loadedmetadata',()=>{if(isFinite(el.duration))bar.style.animationDuration=Math.min(Math.max(el.duration,3),15)+'s';});
    el.addEventListener('playing',()=>{solta();$('#sv-play').innerHTML='';},{once:true});
    el.addEventListener('error',()=>{el.remove();solta();},{once:true});
    setTimeout(solta,6000);
    media.appendChild(el);
  }else media.innerHTML=coverImg(capa);
  if(bar)bar.addEventListener('animationend',svNext,{once:true});
}
function svNext(){if(!SV.m)return;if(SV.i>=SV_N-1){svOpenCase();return;}SV.i++;svRender();}
function svPrev(){if(!SV.m)return;if(SV.i>0)SV.i--;svRender();}
function svOpenCase(){if(!SV.m)return;const id=SV.m.id;SV.m=null;location.replace('#'+id);}
function svOpen(m){
  SV.m=m;SV.i=0;vistas.add(m.id);drawStories();
  document.body.style.overflow='hidden';svBox.classList.remove('hidden');svRender();$('#sv-x').focus({preventScroll:true});
}
function svClose(){SV.m=null;$('#sv-media').innerHTML='';svBox.classList.add('hidden');document.body.style.overflow='';}
svStage.addEventListener('pointerdown',e=>{
  if(e.target.closest('button'))return;
  SV.down=true;SV.held=false;SV.x0=e.clientX;SV.y0=e.clientY;
  clearTimeout(SV.hold);SV.hold=setTimeout(()=>{SV.held=true;svBox.classList.add('paused');const vd=$('#sv-media video');vd&&vd.pause();},220);
});
function svEnd(e,cancel){
  if(!SV.down)return;SV.down=false;clearTimeout(SV.hold);
  const dx=e.clientX-SV.x0,dy=e.clientY-SV.y0,held=SV.held;SV.held=false;svBox.classList.remove('paused');const vd=$('#sv-media video');if(vd&&vd.paused)vd.play().catch(()=>{});
  if(cancel)return;
  if(dy<-60&&Math.abs(dy)>Math.abs(dx)){svOpenCase();return;}
  if(held||Math.abs(dx)>20||Math.abs(dy)>20)return;
  const r=svStage.getBoundingClientRect(),px=(e.clientX-r.left)/r.width;
  if(px<.3)svPrev();else if(px>.7)svNext();else svOpenCase();
}
svStage.addEventListener('pointerup',e=>svEnd(e,false));
svStage.addEventListener('pointercancel',e=>svEnd(e,true));
$('#sv-x').addEventListener('click',()=>{location.hash='';});
$('#sv-more').addEventListener('click',svOpenCase);
$('#sv-mute').addEventListener('click',()=>{svMuted=!svMuted;svIcon();const vd=$('#sv-media video');if(vd){vd.muted=svMuted;vd.play().catch(()=>{});}});
addEventListener('keydown',e=>{
  if(svBox.classList.contains('hidden'))return;
  if(e.key==='Escape')location.hash='';
  else if(e.key==='ArrowRight')svNext();
  else if(e.key==='ArrowLeft')svPrev();
  else if(e.key==='ArrowUp'||e.key==='Enter')svOpenCase();
});

/* roteamento por hash */
function route(){
  const id=location.hash.slice(1);
  let v='home',story=null;
  if(id==='galeria'){drawGalPage();v='gp';}
  else if(id.startsWith('story-'))story=MARCAS.find(x=>'story-'+x.id===id);
  else if(id&&drawCase(id))v='case';
  $('#home').classList.toggle('hidden',v!=='home');
  $('#case').classList.toggle('hidden',v!=='case');
  $('#galeria-page').classList.toggle('hidden',v!=='gp');
  closeLb();closeFs();
  if(story)svOpen(story);else svClose();
  if(v!=='home')window.scrollTo(0,0);
}
addEventListener('hashchange',route);

/* navegação por seção */
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-go]');if(!b)return;
  const alvo=b.dataset.go;
  const ir=()=>{const t=alvo==='topo'?document.body:document.getElementById(alvo);t&&t.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});};
  if(location.hash){location.hash='';setTimeout(ir,60);}else ir();
});

/* tema */
$('#theme').addEventListener('click',()=>{
  const r=document.documentElement;
  const escuro=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
  r.dataset.theme=escuro?'light':'dark';
});

/* contato: sem e-mail. A mensagem sai pelo WhatsApp ou pelo Instagram */
function msgForm(f){
  const d=new FormData(f),nome=(d.get('nome')||'').trim(),marca=(d.get('marca')||'').trim();
  return `Olá, Gabriel! ${nome?'Sou '+nome:'Vim pelo seu portfólio'}${marca?', da marca/nicho '+marca:''}. Meu objetivo é: ${d.get('obj')}. Pode me enviar um plano inicial?`;
}
document.querySelectorAll('[data-form]').forEach(f=>{
  const wa=f.querySelector('[data-send="wa"]'),ig=f.querySelector('[data-send="ig"]'),out=f.querySelector('.ok');
  const upd=()=>{wa.href='https://wa.me/'+CONFIG.whatsapp+'?text='+encodeURIComponent(msgForm(f));ig.href=CONFIG.instagramDm;};
  f.addEventListener('input',upd);
  f.addEventListener('submit',e=>{e.preventDefault();wa.click();});
  ig.addEventListener('click',()=>{
    upd();out.textContent='Abrindo o Instagram. A mensagem foi copiada: cole no direct.';
    try{navigator.clipboard.writeText(msgForm(f)).catch(()=>{out.textContent='Abrindo o Instagram. Escreva a mensagem no direct.';});}
    catch(_){out.textContent='Abrindo o Instagram. Escreva a mensagem no direct.';}
  });
  upd();
});

/* partículas 3D flutuantes atrás do contato final */
function initParticles(){
  const cv=$('#particles');if(!cv||!cv.getContext)return;
  const ctx=cv.getContext('2d'),sec=cv.parentElement,N=110,cols=['139,92,246','99,102,241','59,130,246','16,185,129','34,197,94'];
  const rnd=(a,b)=>a+Math.random()*(b-a),pts=[];
  for(let i=0;i<N;i++)pts.push({x:rnd(-1,1),y:rnd(-1,1),z:rnd(-1,1),r:rnd(.012,.034),c:cols[i%5],ph:rnd(0,6.28)});
  let W=0,H=0,dpr=1,run=false,raf=0,mx=0,my=0,sx=0,sy=0;
  const size=()=>{W=cv.clientWidth;H=cv.clientHeight;dpr=Math.min(window.devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr;};
  function draw(t){
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
    sx+=(mx-sx)*.05;sy+=(my-sy)*.05;
    const ay=t*.00007+sx*.9,ax=sy*.5,cy=Math.cos(ay),sy_=Math.sin(ay),cx=Math.cos(ax),sx_=Math.sin(ax),m=Math.min(W,H),out=[];
    for(const p of pts){
      const x1=p.x*cy-p.z*sy_,z1=p.x*sy_+p.z*cy,yy=p.y+Math.sin(t*.0008+p.ph)*.04;
      const y2=yy*cx-z1*sx_,z2=yy*sx_+z1*cx,s=2.4/(2.4+z2);
      out.push({X:W/2+x1*s*W*.55,Y:H/2+y2*s*H*.6,R:p.r*s*m*1.5,z:z2,c:p.c});
    }
    out.sort((a,b)=>b.z-a.z);
    for(const o of out){
      const a=.2+.6*(1-(o.z+1.7)/3.4),g=ctx.createRadialGradient(o.X-o.R*.35,o.Y-o.R*.35,o.R*.08,o.X,o.Y,o.R);
      g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(.35,`rgba(${o.c},${a})`);g.addColorStop(1,`rgba(${o.c},${a*.12})`);
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(o.X,o.Y,o.R,0,6.283);ctx.fill();
    }
  }
  const loop=t=>{if(!run)return;draw(t);raf=requestAnimationFrame(loop);};
  size();addEventListener('resize',()=>{size();if(!run)draw(0);});
  if(reduce||!('IntersectionObserver' in window)){draw(0);return;}
  sec.addEventListener('pointermove',e=>{const r=sec.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5;});
  new IntersectionObserver(es=>{run=es[0].isIntersecting;if(run)raf=requestAnimationFrame(loop);else cancelAnimationFrame(raf);}).observe(sec);
}

/* depoimentos: prints do WhatsApp + frases em destaque */
const urlPrint=p=>CONFIG.pastaPrints+(p.arquivo.includes('.')?p.arquivo:p.arquivo+'.jpg');
const quoteSvg='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18v-5a7 7 0 0 1 7-7v3a4 4 0 0 0-4 4h4v5zM14 18v-5a7 7 0 0 1 7-7v3a4 4 0 0 0-4 4h4v5z"/></svg>';
function drawDepoimentos(){
  const P=DEPOIMENTOS.prints,F=DEPOIMENTOS.frases;
  $('#dep-note').hidden=!!(P.length||F.length);
  $('#prints').innerHTML=P.length
    ?P.map((p,i)=>`<button class="print" role="listitem" data-p="${i}" aria-label="Abrir depoimento${p.marca?' de '+p.marca:''}"><img src="${urlPrint(p)}" alt="Print de conversa${p.marca?' com '+p.marca:''}" loading="lazy" onerror="this.closest('.print').remove()">${p.marca?`<span>${p.marca}</span>`:''}</button>`).join('')
    :Array.from({length:6},(_,i)=>`<div class="print vazio" role="listitem"><b>Print ${i+1}</b><small>Espaço para um print de WhatsApp</small></div>`).join('');
  $('#quotes').innerHTML=F.length
    ?F.map(f=>`<figure class="quote">${quoteSvg}<p>${f.texto}</p><figcaption class="who"><b>${f.nome}</b><small>${f.marca||''}</small></figcaption>${f.resultado?`<span class="res">${f.resultado}</span>`:''}</figure>`).join('')
    :Array.from({length:3},()=>`<figure class="quote vazio">${quoteSvg}<p>Espaço para a frase em destaque de um cliente, com nome, marca e resultado.</p></figure>`).join('');
}
$('#prints').addEventListener('click',e=>{
  const b=e.target.closest('[data-p]');if(!b)return;
  gLista=DEPOIMENTOS.prints.map((p,i)=>({tipo:'foto',print:true,marca:{hue:150,nome:p.marca||'Cliente'},t:'Depoimento',capa:urlPrint(p),src:urlPrint(p),n:i}));
  gPos=+b.dataset.p;openLb();
});
const prRow=$('#prints');
$('#pr-prev').addEventListener('click',()=>prRow.scrollBy({left:-460,behavior:reduce?'auto':'smooth'}));
$('#pr-next').addEventListener('click',()=>prRow.scrollBy({left:460,behavior:reduce?'auto':'smooth'}));

/* números que crescem ao entrar na tela */
function parseNum(t){
  const m=t.match(/^(\D*?)(\d[\d.,]*)(.*)$/);if(!m)return null;
  const n=m[2],dec=n.includes(',')?n.split(',')[1].length:0;
  const v=parseFloat(n.replace(/\./g,'').replace(',','.'));
  return isNaN(v)?null:{pre:m[1],suf:m[3],v,dec};
}
const fmtNum=(p,x)=>p.pre+x.toFixed(p.dec).replace('.',',')+p.suf;
const countIO='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;countIO.unobserve(e.target);runCount(e.target);
}),{threshold:.6}):null;
function runCount(el){
  const p=parseNum(el.dataset.final),t0=performance.now(),dur=1400;
  const step=t=>{
    const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);
    el.textContent=k<1?fmtNum(p,p.v*e):el.dataset.final;
    if(k<1)requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function initCounts(root){
  if(reduce||!countIO)return;
  root.querySelectorAll('[data-count]').forEach(el=>{
    if(el.dataset.ready)return;
    const p=parseNum(el.textContent.trim());if(!p)return;
    el.dataset.ready='1';el.dataset.final=el.textContent.trim();
    el.textContent=fmtNum(p,0);
    countIO.observe(el);
  });
}

/* cards do processo aparecem aos poucos ao rolar */
/* sequências de cards (serviços, processo, depoimentos, galeria, números...) aparecem aos poucos ao rolar */
let rvIO=null;
const REV_SEL='.step,.svc,.quote,.print,.tile,.stats>div,.nums>div,.two li,.more button';
function observeReveal(root){
  if(!rvIO)return;
  root.querySelectorAll(REV_SEL).forEach(el=>{
    if(el.dataset.rv)return;el.dataset.rv='1';el.classList.add('rv');rvIO.observe(el);
  });
}
function initReveal(){
  if(reduce||!('IntersectionObserver' in window))return;
  document.documentElement.classList.add('rv-on');
  rvIO=new IntersectionObserver(es=>{
    es.filter(e=>e.isIntersecting).forEach((e,i)=>{e.target.style.transitionDelay=Math.min(i,6)*110+'ms';e.target.classList.add('in');rvIO.unobserve(e.target);});
  },{threshold:.15});
  observeReveal(document);
  const hio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');hio.unobserve(e.target);}}),{threshold:.9});
  document.querySelectorAll('.hl').forEach(h=>hio.observe(h));
}

drawDepoimentos();initCounts(document);initReveal();initParticles();
drawStories();drawReels();route();
tick();
addEventListener('resize',()=>{if(filtro)drawReels();});
