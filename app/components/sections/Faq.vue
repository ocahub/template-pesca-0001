<script setup lang="ts">
// Perguntas frequentes (abre e fecha), com o convite para o WhatsApp ao lado.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="b-sec" :class="{ 'b-bg-sand': p.tone === 'areia' }">
    <div class="b-wrap b-faq">
      <div>
        <RhText v-if="p.eyebrow || editing" tag="p" class="b-kicker" path="eyebrow" :value="p.eyebrow" ph="Chamada" />
        <TTitle class="b-h2 b-display" path="title" :value="p.title" />
        <RhText v-if="p.text || editing" tag="p" class="b-lead b-pre" path="text" :value="p.text" ph="Texto" ml />
        <RhWhatsappButton v-if="company.values.value.whatsapp && p.whatsapp" class="b-btn b-btn--brand b-faq__wa" source="perguntas"><WhatsIcon class="b-ic18" />{{ company.text(p.whatsapp) }}</RhWhatsappButton>
      </div>
      <div class="b-faq__list">
        <details v-for="(it, i) in p.items" :key="i" :open="editing || i === 0">
          <summary><RhText :path="`items.${i}.q`" :value="it.q" ph="Pergunta" /></summary>
          <RhText tag="p" class="b-pre" :path="`items.${i}.a`" :value="it.a" ph="Resposta" ml />
        </details>
      </div>
    </div>
  </section>
</template>
