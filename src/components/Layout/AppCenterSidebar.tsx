import React, { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const SidebarItem = ({ label, active = false, to }: { label: string, active?: boolean, to?: string }) => {
    const content = (
        <div style={{
            padding: '0.5rem 1.5rem',
            fontSize: '0.9rem',
            color: active ? '#6366f1' : '#374151',
            backgroundColor: active ? '#f5f3ff' : 'transparent',
            borderLeft: active ? '3px solid #6366f1' : '3px solid transparent',
            cursor: 'pointer',
            fontWeight: active ? 500 : 400
        }}>
            {label}
        </div>
    );

    return to ? <Link to={to} style={{ textDecoration: 'none' }}>{content}</Link> : content;
}

const SidebarSection = ({ title, isOpen, onToggle, children }: { title: string, isOpen: boolean, onToggle: () => void, children: React.ReactNode }) => (
    <div style={{ marginTop: '1rem' }}>
        <div
            onClick={onToggle}
            style={{
                padding: '0.25rem 1.5rem',
                fontSize: '0.75rem',
                fontWeight: 600,
                color: '#9ca3af',
                textTransform: 'uppercase',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
            }}
        >
            {title}
            {isOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
        </div>
        {isOpen && <div style={{ marginTop: '0.25rem' }}>{children}</div>}
    </div>
)

const SidebarSubItem = ({ label, category = 'apps' }: { label: string, category?: string }) => {
    const location = useLocation();
    const slug = label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const path = `/marketplace/${slug}`;
    const isActive = location.pathname === path;

    return (
        <Link
            to={path}
            style={{
                display: 'block',
                padding: '0.4rem 1.5rem 0.4rem 2rem',
                fontSize: '0.9rem',
                color: isActive ? '#6366f1' : '#4b5563',
                backgroundColor: isActive ? '#f5f3ff' : 'transparent',
                borderLeft: isActive ? '3px solid #6366f1' : '3px solid transparent',
                cursor: 'pointer',
                textDecoration: 'none',
                fontWeight: isActive ? 500 : 400
            }}
            onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.color = '#111827';
            }}
            onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.color = '#4b5563';
            }}
        >
            {label}
        </Link>
    )
}

const AppCenterSidebar = () => {
    const location = useLocation();
    const [sections, setSections] = useState({
        categories: true,
        user: true
    });

    const toggleSection = (section: keyof typeof sections) => {
        setSections(prev => ({ ...prev, [section]: !prev[section] }));
    };

    return (
        <div className="secondary-sidebar" style={{ width: '240px', backgroundColor: '#ffffff', borderRight: '1px solid #e5e7eb', height: '100vh', overflowY: 'auto', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
            {/* Header */}
            <div style={{ padding: '1rem', borderBottom: '1px solid #f3f4f6' }}>
                <div style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>Store</div>
                <div style={{ fontWeight: 600, color: '#1f2937', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                    <span>App Center</span>
                    <ChevronDown size={14} />
                </div>
            </div>

            <div style={{ padding: '1rem 0' }}>
                <SidebarItem label="All Apps" active={location.pathname === '/marketplace'} to="/marketplace" />

                <SidebarSection title="My Apps" isOpen={sections.user} onToggle={() => toggleSection('user')}>
                    <SidebarSubItem label="My Apps" />
                    <SidebarSubItem label="Favorite Apps" />
                </SidebarSection>

                <SidebarSection title="Categories" isOpen={sections.categories} onToggle={() => toggleSection('categories')}>
                    <SidebarSubItem label="SEO" />
                    <SidebarSubItem label="Content Creation" />
                    <SidebarSubItem label="Social Media" />
                    <SidebarSubItem label="Advertising" />
                    <SidebarSubItem label="Market Research" />
                    <SidebarSubItem label="Agency Solutions" />
                    <SidebarSubItem label="E-commerce" />
                    <SidebarSubItem label="Local SEO" />
                    <SidebarSubItem label="Website Management" />
                </SidebarSection>
            </div>
        </div>
    )
}

export default AppCenterSidebar
