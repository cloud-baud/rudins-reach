import React from 'react'
import { useParams } from 'react-router-dom'
import DashboardLayout from '../components/Layout/DashboardLayout'
import { TrafficSidebar, ContentSidebar, SocialSidebar, AdSidebar, LocalSidebar, ReportsSidebar, PRSidebar, AgencySidebar } from '../components/Layout/NewSidebars'
import SEOSidebar from '../components/Layout/SEOSidebar'
import AISidebar from '../components/Layout/AISidebar'
import DomainOverview from '../components/Tools/SEO/DomainOverview'
import CRMTool from '../components/Tools/Agency/CRMTool'
import { Wrench, Search, Filter, ArrowRight } from 'lucide-react'

const ToolPage = () => {
    const { category, toolId } = useParams();

    // Determine which sidebar to show
    let SidebarComponent: React.ComponentType = AISidebar;
    if (category === 'seo') SidebarComponent = SEOSidebar;
    if (category === 'traffic') SidebarComponent = TrafficSidebar;
    if (category === 'content') SidebarComponent = ContentSidebar;
    if (category === 'social') SidebarComponent = SocialSidebar;
    if (category === 'ads') SidebarComponent = AdSidebar;
    if (category === 'local') SidebarComponent = LocalSidebar;
    if (category === 'ai') SidebarComponent = AISidebar;
    if (category === 'reports') SidebarComponent = ReportsSidebar;
    if (category === 'pr') SidebarComponent = PRSidebar;
    if (category === 'agency') SidebarComponent = AgencySidebar;

    // Format tool ID into title
    const toolTitle = toolId
        ? toolId.split('-').map(word => {
            if (['crm', 'seo', 'ppc', 'pr', 'gbp', 'ai'].includes(word.toLowerCase())) return word.toUpperCase();
            return word.charAt(0).toUpperCase() + word.slice(1);
        }).join(' ')
        : 'Tool';

    return (
        <DashboardLayout SidebarComponent={SidebarComponent}>
            <div className="content-scrollable">
                {/* Tool Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <span style={{ textTransform: 'capitalize' }}>{category}</span>
                            <span style={{ color: 'var(--border-medium)' }}>/</span>
                            <span style={{ color: 'var(--text-secondary)' }}>{toolTitle}</span>
                        </div>
                        <h1 style={{ fontSize: '1.3rem', fontWeight: 700 }}>{toolTitle}</h1>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-secondary btn-sm"><Filter size={12} /> Settings</button>
                        <button className="btn btn-primary btn-sm">New Project</button>
                    </div>
                </div>

                {/* Dynamic Tool Rendering */}
                {toolId === 'domain-overview' && category === 'seo' ? (
                    <DomainOverview />
                ) : toolId === 'crm' && category === 'agency' ? (
                    <CRMTool />
                ) : (
                    /* Default Tool Interface */
                    <div className="card" style={{ minHeight: '500px', display: 'flex', flexDirection: 'column' }}>
                        {/* Search Bar */}
                        <div style={{
                            padding: '0.75rem 1rem',
                            borderBottom: '1px solid var(--border-light)',
                            display: 'flex',
                            gap: '0.75rem',
                            alignItems: 'center',
                        }}>
                            <div style={{
                                flex: 1,
                                maxWidth: '400px',
                                position: 'relative',
                            }}>
                                <Search size={14} color="var(--text-tertiary)" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                                <input type="text" placeholder={`Search ${toolTitle}...`} style={{
                                    width: '100%',
                                    padding: '6px 10px 6px 32px',
                                    background: 'var(--bg-body)',
                                    border: '1px solid var(--border-light)',
                                    borderRadius: 'var(--radius-sm)',
                                    color: 'var(--text-primary)',
                                    outline: 'none',
                                    fontSize: '0.85rem',
                                }} />
                            </div>
                        </div>

                        {/* Empty State */}
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3rem' }}>
                            <div style={{
                                width: '56px',
                                height: '56px',
                                borderRadius: '50%',
                                background: 'var(--brand-indigo-soft)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '1rem',
                            }}>
                                <Wrench size={24} color="var(--brand-indigo)" />
                            </div>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>{toolTitle} is ready</h3>
                            <p style={{
                                maxWidth: '400px',
                                textAlign: 'center',
                                lineHeight: 1.6,
                                color: 'var(--text-secondary)',
                                marginBottom: '1.5rem',
                                fontSize: '0.85rem',
                            }}>
                                Configure your project settings to start analyzing data with the {toolTitle}.
                            </p>
                            <button className="btn btn-primary">
                                Start {toolTitle} <ArrowRight size={14} />
                            </button>

                            {/* Skeleton lines */}
                            <div style={{ marginTop: '2.5rem', width: '80%', opacity: 0.4 }}>
                                {[1, 2, 3].map(i => (
                                    <div key={i} style={{
                                        height: '32px',
                                        background: 'var(--bg-body)',
                                        borderRadius: 'var(--radius-sm)',
                                        marginBottom: '0.5rem',
                                        backgroundImage: 'linear-gradient(90deg, var(--bg-body) 0%, var(--bg-card-hover) 50%, var(--bg-body) 100%)',
                                        backgroundSize: '200% 100%',
                                        animation: 'shimmer 1.5s infinite',
                                    }} />
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    )
}

export default ToolPage
