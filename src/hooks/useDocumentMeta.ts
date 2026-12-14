import { useEffect } from 'react'

// Per-route <title> and meta description. The static tags in index.html are
// what crawlers and link unfurlers read (this is an SPA); this keeps the tab
// title and description right as the visitor navigates and switches language.
export function useDocumentMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }
  }, [title, description])
}
