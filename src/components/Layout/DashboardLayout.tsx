import React, { useState } from 'react'
import Sidebar from './Sidebar'
import { Menu, X, Search, Bell, HelpCircle, ChevronDown, Plus, Home, BarChart3, Sparkles } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { MobileBottomActionBar, resolveDefaultBotName } from 'synolic.core/blueprints'

interface DashboardLayoutProps {
    SidebarComponent?: React.ComponentType;
    children: React.ReactNode;
}

const TopNav = () => (
    <div className="top-nav">
        <div className="top-nav-search">
            <input type="text" placeholder="Enter domain, keyword, or URL" />
            <button><Search size={16} /></button>
        </div>
        <div className="top-nav-links">
            <button><Plus size={14} /> Invite</button>
            <a href="#">Pricing</a>
            <a href="#">Enterprise</a>
            <button>More <ChevronDown size={12} /></button>
            <HelpCircle size={18} style={{ opacity: 0.7, cursor: 'pointer' }} />
            <Bell size={18} style={{ opacity: 0.7, cursor: 'pointer' }} />
            <div className="top-nav-avatar" title="Jishnu (jishnu@cloudbaud.com)">J</div>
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
                <button style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
                <span style={{ fontWeight: 700, marginLeft: '1rem', fontSize: '1rem' }}>Rudins Reach</span>
            </div>

            <Sidebar />
            {SidebarComponent && <SidebarComponent />}

            <main className="main-content pb-16 lg:pb-0">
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

            <MobileBottomActionBar
                items={[
                    { id: 'home', label: 'Home', href: '/', icon: Home },
                    { id: 'analytics', label: 'SEO', href: '/seo', icon: BarChart3 },
                    {
                        id: 'bot',
                        label: resolveDefaultBotName('rudins-reach'),
                        icon: Sparkles,
                        isPrimary: true,
                        isBot: true,
                        onClick: () => {
                            if (typeof window !== 'undefined') {
                                window.dispatchEvent(new CustomEvent('synolic:toggle_bot_pane'));
                            }
                        },
                    },
                    { id: 'campaigns', label: 'Campaigns', href: '/campaigns', icon: Search },
                    { id: 'more', label: 'More', icon: Menu, isMore: true, onClick: () => setIsMobileMenuOpen((v) => !v) },
                ]}
                activePath={location.pathname}
                onNavigate={(href) => navigate(href)}
                onOpenMore={() => setIsMobileMenuOpen((v) => !v)}
                breakpoint="lg"
                ariaLabel="Rudins Reach mobile navigation"
            />
        </div>
    )
}

export default DashboardLayout
