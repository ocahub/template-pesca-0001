<script setup lang="ts">
// Produtos em carrossel (rola para o lado) ou em grade, com as setas no canto.
const props = withDefaults(defineProps<{ picks: ShopPick[], flag?: string, layout?: string, loading?: boolean }>(), { flag: '', layout: 'carrossel', loading: false })
const { editing } = useRhSite()
const track = ref<HTMLElement | null>(null)
const scroll = (dir: number) => track.value?.scrollBy({ left: dir * track.value.clientWidth * 0.8, behavior: 'smooth' })
const grid = computed(() => props.layout === 'grade')
</script>

<template>
  <div class="b-rail">
    <div v-if="!grid && picks.length > 4" class="b-rail__nav">
      <button type="button" class="b-round" aria-label="Anteriores" @click="scroll(-1)">←</button>
      <button type="button" class="b-round" aria-label="Próximos" @click="scroll(1)">→</button>
    </div>
    <div v-if="loading && !picks.length" :class="grid ? 'b-grid' : 'b-track'">
      <div v-for="i in 5" :key="i" class="b-card b-card--skeleton" aria-hidden="true" />
    </div>
    <div v-else-if="picks.length" ref="track" :class="grid ? 'b-grid' : 'b-track'">
      <ProductCard v-for="x in picks" :key="x.product.id" :pick="x" :flag="flag" />
    </div>
    <p v-else-if="editing" class="b-empty">Nenhum produto à venda na loja ainda. No site, esta vitrine não aparece.</p>
  </div>
</template>
