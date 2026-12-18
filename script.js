/* Para trocar o WhatsApp, mude o número em WA (formato 55 + DDD + número) */
var WA='https://wa.me/553197776576';
document.querySelectorAll('.filtros button').forEach(function(b){
  b.addEventListener('click',function(){
    document.querySelectorAll('.filtros button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    var f=b.dataset.f;
    document.querySelectorAll('.item').forEach(function(i){i.hidden=!(f==='todos'||i.dataset.o===f)});
  });
});
var lb=document.getElementById('lb'),lbi=lb.querySelector('img'),lbc=lb.querySelector('p');
document.querySelectorAll('.item .foto').forEach(function(f){
  f.tabIndex=0;f.setAttribute('role','button');f.setAttribute('aria-label','Ampliar foto');
  function abre(){var im=f.querySelector('img');lbi.src=im.src;lbi.alt=im.alt;lbc.textContent=f.parentNode.querySelector('h3').textContent;lb.showModal()}
  f.addEventListener('click',abre);
  f.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();abre()}});
});
lb.addEventListener('click',function(e){if(e.target===lb||e.target.tagName==='BUTTON')lb.close()});
var COR={massa:[['Baunilha','#f3deaa'],['Chocolate','#6b3a22'],['Red velvet','#b3263f'],['Cenoura','#e8a34a'],['Limão','#f2e48a']],
recheio:[['Brigadeiro','#4a2616'],['Doce de leite com coco','#c98b45'],['Ninho com morango','#ffc9d3'],['Mousse de maracujá','#f6c93f'],['Cream cheese','#fff9ef']],
cob:[['Chantilly','#fffdf8'],['Buttercream','#f8d7de'],['Ganache','#4a2214'],['Pasta americana','#bfe0b4'],['Naked','#efdcb8']]};
var TOPOS=[['morango','Morangos'],['flores','Flores'],['granulado','Granulado'],['coracao','Coração'],['perolas','Pérolas']];
var est={massa:0,recheio:0,cob:0,n:2,topos:{},frase:''};
var svg=document.getElementById('bolosvg'),box=document.getElementById('opcoes'),chipsEl={},topoEl={},ncam,inFrase;
function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function berry(cx,cy,r){return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+r+'" ry="'+(r*1.1)+'" fill="#d6283c"/><path d="M'+(cx-r*.7)+' '+(cy-r)+' l'+(r*.7)+' -'+(r*.55)+' l'+(r*.7)+' '+(r*.55)+' l-'+(r*.7)+' '+(r*.25)+'z" fill="#5f8a2e"/><circle cx="'+(cx-r*.35)+'" cy="'+cy+'" r="1.2" fill="#f7d774"/><circle cx="'+(cx+r*.35)+'" cy="'+(cy+r*.3)+'" r="1.2" fill="#f7d774"/>'}
function flor(cx,cy){var p='';for(var a=0;a<5;a++){var t=a*72*Math.PI/180;p+='<circle cx="'+(cx+Math.sin(t)*6).toFixed(1)+'" cy="'+(cy-Math.cos(t)*6).toFixed(1)+'" r="5" fill="#fff" stroke="#f0d9dc" stroke-width=".6"/>'}return p+'<circle cx="'+cx+'" cy="'+cy+'" r="3.4" fill="#f7d774"/>'}
function desenha(anim){
  var m=COR.massa[est.massa][1],r=COR.recheio[est.recheio][1],cn=COR.cob[est.cob],c=cn[1],naked=cn[0]==='Naked',n=est.n,LH=34,FH=8,base=262,i,k,x;
  function yT(j){return base-(j+1)*LH-j*FH}
  function pop(t){return anim==='topo-'+t?'pop':''}
  var topo=yT(n-1),ty=naked?topo-3:topo-8;
  var h='<ellipse cx="150" cy="270" rx="124" ry="14" fill="#fff6ec"/><ellipse cx="150" cy="274" rx="112" ry="7" fill="rgba(74,31,14,.14)"/><g class="a-massa">';
  for(i=0;i<n;i++)h+='<rect class="'+(i===n-1?'nova':'')+'" x="60" y="'+yT(i)+'" width="180" height="'+LH+'" rx="'+(i===0?10:4)+'" fill="'+m+'"/>';
  h+='</g><g class="a-recheio">';
  for(i=0;i<n-1;i++)h+='<rect class="'+(i===n-2?'nova':'')+'" x="55" y="'+(yT(i)-FH)+'" width="190" height="'+FH+'" rx="4" fill="'+r+'"/>';
  h+='</g>';
  if(est.topos.perolas){var gp='';for(x=64;x<=238;x+=12.5)gp+='<circle cx="'+x+'" cy="'+(base-3)+'" r="3.6" fill="#fff" stroke="#e8dcc8" stroke-width=".8"/>';h+='<g class="'+pop('perolas')+'">'+gp+'</g>'}
  h+='<g class="alto">';
  if(naked){h+='<g class="a-cob"><rect x="60" y="'+(topo-3)+'" width="180" height="6" rx="3" fill="'+m+'"/></g>'}
  else{
    var xs=[68,92,118,142,166,190,214],hs=[26,40,22,34,28,44,24],d='';
    xs.forEach(function(px,j){d+='<rect x="'+(px-7)+'" y="'+(topo-2)+'" width="14" height="'+hs[j]+'" rx="7" fill="'+c+'"/>'});
    for(x=62;x<=238;x+=15)d+='<circle cx="'+x+'" cy="'+(topo-8)+'" r="7" fill="'+c+'" stroke="rgba(0,0,0,.07)"/>';
    h+='<g class="a-cob"><rect x="54" y="'+(topo-8)+'" width="192" height="20" rx="10" fill="'+c+'"/>'+d+'</g>';
  }
  if(est.topos.granulado){var cols=['#c2275b','#e0a63a','#5f8a2e','#ffffff','#4a90d9'],g='';for(k=0;k<34;k++){var gx=62+((k*53)%174),gy=ty-4+((k*29)%12);g+='<rect x="'+gx+'" y="'+gy+'" width="5" height="2.4" rx="1.2" fill="'+cols[k%5]+'" transform="rotate('+((k*47)%180)+' '+(gx+2.5)+' '+(gy+1.2)+')"/>'}h+='<g class="'+pop('granulado')+'">'+g+'</g>'}
  if(est.topos.coracao)h+='<g class="'+pop('coracao')+'"><rect x="148.8" y="'+(ty-46)+'" width="2.4" height="42" fill="#e9c98f"/><path d="M0 8C-14 -2 -12 -14 -5 -14C-2 -14 0 -11 0 -9C0 -11 2 -14 5 -14C12 -14 14 -2 0 8z" transform="translate(150 '+(ty-54)+') scale(1.2)" fill="#e0507a"/></g>';
  if(est.topos.morango)h+='<g class="'+pop('morango')+'">'+berry(124,ty-7,8)+berry(176,ty-7,8)+berry(150,ty-9,11)+'</g>';
  if(est.topos.flores)h+='<g class="'+pop('flores')+'">'+flor(86,ty-6)+flor(214,ty-6)+'</g>';
  h+='</g>';
  if(est.frase){var L=est.frase.length,w=Math.min(176,L*10+28),ym=(topo+base)/2+2;
    h+='<g class="a-frase"><rect x="'+(150-w/2)+'" y="'+(ym-14)+'" width="'+w+'" height="28" rx="14" fill="rgba(255,255,255,.9)"/><text x="150" y="'+(ym+5.5)+'" text-anchor="middle" font-family="Bagel Fat One,Trebuchet MS,sans-serif" font-size="16" fill="#4a1f0e" textLength="'+Math.min(L*10,w-26)+'" lengthAdjust="spacingAndGlyphs">'+esc(est.frase)+'</text></g>'}
  svg.setAttribute('class',anim?'go-'+anim:'');svg.innerHTML=h;
}
function atualiza(anim){
  ['massa','recheio','cob'].forEach(function(g){chipsEl[g].forEach(function(b,i){b.setAttribute('aria-pressed',i===est[g])})});
  TOPOS.forEach(function(t){topoEl[t[0]].setAttribute('aria-pressed',!!est.topos[t[0]])});
  ncam.textContent=est.n;
  desenha(anim);
  var tp=TOPOS.filter(function(t){return est.topos[t[0]]}).map(function(t){return t[1].toLowerCase()});
  var t='Massa: '+COR.massa[est.massa][0]+'. Recheio: '+COR.recheio[est.recheio][0]+'. Cobertura: '+COR.cob[est.cob][0]+'. Camadas: '+est.n+'.'+(tp.length?' Decoração: '+tp.join(', ')+'.':'')+(est.frase?' Frase no bolo: "'+est.frase+'".':'');
  document.getElementById('resumo').textContent=t;
  document.getElementById('pedido').href=WA+'?text='+encodeURIComponent('Olá, Sherley! Quero montar um bolo. '+t);
}
function grupo(titulo){var d=document.createElement('div');d.className='grupo';d.innerHTML='<h3>'+titulo+'</h3>';box.appendChild(d);return d}
[['massa','1. Massa'],['recheio','2. Recheio'],['cob','3. Cobertura']].forEach(function(g){
  var d=grupo(g[1]),w=document.createElement('div');w.className='chips';w.setAttribute('role','group');w.setAttribute('aria-label',g[1]);
  chipsEl[g[0]]=COR[g[0]].map(function(o,i){var b=document.createElement('button');b.type='button';b.textContent=o[0];b.addEventListener('click',function(){est[g[0]]=i;atualiza(g[0])});w.appendChild(b);return b});
  d.appendChild(w);
});
(function(){
  var d=grupo('4. Camadas');var p=document.createElement('div');p.className='passo';
  p.innerHTML='<button type="button" aria-label="Menos uma camada">−</button><b>2</b><button type="button" aria-label="Mais uma camada">+</button>';
  var b=p.querySelectorAll('button');ncam=p.querySelector('b');
  b[0].addEventListener('click',function(){if(est.n>2){est.n--;atualiza('camadas')}});
  b[1].addEventListener('click',function(){if(est.n<4){est.n++;atualiza('camadas')}});
  d.appendChild(p);
  var d2=grupo('5. Decoração (pode marcar várias)'),w=document.createElement('div');w.className='chips';
  TOPOS.forEach(function(t){var bt=document.createElement('button');bt.type='button';bt.textContent=t[1];
    bt.addEventListener('click',function(){est.topos[t[0]]=!est.topos[t[0]];atualiza(est.topos[t[0]]?'topo-'+t[0]:'')});w.appendChild(bt);topoEl[t[0]]=bt});
  d2.appendChild(w);
  var d3=grupo('6. Frase no bolo (opcional)');inFrase=document.createElement('input');inFrase.type='text';inFrase.maxLength=22;inFrase.placeholder='Ex.: Parabéns, Ana!';inFrase.setAttribute('aria-label','Frase no bolo');
  inFrase.addEventListener('input',function(){est.frase=inFrase.value.trim();atualiza('')});d3.appendChild(inFrase);
})();
document.getElementById('sorte').addEventListener('click',function(){
  var R=function(n){return Math.floor(Math.random()*n)};
  est.massa=R(5);est.recheio=R(5);est.cob=R(5);est.n=2+R(3);est.topos={};TOPOS.forEach(function(t){est.topos[t[0]]=Math.random()<.5});
  atualiza('camadas');
});
document.getElementById('zera').addEventListener('click',function(){est={massa:0,recheio:0,cob:0,n:2,topos:{},frase:''};inFrase.value='';atualiza('camadas')});
atualiza('');
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var el=e.target;el.classList.add('on');io.unobserve(el);setTimeout(function(){el.style.transitionDelay=''},1400)}})},{threshold:.12});
  document.querySelectorAll('section h2,.sub,.item,ol.passos li,.contato,.sabores').forEach(function(el){
    el.classList.add('rev');
    var seq=el.matches('.item,ol.passos li')?Array.prototype.indexOf.call(el.parentNode.children,el)%4:0;
    el.style.transitionDelay=(seq*90)+'ms';io.observe(el);
  });
}else{document.documentElement.classList.remove('js')}

/* feed de depoimentos */
(function(){
  var feed=document.querySelector('.feed');if(!feed)return;
  var fotos=document.querySelectorAll('#bolos .item img'),posts=feed.querySelectorAll('.post'),stories=document.querySelectorAll('.story'),idx=0,pausa=false;
  posts.forEach(function(p){var im=p.querySelector('img[data-foto]'),f=fotos[+im.dataset.foto];if(f){im.src=f.src;im.alt=f.alt}});
  function explode(p){var a=p.querySelector('.acoes');for(var i=0;i<6;i++){(function(i){var e=document.createElement('span');e.className='voa';e.textContent='♥';e.style.setProperty('--dx',((Math.random()-.5)*80)+'px');e.style.animationDelay=(i*70)+'ms';a.appendChild(e);setTimeout(function(){e.remove()},1500)})(i)}}
  function curtir(p){var b=p.querySelector('.curte'),n=p.querySelector('.n'),on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);n.textContent=(+n.dataset.base)+(on?1:0);if(on)explode(p)}
  posts.forEach(function(p){
    p.querySelector('.curte').addEventListener('click',function(){curtir(p)});
    p.querySelector('.midia').addEventListener('dblclick',function(){var big=p.querySelector('.big');big.classList.remove('on');void big.offsetWidth;big.classList.add('on');if(p.querySelector('.curte').getAttribute('aria-pressed')!=='true')curtir(p)});
  });
  function vaiPara(i){idx=i;var p=posts[i];feed.scrollTo({left:p.offsetLeft-(feed.clientWidth-p.clientWidth)/2,behavior:'smooth'})}
  stories.forEach(function(b,i){b.addEventListener('click',function(){vaiPara(i);b.classList.add('visto')})});
  feed.addEventListener('scroll',function(){var c=feed.scrollLeft+feed.clientWidth/2,best=0,d=1e9;posts.forEach(function(p,i){var m=Math.abs(p.offsetLeft+p.clientWidth/2-c);if(m<d){d=m;best=i}});idx=best;stories.forEach(function(b,i){b.classList.toggle('ativa',i===best)})},{passive:true});
  ['mouseenter','focusin','touchstart','pointerdown'].forEach(function(ev){feed.addEventListener(ev,function(){pausa=true})});
  ['mouseleave','focusout'].forEach(function(ev){feed.addEventListener(ev,function(){pausa=false})});
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(function(){if(!pausa)vaiPara((idx+1)%posts.length)},5500);
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);setTimeout(function(){var d=e.target.querySelector('.digitando'),t=e.target.querySelector('.txt');d.hidden=true;t.hidden=false},1500)}})},{threshold:.6});posts.forEach(function(p){io.observe(p)})}
  else posts.forEach(function(p){p.querySelector('.digitando').hidden=true;p.querySelector('.txt').hidden=false});
  stories[0].classList.add('ativa');
})();
/* granulado caindo */
(function(){
  var g=document.querySelector('.granulado');if(!g)return;
  var cores=['#c2275b','#6b2d12','#7da35a','#f4a6aa','#e0a63a'];
  for(var i=0;i<36;i++){var e=document.createElement('span');
    e.style.cssText='left:'+Math.random()*100+'%;background:'+cores[i%cores.length]+';--d:'+(5+Math.random()*5)+'s;--a:-'+(Math.random()*8)+'s;--r:'+Math.round(Math.random()*180)+'deg';
    g.appendChild(e)}
})();
/* pedido: data e convidados */
(function(){
  var d=document.getElementById('data'),r=document.getElementById('pessoas'),q=document.getElementById('qtd'),a=document.getElementById('aviso'),z=document.getElementById('zap2');
  if(!d)return;
  var h=new Date(),pad=function(n){return(n<10?'0':'')+n};
  d.min=h.getFullYear()+'-'+pad(h.getMonth()+1)+'-'+pad(h.getDate());
  function atualiza(){
    q.textContent=r.value;
    var msg='Olá, Sherley! Quero encomendar um bolo para '+r.value+' pessoas';
    a.textContent='';
    if(d.value){
      var p=d.value.split('-');msg+=' para o dia '+p[2]+'/'+p[1]+'/'+p[0];
      var dias=Math.round((new Date(p[0],p[1]-1,p[2])-new Date(h.getFullYear(),h.getMonth(),h.getDate()))/864e5);
      if(dias<5)a.textContent='Faltam só '+dias+' dia(s): chame no WhatsApp para confirmar se há vaga na agenda.';
    }
    z.href=WA+'?text='+encodeURIComponent(msg+'. Pode me passar o orçamento?');
  }
  d.addEventListener('input',atualiza);r.addEventListener('input',atualiza);atualiza();
})();

/* poeira flutuando na luz da janela */
(function(){
  var p=document.querySelector('.poeira');if(!p)return;
  for(var i=0;i<24;i++){var e=document.createElement('span'),t=3+Math.random()*4;
    e.style.cssText='left:'+(4+Math.random()*66)+'%;top:'+(12+Math.random()*68)+'%;width:'+t+'px;height:'+t+'px;--d:'+(5+Math.random()*5)+'s;--a:-'+(Math.random()*8)+'s';
    p.appendChild(e)}
})();

/* como encomendar: linha do tempo e lista */
(function(){
  var ol=document.querySelector('.linha');if(!ol)return;
  var lis=ol.querySelectorAll('li'),tick=false;
  function calc(){tick=false;var r=ol.getBoundingClientRect(),p=Math.max(0,Math.min(1,(window.innerHeight*.7-r.top)/r.height));
    ol.style.setProperty('--p',p.toFixed(3));lis.forEach(function(li,i){li.classList.toggle('ok',p>=i/(lis.length-1)-.02)})}
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(calc)}},{passive:true});addEventListener('resize',calc);calc();
  var its=document.querySelectorAll('.prepare .lista button'),txt=document.getElementById('prontos'),bar=document.getElementById('barra'),cta=document.getElementById('cta-enc');
  function att(){var n=0;its.forEach(function(b){if(b.getAttribute('aria-pressed')==='true')n++});
    txt.textContent=n===its.length?'Tudo pronto! Agora é só chamar a Sherley.':n+' de '+its.length+' itens prontos';
    bar.style.width=(n/its.length*100)+'%';cta.classList.toggle('pronto',n===its.length)}
  its.forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');att()})});att();
})();
