<script setup lang="ts">
// Vitrine com abas: cada aba é uma lista de produtos escolhidos (Mais vendidos, Lançamentos...),
// em grade. O selo da aba (opcional) vai em cada cartão.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
const { items, el, loading } = useShopProducts()
const tabs = computed(() => (p.value.tabs ?? []) as { label: string, flag?: string, products?: string }[])
const cur = ref(0)
const tab = computed(() => tabs.value[cur.value] ?? tabs.value[0])
const picks = computed(() => shopPicks(items.value, tab.value?.products, p.value.count))
</script>

<template>
  <section :id="p.anchor || undefined" ref="el" class="b-sec">
    <div class="b-wrap">
      <SectionHead :p="p">
        <div v-if="tabs.length > 1" class="b-tabs" role="tablist">
          <button v-for="(t, i) in tabs" :key="i" type="button" role="tab" :aria-selected="i === cur" :class="{ 'b-on': i === cur }" @click="cur = i">{{ company.text(t.label) }}</button>
        </div>
      </SectionHead>
      <ProductRail :key="cur" class="b-fade" :picks="picks" :loading="loading" :flag="company.text(tab?.flag)" layout="grade" />
    </div>
  </section>
</template>
