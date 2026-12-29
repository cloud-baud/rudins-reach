import { Navigate, Route, Routes } from 'react-router-dom'
import { AppearanceProvider } from 'synolic.core/theme'
import { RUDINS_ACCENT, RUDINS_APP_ID, RUDINS_DEFAULT_THEME, RUDINS_THEME_STORAGE_KEY } from './lib/rudinsTheme'

import Portal from './pages/Portal'
import Dashboard from './pages/Dashboard'
import SEODashboard from './pages/SEODashboard'
import AIDashboard from './pages/AIDashboard'
import Marketplace from './pages/Marketplace'
import MyReports from './pages/MyReports'
import ToolPage from './pages/ToolPage'
import SettingsThemePage from './pages/SettingsThemePage'
import {
  AdDashboard,
  AgencyDashboard,
  ContentDashboard,
  LocalDashboard,
  PRDashboard,
  SocialDashboard,
  TrafficDashboard
} from './pages/NewDashboards'

export default function App() {
  return (
    <AppearanceProvider
      appId={RUDINS_APP_ID}
      storageKey={RUDINS_THEME_STORAGE_KEY}
      defaultAccent={RUDINS_ACCENT}
      defaultConfig={RUDINS_DEFAULT_THEME}
    >
        <Routes>
        <Route path="/" element={<Portal />} />
        <Route path="/portal" element={<Navigate to="/" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/seo" element={<SEODashboard />} />
        <Route path="/ai" element={<AIDashboard />} />
        <Route path="/traffic" element={<TrafficDashboard />} />
        <Route path="/local" element={<LocalDashboard />} />
        <Route path="/content" element={<ContentDashboard />} />
        <Route path="/social" element={<SocialDashboard />} />
        <Route path="/ads" element={<AdDashboard />} />
        <Route path="/agency" element={<AgencyDashboard />} />
        <Route path="/pr" element={<PRDashboard />} />
        <Route path="/my-reports" element={<MyReports />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/marketplace/:category" element={<Marketplace />} />
        <Route path="/tools/:category/:toolId" element={<ToolPage />} />
        <Route path="/settings" element={<Navigate to="/settings/theme/all" replace />} />
        <Route path="/settings/theme" element={<Navigate to="/settings/theme/all" replace />} />
        <Route path="/settings/theme/:filter" element={<SettingsThemePage />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AppearanceProvider>
  )
}
