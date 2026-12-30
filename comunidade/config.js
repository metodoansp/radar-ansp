// Configuração da Comunidade Farda Preta. Os dados abaixo são públicos no navegador.
// Antes de ativar a produção: configurar o link, validar o backend e autorizar o domínio no Turnstile.
window.FARDA_CONFIG = Object.freeze({
  captureEndpoint: 'https://aaqkaxvqqlbyfodwlyht.supabase.co/functions/v1/farda-preta-capture',
  privacyVersion: '2026-12-18',
  privacyUrl: 'https://radar.camilaquindere.com/privacidade.html',
  turnstileSiteKey: '0x4AAAAAAG0ttpcwz9Du89mI',
  turnstileAction: 'farda_preta_submit',
  confirmationUrl: './confirmacao/',
  groupUrl: 'https://chat.whatsapp.com/JgdrFAva5kJ4f83VtOTuRe',
  lpId: 'FARDA_PRETA_COMUNIDADE',
  previewMode: false
});
