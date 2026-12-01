<script setup lang="ts">
// Banner largo: foto de fundo com a cor da marca por cima, chamada, título, texto, dois
// botões e até 4 números em cartões de vidro.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="b-band">
    <img v-if="p.image" :src="p.image" :alt="p.imageAlt || ''" loading="lazy" :style="{ objectPosition: p.focus || 'center' }">
    <div class="b-wrap b-band__row" :class="{ 'b-band__row--solo': !p.stats?.length }">
      <div>
        <RhText v-if="p.eyebrow || editing" tag="p" class="b-kicker" path="eyebrow" :value="p.eyebrow" ph="Chamada" />
        <TTitle class="b-band__title b-display" path="title" :value="p.title" />
        <RhText v-if="p.text || editing" tag="p" class="b-band__text b-pre" path="text" :value="p.text" ph="Texto" ml />
        <div v-if="p.button || p.button2 || editing" class="b-actions">
          <TButton v-if="p.button || editing" class="b-btn b-btn--accent" :link="p.link" source="faixa"><RhText path="button" :value="p.button" ph="Botão" /></TButton>
          <TButton v-if="p.button2 || editing" class="b-btn b-btn--ghost" :link="p.link2" source="faixa"><RhText path="button2" :value="p.button2" ph="Botão secundário" /></TButton>
        </div>
      </div>
      <div v-if="p.stats?.length" class="b-stats">
        <div v-for="(s, i) in p.stats" :key="i" class="b-stat">
          <RhText tag="b" class="b-display" :path="`stats.${i}.value`" :value="s.value" ph="0" />
          <RhText tag="span" :path="`stats.${i}.label`" :value="s.label" ph="Detalhe" />
        </div>
      </div>
    </div>
  </section>
</template>
