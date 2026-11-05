import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Marketplace from './pages/Marketplace'
import Portal from './pages/Portal'
import SEODashboard from './pages/SEODashboard'
import AIDashboard from './pages/AIDashboard'
import { TrafficDashboard, ContentDashboard, SocialDashboard, AdDashboard, LocalDashboard, PRDashboard, AgencyDashboard } from './pages/NewDashboards'
import ToolPage from './pages/ToolPage'
import Layout from './components/Layout/Sidebar' // Temporary import for Sidebar if needed or Layout wrapper

import MyReports from './pages/MyReports'

// Placeholder components until we port them properly
const Placeholder = ({ title }: { title: string }) => (
    <div style={{ color: 'white', padding: '2rem' }}>
        <h1>{title}</h1>
        <p>Porting in progress...</p>
    </div>
);

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Portal />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/marketplace" element={<Marketplace />} />
                <Route path="/marketplace/:category" element={<Marketplace />} />
                <Route path="/seo" element={<SEODashboard />} />
                <Route path="/ai" element={<AIDashboard />} />
                <Route path="/traffic" element={<TrafficDashboard />} />
                <Route path="/content" element={<ContentDashboard />} />
                <Route path="/social" element={<SocialDashboard />} />
                <Route path="/ads" element={<AdDashboard />} />
                <Route path="/local" element={<LocalDashboard />} />
                <Route path="/pr" element={<PRDashboard />} />
                <Route path="/agency" element={<AgencyDashboard />} />
                <Route path="/my-reports" element={<MyReports />} />
                <Route path="/tools/:category/:toolId" element={<ToolPage />} />
            </Routes>
        </Router>
    )
}

export default App
