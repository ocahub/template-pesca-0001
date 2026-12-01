<script setup lang="ts">
// Categorias em mosaico: blocos coloridos (alguns grandes) com título, linha de apoio e a
// foto de um produto (ou uma imagem própria) no canto.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
const { items, el } = useShopProducts()
// A foto do canto: a imagem própria, a do produto escolhido ou, sem nenhuma, a de um produto
// da loja (um diferente por bloco), para o mosaico não sair vazio num site novo.
function photo(t: Record<string, string>, i: number) {
  if (t.image) return t.image
  const s = shopSlug(t.product ?? '')
  const found = s ? items.value.find(x => x.slug === s) : items.value.filter(x => shopImage(x))[i]
  return found ? shopImage(found) : ''
}
</script>

<template>
  <section :id="p.anchor || undefined" ref="el" class="b-sec">
    <div class="b-wrap">
      <SectionHead :p="p" />
      <div class="b-mosaic">
        <TButton v-for="(t, i) in p.items" :key="i" class="b-tile" :class="[`b-tile--${t.color || 'azul'}`, { 'b-tile--big': t.size === 'grande' }]" :link="t.link || '/loja'">
          <b class="b-display">{{ company.text(t.title) }}</b>
          <span>{{ company.text(t.subtitle) }} →</span>
          <img v-if="photo(t, i)" :src="photo(t, i)" alt="" loading="lazy">
        </TButton>
      </div>
    </div>
  </section>
</template>
