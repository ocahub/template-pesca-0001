/** O que os cartões do site usam do produto da vitrine (o kit não exporta os tipos do runtime). */
export interface ShopProduct {
  id: string
  slug: string
  name: string
  priceFrom: number
  priceTo: number
  currency: string
  image: { alt?: string, thumb: { url: string } | null, full: { url: string } | null } | null
}

/** Um produto escolhido numa vitrine: o da loja, com o "de" (preço antigo) do painel. */
export interface ShopPick {
  product: ShopProduct
  oldPrice: number | null
  off: number
}

/**
 * Os produtos da loja para as seções (00048): o retrato do build no HTML e os
 * atuais, direto da API pública, quando a seção aparece na tela. Uma leitura
 * para a página toda (até 100 produtos, por nome).
 */
export function useShopProducts() {
  const api = useRhPublic()
  const live = useRhLive('sales:products:1:100', () => api.get<{ items: ShopProduct[] }>('sales', '/products', { page: 1, size: 100 }))
  const items = computed(() => live.data.value?.items ?? [])
  return { ...live, items }
}

/** "/produto/chicote-de-praia", "chicote-de-praia" ou o endereço completo: só o final. */
export function shopSlug(raw: string): string {
  return raw.trim().replace(/[?#].*$/, '').replace(/\/+$/, '').split('/').pop() ?? ''
}

/** "29,90" ou "R$ 29,90" em número; vazio ou inválido, nulo. */
export function shopMoney(raw: unknown): number | null {
  if (typeof raw === 'number') return raw > 0 ? raw : null
  const t = String(raw ?? '').replace(/[^\d,.]/g, '')
  if (!t) return null
  const n = Number(t.includes(',') ? t.replace(/\./g, '').replace(',', '.') : t)
  return Number.isFinite(n) && n > 0 ? n : null
}

function pick(product: ShopProduct, oldPrice: number | null): ShopPick {
  const valid = oldPrice && oldPrice > product.priceFrom ? oldPrice : null
  return { product, oldPrice: valid, off: valid ? Math.round((1 - product.priceFrom / valid) * 100) : 0 }
}

/**
 * Os produtos de uma vitrine: um por linha ("endereço" ou "endereço | preço antigo").
 * Sem nenhum (ou nenhum encontrado na loja), os primeiros da loja: a seção nunca fica vazia
 * num site novo. Produto que saiu da loja some sozinho.
 */
export function shopPicks(items: ShopProduct[], lines: string | null | undefined, count?: unknown): ShopPick[] {
  const max = Math.min(48, Math.max(1, Number(count) || 10))
  const bySlug = new Map(items.map(p => [p.slug, p]))
  const chosen: ShopPick[] = []
  for (const line of (lines ?? '').split('\n')) {
    const [address, old] = line.split('|')
    const product = bySlug.get(shopSlug(address ?? ''))
    if (product && !chosen.some(c => c.product.id === product.id)) chosen.push(pick(product, shopMoney(old)))
  }
  return (chosen.length ? chosen : items.map(p => pick(p, null))).slice(0, max)
}

export function shopImage(p: ShopProduct, big = false): string {
  return (big ? p.image?.full?.url ?? p.image?.thumb?.url : p.image?.thumb?.url ?? p.image?.full?.url) ?? ''
}

/** O aviso de "adicionado ao carrinho" (um para o site todo). */
export function useShopToast() {
  return useState<{ name: string, image: string, at: number } | null>('shop-toast', () => null)
}

/**
 * Comprar direto do cartão: produto com uma opção só entra no carrinho na hora;
 * com várias (cor, tamanho), abre a página do produto para escolher.
 */
export function useShopBuy() {
  const api = useRhPublic()
  const cart = useRhCart()
  const links = useRhLinks()
  const toast = useShopToast()
  const busy = ref<string | null>(null)

  async function buy(p: ShopProduct) {
    if (busy.value) return
    busy.value = p.id
    try {
      const full = await api.get<{ id: string, slug: string, name: string, skus: { id: string, available: boolean }[] }>('sales', `/products/${encodeURIComponent(p.slug)}`)
      const open = full.skus.filter(s => s.available)
      if (full.skus.length !== 1 || open.length !== 1) return navigateTo(links.product(p.slug))
      await cart.add({ productId: full.id, slug: full.slug, name: full.name, sku: open[0]!, quantity: 1 })
      toast.value = { name: full.name, image: shopImage(p), at: Date.now() }
    } catch {
      return navigateTo(links.product(p.slug))
    } finally {
      busy.value = null
    }
  }
  return { buy, busy }
}
