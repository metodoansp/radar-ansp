# Ajustes técnicos nas 5 páginas validadas (DMF 2027)

Pasta `_referencia/originais/`: os 5 HTMLs aprovados, byte a byte iguais aos entregues (conferir com `sha256sum -c SHA256SUMS`). Pastas com `_` não são publicadas pelo GitHub Pages.

| Rota | Arquivo publicado | Original | Ajuste |
|---|---|---|---|
| /desafio/ | desafio/index.html | desafio_minha_farda_lp_v11.html | `privacidade.html` → `/privacidade.html`; `termos.html` → `/termos.html` |
| /desafio/mulheres/ | desafio/mulheres/index.html | desafio_minha_farda_lp_mulheres_v3.html | idem |
| /desafio/boas-vindas/ | desafio/boas-vindas/index.html | desafio_minha_farda_boas_vindas_v2.html | nenhum |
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
