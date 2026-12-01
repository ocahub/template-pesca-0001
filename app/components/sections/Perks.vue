<script setup lang="ts">
// Faixa de benefícios: até 5 itens com ícone, título e texto curto, logo abaixo do banner.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <div class="b-perks">
    <div class="b-wrap b-perks__row" :style="{ '--cols': Math.min(p.items?.length || 1, 5) }">
      <div v-for="(it, i) in p.items" :key="i" class="b-perk">
        <span class="b-perk__ic"><TIcon :name="it.icon" /></span>
        <div>
          <RhText tag="b" class="b-display" :path="`items.${i}.title`" :value="it.title" ph="Título" />
          <RhText tag="span" :path="`items.${i}.text`" :value="it.text" ph="Texto" />
        </div>
      </div>
    </div>
  </div>
</template>
