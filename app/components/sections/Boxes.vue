<script setup lang="ts">
// Duas caixas lado a lado: a clara com etiquetas (cidades, pontos de venda, marcas) e a da
// cor da marca com o convite (WhatsApp, revenda, cupom), ambas com botão.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
const { editing } = useRhSite()
const chips = computed(() => templateLines(company.text(p.value.chips)).map(c => c.label))
</script>

<template>
  <section :id="p.anchor || undefined" class="b-sec b-sec--tight">
    <div class="b-wrap b-boxes">
      <div class="b-box b-box--light">
        <RhText v-if="p.leftEyebrow || editing" tag="p" class="b-kicker" path="leftEyebrow" :value="p.leftEyebrow" ph="Chamada" />
        <TTitle tag="h3" class="b-box__title b-display" path="leftTitle" :value="p.leftTitle" />
        <RhText v-if="p.leftText || editing" tag="p" class="b-box__text b-pre" path="leftText" :value="p.leftText" ph="Texto" ml />
        <div v-if="chips.length" class="b-chips"><span v-for="c in chips" :key="c">{{ c }}</span></div>
        <RhText v-if="editing" tag="p" class="b-hint b-pre" path="chips" :value="p.chips" ph="Etiquetas, uma por linha" ml />
        <TButton v-if="p.leftButton || editing" class="b-btn b-btn--brand" :link="p.leftLink" source="caixa"><RhText path="leftButton" :value="p.leftButton" ph="Botão" /> →</TButton>
      </div>
      <div class="b-box b-box--brand">
        <span class="b-box__word b-display" aria-hidden="true">{{ p.watermark }}</span>
        <RhText v-if="p.rightEyebrow || editing" tag="p" class="b-kicker" path="rightEyebrow" :value="p.rightEyebrow" ph="Chamada" />
        <TTitle tag="h3" class="b-box__title b-display" path="rightTitle" :value="p.rightTitle" />
        <RhText v-if="p.rightText || editing" tag="p" class="b-box__text b-pre" path="rightText" :value="p.rightText" ph="Texto" ml />
        <TButton v-if="p.rightButton || editing" class="b-btn b-btn--accent" :link="p.rightLink" :message="company.text(p.rightMessage)" source="caixa"><RhText path="rightButton" :value="p.rightButton" ph="Botão" /></TButton>
      </div>
    </div>
  </section>
</template>
