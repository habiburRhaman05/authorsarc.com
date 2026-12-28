import { notFound } from 'next/navigation'
import OwnPage from '@/features/marketing/pages/OwnPage'
import { getOwnPages, ownPageMetadata } from '@/content/server'

const pageAt = async ({ params }) => {
  const { slug } = await params
  return (await getOwnPages()).find(({ details }) => details.slug === slug)
}

export async function generateMetadata(props) {
  const page = await pageAt(props)
  return page ? ownPageMetadata(page) : {}
}

/** Pages the team made in the admin area. Any other address shows the "not found" page. */
export default async function Page(props) {
  const page = await pageAt(props)
  if (!page) notFound()
  return <OwnPage parts={page.parts} />
}
