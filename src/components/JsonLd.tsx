/**
 * One block of schema.org structured data. Rendered where it is used (search engines read
 * JSON-LD anywhere in the document), so each page-level block stays next to the content it
 * describes: breadcrumbs, FAQ, service.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  // "<" escaped so no value can ever close the script element.
  const json = JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
