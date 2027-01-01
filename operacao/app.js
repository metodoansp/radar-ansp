(() => {
  "use strict";
  const cfg = window.ANSP_CONFIG || {};
  const careers = {
  "penal": {
    "name": "Polícia Penal",
    "op": "Operação Farda Preta",
    "contests": "Polícias Penais estaduais",
    "slug": "policia-penal"
  },
  "civil": {
    "name": "Polícia Civil",
    "op": "Operação Distintivo",
    "contests": "Polícias Civis estaduais e do DF",
    "slug": "policia-civil"
  },
  "militar": {
    "name": "Polícia Militar",
    "op": "Operação Mike",
    "contests": "Polícias Militares estaduais e do DF",
    "slug": "policia-militar"
  },
  "guarda": {
    "name": "Guarda Municipal",
    "op": "Operação Guardas",
    "contests": "Guardas Municipais",
    "slug": "guarda-municipal"
  },
  "federal": {
    "name": "Carreiras Federais",
    "op": "Operação Federais",
    "contests": "Polícia Federal, Polícia Rodoviária Federal e Polícia Penal Federal",
    "slug": "carreiras-federais"
  }
};
  const $ = (id) => document.getElementById(id);
  const safeUrl = (value, allowRelative=false) => {
    if (!value || typeof value !== "string") return null;
    try {
      const u = new URL(value, location.href);
      if (u.protocol==="https:" || (allowRelative && (u.origin===location.origin || u.protocol==="file:"))) return u;
    } catch {}
    return null;
  };
  const currentParams = new URLSearchParams(location.search);
  const tracking = {};
  currentParams.forEach((v,k)=>{ if(k.startsWith("utm_")||["gclid","fbclid","ttclid","msclkid"].includes(k)) tracking[k]=v; });
  const pageKey = document.body.dataset.career || "all";
  const selected = Object.prototype.hasOwnProperty.call(careers,pageKey)?pageKey:null;
  // Teste do video dos materiais: metade ve, metade nao. ?video=1 ou ?video=0 forca o grupo.
  let grupoVideo;
  {
    const forca=currentParams.get("video");let salvo=null;
    try{salvo=localStorage.getItem("ansp_teste_video")}catch{}
    grupoVideo=forca==="1"?"com":forca==="0"?"sem":salvo==="com"||salvo==="sem"?salvo:Math.random()<.5?"com":"sem";
    try{localStorage.setItem("ansp_teste_video",grupoVideo)}catch{}
  }
  const avisa=(nome,extra)=>{if(typeof window.fbq==="function")window.fbq("trackCustom",nome,{grupo:grupoVideo,carreira:pageKey,...extra})};
  const caixaVideo=document.getElementById("video-materiais");
  if(caixaVideo){
    caixaVideo.hidden=grupoVideo!=="com";
    caixaVideo.querySelector("video").addEventListener("play",()=>avisa("TesteVideoPlay"),{once:true});
  }
  avisa("TesteVideoVisita");
  const show = (id, yes) => { if ($(id)) $(id).hidden=!yes; };
  const mode = () => selected && cfg.status?.[selected]==="waitlist" ? "waitlist" : "open";
  const getCTA = () => mode()==="waitlist" ? "Entrar na lista de espera" : "Quero entrar para a Operação";
  const scroll = (id) => { const el=$(id); if(el) el.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"}); };
  const setText = (id,s) => { if($(id)) $(id).textContent=s; };
  function render() {
    const d=selected?careers[selected]:null, waiting=mode()==="waitlist";
    const img=cfg.heroImages?.[selected||"all"]||cfg.heroImages?.all;
    if(img && safeUrl(img,true)) $("hero-photo").src=img;
    document.querySelectorAll("a.career[data-career]").forEach(card=>{
      const k=card.dataset.career,active=k===selected,wait=cfg.status?.[k]==="waitlist";
      if(active)card.setAttribute("aria-current","page");else card.removeAttribute("aria-current");
      card.querySelector(".career-select").textContent=active?"Selecionada ✓":wait?"Lista de espera →":"Selecionar →";
    });
    show("selected-bar",!!selected);
    setText("selected-title",selected?d.op:"");
    setText("selected-contests",selected?d.contests:"");
    setText("selection-status",selected?d.op+" selecionada. "+(waiting?"Inscrição em lista de espera.":"Escolha seu plano de 4 ou 8 meses."):"");
    const cta=getCTA();
    document.querySelectorAll('[data-action="choose"]').forEach(el=>{
      const label = el.classList.contains("top-cta") ? (waiting?"Lista de espera":"Quero entrar") : cta+" →";
      el.textContent=label;
      el.href=!selected?"#carreiras":waiting?"#waitlist-panel":"#planos";
    });
    document.querySelectorAll(".swap").forEach(el=>el.hidden=!selected);
    setText("plan-career",selected?d.op:"Escolha sua carreira antes de continuar.");
    setText("plan-subtext",selected?d.contests:"Sua compra será vinculada à Operação escolhida.");
    setText("change-career",selected?"Trocar carreira ↑":"Escolher carreira ↑");
    show("plans-grid",!waiting);
    document.querySelector(".price-comparison").hidden=waiting;
    document.querySelector(".plan-fine").hidden=waiting;
    show("plano-arsenal",!waiting);
    show("waitlist-panel",waiting);
    document.querySelectorAll("[data-plan]").forEach(el=>{
      const plan=el.dataset.plan;
      const dest=selected && checkoutUrl(cfg.checkout?.[plan],plan);
      el.href=dest?dest.href:selected?"#planos":"#carreiras";
      el.textContent=plan==="arsenal"?"Quero só o Arsenal →":"Quero entrar · "+plan+" meses →";
    });
    setText("sticky-label",waiting?"Inscrições em espera":selected?d.op:"Operação ANSP");
    setText("sticky-price",waiting?"Lista de espera":"12x de R$ 72,09");
    const ok = !!(safeUrl(cfg.waitlistEndpoint,true) && safeUrl(cfg.privacyUrl,true));
    $("wait-submit").disabled = !ok;
    if(waiting && !ok) setText("wait-status","O cadastro ainda não está disponível. Nenhum dado será enviado.");
    else setText("wait-status","");
  }
  function checkoutUrl(value,plan) {
    // Sem link da Tutory, a compra dos planos de 4 e 8 meses vai para o WhatsApp de vendas, com a carreira e o plano na mensagem.
    if (!value) {
      const w=plan==="arsenal"?null:safeUrl(cfg.whatsappCompra);
      if(w) w.search="?text="+encodeURIComponent("Vim da página da mentoria e quero entrar para a "+careers[selected].op+" ("+careers[selected].name+"), plano de "+plan+" meses.");
      return w;
    }
    const u=safeUrl(value);
    if(!u || u.protocol!=="https:")return null;
    Object.entries(tracking).forEach(([k,v])=>u.searchParams.set(k,v));
    // A compra chega marcada com carreira, plano e grupo do teste de video.
    u.searchParams.set("carreira",careers[selected].slug);
    u.searchParams.set("plano",plan);
    if(!u.searchParams.has("sck"))u.searchParams.set("sck",[careers[selected].slug,plan,grupoVideo+"-video"].join("_"));
    return u;
  }
  // Native anchors remain usable without scripts. JS carries campaign parameters to the next page.
  function withTracking(url){
    const out=new URL(url,location.href);
    Object.entries(tracking).forEach(([k,v])=>out.searchParams.set(k,v));
    return out;
  }
  document.querySelectorAll("a[data-career-link]").forEach(a=>{
    if(Object.keys(tracking).length) a.href=withTracking(a.href).href;
  });
  document.querySelectorAll('[data-action="choose"]').forEach(el=>el.addEventListener("click",e=>{
    e.preventDefault(); scroll(!selected?"carreiras":mode()==="waitlist"?"waitlist-panel":"planos");
  }));
  document.querySelectorAll('[data-action="swap"]').forEach(el=>el.addEventListener("click",e=>{ e.preventDefault();scroll("carreiras"); }));
  const dialog=$("modal");
  $("modal-close").addEventListener("click",()=>dialog.close());
  document.querySelectorAll("[data-plan]").forEach(el=>el.addEventListener("click",e=>{
    const plan=el.dataset.plan;
    if(!selected){e.preventDefault();scroll("carreiras");return}
    if(mode()==="waitlist"){e.preventDefault();scroll("waitlist-panel");return}
    avisa("TesteVideoCompra",{plano:plan});
    const url=checkoutUrl(cfg.checkout?.[plan],plan);
    if(!url){e.preventDefault();setText("modal-title","Compras ainda não abertas");setText("modal-copy","As compras de "+careers[selected].op+" ainda não estão abertas. Nenhum pagamento será feito agora.");dialog.showModal();return;}
    // O href já contém os parâmetros da campanha. Navegação normal para checkout oficial.
  }));
  $("waitlist-form").addEventListener("submit",async e=>{
    e.preventDefault();
    if(!selected || mode()!=="waitlist")return;
    const endpoint=safeUrl(cfg.waitlistEndpoint,true);
    if(!endpoint||!safeUrl(cfg.privacyUrl,true)){setText("wait-status","Cadastro não disponível.");return;}
    const phone=$("wait-phone").value.replace(/\D/g,"");
    if(![10,11,12,13].includes(phone.length)){setText("wait-status","Confira o número do WhatsApp com DDD.");return}
    if(!$("wait-consent").checked)return;
    const payload={nome:$("wait-name").value.trim(),whatsapp:phone,carreira:selected,consent:true,...tracking};
    if(!payload.nome){setText("wait-status","Informe seu nome.");return;}
    $("wait-submit").disabled=true;setText("wait-status","Enviando...");
    try{
      const r=await fetch(endpoint.href,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
      if(!r.ok)throw new Error("Falha");
      setText("wait-status","Seu cadastro foi recebido. Você poderá receber um aviso quando as inscrições abrirem.");
      $("waitlist-form").reset();
    }catch{setText("wait-status","Não foi possível enviar o cadastro. Tente novamente.");}
    finally{$("wait-submit").disabled=false;}
  });
  function enableLink(id,value){const url=safeUrl(value,true); if(!url)return;const el=$(id);el.href=url.href;el.hidden=false;}
  enableLink("whatsapp",cfg.whatsapp);
  enableLink("terms-link",cfg.termsUrl);
  enableLink("privacy-link",cfg.privacyUrl);
  enableLink("privacy-inline",cfg.privacyUrl);
  const video=safeUrl(cfg.videoUrl,true);
  if(video){
    const el=document.createElement("video");el.src=video.href;el.controls=true;el.preload="metadata";el.playsInline=true;
    if(safeUrl(cfg.videoPoster,true))el.poster=cfg.videoPoster;
    $("video-host").replaceChildren(el);show("video-host",true);
  }

  // Real sample zoom. Read the selected image itself, including the static page.
  const visual=$("visual-preview");
  function openPreview(image){
    const target=$("visual-image");
    target.src=image.currentSrc||image.src; target.alt=image.alt;
    $("visual-caption").textContent=image.alt;
    if(typeof visual.showModal==="function")visual.showModal();else visual.setAttribute("open","");
    visual.scrollTop=0;
  }
  document.querySelectorAll("[data-preview]").forEach(btn=>btn.addEventListener("click",()=>openPreview(btn.querySelector("img"))));
  document.querySelectorAll("[data-preview-ref]").forEach(btn=>btn.addEventListener("click",()=>openPreview(btn.closest(".real-material").querySelector("img"))));
  $("visual-close").addEventListener("click",()=>{if(typeof visual.close==="function")visual.close();else visual.removeAttribute("open");});
  visual.addEventListener("click",event=>{if(event.target===visual&&typeof visual.close==="function")visual.close();});


  // Compact view of the actual Tutory interface. Tabs are operable by touch, keyboard, and pointer.
  const tabs=Array.from(document.querySelectorAll(".tutory-tabs [role=tab]"));
  function activateTab(tab,moveFocus=false){
    tabs.forEach(t=>{
      const active=t===tab;
      t.setAttribute("aria-selected",String(active));
      t.tabIndex=active?0:-1;
      const panel=$(t.getAttribute("aria-controls"));if(panel)panel.hidden=!active;
    });
    if(moveFocus)tab.focus();
  }
  tabs.forEach((tab,i)=>{
    tab.addEventListener("click",()=>activateTab(tab));
    tab.addEventListener("keydown",e=>{
      let next=null;
      if(e.key==="ArrowRight")next=(i+1)%tabs.length;
      if(e.key==="ArrowLeft")next=(i-1+tabs.length)%tabs.length;
      if(e.key==="Home")next=0;
      if(e.key==="End")next=tabs.length-1;
      if(next!==null){e.preventDefault();activateTab(tabs[next],true)}
    });
  });
  // Carousel: retains the screenshots intact and supports native mobile swipe.
  document.querySelectorAll("[data-carousel]").forEach(shell=>{
    const track=shell.querySelector(".carousel-track"),items=Array.from(track.children);
    const prev=shell.querySelector("[data-carousel-prev]"),next=shell.querySelector("[data-carousel-next]");
    const pause=shell.querySelector("[data-carousel-pause]"),progress=shell.querySelector(".carousel-progress span");
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    const auto=shell.dataset.autoplay==="true";
    let playing=auto&&!motion.matches,hover=false,focus=false,touch=false,onScreen=false,timer=0;
    const max=()=>Math.max(0,track.scrollWidth-track.clientWidth);
    function update(){
      const end=max(),position=track.scrollLeft;
      prev.disabled=position<=2;next.disabled=position>=end-2;
      progress.style.width=(end>0?Math.max(8,Math.min(100,(position+track.clientWidth)/track.scrollWidth*100)):100)+"%";
    }
    function step(direction,wrap=false){
      const end=max();if(end<=2)return;
      const current=track.scrollLeft;
      let target;
      if(direction>0&&current>=end-3)target=wrap?0:end;
      else if(direction<0&&current<=3)target=0;
      else{
        const offsets=items.map(item=>item.offsetLeft-items[0].offsetLeft);
        if(direction>0)target=offsets.find(x=>x>current+4)??end;
        else target=offsets.filter(x=>x<current-4).pop()??0;
      }
      track.scrollTo({left:Math.max(0,Math.min(end,target)),behavior:motion.matches?"auto":"smooth"});
    }
    function restart(){
      clearInterval(timer);
      if(playing&&onScreen&&!hover&&!focus&&!touch&&!document.hidden&&max()>2)timer=setInterval(()=>step(1,true),4500);
    }
    function setPause(){
      if(!pause)return;
      pause.textContent=playing?"Pausar":"Reproduzir";
      pause.setAttribute("aria-label",playing?"Pausar carrossel":"Reproduzir carrossel");
    }
    prev.addEventListener("click",()=>{step(-1);restart()});
    next.addEventListener("click",()=>{step(1);restart()});
    if(pause)pause.addEventListener("click",()=>{playing=!playing;setPause();restart()});
    track.addEventListener("scroll",update,{passive:true});
    track.addEventListener("keydown",e=>{
      if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();step(e.key==="ArrowLeft"?-1:1);restart()}
    });
    shell.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse"){hover=true;restart()}});
    shell.addEventListener("pointerleave",()=>{hover=false;restart()});
    shell.addEventListener("focusin",()=>{focus=true;restart()});
    shell.addEventListener("focusout",e=>{if(!shell.contains(e.relatedTarget)){focus=false;restart()}});
    track.addEventListener("pointerdown",()=>{touch=true;restart()},{passive:true});
    window.addEventListener("pointerup",()=>{if(touch){touch=false;restart()}},{passive:true});
    window.addEventListener("pointercancel",()=>{if(touch){touch=false;restart()}},{passive:true});
    document.addEventListener("visibilitychange",restart);
    if(typeof IntersectionObserver==="function"){new IntersectionObserver(entries=>{onScreen=entries[0].isIntersecting;restart()},{threshold:0.25}).observe(shell)}else{onScreen=true;restart()}
    if(typeof ResizeObserver==="function"){new ResizeObserver(()=>{update();restart()}).observe(track)}
    else window.addEventListener("resize",()=>{update();restart()});
    if(motion.addEventListener)motion.addEventListener("change",()=>{if(motion.matches){playing=false;setPause();restart()}});
    setPause();update();
  });

  const initial=currentParams.get("carreira");
  if(!selected && initial && Object.prototype.hasOwnProperty.call(careers,initial)){
    const link=document.querySelector('a.career[data-career="'+initial+'"]');
    if(link){location.replace(withTracking(link.href).href);return;}
  }
  render();
})();
