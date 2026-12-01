<script setup lang="ts">
// Cartões altos com foto (tipos de pescaria, linhas, coleções): título grande e linha de apoio.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
</script>

<template>
  <section :id="p.anchor || undefined" class="b-sec">
    <div class="b-wrap">
      <SectionHead :p="p" />
      <div class="b-types" :style="{ '--cols': Math.min(p.items?.length || 1, 5) }">
        <TButton v-for="(t, i) in p.items" :key="i" class="b-type" :link="t.link || '/loja'">
          <img v-if="t.image" :src="t.image" :alt="t.imageAlt || ''" loading="lazy">
          <span class="b-type__t">
            <b class="b-display">{{ company.text(t.title) }}</b>
            <span>{{ company.text(t.subtitle) }} <i aria-hidden="true">→</i></span>
          </span>
        </TButton>
      </div>
    </div>
  </section>
</template>
