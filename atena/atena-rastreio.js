/* Pixel da Meta nas páginas da Atena. Nenhum dado do formulário é enviado:
   a coleta automática de cliques e campos fica desligada (autoConfig false). */
(function () {
  if (/[?&]farejador=off/.test(location.search)) return;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  var ID = '828167902882228', dados = { content_name: 'Mentoria Atena' };
  fbq('set', 'autoConfig', false, ID);
  fbq('init', ID);
  fbq('track', 'PageView');
  var p = location.pathname;
  if (/\/aplicacao/.test(p)) {
    var iniciou = false;
    document.addEventListener('submit', function () { if (!iniciou) { iniciou = true; fbq('trackCustom', 'AtenaIniciouCandidatura', dados); } }, true);
  } else if (/\/obrigado/.test(p)) {
    if (!window.ATENA_CONFIRMADA) return;
    var id = '';
    try { id = sessionStorage.getItem('atena_id') || ''; if (sessionStorage.getItem('atena_lead') === (id || '1')) return; sessionStorage.setItem('atena_lead', id || '1'); } catch (e) {}
    fbq('track', 'Lead', dados, id ? { eventID: id } : undefined);
  } else if (/\/atena\/(index(\.html)?)?$/.test(p)) {
    fbq('track', 'ViewContent', dados);
  }
})();
