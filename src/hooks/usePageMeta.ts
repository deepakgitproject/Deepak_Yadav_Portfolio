import { useEffect } from 'react'

export default function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title
    if (description) {
      const tag = document.querySelector('meta[name="description"]')
      if (tag) tag.setAttribute('content', description)
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [title, description])
}
