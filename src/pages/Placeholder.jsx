import PageHeader from '../components/PageHeader.jsx'
import useDocumentTitle from '../useDocumentTitle.js'

export default function Placeholder({ title }) {
  useDocumentTitle(title)

  return <PageHeader title={title} description="Halaman ini belum dibuat." />
}
