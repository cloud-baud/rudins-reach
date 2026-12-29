import React, { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

/* ---- Shared Sidebar Components ---- */

const SidebarHeader = ({ label, value }: { label: string, value: string }) => (
    <div style={{
        padding: '0.75rem 1rem',
        borderBottom: '1px solid var(--border-light)',
    }}>
        <div style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)', marginBottom: '2px', fontWeight: 600, letterSpacing: '0.05em' }}>{label}</div>
        <div style={{
            fontWeight: 600,
            color: 'var(--text-primary)',
            fontSize: '0.85rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
        }}>
            <span>{value}</span>
            <ChevronDown size={14} color="var(--text-tertiary)" />
        </div>
    </div>
)

const SidebarItem = ({ label, active = false, to }: { label: string, active?: boolean, to?: string }) => {
    const content = (
        <div style={{
            padding: '0.4rem 1rem',
            fontSize: '0.85rem',
            color: active ? 'var(--brand-indigo)' : 'var(--text-primary)',
            backgroundColor: active ? 'var(--brand-indigo-soft)' : 'transparent',
            borderLeft: active ? '3px solid var(--brand-indigo)' : '3px solid transparent',
            cursor: 'pointer',
            fontWeight: active ? 600 : 400,
            transition: 'all 0.15s',
        }}>
            {label}
        </div>
    )
    if (to) return <Link to={to} style={{ textDecoration: 'none' }}>{content}</Link>
    return content
}

const SidebarSection = ({ title, isOpen, onToggle, children }: {
    title: string, isOpen: boolean, onToggle: () => void, children: React.ReactNode
}) => (
    <div style={{ marginTop: '0.25rem' }}>
        <div
            onClick={onToggle}
            style={{
                padding: '0.35rem 1rem',
                fontSize: '0.7rem',
                fontWeight: 700,
                color: 'var(--text-tertiary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                letterSpacing: '0.05em',
                userSelect: 'none',
            }}
        >
            {title}
            {isOpen ? <ChevronDown size={11} /> : <ChevronRight size={11} />}
        </div>
        {isOpen && <div style={{ marginTop: '1px' }}>{children}</div>}
    </div>
)

const SidebarSubItem = ({ label, category }: { label: string, category: string }) => {
    const location = useLocation();
    const slug = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    const path = `/tools/${category}/${slug}`;
    const isActive = location.pathname === path;

    return (
        <Link
            to={path}
            style={{
                display: 'block',
                padding: '0.3rem 1rem 0.3rem 1.5rem',
                fontSize: '0.83rem',
                color: isActive ? 'var(--brand-indigo)' : 'var(--text-secondary)',
                backgroundColor: isActive ? 'var(--brand-indigo-soft)' : 'transparent',
                borderLeft: isActive ? '3px solid var(--brand-indigo)' : '3px solid transparent',
                cursor: 'pointer',
                textDecoration: 'none',
                fontWeight: isActive ? 600 : 400,
                transition: 'all 0.15s',
            }}
            onMouseEnter={(e) => {
                if (!isActive) {
                    e.currentTarget.style.color = 'var(--text-primary)';
                    e.currentTarget.style.backgroundColor = 'var(--bg-card-hover)';
                }
            }}
            onMouseLeave={(e) => {
                if (!isActive) {
                    e.currentTarget.style.color = 'var(--text-secondary)';
                    e.currentTarget.style.backgroundColor = 'transparent';
                }
            }}
        >
            {label}
        </Link>
    )
}

/* ---- Sidebar Shell ---- */
const SidebarShell = ({ children }: { children: React.ReactNode }) => (
    <div className="secondary-sidebar no-scrollbar" style={{
        width: 'var(--sidebar-secondary-w)',
        backgroundColor: 'var(--bg-white)',
        borderRight: '1px solid var(--border-light)',
        height: '100vh',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
    }}>
        {children}
    </div>
)

/* ---- Individual Sidebars ---- */

const TrafficSidebar = () => {
    const location = useLocation();
    const [sections, setSections] = useState({
        traffic: true, regional: true, audience: true, market: true, monitoring: true
    });
    const toggle = (s: keyof typeof sections) => setSections(p => ({ ...p, [s]: !p[s] }));
    const isOverview = location.pathname === '/traffic';

    return (
        <SidebarShell>
            <SidebarHeader label="Toolkit" value="Traffic & Market (.Trends)" />
            <div style={{ padding: '0.5rem 0' }}>
                <SidebarItem label="Get Started" active={isOverview} to="/traffic" />
                <SidebarSection title="Web Traffic" isOpen={sections.traffic} onToggle={() => toggle('traffic')}>
                    {['Traffic Analytics', 'Daily Trends', 'Traffic Distribution', 'AI Traffic', 'Referral', 'Organic Search', 'Paid Search', 'Organic Social', 'Paid Social', 'Email', 'Display Ads', 'Sources & Destinations', 'Pages and Categories', 'Top Pages', 'Subfolders & Subdomains', 'Page Groups (Beta)'].map(l => (
                        <SidebarSubItem key={l} category="traffic" label={l} />
                    ))}
                </SidebarSection>
                <SidebarSection title="Regional Trends" isOpen={sections.regional} onToggle={() => toggle('regional')}>
                    {['USA', 'Countries', 'Business Regions', 'Geographical Regions'].map(l => (
                        <SidebarSubItem key={l} category="traffic" label={l} />
                    ))}
                </SidebarSection>
                <SidebarSection title="Audience Profile" isOpen={sections.audience} onToggle={() => toggle('audience')}>
                    {['Audience Overlap', 'Demographics', 'Socioeconomics', 'Behavior'].map(l => (
                        <SidebarSubItem key={l} category="traffic" label={l} />
                    ))}
                </SidebarSection>
                <SidebarSection title="Market" isOpen={sections.market} onToggle={() => toggle('market')}>
                    {['Market Overview', 'Trending Websites', 'Industry & Bulk Analysis'].map(l => (
                        <SidebarSubItem key={l} category="traffic" label={l} />
                    ))}
                </SidebarSection>
                <SidebarSection title="Monitoring" isOpen={sections.monitoring} onToggle={() => toggle('monitoring')}>
                    {['EyeOn', 'Trends API'].map(l => (
                        <SidebarSubItem key={l} category="traffic" label={l} />
                    ))}
                </SidebarSection>
            </div>
        </SidebarShell>
    )
}

const ContentSidebar = () => {
    const [sections, setSections] = useState({ strategy: true, execution: true, management: true });
    const toggle = (s: keyof typeof sections) => setSections(p => ({ ...p, [s]: !p[s] }));
    return (
        <SidebarShell>
            <SidebarHeader label="Toolkit" value="Content Marketing" />
            <div style={{ padding: '0.5rem 0' }}>
                <SidebarItem label="Dashboard" active />
                <SidebarSection title="Strategy" isOpen={sections.strategy} onToggle={() => toggle('strategy')}>
                    {['Topic Research', 'SEO Content Template', 'Content Audit'].map(l => <SidebarSubItem key={l} category="content" label={l} />)}
                </SidebarSection>
                <SidebarSection title="Execution" isOpen={sections.execution} onToggle={() => toggle('execution')}>
                    {['SEO Writing Assistant', 'ContentShake AI', 'Content Optimizer', 'Brand Monitoring', 'Post Tracking'].map(l => <SidebarSubItem key={l} category="content" label={l} />)}
                </SidebarSection>
                <SidebarSection title="Management" isOpen={sections.management} onToggle={() => toggle('management')}>
                    {['Marketing Calendar', 'My Content'].map(l => <SidebarSubItem key={l} category="content" label={l} />)}
                </SidebarSection>
            </div>
        </SidebarShell>
    )
}

const SocialSidebar = () => {
    const [sections, setSections] = useState({ tools: true });
    const toggle = (s: keyof typeof sections) => setSections(p => ({ ...p, [s]: !p[s] }));
    return (
        <SidebarShell>
            <SidebarHeader label="Toolkit" value="Social Media" />
            <div style={{ padding: '0.5rem 0' }}>
                <SidebarItem label="Social Dashboard" active />
                <SidebarSection title="Tools" isOpen={sections.tools} onToggle={() => toggle('tools')}>
                    {['Social Poster', 'Social Tracker', 'Social Analytics', 'Social Inbox', 'Social Content AI', 'Influencer Analytics', 'Social Listening'].map(l => <SidebarSubItem key={l} category="social" label={l} />)}
                </SidebarSection>
            </div>
        </SidebarShell>
    )
}

const AdSidebar = () => {
    const [sections, setSections] = useState({ tools: true });
    const toggle = (s: keyof typeof sections) => setSections(p => ({ ...p, [s]: !p[s] }));
    return (
        <SidebarShell>
            <SidebarHeader label="Toolkit" value="Advertising" />
            <div style={{ padding: '0.5rem 0' }}>
                <SidebarItem label="Ad Dashboard" active />
                <SidebarSection title="Tools" isOpen={sections.tools} onToggle={() => toggle('tools')}>
                    {['Market Analysis', 'Advertising Research', 'Display Advertising', 'PLA Research', 'Ads History', 'Ads Launch Assistant', 'Keyword Research', 'Ad Tracking', 'Social Media Ads', 'PPC Keyword Tool', 'AdClarity'].map(l => <SidebarSubItem key={l} category="ads" label={l} />)}
                </SidebarSection>
            </div>
        </SidebarShell>
    )
}

const LocalSidebar = () => {
    const [sections, setSections] = useState({ tools: true });
    const toggle = (s: keyof typeof sections) => setSections(p => ({ ...p, [s]: !p[s] }));
    return (
        <SidebarShell>
            <SidebarHeader label="Toolkit" value="Local SEO" />
            <div style={{ padding: '0.5rem 0' }}>
                <SidebarItem label="Local Dashboard" active />
                <SidebarSection title="Tools" isOpen={sections.tools} onToggle={() => toggle('tools')}>
                    {['Listing Management', 'Review Management', 'GBP Optimization', 'Local Rank Tracking', 'Position Tracking', 'On Page SEO Checker', 'Local Competitor Insights'].map(l => <SidebarSubItem key={l} category="local" label={l} />)}
                </SidebarSection>
            </div>
        </SidebarShell>
    )
}

const ReportsSidebar = () => {
    const [sections, setSections] = useState({ reports: true, templates: true });
    const toggle = (s: keyof typeof sections) => setSections(p => ({ ...p, [s]: !p[s] }));
    return (
        <SidebarShell>
            <SidebarHeader label="Toolkit" value="My Reports" />
            <div style={{ padding: '0.5rem 0' }}>
                <SidebarItem label="Report List" active />
                <SidebarSection title="Reports" isOpen={sections.reports} onToggle={() => toggle('reports')}>
                    {['All Reports', 'Scheduled', 'Favorites'].map(l => <SidebarSubItem key={l} category="reports" label={l} />)}
                </SidebarSection>
                <SidebarSection title="Templates" isOpen={sections.templates} onToggle={() => toggle('templates')}>
                    {['Standard', 'Custom'].map(l => <SidebarSubItem key={l} category="reports" label={l} />)}
                </SidebarSection>
            </div>
        </SidebarShell>
    )
}

const PRSidebar = () => {
    const [sections, setSections] = useState({ tools: true });
    const toggle = (s: keyof typeof sections) => setSections(p => ({ ...p, [s]: !p[s] }));
    return (
        <SidebarShell>
            <SidebarHeader label="Toolkit" value="Public Relations" />
            <div style={{ padding: '0.5rem 0' }}>
                <SidebarItem label="PR Dashboard" active />
                <SidebarSection title="Tools" isOpen={sections.tools} onToggle={() => toggle('tools')}>
                    {['Brand Monitoring', 'Link Building Tool', 'Post Tracking', 'Social Tracker', 'Social Poster'].map(l => <SidebarSubItem key={l} category="pr" label={l} />)}
                </SidebarSection>
            </div>
        </SidebarShell>
    )
}

const AgencySidebar = () => {
    const [sections, setSections] = useState({ management: true, growth: true });
    const toggle = (s: keyof typeof sections) => setSections(p => ({ ...p, [s]: !p[s] }));
    return (
        <SidebarShell>
            <SidebarHeader label="Toolkit" value="Agency Solutions" />
            <div style={{ padding: '0.5rem 0' }}>
                <SidebarItem label="Agency Dashboard" active />
                <SidebarSection title="Management" isOpen={sections.management} onToggle={() => toggle('management')}>
                    {['CRM', 'Client Portal', 'Lead Generation'].map(l => <SidebarSubItem key={l} category="agency" label={l} />)}
                </SidebarSection>
                <SidebarSection title="Growth" isOpen={sections.growth} onToggle={() => toggle('growth')}>
                    {['Agency Partners', 'Bid Finder', 'Oppty'].map(l => <SidebarSubItem key={l} category="agency" label={l} />)}
                </SidebarSection>
            </div>
        </SidebarShell>
    )
}

export { TrafficSidebar, ContentSidebar, SocialSidebar, AdSidebar, LocalSidebar, ReportsSidebar, PRSidebar, AgencySidebar }
