import { Route, Routes } from 'react-router'
import SiteLayout from '../components/layout/SiteLayout'
import NotFoundPage from '../pages/NotFoundPage'
import { publicPages } from './publicPages'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        {publicPages.map(({ path, Component }) => (
          <Route key={path} path={path} caseSensitive element={<Component />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
