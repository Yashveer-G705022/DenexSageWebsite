import { lazy, type ComponentType } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { ScrollManager } from '@/components/layout/ScrollManager'
import { HomePage } from '@/pages/HomePage'

/** Code-splits a named page export so only the visited page is downloaded. */
function lazyPage<Module extends Record<string, ComponentType>>(
  load: () => Promise<Module>,
  name: keyof Module,
) {
  return lazy(async () => ({ default: (await load())[name] }))
}

const AboutPage = lazyPage(() => import('@/pages/AboutPage'), 'AboutPage')
const CampusMunPage = lazyPage(() => import('@/pages/CampusMunPage'), 'CampusMunPage')
const GlobalLeadershipPage = lazyPage(() => import('@/pages/GlobalLeadershipPage'), 'GlobalLeadershipPage')
const PlacementTrainingPage = lazyPage(() => import('@/pages/PlacementTrainingPage'), 'PlacementTrainingPage')
const ExperiencePage = lazyPage(() => import('@/pages/ExperiencePage'), 'ExperiencePage')
const ContactPage = lazyPage(() => import('@/pages/ContactPage'), 'ContactPage')
const NotFoundPage = lazyPage(() => import('@/pages/NotFoundPage'), 'NotFoundPage')

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollManager />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="programmes" element={<Navigate to="/#programmes" replace />} />
          <Route path="programmes/campus-mun-immersion" element={<CampusMunPage />} />
          <Route path="programmes/global-leadership-programme" element={<GlobalLeadershipPage />} />
          <Route path="programmes/placement-training" element={<PlacementTrainingPage />} />
          <Route path="experience" element={<ExperiencePage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
