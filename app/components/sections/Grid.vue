<script setup lang="ts">
// Grade de produtos para as páginas de categoria (Jigs, Chicotes...) e de promoção:
// os escolhidos, na ordem da lista; o botão leva a todos os produtos.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
const { editing } = useRhSite()
const { items, el, loading } = useShopProducts()
const picks = computed(() => shopPicks(items.value, p.value.products, p.value.count || 48))
</script>

<template>
  <section :id="p.anchor || undefined" ref="el" class="b-sec">
    <div class="b-wrap">
      <SectionHead v-if="p.title || editing" :p="p" />
      <ProductRail :picks="picks" :loading="loading" :flag="company.text(p.flag)" layout="grade" />
      <div v-if="p.button || editing" class="b-center b-more-row"><NuxtLink to="/loja" class="b-btn b-btn--line"><RhText path="button" :value="p.button" ph="Botão para todos os produtos" /></NuxtLink></div>
    </div>
  </section>
</template>
