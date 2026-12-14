import { lazy, Suspense } from 'react'
import ReactLenis from 'lenis/react'
import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom'
import { AnalyticsTracker } from './components/site/AnalyticsTracker'
import { PrivacyConsentProvider } from './components/site/PrivacyConsent'
import Home3 from './pages/Home3'

// Every page but the homepage is its own chunk (30 Oct, launch audit: the
// whole site was one ~980 KB bundle). Home3 stays eager so the landing page
// needs no second round trip; the rest load the first time they're visited.
const AboutPage = lazy(() => import('./pages/inner/AboutPage'))
const CapabilitiesPage = lazy(() => import('./pages/inner/CapabilitiesPage'))
const EngineeringRdPage = lazy(() => import('./pages/inner/EngineeringRdPage'))
const TechnologiesPage = lazy(() => import('./pages/inner/TechnologiesPage'))
const IndustriesPage = lazy(() => import('./pages/inner/IndustriesPage'))
const IndustryPage = lazy(() => import('./pages/inner/IndustryPage'))
const QualityPage = lazy(() => import('./pages/inner/QualityPage'))
const SustainabilityPage = lazy(() => import('./pages/inner/SustainabilityPage'))
const CareersPage = lazy(() => import('./pages/inner/CareersPage'))
const ContactPage = lazy(() => import('./pages/inner/ContactPage'))
const SearchPage = lazy(() => import('./pages/inner/SearchPage'))
const PrivacyPolicyPage = lazy(() => import('./pages/inner/PrivacyPolicyPage'))
const NotFoundPage = lazy(() => import('./pages/inner/NotFoundPage'))

export default function App() {
  return (
    <PrivacyConsentProvider>
    <ReactLenis root>
      <BrowserRouter>
        {/* Plain white, full-height: the pages all open on white, so a chunk
            still in flight shows as a blank page rather than a spinner or a
            footer jumping up the screen. */}
        <Suspense fallback={<div className="min-h-dvh bg-white" />}>
        <Routes>
          {/* Home3 is the homepage. Old and removed pages redirect here so
              shared links and any search ranking land on it: /home3, the draft
              variants (/home1, /home2, /new-home) and Insights (removed 14 Dec).
              vercel.json sends the same permanent redirects server-side. */}
          <Route path="/" element={<Home3 />} />
          <Route path="/home3" element={<Navigate to="/" replace />} />
          <Route path="/home1" element={<Navigate to="/" replace />} />
          <Route path="/home2" element={<Navigate to="/" replace />} />
          <Route path="/new-home" element={<Navigate to="/" replace />} />
          <Route path="/insights" element={<Navigate to="/" replace />} />
          <Route path="/insights/*" element={<Navigate to="/" replace />} />

          {/* Inner pages. Paths are the values in lib/routes.ts — change
              them there and here together. The three industry pages share
              one component, driven by the :slug segment. */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/capabilities" element={<CapabilitiesPage />} />
          <Route path="/engineering-rd" element={<EngineeringRdPage />} />
          <Route path="/technologies" element={<TechnologiesPage />} />
          {/* 31 Oct: the site no longer covers products. Old links (and
              search results) land on Engineering Services; vercel.json sends
              the same redirect server-side. */}
          <Route path="/products" element={<Navigate to="/capabilities" replace />} />
          <Route path="/products/*" element={<Navigate to="/capabilities" replace />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/industries/:slug" element={<IndustryPage />} />
          <Route path="/quality" element={<QualityPage />} />
          <Route path="/sustainability" element={<SustainabilityPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />

          {/* Anything else. vercel.json already rewrites all paths to
              index.html, so a deep link to a dead URL reaches this rather
              than the host's own 404. */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </Suspense>
        {/* After <Routes>, so each page has set its title before the
            page view is sent. Loads nothing without Performance consent. */}
        <AnalyticsTracker />
      </BrowserRouter>
    </ReactLenis>
    </PrivacyConsentProvider>
  )
}
