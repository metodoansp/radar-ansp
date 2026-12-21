/* Farejador ANSP: visitas, rolagem, tempo e cliques das páginas do Desafio e do Radar.
   Sem cookie e sem identificador permanente (só um id da visita, que some ao fechar a aba).
   Aparelhos da equipe: abrir qualquer página uma vez com ?equipe=1 grava só a marca fj_equipe=1 naquele navegador e o farejador para de registrar ali (?equipe=0 desfaz). Visitantes comuns não recebem nada. Não lê campos de formulário nem query string inteira: só UTMs, caminho da página e o texto do botão clicado. */
(function(){
  var URL_F='https://aaqkaxvqqlbyfodwlyht.supabase.co/functions/v1/farejador';
  try{if(/[?&]equipe=1(&|$)/.test(location.search))localStorage.setItem('fj_equipe','1');else if(/[?&]equipe=0(&|$)/.test(location.search))localStorage.removeItem('fj_equipe')}catch(e){}
  var equipe=false;try{equipe=localStorage.getItem('fj_equipe')==='1'}catch(e){}
  if(equipe&&/[?&]equipe=1(&|$)/.test(location.search))try{console.log('Farejador ANSP: este navegador está marcado como equipe e não será contado.')}catch(e){}
  if(/[?&]farejador=off/.test(location.search)||navigator.webdriver||equipe)return;
  function id(k,store){try{var v=store.getItem(k);if(!v){v=Math.random().toString(36).slice(2)+Date.now().toString(36);store.setItem(k,v)}return v}catch(e){return null}}
  var q=new URLSearchParams(location.search),utm={};
  ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(function(k){var v=q.get(k);if(v)utm[k]=v.slice(0,200)});
  try{if(Object.keys(utm).length)sessionStorage.setItem('fj_utm',JSON.stringify(utm));else utm=JSON.parse(sessionStorage.getItem('fj_utm')||'{}')}catch(e){}
  var ref='',refHost='';try{if(document.referrer){var r=new URL(document.referrer);ref=r.origin+r.pathname;refHost=r.hostname}}catch(e){}
  /* Sem UTM: atribui Instagram quando a visita vem do Instagram (referrer instagram.com / l.instagram.com, ou navegador interno do app). */
  if(!Object.keys(utm).length&&(/(^|\.)instagram\.com$/.test(refHost)||/Instagram/.test(navigator.userAgent))){
    utm={utm_source:'instagram',utm_medium:'organic',utm_content:'inferido_referrer'};
    try{sessionStorage.setItem('fj_utm',JSON.stringify(utm))}catch(e){}}
  var base={site:'radar.camilaquindere.com',pagina:location.pathname,visita_id:id('fj_v',sessionStorage),visitante_id:null,
    referrer:ref,dispositivo:matchMedia('(max-width:760px)').matches?'celular':'computador'};
  for(var k in utm)base[k]=utm[k];
  var fila=[],t0=Date.now(),maxRol=0,marcos={25:0,50:0,75:0,100:0},enviado=false;
  function ev(tipo,alvo,valor,dados){fila.push({tipo:tipo,alvo:alvo||null,valor:valor==null?null:valor,dados:dados||null});if(fila.length>=20)envia()}
  function envia(fim){if(!fila.length)return;var body=JSON.stringify({base:base,eventos:fila.splice(0,40)});
    try{if(fim&&navigator.sendBeacon){navigator.sendBeacon(URL_F,new Blob([body],{type:'text/plain'}));return}}catch(e){}
    try{fetch(URL_F,{method:'POST',body:body,headers:{'content-type':'text/plain'},keepalive:true,mode:'cors'})}catch(e){}}
  ev('visita');
  /* Dobras: cada seção principal da página. Grava quando a pessoa chega nela, quanto tempo fica e em qual dobra estava ao clicar e ao sair. */
  var dob=[],vis={},seen={},ult=null;
  try{var els=[].filter.call(document.querySelectorAll('[data-fj-dobra],header,section,footer'),function(el){return !(el.parentElement&&el.parentElement.closest('[data-fj-dobra],header,section,footer'))});
    els.forEach(function(el,i){var hd=el.querySelector('h1,h2,h3');var t=(el.getAttribute('data-fj-dobra')||(hd&&hd.innerText)||el.id||el.tagName.toLowerCase()).replace(/\s+/g,' ').trim().slice(0,50);
      var lab=(i<9?'0':'')+(i+1)+' · '+t;el.__fj=lab;dob.push({el:el,lab:lab,i:i+1,t:0})});
    if(window.IntersectionObserver)var io=new IntersectionObserver(function(es){var n=Date.now();es.forEach(function(e){var d=dob[e.target.__fji];if(!d)return;
      if(e.isIntersecting){vis[d.i]=n;ult=d.lab;if(!seen[d.i]){seen[d.i]=1;ev('dobra',d.lab,d.i)}}else if(vis[d.i]){d.t+=n-vis[d.i];delete vis[d.i]}})},{threshold:[0.35]});
    dob.forEach(function(d,k){d.el.__fji=k;io&&io.observe(d.el)})}catch(e){}
  function dobraDe(el){var s=el&&el.closest&&el.closest('[data-fj-dobra],header,section,footer');while(s&&!s.__fj&&s.parentElement)s=s.parentElement.closest('[data-fj-dobra],header,section,footer');return s&&s.__fj||null}
  addEventListener('scroll',function(){var h=document.documentElement,p=Math.round((h.scrollTop+innerHeight)/Math.max(1,h.scrollHeight)*100);if(p>maxRol){maxRol=p;[25,50,75,100].forEach(function(m){if(p>=m&&!marcos[m]){marcos[m]=1;ev('rolagem',m+'%',m)}})}},{passive:true});
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a,button,[role=button]');if(!a)return;
    var txt=(a.getAttribute('data-fj')||a.innerText||a.getAttribute('aria-label')||'').replace(/\s+/g,' ').trim().slice(0,80),dest='';
    if(a.href){try{var u=new URL(a.href);dest=u.host===location.host?u.pathname:u.host+u.pathname}catch(x){}}
    var dd={};if(dest)dd.destino=dest;var db=dobraDe(a);if(db)dd.dobra=db;
    ev('clique',txt||dest||a.tagName.toLowerCase(),null,(dest||db)?dd:null);envia()},true);
  document.addEventListener('submit',function(e){ev('form',(e.target&&e.target.id)||'formulario');envia()},true);
  function sai(){if(enviado)return;enviado=true;var n=Date.now();ev('tempo','segundos',Math.round((n-t0)/1000));
    dob.forEach(function(d){if(vis[d.i]){d.t+=n-vis[d.i];delete vis[d.i]}if(seen[d.i]&&d.t>=500)ev('dobra_tempo',d.lab,Math.round(d.t/100)/10)});
    ev('saiu',ult,maxRol,ult?{ultima_dobra:ult}:null);envia(true);if(fila.length)envia(true)}
  addEventListener('pagehide',sai);document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')sai()});
  setTimeout(function(){envia()},4000);
})();
