<script setup lang="ts">
// Texto corrido numa coluna de leitura (sobre, trocas e devoluções, políticas).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="b-sec" :class="{ 'b-bg-sand': p.tone === 'areia' }">
    <div class="b-wrap b-narrow">
      <TTitle v-if="p.title || editing" class="b-h2 b-display" path="title" :value="p.title" />
      <RhText tag="div" class="b-text b-pre" path="body" :value="p.body" ph="Texto" ml />
    </div>
  </section>
</template>
