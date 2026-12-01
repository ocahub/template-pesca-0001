<script setup lang="ts">
// Rodapé escuro: a marca (num cartão claro) e o texto, as redes, até 2 colunas de links,
// o atendimento (dos Contatos do site), as formas de pagamento, a linha final com as
// preferências de cookies e o botão flutuante do WhatsApp.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const store = useRhStore()
const company = useRhCompany()
const { global, editing } = useRhSite()
const header = computed(() => global('header')?.props ?? {})
const name = computed(() => company.text(header.value.logo) || store.value?.name || '')
const logo = computed(() => header.value.logoImage || store.value?.logoUrl || '')
const v = computed(() => company.values.value)
const insta = company.instagramUrl
const cols = computed(() => [
  { title: p.value.col1Title, links: templateLines(p.value.col1Links), key: 'col1' },
  { title: p.value.col2Title, links: templateLines(p.value.col2Links), key: 'col2' }
])
const pays = computed(() => (p.value.payments ?? '').split(',').map((s: string) => s.trim()).filter(Boolean))
</script>

<template>
  <footer class="b-footer">
    <div class="b-wrap b-footer__cols">
      <div>
        <NuxtLink to="/" class="b-footer__logo" :aria-label="name"><BrandLogo :name="name" :logo="logo" /></NuxtLink>
        <RhText tag="p" class="b-footer__about b-pre" path="about" :value="p.about" ph="Sobre a loja" ml />
        <div class="b-social">
          <a v-if="insta" :href="insta" target="_blank" rel="noopener" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg></a>
          <a v-if="p.facebook" :href="p.facebook" target="_blank" rel="noopener" aria-label="Facebook"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8Z" /></svg></a>
          <a v-if="p.youtube" :href="p.youtube" target="_blank" rel="noopener" aria-label="YouTube"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.3-1.2.4-2.5.4-3.8s-.1-2.6-.4-3.8ZM10 15V9l5.2 3L10 15Z" /></svg></a>
        </div>
      </div>
      <nav v-for="c in cols" :key="c.key" :aria-label="c.title || 'Links'">
        <RhText tag="h4" :path="`${c.key}Title`" :value="c.title" ph="Título da coluna" />
        <ul v-if="!editing">
          <li v-for="l in c.links" :key="l.label"><TButton :link="l.link || '/loja'">{{ company.text(l.label) }}</TButton></li>
        </ul>
        <RhText v-else tag="p" class="b-pre" :path="`${c.key}Links`" :value="p[`${c.key}Links`]" ph="Um link por linha: Texto | /endereco" ml />
      </nav>
      <div>
        <RhText tag="h4" path="contactTitle" :value="p.contactTitle" ph="Atendimento" />
        <ul>
          <li v-if="v.whatsapp">WhatsApp<br><RhWhatsappButton source="rodape"><b>{{ v.whatsapp }}</b></RhWhatsappButton></li>
          <li v-if="v.telefone && v.telefone !== v.whatsapp">{{ v.telefone }}</li>
          <li v-if="v.email"><a :href="`mailto:${v.email}`">{{ v.email }}</a></li>
          <li v-if="v.endereco">{{ v.endereco }}</li>
          <li v-if="p.hours || editing"><RhText path="hours" :value="p.hours" ph="Horário (opcional)" /></li>
        </ul>
        <template v-if="pays.length || editing">
          <RhText tag="h4" class="b-footer__pay-title" path="paymentsTitle" :value="p.paymentsTitle" ph="Pagamento" />
          <div v-if="pays.length" class="b-pay"><span v-for="x in pays" :key="x">{{ x }}</span></div>
        </template>
      </div>
    </div>
    <div class="b-wrap b-legal">
      <span>{{ name }}<template v-if="p.note"> · {{ company.text(p.note) }}</template> · © {{ new Date().getFullYear() }} Todos os direitos reservados</span>
      <RhCookiePreferences />
    </div>
    <RhWhatsappButton v-if="p.floating !== 'nao' && v.whatsapp && !editing" class="b-wa" source="flutuante" :message="company.text(p.floatingMessage)" :aria-label="p.floatingLabel || 'Fale no WhatsApp'">
      <WhatsIcon />
    </RhWhatsappButton>
  </footer>
</template>
