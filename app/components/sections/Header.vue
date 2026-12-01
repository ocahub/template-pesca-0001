<script setup lang="ts">
// Cabeçalho: a faixa de avisos correndo, a marca, a busca, o atendimento (WhatsApp),
// conta e carrinho; embaixo, a barra de categorias na cor da marca, com o botão que
// abre o painel de fotos (tipos de pescaria) e os itens do menu (um pode ir em destaque).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const store = useRhStore()
const company = useRhCompany()
const { menu, editing } = useRhSite()
const logo = computed(() => p.value.logoImage || store.value?.logoUrl || '')
const name = computed(() => company.text(p.value.logo) || store.value?.name || '')
const whatsapp = computed(() => company.values.value.whatsapp)
// Os avisos: um por linha; *texto* sai em destaque.
const notices = computed(() => (company.text(p.value.notices) || '').split('\n').map(l => l.trim()).filter(Boolean)
  .map(l => l.split(/\*([^*]+)\*/).map((text, i) => ({ text, em: i % 2 === 1 })).filter(x => x.text)))
// O menu do cabeçalho; vazio, as páginas marcadas "no menu".
const nav = computed(() => (p.value.menu?.length
  ? (p.value.menu as { label: string, link: string, style?: string }[]).map(m => ({ label: company.text(m.label), to: templateLink(m.link).to || '/loja', hot: m.style === 'destaque' }))
  : menu.value.map(m => ({ label: m.title, to: m.slug, hot: false }))))
const types = computed(() => (p.value.types ?? []) as { image: string, label: string, link: string }[])
const blog = useRhBlogInfo()
const route = useRoute()
const open = ref(false)
watch(() => route.fullPath, () => { open.value = false })
const active = (to: string) => to !== '/' && route.path.startsWith(to)
</script>

<template>
  <header class="b-header">
    <div v-if="notices.length || editing" class="b-notice" aria-label="Avisos da loja">
      <RhText v-if="editing" tag="p" class="b-notice__edit" path="notices" :value="p.notices" ph="Avisos do topo, um por linha (*destaque*)" ml />
      <div v-else class="b-notice__track">
        <span v-for="(n, i) in [...notices, ...notices]" :key="i" :aria-hidden="i >= notices.length"><i /><template v-for="(x, j) in n" :key="j"><b v-if="x.em">{{ x.text }}</b><template v-else>{{ x.text }}</template></template></span>
      </div>
    </div>
    <div class="b-top">
      <div class="b-wrap b-top__row">
        <button type="button" class="b-burger" :aria-expanded="open" :aria-label="open ? 'Fechar menu' : 'Abrir menu'" @click="open = !open">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
            <path v-if="!open" d="M4 7h16M4 12h16M4 17h16" /><path v-else d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
        <NuxtLink to="/" class="b-top__brand" :aria-label="`${name}, página inicial`"><BrandLogo :name="name" :logo="logo" /></NuxtLink>
        <SearchBox class="b-top__search" :placeholder="company.text(p.searchPlaceholder)" />
        <div class="b-top__tools">
          <RhWhatsappButton v-if="whatsapp" class="b-act b-act--wa" source="cabecalho">
            <WhatsIcon class="b-act__icon" />
            <span class="b-act__txt"><small>{{ company.text(p.contactLabel) || 'Atendimento' }}</small><b>{{ whatsapp }}</b></span>
          </RhWhatsappButton>
          <RhAccountButton class="b-act" />
          <RhCartButton class="b-act" />
        </div>
      </div>
    </div>
    <nav class="b-cats" aria-label="Categorias">
      <div class="b-wrap">
        <ul>
          <li v-if="types.length || editing" class="b-cats__types">
            <button type="button"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg><RhText path="typesLabel" :value="p.typesLabel" ph="Categorias" /></button>
            <div v-if="types.length" class="b-mega">
              <TButton v-for="(t, i) in types" :key="i" :link="t.link || '/loja'">
                <img v-if="t.image" :src="t.image" alt="" loading="lazy" width="150" height="100"><span>{{ company.text(t.label) }}</span>
              </TButton>
            </div>
          </li>
          <li v-for="(m, i) in nav" :key="i" :class="{ 'b-cats__hot': m.hot }"><NuxtLink :to="m.to" :class="{ 'b-on': active(m.to) }">{{ m.label }}</NuxtLink></li>
          <li v-if="blog.enabled"><NuxtLink :to="blog.path">Blog</NuxtLink></li>
        </ul>
      </div>
    </nav>
    <div v-if="open" class="b-drawer">
      <div class="b-wrap">
        <SearchBox :placeholder="company.text(p.searchPlaceholder)" />
        <nav aria-label="Menu">
          <NuxtLink v-for="(m, i) in nav" :key="i" :to="m.to" :class="{ 'b-cats__hot': m.hot }">{{ m.label }}</NuxtLink>
          <TButton v-for="(t, i) in types" :key="`t${i}`" :link="t.link || '/loja'">{{ company.text(t.label) }}</TButton>
          <NuxtLink to="/loja">Todos os produtos</NuxtLink>
          <NuxtLink v-for="m in menu" :key="m.id" :to="m.slug">{{ m.title }}</NuxtLink>
          <NuxtLink to="/minha-conta">Minha conta</NuxtLink>
        </nav>
      </div>
    </div>
  </header>
</template>
