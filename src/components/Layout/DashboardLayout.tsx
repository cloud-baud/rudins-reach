import React, { useState } from 'react'
import Sidebar from './Sidebar'
import { Menu, X, Search, Bell, HelpCircle, ChevronDown, Plus, Home, BarChart3, Sparkles, FileText, Moon, Sun, Settings } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { MobileBottomActionBar } from 'synolic.core/blueprints'
import { ShellFooterStatusBar } from 'synolic.core/footer'
import { useAppearance } from 'synolic.core/theme'

interface DashboardLayoutProps {
    SidebarComponent?: React.ComponentType;
    children: React.ReactNode;
}

const ModeToggle = () => {
    const { config, toggleMode } = useAppearance()
    const label = config.mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    return (
        <button onClick={toggleMode} aria-label={label} title={label}>
            {config.mode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
    )
}

const TopNav = () => (
    <div className="top-nav">
        <div className="top-nav-search">
            <input type="text" placeholder="Enter domain, keyword, or URL" />
            <button aria-label="Search"><Search size={16} /></button>
        </div>
        <div className="top-nav-links">
            <button><Plus size={14} /> Invite</button>
            <a href="#">Pricing</a>
            <a href="#">Enterprise</a>
            <button>More <ChevronDown size={12} /></button>
            <HelpCircle size={18} style={{ opacity: 0.7, cursor: 'pointer' }} />
            <Bell size={18} style={{ opacity: 0.7, cursor: 'pointer' }} />
            <ModeToggle />
            <Link to="/settings/theme/all" aria-label="Theme settings" title="Theme settings"><Settings size={18} /></Link>
            <div className="top-nav-avatar" title="Demo user">D</div>
        </div>
    </div>
)

const DashboardLayout = ({ SidebarComponent, children }: DashboardLayoutProps) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <div className={`app-container ${isMobileMenuOpen ? 'sidebar-open' : ''}`}>
            {/* Mobile Header */}
            <div className="mobile-header" style={{ display: 'none' }}>
                <button aria-label="Menu" style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
                <span style={{ fontWeight: 700, marginLeft: '1rem', fontSize: '1rem' }}>Rudins Reach</span>
                <span className="mobile-header-actions"><ModeToggle /></span>
            </div>

            <Sidebar />
            {SidebarComponent && <SidebarComponent />}

            <main className="main-content">
                <TopNav />

                {/* Overlay for mobile when menu is open */}
                {isMobileMenuOpen && (
                    <div
                        className="mobile-overlay"
                        onClick={() => setIsMobileMenuOpen(false)}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: 'rgba(0,0,0,0.4)',
                            zIndex: 900,
                            display: 'none'
                        }}
                    />
                )}
                {children}
            </main>

            <ShellFooterStatusBar serviceStatusText="Sample data" region="" version="" />

            <MobileBottomActionBar
                items={[
                    { id: 'home', label: 'Home', href: '/dashboard', icon: Home },
                    { id: 'analytics', label: 'SEO', href: '/seo', icon: BarChart3 },
                    {
                        id: 'bot',
                        label: 'AI',
                        icon: Sparkles,
                        isPrimary: true,
                        isBot: true,
                        // No chat pane in this app yet, so open the AI dashboard.
                        href: '/ai',
                    },
                    { id: 'reports', label: 'Reports', href: '/my-reports', icon: FileText },
                    { id: 'more', label: 'More', icon: Menu, isMore: true, onClick: () => setIsMobileMenuOpen((v) => !v) },
                ]}
                activePath={location.pathname}
                onNavigate={(href: string) => navigate(href)}
                onOpenMore={() => setIsMobileMenuOpen((v) => !v)}
                breakpoint="lg"
                ariaLabel="Rudins Reach mobile navigation"
            />
        </div>
    )
}

export default DashboardLayout
