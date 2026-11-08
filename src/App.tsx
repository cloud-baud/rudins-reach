import React from 'react'
import { BaseShell } from '@synolic/base-shell'
import { hubConfig } from './hubConfig/rudinsreach'
import { supabase } from './lib/supabase'

import Dashboard from './pages/Dashboard'
import SEODashboard from './pages/SEODashboard'
import AIDashboard from './pages/AIDashboard'
import Portal from './pages/Portal'
import Marketplace from './pages/Marketplace'
import MyReports from './pages/MyReports'
import ToolPage from './pages/ToolPage'
import DomainOverview from './components/Tools/SEO/DomainOverview'
import * as NewDashModule from './pages/NewDashboards'

const PRDashboard = (NewDashModule as any).default || (NewDashModule as any).PRDashboard || (() => <div className="p-4">PR Dashboard</div>)

export default function App() {
  const branding = {
    logo: '/RudinsReach_Logo.png',
    siteName: 'RudinsReach'
  }

  return (
    <BaseShell
      workspace="rudinsreach"
      role="analyst"
      hubConfig={hubConfig}
      branding={branding}
      supabaseClient={supabase}
      portalUrl="http://localhost:10101/portal"
      onSignOut={() => {
        window.location.href = 'http://localhost:10101/portal'
      }}
      slots={{
        List: ({ topSelected, leftSelected }: any) => {
          if (topSelected === 'Dashboard') return <Dashboard />
          if (leftSelected === 'Domain Overview') return <DomainOverview />
          if (topSelected === 'SEO') return <SEODashboard />
          if (topSelected === 'PR') return <PRDashboard />
          if (topSelected === 'AI') return <AIDashboard />
          if (topSelected === 'Marketplace') return <Marketplace />
          if (topSelected === 'Reports') return <MyReports />
          if (topSelected === 'Portal') return <Portal />
          return <Dashboard />
        },
        Editor: ({ topSelected, leftSelected }: any) => <ToolPage />,
        Chat: () => <div className="p-3 text-sm">Synolic AI Chat</div>,
        Activities: () => <div className="p-3 text-sm">Activities</div>,
        Resources: () => <div className="p-3 text-sm">Resources</div>
      }}
    />
  )
}