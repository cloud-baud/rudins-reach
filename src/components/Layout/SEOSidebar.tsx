import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronRight, LayoutDashboard, Globe, BarChart2, Search, Link as LinkIcon, FileText, Settings, AlertCircle } from 'lucide-react'

const SEOSidebar = () => {
    const [sections, setSections] = useState({
        competitive: true,
        keywords: true,
        linkBuilding: true,
        onPage: true
    });

    const toggleSection = (section: keyof typeof sections) => {
        setSections(prev => ({ ...prev, [section]: !prev[section] }));
    };

    return (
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
            {/* Project Selector */}
            <SidebarHeader label="Current Project" value="cloudbaud.com" />

            <div style={{ padding: '0.5rem 0' }}>
                <SidebarItem label="Dashboard" active />

                <SidebarSection title="Competitive Research" isOpen={sections.competitive} onToggle={() => toggleSection('competitive')}>
                    <SidebarSubItem label="Domain Overview" category="seo" />
                    <SidebarSubItem label="Traffic Analytics" category="seo" />
                    <SidebarSubItem label="Organic Research" category="seo" />
                    <SidebarSubItem label="Keyword Gap" category="seo" />
                    <SidebarSubItem label="Backlink Gap" category="seo" />
                </SidebarSection>

                <SidebarSection title="Keyword Research" isOpen={sections.keywords} onToggle={() => toggleSection('keywords')}>
                    <SidebarSubItem label="Keyword Overview" category="seo" />
                    <SidebarSubItem label="Keyword Magic Tool" category="seo" />
                    <SidebarSubItem label="Position Tracking" category="seo" />
                </SidebarSection>

                <SidebarSection title="Link Building" isOpen={sections.linkBuilding} onToggle={() => toggleSection('linkBuilding')}>
                    <SidebarSubItem label="Backlink Analytics" category="seo" />
                    <SidebarSubItem label="Backlink Audit" category="seo" />
                    <SidebarSubItem label="Link Building Tool" category="seo" />
                    <SidebarSubItem label="Bulk Analysis" category="seo" />
                </SidebarSection>

                <SidebarSection title="On Page & Tech SEO" isOpen={sections.onPage} onToggle={() => toggleSection('onPage')}>
                    <SidebarSubItem label="Site Audit" category="seo" />
                    <SidebarSubItem label="SEO Content Template" category="seo" />
                    <SidebarSubItem label="On Page SEO Checker" category="seo" />
                    <SidebarSubItem label="Log File Analyzer" category="seo" />
                    <SidebarSubItem label="SEO Writing Assistant" category="seo" />
                </SidebarSection>
            </div>
        </div>
    )
}

/* ---- Shared Sidebar Components ---- */

const SidebarHeader = ({ label, value }: { label: string, value: string }) => (
    <div style={{
        padding: '0.75rem 1rem',
        borderBottom: '1px solid var(--border-light)',
    }}>
        <div style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)', marginBottom: '2px', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.05em' }}>{label}</div>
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

const SidebarItem = ({ label, active = false }: { label: string, active?: boolean }) => (
    <div style={{
        padding: '0.4rem 1rem',
        fontSize: '0.85rem',
        color: active ? '#6366F1' : 'var(--text-primary)',
        backgroundColor: active ? '#F0EBFF' : 'transparent',
        borderLeft: active ? '3px solid #6366F1' : '3px solid transparent',
        cursor: 'pointer',
        fontWeight: active ? 600 : 400,
        transition: 'all 0.15s',
    }}>
        {label}
    </div>
)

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
                textTransform: 'uppercase',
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

const SidebarSubItem = ({ label, category = 'seo' }: { label: string, category?: string }) => {
    const slug = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    return (
        <Link
            to={`/tools/${category}/${slug}`}
            style={{
                display: 'block',
                padding: '0.3rem 1rem 0.3rem 1.5rem',
                fontSize: '0.83rem',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                textDecoration: 'none',
                transition: 'all 0.15s',
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text-primary)';
                e.currentTarget.style.backgroundColor = 'var(--bg-card-hover)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-secondary)';
                e.currentTarget.style.backgroundColor = 'transparent';
            }}
        >
            {label}
        </Link>
    )
}

export { SidebarHeader, SidebarItem, SidebarSection, SidebarSubItem }
export default SEOSidebar
