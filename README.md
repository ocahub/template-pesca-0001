# template-pesca-0001 · Fisgada

Template de site da plataforma (00047) para **loja de pesca**, com a loja do
[@ocahub/kit](https://www.npmjs.com/package/@ocahub/kit): varejo com cara de esporte,
banners grandes, ofertas com contagem regressiva e vitrines escolhidas a dedo.

![Capa](preview.png)

## Seções (`template.json`)

| Tipo | O que é |
|---|---|
| `header` | Faixa de avisos correndo, marca, busca de produtos (filtra enquanto digita), WhatsApp, conta, carrinho e barra de categorias com painel de fotos |
| `hero` | Até 5 banners de foto inteira que trocam sozinhos, com selo redondo opcional |
| `perks` | Faixa de benefícios com ícone |
| `types` | Cartões altos com foto (tipos de pescaria, linhas) |
| `deals` | Ofertas: faixa colorida com relógio (até domingo, fim do mês ou uma data) e carrossel com preço "de/por" |
| `duo` | Dois banners lado a lado |
| `tabs` | Vitrine com abas (Mais vendidos, Lançamentos…) |
| `spotlight` | Produto em destaque: fotos, selo, vantagens, preço atual e Comprar |
| `mosaic` | Categorias em mosaico colorido, com a foto de um produto |
| `band` | Banner largo com foto, botões e números |
| `rail` | Carrossel de produtos escolhidos |
| `grid` | Grade de produtos (páginas de categoria e promoção) |
| `social` | Instagram e YouTube, com grade de fotos |
| `boxes` | Duas caixas (pontos de venda e convite) |
| `pagehead` | Topo das páginas internas |
| `faq`, `text` | Perguntas frequentes e texto corrido |
| `footer` | Rodapé com colunas de links, atendimento, pagamentos e WhatsApp flutuante |

**Produtos nas vitrines:** um por linha, pelo endereço (`/produto/chicote-de-praia` ou só o
final). Para mostrar desconto, o preço antigo depois de uma barra:
`chicote-de-praia | 19,90`. O preço atual vem sempre da loja (API pública). Lista vazia: os
primeiros produtos da loja. "Comprar" no cartão põe no carrinho direto quando o produto tem
uma opção só; com variações (cor, tamanho), abre a página do produto.

Paletas: azul elétrico e laranja (padrão), azul-petróleo e coral, preto e verde-limão,
verde-mata e âmbar. Fontes: Barlow Condensed + Barlow, Oswald + Inter.

Fotos padrão em `public/_template/img`: [Unsplash](https://unsplash.com/license).

## Rodar

```bash
npm ci
RHFACTOR_STORE_ID=<loja> RHFACTOR_API_BASE=http://localhost:8085 npm run dev   # :3027
```

Sem conteúdo publicado no painel, o site mostra o padrão do `template.json`.
