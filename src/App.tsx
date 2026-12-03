import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import Listing from './pages/Listing'
import { About, Contact, Newsroom, NotFound, Privacy, Terms } from './pages/Static'

const Article = lazy(() => import('./pages/Article'))
const Admin = lazy(() => import('./admin/Admin'))

export default function App() {
  return (
    <Routes>
      <Route
        path="/admin/*"
        element={
          <Suspense fallback={<p className="p-8 text-muted">Carregando painel…</p>}>
            <Admin />
          </Suspense>
        }
      />
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="noticias" element={<Listing />} />
        <Route path="categoria/:category" element={<Listing />} />
        <Route path="materia/:slug" element={<Article />} />
        <Route path="sobre" element={<About />} />
        <Route path="redacao" element={<Newsroom />} />
        <Route path="contato" element={<Contact />} />
        <Route path="privacidade" element={<Privacy />} />
        <Route path="termos" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
