const site = 'https://wolfje.github.io'

interface PageMeta {
  title: string
  description: string
  /** The address of the page within the site, such as `/docs/tokens`. */
  path: string
}

/** The title and description of a page, for search engines and for the preview of a shared link. */
export const pageMeta = ({ title, description, path }: PageMeta) => {
  // Previews need whole addresses.
  const address = (file: string) => `${site}${import.meta.env.BASE_URL}${file.replace(/^\//, '')}`
  return [
    { title: title === 'Luntra UI' ? title : `${title} | Luntra UI` },
    { name: 'description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'Luntra UI' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: address(path) },
    { property: 'og:image', content: address('preview.png') },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    {
      property: 'og:image:alt',
      content: 'The Luntra UI logo beside a few of its components: buttons, a table and a form.',
    },
    // Without this, Discord shows the image as a small square.
    { name: 'twitter:card', content: 'summary_large_image' },
  ]
}
