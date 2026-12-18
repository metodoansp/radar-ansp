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
