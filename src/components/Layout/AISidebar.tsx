import React, { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const AISidebar = () => {
    const [sections, setSections] = useState({
        tools: true,
        research: true,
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
            {/* Header */}
            <div style={{
                padding: '0.75rem 1rem',
                borderBottom: '1px solid var(--border-light)',
            }}>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)', marginBottom: '2px', fontWeight: 600, letterSpacing: '0.05em' }}>Toolkit</div>
                <div style={{
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    fontSize: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                }}>
                    <span>AI SEO</span>
                    <ChevronDown size={14} color="var(--text-tertiary)" />
                </div>
            </div>

            <div style={{ padding: '0.5rem 0' }}>
                <SidebarItem label="AI Dashboard" active />

                <SidebarSection title="AI Tools" isOpen={sections.tools} onToggle={() => toggleSection('tools')}>
                    <SidebarSubItem label="AI Content Generator" category="ai" />
                    <SidebarSubItem label="AI Writing Assistant" category="ai" />
                    <SidebarSubItem label="Brand Voice" category="ai" />
                    <SidebarSubItem label="ContentShake AI" category="ai" />
                </SidebarSection>

                <SidebarSection title="AI Research" isOpen={sections.research} onToggle={() => toggleSection('research')}>
                    <SidebarSubItem label="AI Visibility Score" category="ai" />
                    <SidebarSubItem label="AI Mention Tracker" category="ai" />
                    <SidebarSubItem label="LLM Citation Analysis" category="ai" />
                    <SidebarSubItem label="Prompt Optimization" category="ai" />
                </SidebarSection>
            </div>
        </div>
    )
}

const SidebarItem = ({ label, active = false }: { label: string, active?: boolean }) => (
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

const SidebarSection = ({ title, isOpen, onToggle, children }: {
    title: string, isOpen: boolean, onToggle: () => void, children: React.ReactNode
}) => (
    <div style={{ marginTop: '0.25rem' }}>
        <div onClick={onToggle} style={{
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
        }}>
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
        <Link to={path} style={{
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
            onMouseEnter={(e) => { if (!isActive) { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.backgroundColor = 'var(--bg-card-hover)'; } }}
            onMouseLeave={(e) => { if (!isActive) { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.backgroundColor = 'transparent'; } }}
        >
            {label}
        </Link>
    )
}

export default AISidebar
