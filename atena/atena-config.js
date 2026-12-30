// Configuração pública da candidatura da Mentoria Atena. Não colocar chaves secretas aqui.
// voiceEnabled: só ligar depois de testar o ditado em celulares reais (Android e iPhone).
window.ATENA_CONFIG = {
  preview: false,
  submitEndpoint: "https://aaqkaxvqqlbyfodwlyht.supabase.co/functions/v1/atena-candidatura",
  turnstileSiteKey: "0x4AAAAAAG0ttpcwz9Du89mI",
  privacyVersion: "atena-2026-12-30",
  voiceEnabled: false
};
