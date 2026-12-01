<script setup lang="ts">
// Ofertas: faixa colorida com a contagem regressiva até o fim da promoção e o carrossel dos
// produtos escolhidos (com o preço antigo, o "de", para mostrar o desconto).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const { items, el, loading } = useShopProducts()
const picks = computed(() => shopPicks(items.value, p.value.products, p.value.count))

/** Fim da promoção: "domingo" (o próximo, 23:59), "mes" (último dia) ou uma data (AAAA-MM-DD). */
function endOf(rule: string): Date | null {
  const now = new Date()
  if (rule === 'domingo') { const d = new Date(now); d.setDate(d.getDate() + ((7 - d.getDay()) % 7)); d.setHours(23, 59, 59, 0); return d }
  if (rule === 'mes') return new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59)
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(p.value.endDate ?? '')
  return rule === 'data' && m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 23, 59, 59) : null
}
const left = ref<{ d: number, h: string, m: string, s: string } | null>(null)
let tick: ReturnType<typeof setInterval> | undefined
function update() {
  const end = endOf(p.value.ends)
  const s = end ? Math.max(0, Math.floor((end.getTime() - Date.now()) / 1000)) : -1
  const two = (n: number) => String(n).padStart(2, '0')
  left.value = s < 0 ? null : { d: Math.floor(s / 86400), h: two(Math.floor((s % 86400) / 3600)), m: two(Math.floor((s % 3600) / 60)), s: two(s % 60) }
}
onMounted(() => { update(); tick = setInterval(update, 1000) })
onBeforeUnmount(() => clearInterval(tick))
</script>

<template>
  <section v-if="picks.length || loading || editing" :id="p.anchor || undefined" ref="el" class="b-sec b-deals" :class="`b-deals--${p.tone || 'destaque'}`">
    <span class="b-deals__word b-display" aria-hidden="true">{{ p.watermark }}</span>
    <div class="b-wrap">
      <SectionHead :p="p">
        <div v-if="left" class="b-timer" aria-label="Tempo restante da promoção">
          <div><b>{{ left.d }}</b><small>dias</small></div><span>:</span>
          <div><b>{{ left.h }}</b><small>horas</small></div><span>:</span>
          <div><b>{{ left.m }}</b><small>min</small></div><span>:</span>
          <div><b>{{ left.s }}</b><small>seg</small></div>
        </div>
      </SectionHead>
      <ProductRail :picks="picks" :loading="loading" :layout="p.layout" />
    </div>
  </section>
</template>
