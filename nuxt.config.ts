// Template de loja de pesca 0001 "Fisgada" (00063), feito para a Bravos Pesca: varejo
// com cara de esporte, banners grandes, faixa de ofertas com contagem regressiva,
// vitrines escolhidas a dedo (abas, carrossel, produto em destaque) e categorias em
// mosaico. Títulos em letra condensada e itálica (Barlow Condensed). O conteúdo
// (páginas, seções, textos, imagens e quais produtos cada vitrine mostra) a tenant
// edita no painel em Loja › Site › Editar páginas; o build lê a versão publicada no
// cloud-management. A loja (prateleira, produto, carrinho, conta, checkout) vem do
// @ocahub/kit; os preços, sempre atuais, da API pública da loja.
export default defineNuxtConfig({
  modules: ['@ocahub/kit'],
  compatibilityDate: '2026-10-01',
  devtools: { enabled: false },

  rhfactor: {
    storeId: process.env.RHFACTOR_STORE_ID ?? '',
    apiBase: process.env.RHFACTOR_API_BASE ?? 'http://localhost:8085',
    iamBase: process.env.RHFACTOR_IAM_BASE ?? 'http://localhost:8080',
    contractsBase: process.env.RHFACTOR_CONTRACTS_BASE ?? 'http://localhost:8082',
    paymentsBase: process.env.RHFACTOR_PAYMENTS_BASE ?? 'http://localhost:8089',
    // A inicial é do template; a prateleira do kit (todos os produtos) fica em /loja.
    pages: { shelf: '/loja' },
    siteContent: true
  },

  // Cada tipo de seção é um componente global Section{Tipo}: o kit monta a página pelo tipo.
  components: [
    { path: '~/components/sections', prefix: 'Section', global: true },
    '~/components'
  ],

  css: ['~/assets/css/template.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;0,800;1,700;1,800;1,900&family=Barlow:wght@400;500;600;700&family=Oswald:wght@500;600;700&family=Inter:wght@400..700&display=swap' }
      ]
    }
  }
})
