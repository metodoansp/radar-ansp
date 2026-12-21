# Ajustes técnicos nas 5 páginas validadas (DMF 2027)

Pasta `_referencia/originais/`: os 5 HTMLs aprovados, byte a byte iguais aos entregues (conferir com `sha256sum -c SHA256SUMS`). Pastas com `_` não são publicadas pelo GitHub Pages.

| Rota | Arquivo publicado | Original | Ajuste |
|---|---|---|---|
| /desafio/ | desafio/index.html | desafio_minha_farda_lp_v11.html | `privacidade.html` → `/privacidade.html`; `termos.html` → `/termos.html` |
| /desafio/mulheres/ | desafio/mulheres/index.html | desafio_minha_farda_lp_mulheres_v3.html | idem |
| /desafio/boas-vindas/ | desafio/boas-vindas/index.html | desafio_minha_farda_boas_vindas_v2.html | script de confirmação ligado ao servidor (ver 18/12/2026: validação da compra) |
| /radar/ | radar/index.html | radar_nacional_v6.html | nenhum (link de privacidade é âncora interna `#privacidade`) |
| /radar/confirmacao/ | radar/confirmacao/index.html | radar_confirmacao_v6.html | `radar_nacional_v6.html#privacidade` → `/radar/#privacidade`; `radar_nacional_v6.html` → `/radar/` (o nome antigo não existe no site) |

Copy, imagens, estilos e scripts não foram alterados. Continuam fechados: noindex/nofollow em todas; `OFFER_OPEN=false` e `CHECKOUT_URL=''` nas LPs; `captureEndpoint/privacyVersion/confirmationUrl` vazios no Radar; `offerOpen=false` no pós-Radar; `PURCHASE_CONFIRMED=false` e grupo vazio nas boas-vindas.

`/privacidade.html` e `/termos.html` são minutas novas (v1, 18/12/2026) com razão social, CNPJ, Brasília/DF e e-mail. Endereço pendente (escritório virtual), obrigatório antes de abrir a venda.

Removidas as 15 páginas antigas (30mais, boas-vindas, carreira, compra, confirmacao, geral, interesse, jovens, lives, maes, mulheres, penal, radar, privacidade e termos antigas) e a pasta `assets/` usada só por elas.

## 18/12/2026: link do checkout
`CHECKOUT_URL` (LP geral e Mulheres) e `CONFIG.checkoutUrl` (pós-Radar) = https://pay.plataformatutory.com.br/checkout/91bbb7a7-bb91-4341-9868-b8b5528f8cfb. A oferta continua fechada: `OFFER_OPEN=false` e `offerOpen:false`, então o botão segue desativado até a liberação.

## 18/12/2026: preço das gravações (aprovado pela Camila)
LP geral: "+ R$ 80,00 (total R$ 99,90)" → "+ R$ 49,90 (total R$ 69,80)". LP Mulheres (FAQ): "por R$ 80 adicionais, totalizando R$ 99,90" → "por R$ 49,90 adicionais, totalizando R$ 69,80". Nenhuma outra menção de preço das gravações nas páginas.

## 18/12/2026: retirada do "R$ 20.000" (alteração de copy autorizada pela Camila)
Mensagem dela (18/12, 22h55 de Brasília): "pode tirar, vai ficar alguma lacuna de compreensão sem isso? se não pode tirar e seguir".
- LP geral, simulador de renda: removida a opção "R$ 20.000" do seletor "Remuneração mensal hipotética" (ficam R$ 5.500, R$ 8.000 e R$ 12.000).
- LP Mulheres, simulador: mesma remoção no seletor.
- LP Mulheres, texto do simulador: "O que você faria de diferente se tivesse uma remuneração de R$ 8 mil, R$ 12 mil ou R$ 20 mil?" → "O que você faria de diferente se tivesse uma remuneração de R$ 8 mil ou R$ 12 mil?"
O cálculo do simulador não depende da opção removida.

## 18/12/2026: retirada dos avisos de prévia do Radar (autorizado pela Camila)
Mensagem dela (18/12, 22h55 de Brasília): "nao tem prévia do radar, pode tirar isso".
/radar/:
- Título do aviso: "Aviso de privacidade — minuta para revisão" → "Aviso de privacidade".
- Retirado do aviso: "Nenhum cadastro é enviado nesta prévia. Antes da publicação, deverão ser definidos o responsável pelo tratamento, contatos para exercício dos direitos LGPD, retenção, fornecedores de processamento e política definitiva." No lugar: link "Leia a Política de privacidade completa" (/privacidade.html). O resto do aviso e os consentimentos não mudaram.
- Mensagem do formulário enquanto a captura está fechada: "Prévia para revisão: nenhum dado foi enviado ou armazenado." → "O cadastro ainda não está aberto. Nenhum dado foi enviado." A trava continua: sem endpoint, versão da política e confirmação, nada é enviado.
/radar/confirmacao/:
- "PRÉVIA DA CONFIRMAÇÃO · SEU RADAR FOI SOLICITADO COM SUCESSO!" → "SEU RADAR FOI SOLICITADO COM SUCESSO!"
- Retirados: "Texto previsto após cadastro real; esta prévia não envia e-mails.", "Prévia: checkout ainda não conectado." e "Prévia de revisão: não confirma cadastro ou envio de e-mail. Checkout, termos e dados do fornecedor ainda pendentes."

## 18/12/2026: raiz do site
`/index.html` novo, mínimo, com noindex: redireciona a raiz para `/radar/`, mantendo os parâmetros (UTMs). Pedido da Camila.

## 18/12/2026: validação da compra na boas-vindas (ajuste técnico, sem mudança de copy)

Trocado só o `<script>` do fim de `desafio/boas-vindas/index.html`. Antes: `PURCHASE_CONFIRMED=false` fixo, grupo e vídeo vazios. Agora: o link do e-mail de confirmação traz `#acesso=TOKEN` (fragmento); a página apaga o fragmento da barra, pergunta à função `dmf-compras` (Supabase avaliacao-individual-ansp) e só com pedido aprovado mostra o selo "Inscrição confirmada", libera o botão do grupo e o vídeo. O link do grupo fica só no banco (`config_privada.dmf_grupo_whatsapp_url`). Sem token, ou com pedido pendente, cancelado ou reembolsado, a página fica exatamente como antes. Nenhum texto, estilo ou imagem mudou.


## 18/12/2026: oferta aberta (pedido da Camila: "quero as páginas no ar")
`OFFER_OPEN=true` nas LPs geral e Mulheres e `offerOpen:true` no pós-Radar. noindex mantido até ela mandar tirar.

## 18/12/2026: Turnstile e integração da captura no /radar (ajuste técnico, sem mudança de copy)
Trocado só o `<script>` do fim de `radar/index.html`, mais um `<div id="ts">` vazio antes do botão de envio:
- `captureEndpoint` = função `radar-capture` (Supabase avaliacao-individual-ansp); `confirmationUrl` = `/radar/confirmacao/`.
- Turnstile da Cloudflare (widget "ANSP Radar", Site Key pública copiada do painel), `appearance: interaction-only`: só aparece se a Cloudflare desconfiar do visitante. O token vai no envio e o servidor confere com o secret. Depois de uma falha, o widget reinicia.
- Envio passa a incluir `page_id=RADAR_2027`.
- `privacyVersion` continua vazio: o formulário segue mostrando "O cadastro ainda não está aberto" e não envia nada. Para abrir, falta um commit de uma linha com `privacyVersion:'2026-12-18'`, igual ao secret PRIVACY_VERSION, feito depois que a Camila digitar os secrets.

## 18/12/2026: captura do Radar aberta (pedido da Camila)
`radar/index.html`: `privacyVersion:''` → `privacyVersion:'2026-12-18'`, igual ao secret PRIVACY_VERSION (versão 1 da /privacidade.html, de 18/12/2026). Com isso o formulário passa a enviar para a `radar-capture`, que exige o token do Turnstile.

## 18/12/2026: prévia de link e links curtos para as DMs do Instagram (ajuste técnico, sem mudança de copy)
Pedido da Camila: o link da DM automática deve aparecer com imagem, não como URL longa.
- `desafio/index.html`, `desafio/mulheres/index.html`, `radar/index.html`: inseridas só tags no `<head>`, logo após o `<title>` (description, og:*, twitter:*), entre `<!-- prévia de link (Open Graph) -->` e `<!-- /prévia -->`. Títulos e descrições copiados do texto que já está na página. noindex mantido.
- `og/farda.jpg`, `og/aprovada.jpg`, `og/radar.jpg` (1200x630): recortes do topo de cada página (originais em /mnt/project-files/manychat/imagens/). A da Mulheres tem as laterais completadas na cor do fundo para não cortar o título.
- Links curtos `/d/`, `/m/`, `/r/`: páginas com as próprias tags og e redirecionamento (meta refresh + JS) para `/desafio/`, `/desafio/mulheres/` e `/radar/` com `utm_source=instagram&utm_medium=dm&utm_campaign=dmf_2027&utm_content=comentario_meta` e `lp_id` DMF_GERAL / DMF_MULHERES / RADAR_2027. Parâmetros no link curto substituem os padrão; atalho `?c=story` vira `utm_content=story_meta` (para as palavras-chave de Stories/Direct).

## 18/12/2026 — páginas leves (PR pagina-leve)
- Imagens que estavam embutidas em base64 viraram arquivos em /img/ (nome = hash): foto do Radar 804 KB → 72 KB (jpg 900 px), foto do Desafio 113 KB → 43 KB, cápsulas decorativas PNG 1,35 MB → 92 KB (webp com transparência).
- Fontes do Google carregam sem travar a página (media=print + onload, com noscript). Se a rede bloquear fonts.googleapis.com, o texto aparece com a fonte de reserva em vez de ficar em branco.
- _headers: /img/* com cache de 1 ano (imutável), /og/* com 1 dia.
- Texto visível e scripts (cadastro, Turnstile, checkout) idênticos byte a byte aos de antes; conferido por script e por captura lado a lado.
- Peso do HTML: /radar/ 1,09 MB → 17 KB; /desafio/ 3,37 MB → 46 KB; /desafio/mulheres/ 3,37 MB → 48 KB; /desafio/boas-vindas/ 3,20 MB → 33 KB; /radar/confirmacao/ 1,09 MB → 16 KB.

## 18/12/2026: links curtos com redirecionamento 302 de servidor
`functions/d|m|r/index.js` (Cloudflare Pages Functions): /d, /m e /r agora respondem 302 direto para a página com UTMs e lp_id, sem depender de JavaScript ou meta refresh (que falhavam em navegadores internos e redes restritas). Mesmas regras: parâmetros do link curto substituem os padrão; `?c=story` vira `utm_content=story_meta`. O robô do Instagram segue o 302 e lê a prévia (og) da página de destino. As páginas estáticas d/, m/, r/ ficam como reserva.

## 18/12/2026: origem Instagram sem UTM (farejador)
A Camila decidiu mandar nas automações os links diretos (/desafio/, /desafio/mulheres/, /radar/), sem UTM. `farejador.js`: quando a visita não traz UTM e vem do Instagram (referrer instagram.com/l.instagram.com ou navegador interno do app), grava `utm_source=instagram`, `utm_medium=organico`, `utm_content=inferido_referrer`. Nenhum dado pessoal. Removidos arquivos temporários `.wrangler/` que entraram por engano no PR 10 (e `.gitignore`).

## 18/12/2026 — origem inferida chega ao cadastro e ao checkout (PR 12)
- Teste orgânico da equipe: visita marcada como Instagram, mas o cadastro do /radar entrou sem origem.
- /radar/: sem UTM na URL, o formulário usa a origem que o farejador guardou na aba (sessionStorage fj_utm) e repassa à confirmação.
- /desafio/ e /desafio/mulheres/: o botão do checkout faz o mesmo quando a URL não tem UTM.
- farejador.js: utm_medium inferido passa de "organico" para "organic" (padrão da Camila).
- UTM da URL continua tendo prioridade. Turnstile e validações sem mudança.

## 18/12/2026 — Caixas de consentimento retiradas (pedido da Camila)
- /radar/ e /farda-preta/: saíram as 3 caixas (aviso de privacidade obrigatório, ofertas por e-mail, ofertas por WhatsApp). Abaixo do botão entrou uma frase curta informando que quem se cadastra recebe conteúdos e ofertas por e-mail e WhatsApp e pode sair quando quiser, com link para o aviso de privacidade.
- O formulário envia privacy_ack=true, marketing_email=true e marketing_whatsapp=true. As Edge Functions (radar-capture, farda-preta-capture) e o banco não mudaram.
- privacidade.html: base legal das comunicações passa a ser legítimo interesse (art. 7º, IX) com saída a qualquer momento; texto marcado como Versão 2. PRIVACY_VERSION continua 2026-12-18 (mesma data; nada a trocar nos secrets). Cadastros feitos antes desta mudança mantêm as escolhas que marcaram.

## 21/12/2026 — Marca de equipe no farejador
- O farejador não tem identificador de visitante (decisão de privacidade), então visitas da equipe e do Claude no Chrome da Camila se misturam às reais (35% das visitas de 18 a 21/12 vieram de computador).
- `farejador.js`: abrir qualquer página com `?equipe=1` grava `fj_equipe=1` no localStorage daquele navegador e o farejador deixa de registrar ali. `?equipe=0` desfaz. Nada muda para visitantes comuns e nenhum identificador é criado, então a política de privacidade não muda.
