import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SiteLayout } from './components/layout/SiteLayout'
import { catalogCopy } from './data/catalog'
import { CatalogProvider } from './app/providers/CatalogProvider'
import './App.css'

const Home = lazy(() => import('./pages/Home'))
const Products = lazy(() => import('./pages/Products'))
const Checkout = lazy(() => import('./pages/Checkout'))
const Cafe = lazy(() => import('./pages/Cafe'))
const Story = lazy(() => import('./pages/Story'))
const Contact = lazy(() => import('./pages/Contact'))
const ProductDetail = lazy(() => import('./pages/ProductDetail'))
const LegalInformation = lazy(() => import('./pages/LegalInformation'))
const NotFound = lazy(() => import('./pages/NotFound'))

function App() {
  return (
    <BrowserRouter>
      <CatalogProvider>
        <SiteLayout>
          <Suspense
            fallback={<main className="page-loading">{catalogCopy.loadingLabel}</main>}
          >
            <Routes>
              <Route element={<Home />} path="/" />
              <Route element={<Products />} path="/urunler" />
              <Route element={<ProductDetail />} path="/urun/:slug" />
              <Route element={<Cafe />} path="/kafe" />
              <Route element={<Story />} path="/hikayemiz" />
              <Route element={<Contact />} path="/iletisim" />
              <Route element={<LegalInformation />} path="/kvkk" />
              <Route
                element={<LegalInformation />}
                path="/mesafeli-satis-sozlesmesi"
              />
              <Route element={<LegalInformation />} path="/iade-kosullari" />
              <Route element={<Checkout />} path="/odeme" />
              <Route element={<NotFound />} path="*" />
            </Routes>
          </Suspense>
        </SiteLayout>
      </CatalogProvider>
    </BrowserRouter>
  )
}

export default App
