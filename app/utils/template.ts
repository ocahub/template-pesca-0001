import manifest from '~~/template.json'

/**
 * O template.json (00047): seções, campos, aparências e o conteúdo padrão.
 * O painel lê o mesmo arquivo (pelo cloud-management) para montar o editor.
 */
export const TEMPLATE = manifest

type Props = Record<string, any>
type SectionRef = string | { type: string, props?: Props }

const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v))

/** "hero" ou { type, props }: o padrão da seção com o que a página muda. */
export function templateSection(ref: SectionRef, id: string) {
  const type = typeof ref === 'string' ? ref : ref.type
  const base = (manifest.sectionDefaults as Record<string, Props>)[type] ?? {}
  return { id, type, props: { ...clone(base), ...(typeof ref === 'string' ? {} : clone(ref.props ?? {})) } }
}

/** O conteúdo padrão do template, para quando nada foi publicado ainda. */
export function templateDefaultContent() {
  return {
    template: { id: manifest.id, version: manifest.version },
    theme: { ...manifest.defaults.theme },
    globals: {
      header: templateSection('header', 'header'),
      footer: templateSection('footer', 'footer')
    },
    pages: manifest.defaults.pages.map((p, i) => ({
      id: i === 0 ? 'p-home' : `p-${i}`,
      title: p.title, slug: p.slug, menu: p.menu, seoTitle: p.seoTitle, seoDescription: p.seoDescription,
      sections: (p.sections as SectionRef[]).map((s, j) => templateSection(s, `s-${i}-${j}`))
    }))
  }
}

/** A paleta escolhida no painel (a primeira, se nenhuma). */
export function templatePalette(theme: Record<string, string> | undefined) {
  return manifest.theme.palettes.find(p => p.id === theme?.palette) ?? manifest.theme.palettes[0]!
}

/** Cores e fontes escolhidas no painel, como variáveis CSS (canais RGB, para as transparências). */
export function templateThemeVars(theme: Record<string, string> | undefined) {
  const p = templatePalette(theme)
  const fonts = manifest.theme.fonts.find(f => f.id === theme?.fonts) ?? manifest.theme.fonts[0]!
  const rgb = (hex: string) => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(' ')
  return {
    '--b-brand': rgb(p.primary),
    '--b-brand-2': rgb(p.primaryLight),
    '--b-deep': rgb(p.primaryDark),
    '--b-navy': rgb(p.dark),
    '--b-accent': rgb(p.accent),
    '--b-accent-2': rgb(p.accentLight),
    '--b-hi': rgb(p.highlight),
    '--b-ice': rgb(p.soft),
    '--b-sand': rgb(p.bg2),
    '--b-ink': rgb(p.ink),
    '--b-ink-2': rgb(p.ink2),
    '--b-display': fonts.display,
    '--b-body': fonts.body
  }
}

/** Link de um botão: vazio = WhatsApp da loja; http = outro site; o resto, página do site. */
export function templateLink(link?: string | null): { kind: 'whatsapp' | 'external' | 'page', to: string } {
  const l = (link ?? '').trim()
  if (!l) return { kind: 'whatsapp', to: '' }
  if (/^https?:\/\//i.test(l) || l.startsWith('mailto:') || l.startsWith('tel:')) return { kind: 'external', to: l }
  return { kind: 'page', to: l.startsWith('/') ? l : `/${l}` }
}

/** Uma linha por item, "Texto | link" (o link é opcional). */
export function templateLines(text?: string | null): { label: string, link: string }[] {
  return (text ?? '').split('\n').map(l => l.trim()).filter(Boolean).map((l) => {
    const [label, link] = l.split('|').map(s => s.trim())
    return { label: label ?? '', link: link ?? '' }
  })
}
