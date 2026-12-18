/* Farejador ANSP: visitas, rolagem, tempo e cliques das páginas do Desafio e do Radar.
   Sem cookie e sem identificador permanente (só um id da visita, que some ao fechar a aba). Não lê campos de formulário nem query string inteira: só UTMs, caminho da página e o texto do botão clicado. */
(function(){
  var URL_F='https://aaqkaxvqqlbyfodwlyht.supabase.co/functions/v1/farejador';
  if(/[?&]farejador=off/.test(location.search)||navigator.webdriver)return;
  function id(k,store){try{var v=store.getItem(k);if(!v){v=Math.random().toString(36).slice(2)+Date.now().toString(36);store.setItem(k,v)}return v}catch(e){return null}}
  var q=new URLSearchParams(location.search),utm={};
  ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(function(k){var v=q.get(k);if(v)utm[k]=v.slice(0,200)});
  try{if(Object.keys(utm).length)sessionStorage.setItem('fj_utm',JSON.stringify(utm));else utm=JSON.parse(sessionStorage.getItem('fj_utm')||'{}')}catch(e){}
  var ref='',refHost='';try{if(document.referrer){var r=new URL(document.referrer);ref=r.origin+r.pathname;refHost=r.hostname}}catch(e){}
  /* Sem UTM: atribui Instagram quando a visita vem do Instagram (referrer instagram.com / l.instagram.com, ou navegador interno do app). */
  if(!Object.keys(utm).length&&(/(^|\.)instagram\.com$/.test(refHost)||/Instagram/.test(navigator.userAgent))){
    utm={utm_source:'instagram',utm_medium:'organico',utm_content:'inferido_referrer'};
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
  addEventListener('scroll',function(){var h=document.documentElement,p=Math.round((h.scrollTop+innerHeight)/Math.max(1,h.scrollHeight)*100);if(p>maxRol){maxRol=p;[25,50,75,100].forEach(function(m){if(p>=m&&!marcos[m]){marcos[m]=1;ev('rolagem',m+'%',m)}})}},{passive:true});
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a,button,[role=button]');if(!a)return;
    var txt=(a.getAttribute('data-fj')||a.innerText||a.getAttribute('aria-label')||'').replace(/\s+/g,' ').trim().slice(0,80),dest='';
    if(a.href){try{var u=new URL(a.href);dest=u.host===location.host?u.pathname:u.host+u.pathname}catch(x){}}
    ev('clique',txt||dest||a.tagName.toLowerCase(),null,dest?{destino:dest}:null);envia()},true);
  document.addEventListener('submit',function(e){ev('form',(e.target&&e.target.id)||'formulario');envia()},true);
  function sai(){if(enviado)return;enviado=true;ev('tempo','segundos',Math.round((Date.now()-t0)/1000));ev('saiu',null,maxRol);envia(true)}
  addEventListener('pagehide',sai);document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')sai()});
  setTimeout(function(){envia()},4000);
})();
