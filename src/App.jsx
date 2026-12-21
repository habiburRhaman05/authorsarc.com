import { Suspense, lazy, useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { RequireRole } from '@/lib/auth'
import { Toaster } from 'sonner'
import Landing from '@/pages/Landing'
import Pricing from '@/pages/Pricing'
import HowItWorks from '@/pages/HowItWorks'
import Contact from '@/pages/Contact'
import OurStory from '@/pages/OurStory'
const GetStarted = lazy(() => import('@/pages/GetStarted'))
const Login = lazy(() => import('@/pages/Login'))
const PrivacyPolicy = lazy(() => import('@/pages/PrivacyPolicy'))
const Dashboard = lazy(() => import('@/pages/Dashboard'))
const Builder = lazy(() => import('@/pages/Builder'))
const ChoosePlan = lazy(() => import('@/pages/ChoosePlan'))
const Building = lazy(() => import('@/pages/Building'))
const SetPassword = lazy(() => import('@/pages/SetPassword'))
const Owner = lazy(() => import('@/pages/Owner'))

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

// Dashboard toasts sit top-right under the top bar; the public site keeps them centred under its header.
function AppToaster() {
  const { pathname } = useLocation()
  const dash = pathname.startsWith('/dashboard') || pathname.startsWith('/owner')
  return <Toaster position={dash ? 'top-right' : 'top-center'} offset={dash ? 76 : 92} richColors closeButton toastOptions={{ className: 'font-sans' }} />
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/get-started" element={<Suspense fallback={<div className="min-h-screen bg-paper" />}><GetStarted /></Suspense>} />
        <Route path="/builder" element={<Suspense fallback={<div className="min-h-screen bg-paper" />}><Builder /></Suspense>} />
        <Route path="/login" element={<Suspense fallback={<div className="min-h-screen bg-paper" />}><Login /></Suspense>} />
        <Route path="/privacy-policy" element={<Suspense fallback={<div className="min-h-screen bg-paper" />}><PrivacyPolicy /></Suspense>} />
        <Route path="/dashboard" element={<Suspense fallback={<div className="min-h-screen bg-paper" />}><Dashboard /></Suspense>} />
        <Route path="/choose-plan" element={<Suspense fallback={null}><ChoosePlan /></Suspense>} />
        <Route path="/building" element={<Suspense fallback={null}><Building /></Suspense>} />
        <Route path="/edit-site" element={<Navigate to="/dashboard?tab=website" replace />} />
        <Route path="/set-password" element={<Suspense fallback={null}><SetPassword /></Suspense>} />
        <Route path="/owner" element={<Suspense fallback={null}><RequireRole role="owner"><Owner /></RequireRole></Suspense>} />
        <Route path="/admin/plans" element={<Navigate to="/owner?tab=plans" replace />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="*" element={<Landing />} />
      </Routes>
      <AppToaster />
    </>
  )
}
