<script setup lang="ts">
// Produto em destaque: as fotos do produto (com miniaturas), o selo, chamada, título, texto,
// vantagens com ✓, o preço "de/por" atual e Comprar. O produto vem da loja (preço sempre atual).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const fmt = useRhFormat()
const links = useRhLinks()
const api = useRhPublic()
const { items } = useShopProducts()
const { buy, busy } = useShopBuy()
// O produto escolhido; vazio (ou fora da loja), o primeiro da loja.
const slug = computed(() => shopSlug(p.value.product ?? '') || items.value[0]?.slug || '')
const live = useRhLive(() => `sales:product:${slug.value}`, () => (slug.value ? api.get<ShopProduct & { images: { alt: string, full: { url: string } | null, thumb: { url: string } | null }[] }>('sales', `/products/${encodeURIComponent(slug.value)}`) : Promise.resolve(null)))
const product = computed(() => live.data.value)
const photos = computed(() => (product.value?.images ?? []).map(i => i.full?.url ?? i.thumb?.url ?? '').filter(Boolean).slice(0, 5))
const shown = ref(0)
watch(slug, () => { shown.value = 0 })
const old = computed(() => {
  const v = shopMoney(p.value.oldPrice)
  return product.value && v && v > product.value.priceFrom ? v : null
})
const shelf = computed<ShopProduct | null>(() => (product.value ? { ...product.value, image: product.value.images?.[0] ?? null } : null))
</script>

<template>
  <section v-if="product || editing" :id="p.anchor || undefined" :ref="live.el" class="b-sec b-spot">
    <div class="b-wrap b-spot__row">
      <div>
        <div class="b-spot__stage">
          <img v-if="photos[shown]" :src="photos[shown]" :alt="product?.name || ''" loading="lazy">
          <p v-else-if="editing" class="b-empty">Escolha o produto no painel (o endereço dele, ex.: /produto/kit-pesca).</p>
          <div v-if="p.seal || editing" class="b-spot__seal b-display"><RhText path="seal" :value="p.seal" ph="Selo" ml /></div>
        </div>
        <div v-if="photos.length > 1" class="b-spot__thumbs">
          <button v-for="(src, i) in photos" :key="i" type="button" :class="{ 'b-on': i === shown }" :aria-label="`Foto ${i + 1}`" @click="shown = i"><img :src="src" alt="" loading="lazy"></button>
        </div>
      </div>
      <div class="b-spot__copy">
        <RhText v-if="p.eyebrow || editing" tag="p" class="b-kicker" path="eyebrow" :value="p.eyebrow" ph="Chamada" />
        <TTitle v-if="p.title || editing" class="b-spot__title b-display" path="title" :value="p.title" />
        <h2 v-else class="b-spot__title b-display">{{ product?.name }}</h2>
        <RhText v-if="p.text || editing" tag="p" class="b-spot__text b-pre" path="text" :value="p.text" ph="Texto" ml />
        <ul v-if="p.bullets?.length" class="b-spot__list">
          <li v-for="(b, i) in p.bullets" :key="i"><i aria-hidden="true">✓</i><RhText :path="`bullets.${i}.label`" :value="b.label" ph="Vantagem" /></li>
        </ul>
        <div v-if="product" class="b-spot__price">
          <s v-if="old">{{ fmt.price(old, product.currency) }}</s>
          <b class="b-display">{{ fmt.price(product.priceFrom, product.currency) }}</b>
        </div>
        <div class="b-actions">
          <button v-if="shelf" type="button" class="b-btn b-btn--accent" :disabled="busy === shelf.id" @click="buy(shelf)">{{ busy === shelf.id ? 'Adicionando…' : (p.button || 'Comprar') }}</button>
          <NuxtLink v-if="product" class="b-btn b-btn--ghost" :to="links.product(product.slug)"><RhText path="button2" :value="p.button2" ph="Ver detalhes" /></NuxtLink>
        </div>
        <p v-if="editing" class="b-hint">Botão principal: <RhText path="button" :value="p.button" ph="Comprar" /></p>
      </div>
    </div>
  </section>
</template>
