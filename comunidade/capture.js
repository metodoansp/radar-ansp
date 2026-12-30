'use strict';
(function () {
  const config = window.FARDA_CONFIG;
  const form = document.getElementById('fardaForm');
  const status = document.getElementById('status');
  const btn = form.querySelector('button[type=submit]');
  const preview = config.previewMode;
  const previewHuman = document.getElementById('previewHuman');
  const params = new URLSearchParams(location.search);
  const utmKeys = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
  const trim = v => typeof v === 'string' ? v.trim().slice(0,200) : '';
  const careerMap = {
    'Polícia Penal': 'Polícia Penal',
    'Polícia Militar': 'Polícia Militar',
    'Polícia Civil': 'Polícia Civil',
    'Polícia Federal': 'PF/PRF',
    'Polícia Rodoviária Federal': 'PF/PRF',
    'Outra carreira': 'OUTRAS CARREIRAS'
  };
  let tsId = null, token = '';
  document.getElementById('privacyLink').href = config.privacyUrl;
  document.getElementById('noticeLink').addEventListener('click', () => {
    document.getElementById('privacyDetails').open = true;
  });
  function tracking() {
    let saved = {};
    try { saved = JSON.parse(sessionStorage.getItem('fj_utm') || '{}') || {}; } catch {}
    let utm = {};
    for (const k of utmKeys) {
      const val = trim(params.get(k)) || trim(saved[k]);
      if (val) utm[k] = val;
    }
    return utm;
  }
  function redirect(utm, demo) {
    const url = new URL(config.confirmationUrl, location.href);
    for (const [key,value] of Object.entries(utm)) url.searchParams.set(key,value);
    url.searchParams.set('lp_id',config.lpId);
    if (demo) url.searchParams.set('preview','1');
    location.assign(url.href);
  }
  if (preview) {
    document.getElementById('previewCheck').hidden = false;
    document.getElementById('previewNotice').hidden = false;
    previewHuman.required = true;
  } else {
    // Mesmo widget, sitekey, action e comportamento do Radar publicado.
    window.onTurnstileLoad = function () {
      tsId = turnstile.render('#ts', {
        sitekey: config.turnstileSiteKey, action: config.turnstileAction,
        appearance: 'interaction-only', size: 'flexible',
        callback: t => { token = t; },
        'expired-callback': () => { token = ''; },
        'error-callback': () => { token = ''; status.textContent='Não foi possível carregar a verificação de segurança. Tente novamente.'; }
      });
    };
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onTurnstileLoad';
    script.async = true; script.defer = true;
    script.onerror = () => { status.textContent='Não foi possível carregar a verificação de segurança. Tente novamente.'; };
    document.head.appendChild(script);
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const phone = form.elements.phone.value.replace(/\D/g,'');
    if (!/^(?:55)?[1-9]\d\d{8,9}$/.test(phone)) {
      status.textContent='Confira o WhatsApp com DDD.'; form.elements.phone.focus(); return;
    }
    const area_policial = form.elements.area_policial.value;
    if (!Object.hasOwn(careerMap,area_policial)) { status.textContent='Selecione a área policial que mais te interessa.'; form.elements.area_policial.focus(); return; }
    const utm = tracking();
    if (preview) { redirect(utm,true); return; }
    if (!config.captureEndpoint || !config.privacyVersion || !/^https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9_-]+/.test(config.groupUrl)) {
      status.textContent='O cadastro ainda não está aberto. Nenhum dado foi enviado.'; return;
    }
    if (tsId === null || !token) { status.textContent='Aguarde a verificação de segurança e tente de novo.'; return; }
    btn.disabled = true; status.textContent='Registrando seu acesso…';
    try {
      const data = {
        name: form.elements.name.value.trim(), email:form.elements.email.value.trim(), phone,
        area_policial, career:area_policial,
        study_history:form.elements.study_history.value,
        marketing_email:true, marketing_whatsapp:true, privacy_ack:true,
        privacy_version:config.privacyVersion, lp_id:config.lpId, page_id:config.lpId,
        token, ...utm
      };
      try {
        const v = sessionStorage.getItem('fj_v');
        if (v && /^[a-z0-9]{8,40}$/.test(v)) data.visita_id=v;
      } catch {}
      // Referrer sem parâmetros; registra a origem sem copiar URLs com dados pessoais.
      try { if (document.referrer) data.referrer=new URL(document.referrer).origin; } catch {}
      const response=await fetch(config.captureEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
      if (!response.ok) throw new Error('Cadastro não registrado');
      const result=await response.json();
      if (result.success!==true) throw new Error('Cadastro não confirmado');
      redirect(utm,false);
    } catch {
      status.textContent='Não foi possível registrar seu cadastro. Tente novamente.';
      btn.disabled=false;
      if (tsId!==null) {token='';turnstile.reset(tsId);}
    }
  });
})();
