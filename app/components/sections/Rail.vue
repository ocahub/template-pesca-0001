<script setup lang="ts">
// Carrossel de produtos escolhidos (novidades, linha, coleção), com um selo opcional.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
const { editing } = useRhSite()
const { items, el, loading } = useShopProducts()
const picks = computed(() => shopPicks(items.value, p.value.products, p.value.count))
</script>

<template>
  <section v-if="picks.length || loading || editing" :id="p.anchor || undefined" ref="el" class="b-sec" :class="{ 'b-bg-sand': p.tone === 'areia' }">
    <div class="b-wrap">
      <SectionHead :p="p" />
      <ProductRail :picks="picks" :loading="loading" :flag="company.text(p.flag)" :layout="p.layout" />
    </div>
  </section>
</template>
