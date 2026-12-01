<script setup lang="ts">
// Cartão de produto: foto, selos (desconto e o da vitrine), nome, preço "de/por" e Comprar.
const props = defineProps<{ pick: ShopPick, flag?: string }>()
const fmt = useRhFormat()
const links = useRhLinks()
const { buy, busy } = useShopBuy()
const p = computed(() => props.pick.product)
const range = computed(() => p.value.priceTo > p.value.priceFrom)
</script>

<template>
  <article class="b-card">
    <NuxtLink class="b-card__pic" :to="links.product(p.slug)" :aria-label="p.name">
      <span class="b-flags">
        <span v-if="pick.off" class="b-flag b-flag--off">-{{ pick.off }}%</span>
        <span v-if="flag" class="b-flag">{{ flag }}</span>
      </span>
      <img v-if="shopImage(p)" :src="shopImage(p)" :alt="p.image?.alt || p.name" loading="lazy" width="400" height="400">
    </NuxtLink>
    <div class="b-card__body">
      <h3 class="b-card__name"><NuxtLink :to="links.product(p.slug)">{{ p.name }}</NuxtLink></h3>
      <p class="b-card__price">
        <s v-if="pick.oldPrice">{{ fmt.price(pick.oldPrice, p.currency) }}</s>
        <small v-if="range">a partir de</small>
        <b>{{ fmt.price(p.priceFrom, p.currency) }}</b>
      </p>
      <button type="button" class="b-card__buy" :disabled="busy === p.id" :aria-busy="busy === p.id" @click="buy(p)">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6" /></svg>
        {{ busy === p.id ? 'Adicionando…' : range ? 'Escolher' : 'Comprar' }}
      </button>
    </div>
  </article>
</template>
