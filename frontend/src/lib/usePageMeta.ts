import { useEffect } from 'react'

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    const descriptionTag = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )
    if (!descriptionTag) {
      throw new Error('The page description meta tag is missing from index.html.')
    }

    document.title = title
    descriptionTag.content = description
  }, [description, title])
}
