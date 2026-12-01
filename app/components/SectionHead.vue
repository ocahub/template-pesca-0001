<script setup lang="ts">
// Chamada pequena, título com *destaque* e, à direita, o link "ver mais" (opcional).
defineProps<{ p: Record<string, any>, tag?: string }>()
const { editing } = useRhSite()
</script>

<template>
  <div class="b-head">
    <div>
      <RhText v-if="p.eyebrow || editing" tag="p" class="b-kicker" path="eyebrow" :value="p.eyebrow" ph="Chamada" />
      <TTitle :tag="tag || 'h2'" class="b-h2 b-display" path="title" :value="p.title" />
      <RhText v-if="p.subtitle || (editing && 'subtitle' in p)" tag="p" class="b-lead b-pre" path="subtitle" :value="p.subtitle" ph="Texto (opcional)" ml />
    </div>
    <slot>
      <TButton v-if="p.more && (p.moreLink || editing)" class="b-more" :link="p.moreLink"><RhText path="more" :value="p.more" ph="Ver mais" /> →</TButton>
      <span v-else-if="editing && 'more' in p" class="b-more"><RhText path="more" :value="p.more" ph="Link ver mais (opcional)" /></span>
    </slot>
  </div>
</template>
