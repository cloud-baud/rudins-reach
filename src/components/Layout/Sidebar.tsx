import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { BrandLogo } from 'synolic.core/theme'
import {
    Home,
    Search,
    Sparkles,
    BarChart2,
    MapPin,
    PenTool,
    MessageCircle,
    MousePointerClick,
    Megaphone,
    FileText,
    LayoutGrid,
    Briefcase
} from 'lucide-react'

const Sidebar = () => {
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');
    const isActiveExact = (path: string) => location.pathname === path;

    return (
        <aside className="sidebar-container no-scrollbar" style={{
            width: 'var(--sidebar-primary-w)',
            minWidth: 'var(--sidebar-primary-w)',
            height: '100vh',
            backgroundColor: 'var(--bg-sidebar-primary)',
            borderRight: '1px solid var(--border-light)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: '0.5rem',
            paddingBottom: '0.5rem',
            flexShrink: 0,
            overflowY: 'auto',
        }}>
            {/* Logo */}
            <Link to="/dashboard" aria-label="Rudins Reach home" style={{
                width: '40px',
                height: '40px',
                borderRadius: '8px',
                background: 'var(--brand-logo-tile)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '0.75rem',
                flexShrink: 0,
                textDecoration: 'none'
            }}>
                <BrandLogo className="object-contain" sizePx={32} />
            </Link>

            {/* Divider */}
            <div style={{ width: '32px', height: '1px', background: 'var(--border-medium)', marginBottom: '0.5rem' }} />

            {/* Nav Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', width: '100%', alignItems: 'center' }}>
                <NavItem icon={<Home size={20} />} label="Home" to="/dashboard" active={isActiveExact('/dashboard')} />
                <NavItem icon={<Search size={20} />} label="SEO" to="/seo" active={isActive('/seo')} />
                <NavItem icon={<Sparkles size={20} />} label="AI" to="/ai" active={isActive('/ai')} />

                <div style={{ width: '32px', height: '1px', background: 'var(--border-light)', margin: '4px 0' }} />

                <NavItem icon={<BarChart2 size={20} />} label="Traffic" to="/traffic" active={isActive('/traffic')} />
                <NavItem icon={<MapPin size={20} />} label="Local" to="/local" active={isActive('/local')} />
                <NavItem icon={<PenTool size={20} />} label="Content" to="/content" active={isActive('/content')} />
                <NavItem icon={<MessageCircle size={20} />} label="Social" to="/social" active={isActive('/social')} />
                <NavItem icon={<MousePointerClick size={20} />} label="Ads" to="/ads" active={isActive('/ads')} />
                <NavItem icon={<Briefcase size={20} />} label="Agency" to="/agency" active={isActive('/agency')} />
                <NavItem icon={<Megaphone size={20} />} label="PR" to="/pr" active={isActive('/pr')} />

                <div style={{ width: '32px', height: '1px', background: 'var(--border-light)', margin: '4px 0' }} />

                <NavItem icon={<FileText size={20} />} label="Reports" to="/my-reports" active={isActive('/my-reports')} />
                <NavItem icon={<LayoutGrid size={20} />} label="Apps" to="/marketplace" active={isActive('/marketplace')} />
            </div>
        </aside>
    )
}

interface NavItemProps {
    icon: React.ReactNode;
    label: string;
    to: string;
    active: boolean;
}

const NavItem = ({ icon, label, to, active }: NavItemProps) => {
    return (
        <Link to={to} style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '56px',
            height: '52px',
            borderRadius: '8px',
            textDecoration: 'none',
            backgroundColor: active ? 'var(--bg-sidebar-active)' : 'transparent',
            transition: 'all 0.15s ease',
            position: 'relative',
        }}
            onMouseEnter={(e) => {
                if (!active) e.currentTarget.style.backgroundColor = 'var(--bg-sidebar-hover)';
            }}
            onMouseLeave={(e) => {
                if (!active) e.currentTarget.style.backgroundColor = 'transparent';
            }}
        >
            <div style={{
                color: active ? 'var(--brand-indigo)' : 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '2px',
            }}>
                {icon}
            </div>
            <span style={{
                fontSize: '0.6rem',
                fontWeight: active ? 600 : 500,
                color: active ? 'var(--brand-indigo)' : 'var(--text-secondary)',
                lineHeight: 1,
            }}>
                {label}
            </span>
        </Link>
    )
}

export default Sidebar
