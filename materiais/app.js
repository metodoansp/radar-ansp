(()=>{
"use strict";
const $=id=>document.getElementById(id),cfg=window.ARSENAL_CONFIG||{},b=document.body.dataset;
const params=new URLSearchParams(location.search),campanha={};
params.forEach((v,k)=>{if(k.startsWith("utm_")||["gclid","fbclid","ttclid","msclkid"].includes(k))campanha[k]=v});
// Links antigos: /materiais/?concurso=PCPE abre a pagina do concurso.
if(b.pagina==="catalogo"&&params.get("concurso")){
  const s=params.get("concurso").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/\s+/g,"-");
  const a=document.querySelector('.card[href="'+CSS.escape(s)+'/"],.card[href="guarda-'+CSS.escape(s)+'/"]')||[...document.querySelectorAll(".card")].find(x=>[s+"/","guarda-"+s+"/"].includes(x.getAttribute("href")));
  if(a){const u=new URL(a.href);Object.entries(campanha).forEach(([k,v])=>u.searchParams.set(k,v));location.replace(u.href);return}
}
// Teste do video: metade ve, metade nao. ?video=1 ou ?video=0 forca o grupo.
let grupo;{const f=window.PREVIA_VIDEO||params.get("video");let g=null;try{g=localStorage.getItem("ansp_teste_video")}catch{}
grupo=f==="1"?"com":f==="0"?"sem":g==="com"||g==="sem"?g:Math.random()<.5?"com":"sem";try{localStorage.setItem("ansp_teste_video",grupo)}catch{}}
const avisa=(n,e)=>{if(typeof window.fbq==="function")window.fbq("trackCustom",n,{grupo,pagina:"materiais",concurso:b.concurso||"catalogo",...e})};
$("video-materiais").hidden=grupo!=="com";
document.querySelector("#video-materiais video").addEventListener("play",()=>avisa("TesteVideoPlay"),{once:true});avisa("TesteVideoVisita");
// A campanha segue nos links internos.
if(Object.keys(campanha).length)document.querySelectorAll("a[href]").forEach(a=>{const h=a.getAttribute("href");if(h[0]==="#"||a.origin!==location.origin)return;const u=new URL(a.href);Object.entries(campanha).forEach(([k,v])=>u.searchParams.set(k,v));a.href=u.href});
document.querySelectorAll(".filtros button").forEach(x=>x.addEventListener("click",()=>{
  document.querySelectorAll(".filtros button").forEach(y=>y.setAttribute("aria-pressed",String(y===x)));
  document.querySelectorAll("#concursos .card").forEach(c=>c.hidden=!!x.dataset.f&&c.dataset.car!==x.dataset.f)}));
document.querySelectorAll(".sample").forEach(x=>x.addEventListener("click",()=>{const i=x.querySelector("img");$("dialog-title").textContent=x.closest(".material").querySelector("h3").textContent;$("dialog-img").src=i.src;$("dialog-img").alt=i.alt;$("sample-dialog").showModal()}));
document.querySelectorAll("dialog").forEach(d=>{d.querySelector(".close").addEventListener("click",()=>d.close());d.addEventListener("click",e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})});
document.querySelector(".close-purchase").addEventListener("click",()=>$("purchase-dialog").close());
function linkCompra(){let u;try{u=new URL(cfg.checkout)}catch{return null}if(u.protocol!=="https:")return null;Object.entries(campanha).forEach(([k,v])=>u.searchParams.set(k,v));u.searchParams.set("concurso",b.concurso);if(!u.searchParams.has("sck"))u.searchParams.set("sck",["materiais",b.concurso,grupo+"-video"].join("_"));return u.href}
if($("buy"))$("buy").addEventListener("click",()=>{avisa("TesteVideoCompra");const l=linkCompra();if(l){location.href=l;return}$("purchase-choice").textContent="Preparação selecionada: "+b.nome+".";$("purchase-dialog").showModal()});
})();
/* Registro de visitas e cliques (farejador ANSP) */
(()=>{const s=document.createElement("script");s.src="/farejador.js";s.async=true;document.head.append(s)})();
