<script setup lang="ts">
// Dois banners lado a lado (o primeiro mais largo): foto, chamada, título, texto e botão.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section class="b-sec b-sec--tight">
    <div class="b-wrap b-duo" :class="{ 'b-duo--one': (p.items?.length ?? 0) < 2 }">
      <TButton v-for="(b, i) in p.items" :key="i" class="b-bn" :class="`b-bn--${b.style || 'escuro'}`" :link="b.link || '/loja'">
        <img v-if="b.image" :src="b.image" :alt="b.imageAlt || ''" loading="lazy" :style="{ objectPosition: b.focus || 'center' }">
        <span class="b-bn__copy">
          <RhText v-if="b.eyebrow || editing" tag="span" class="b-kicker" :path="`items.${i}.eyebrow`" :value="b.eyebrow" ph="Chamada" />
          <TTitle tag="h3" class="b-bn__title b-display" :path="`items.${i}.title`" :value="b.title" />
          <RhText v-if="b.text || editing" tag="span" class="b-bn__text" :path="`items.${i}.text`" :value="b.text" ph="Texto" ml />
          <span v-if="b.button || editing" class="b-btn" :class="b.style === 'marca' ? 'b-btn--white' : 'b-btn--accent'"><RhText :path="`items.${i}.button`" :value="b.button" ph="Botão" /> →</span>
        </span>
      </TButton>
    </div>
  </section>
</template>
