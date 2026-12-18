// Link curto /m: redirecionamento 302 de servidor para /desafio/mulheres/ com as UTMs padrão.
// Parâmetros vindos no link curto substituem os padrão; ?c=story vira utm_content=story_meta.
// O robô do Instagram segue o 302 e lê a prévia (og) da página de destino.
const DEST = '/desafio/mulheres/';
const DEFAULTS = {
  utm_source: 'instagram',
  utm_medium: 'dm',
  utm_campaign: 'dmf_2027',
  utm_content: 'comentario_meta',
  lp_id: 'DMF_MULHERES',
};

export function onRequest({ request }) {
  const incoming = new URL(request.url);
  const out = new URL(DEST, incoming.origin);
  for (const [k, v] of Object.entries(DEFAULTS)) out.searchParams.set(k, v);
  const c = incoming.searchParams.get('c');
  if (c) { out.searchParams.set('utm_content', c + '_meta'); incoming.searchParams.delete('c'); }
  incoming.searchParams.forEach((v, k) => out.searchParams.set(k, v));
  return new Response(null, {
    status: 302,
    headers: { Location: out.toString(), 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
  });
}
