
export type RecItem = { id: string; name: string; note: string; tags: string[]; image?: string; link?: string };
import { affiliateData } from './affiliateData'
export function getRecommendations(slug: string, bucketId: string): RecItem[] {
  const items = affiliateData.items
  const isPC = slug === 'personal-color'
  const code = bucketId
  function match(rule: string) {
    if (!rule) return false
    if (rule === 'ALL') return true
    if (isPC) {
      if (rule === 'PC_WARM' && bucketId === 'warm') return true
      if (rule === 'PC_COOL' && bucketId === 'cool') return true
    }
    if (rule.length === 4 && rule === code) return true
    const letters = rule.split('|').map(s=>s.trim()).filter(Boolean)
    return letters.some(l => code.includes(l))
  }
  const picked = items.filter(it => match(it.bucketMatch))
  return picked.map((it, i) => ({
    id: `${bucketId}-${i}`,
    name: it.displayName || it.name,
    note: it.price || it.notes || '',
    tags: it.tags || [],
    image: it.image || undefined,
    link: it.link || undefined,
  }))
}
