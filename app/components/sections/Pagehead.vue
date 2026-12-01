<script setup lang="ts">
// Topo das páginas internas (categorias, sobre, contato): faixa com foto de fundo opcional,
// chamada, título e texto.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section class="b-pagehead" :class="{ 'b-pagehead--photo': p.image }">
    <img v-if="p.image" :src="p.image" alt="" fetchpriority="high" :style="{ objectPosition: p.focus || 'center' }">
    <div class="b-wrap">
      <nav class="b-crumbs" aria-label="Você está em"><NuxtLink to="/">Início</NuxtLink> › <span>{{ (p.title || '').replace(/\*/g, '') }}</span></nav>
      <RhText v-if="p.eyebrow || editing" tag="p" class="b-kicker" path="eyebrow" :value="p.eyebrow" ph="Chamada" />
      <TTitle tag="h1" class="b-pagehead__title b-display" path="title" :value="p.title" />
      <RhText v-if="p.text || editing" tag="p" class="b-pagehead__text b-pre" path="text" :value="p.text" ph="Texto (opcional)" ml />
    </div>
  </section>
</template>
