<script setup lang="ts">
// Banner principal: até 5 slides (foto de fundo, etiqueta, título com *destaque*, texto e
// dois botões) que trocam sozinhos; o selo redondo opcional fica por cima de todos.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
const slides = computed(() => (p.value.slides ?? []) as Record<string, string>[])
const cur = ref(0)
const seconds = computed(() => Math.max(3, Number(p.value.seconds) || 6))
let timer: ReturnType<typeof setTimeout> | undefined
function go(i: number) {
  const n = slides.value.length || 1
  cur.value = (i + n) % n
  clearTimeout(timer)
  if (!editing.value && n > 1) timer = setTimeout(() => go(cur.value + 1), seconds.value * 1000)
}
onMounted(() => go(0))
onBeforeUnmount(() => clearTimeout(timer))
const badge = computed(() => p.value.badgeValue || editing.value)
</script>

<template>
  <section class="b-hero" aria-roledescription="carrossel" :aria-label="company.text(slides[0]?.tag) || 'Destaques'">
    <div v-for="(s, i) in slides" :key="i" class="b-slide" :class="{ 'b-on': i === cur }" :aria-hidden="i !== cur">
      <img v-if="s.image" :src="s.image" :alt="s.imageAlt || ''" :fetchpriority="i === 0 ? 'high' : undefined" :loading="i === 0 ? undefined : 'lazy'">
      <div class="b-wrap">
        <div class="b-slide__copy">
          <p v-if="s.tag || editing" class="b-tag"><RhText :path="`slides.${i}.tag`" :value="s.tag" ph="Etiqueta" /></p>
          <TTitle :tag="i === 0 ? 'h1' : 'h2'" class="b-slide__title b-display" :path="`slides.${i}.title`" :value="s.title" />
          <RhText v-if="s.text || editing" tag="p" class="b-slide__text b-pre" :path="`slides.${i}.text`" :value="s.text" ph="Texto" ml />
          <div v-if="s.button || s.button2 || editing" class="b-actions">
            <TButton v-if="s.button || editing" class="b-btn b-btn--accent" :link="s.link" source="banner"><RhText :path="`slides.${i}.button`" :value="s.button" ph="Botão" /> →</TButton>
            <TButton v-if="s.button2 || editing" class="b-btn b-btn--ghost" :link="s.link2" source="banner"><RhText :path="`slides.${i}.button2`" :value="s.button2" ph="Botão secundário" /></TButton>
          </div>
        </div>
      </div>
    </div>
    <div v-if="badge" class="b-hero__badge" aria-hidden="true">
      <div>
        <RhText tag="small" path="badgeTop" :value="p.badgeTop" ph="em cima" />
        <RhText tag="div" class="b-display" path="badgeValue" :value="p.badgeValue" ph="10%" />
        <RhText tag="small" path="badgeBottom" :value="p.badgeBottom" ph="embaixo" />
      </div>
    </div>
    <div v-if="slides.length > 1" class="b-hero__dots">
      <div class="b-wrap">
        <button v-for="(s, i) in slides" :key="i" type="button" :class="{ 'b-on': i === cur }" :style="{ '--b-sec': `${seconds}s` }" :aria-label="`Banner ${i + 1}`" @click="go(i)" />
      </div>
    </div>
    <div v-if="slides.length > 1" class="b-hero__arrows">
      <button type="button" class="b-round b-round--glass" aria-label="Banner anterior" @click="go(cur - 1)">←</button>
      <button type="button" class="b-round b-round--glass" aria-label="Próximo banner" @click="go(cur + 1)">→</button>
    </div>
  </section>
</template>
