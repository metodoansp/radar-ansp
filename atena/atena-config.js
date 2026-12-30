// Configuração pública da candidatura da Mentoria Atena. Não colocar chaves secretas aqui.
// voiceEnabled: só ligar depois de testar o ditado em celulares reais (Android e iPhone).
window.ATENA_CONFIG = {
  preview: false,
  submitEndpoint: "https://aaqkaxvqqlbyfodwlyht.supabase.co/functions/v1/atena-candidatura",
  turnstileSiteKey: "0x4AAAAAAG0ttpcwz9Du89mI",
  privacyVersion: "atena-2026-12-30",
  // Por enquanto o ditado so aparece no link de teste: /atena/aplicacao?voz=1
  voiceEnabled: new URLSearchParams(location.search).get('voz') === '1'
};
