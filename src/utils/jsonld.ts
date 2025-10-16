
import { useHead } from '@vueuse/head'
export function useJsonLd(obj: Record<string, any>) {
  useHead({
    script: [{
      type: 'application/ld+json',
      children: JSON.stringify(obj)
    }]
  })
}
