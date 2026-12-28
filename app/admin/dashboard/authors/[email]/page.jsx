import AuthorPage from '@/features/admin/pages/AuthorPage'

export default async function Page({ params }) {
  const { email } = await params
  return <AuthorPage email={decodeURIComponent(email)} />
}
