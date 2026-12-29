import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import DashboardLayout from '../components/Layout/DashboardLayout'
import AppCenterSidebar from '../components/Layout/AppCenterSidebar'
import { supabase } from '../lib/supabase'
import { Search } from 'lucide-react'

interface App {
    id: number;
    name: string;
    description: string;
    icon_url?: string;
    external_url?: string;
    price_text: string;
    trial_text: string;
    category: string;
    tags: string[];
}

const Marketplace = () => {
    const { category } = useParams();
    const navigate = useNavigate();
    const [apps, setApps] = useState<App[]>([]);
    const [loading, setLoading] = useState(true);

    // Normalize category from URL or default to 'All'
    const currentCategory = category
        ? category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
        : 'All';

    useEffect(() => {
        const fetchApps = async () => {
            setLoading(true);
            try {
                // Determine if we should use fallback data (simulated real user mode)
                const isRealUserMode = true;

                if (isRealUserMode) {
                    await new Promise(r => setTimeout(r, 500)); // Simulate delay

                    // Fallback Data including Hoot Host extensions
                    const fallbackApps: App[] = [
                        { id: 1, name: 'CallRail', description: 'Call tracking and marketing analytics software.', category: 'Analytics', tags: ['Analytics'], price_text: '$45/mo', trial_text: '14 Day Trial', external_url: 'https://callrail.com' },
                        { id: 2, name: 'AdCreative.ai', description: 'Generate ad creatives that convert in seconds.', category: 'Generative AI', tags: ['AI'], price_text: '$29/mo', trial_text: '7 Day Trial', external_url: 'https://adcreative.ai' },
                        { id: 3, name: 'Semrush Social', description: 'Schedule posts and track performance across all channels.', category: 'Social Media', tags: ['Social'], price_text: 'Free', trial_text: 'Included', external_url: 'https://semrush.com' },
                        // Hoot Host Tools
                        { id: 4, name: 'Hoot.Page', description: 'Transform blogging, social sharing, and reviews in one place.', category: 'Website Management', tags: ['Bio Link'], price_text: 'Free', trial_text: 'Free Forever', external_url: 'https://hoot.page', icon_url: 'https://extensions.hoot.host/assets/hoot-page-BZczMzMQ.png' },
                        { id: 5, name: 'ContentComposer', description: 'Generate authentic, optimized website content & posts.', category: 'Content Creation', tags: ['AI'], price_text: 'Freemium', trial_text: 'Free Trial', external_url: 'https://contentcomposer.app', icon_url: 'https://api.microlink.io/?url=https%3A%2F%2Fcontentcomposer.app&screenshot=true&meta=false&embed=screenshot.url' },
                        { id: 6, name: 'HootSEO', description: 'Track performance and dominate search engines.', category: 'SEO', tags: ['SEO'], price_text: 'Contact', trial_text: 'Demo', external_url: 'https://seo.hoot.host', icon_url: 'https://api.microlink.io/?url=https%3A%2F%2Fseo.hoot.host&screenshot=true&meta=false&embed=screenshot.url' },
                        { id: 7, name: 'HootPress', description: 'AI-managed WordPress for non-technical users.', category: 'Website Management', tags: ['CMS'], price_text: 'Contact', trial_text: 'Demo', external_url: 'https://hoot.press', icon_url: 'https://api.microlink.io/?url=https%3A%2F%2Fhoot.press&screenshot=true&meta=false&embed=screenshot.url' },
                        { id: 8, name: 'MediaComposer', description: 'Create stunning graphics with AI assistance.', category: 'Content Creation', tags: ['Design'], price_text: 'Invite Only', trial_text: 'Waitlist', external_url: '', icon_url: 'https://api.microlink.io/?url=https%3A%2F%2Fmediacomposer.app&screenshot=true&meta=false&embed=screenshot.url' },
                        { id: 9, name: 'Alignable Badge', description: 'Generate professional Alignable badges.', category: 'Agency Solutions', tags: ['Badges'], price_text: 'Free', trial_text: 'Free Tool', external_url: 'https://alignablebadge.app', icon_url: 'https://api.microlink.io/?url=https%3A%2F%2Falignablebadge.app&screenshot=true&meta=false&embed=screenshot.url' },
                        { id: 10, name: 'GBP Badge', description: 'Create Google Business Profile badges.', category: 'Agency Solutions', tags: ['Local'], price_text: 'Free', trial_text: 'Free Tool', external_url: 'https://gbpbadge.app', icon_url: 'https://api.microlink.io/?url=https%3A%2F%2Fgbpbadge.app&screenshot=true&meta=false&embed=screenshot.url' },
                        { id: 11, name: 'ReviewMe.Link', description: 'Single link for all your business reviews.', category: 'Local SEO', tags: ['Reviews'], price_text: 'Free', trial_text: 'Free Tool', external_url: 'https://reviewme.link', icon_url: 'https://api.microlink.io/?url=https%3A%2F%2Freviewme.link&screenshot=true&meta=false&embed=screenshot.url' },
                        { id: 12, name: 'PolicyPages', description: 'Generate privacy and accessibility policies.', category: 'Website Management', tags: ['Legal'], price_text: 'Free', trial_text: 'Free Tool', external_url: 'https://policypages.app', icon_url: 'https://api.microlink.io/?url=https%3A%2F%2Fpolicypages.app&screenshot=true&meta=false&embed=screenshot.url' },
                        { id: 13, name: 'Hoot Domains', description: 'Search and secure domain properties.', category: 'Website Management', tags: ['Domains'], price_text: 'Varies', trial_text: 'N/A', external_url: 'https://domains.hoot.host', icon_url: 'https://api.microlink.io/?url=https%3A%2F%2Fdomains.hoot.host&screenshot=true&meta=false&embed=screenshot.url' },
                        { id: 14, name: 'Public Listings', description: 'Manage business listings across platforms.', category: 'Local SEO', tags: ['Listings'], price_text: 'Contact', trial_text: 'Demo', external_url: 'https://hoot.host', icon_url: 'https://extensions.hoot.host/assets/hoothost-listings-CFPCHK8I.png' },
                        { id: 15, name: 'Hoot Email', description: 'Professional email campaigns builder.', category: 'Advertising', tags: ['Email'], price_text: 'Included', trial_text: 'Free', external_url: 'https://hoot.host', icon_url: 'https://extensions.hoot.host/assets/hoot-email-marketing-DuSJwemK.jpg' },
                        { id: 16, name: 'Hoot Calendar', description: 'Online booking and scheduling.', category: 'Agency Solutions', tags: ['Scheduling'], price_text: 'Included', trial_text: 'Free', external_url: 'https://hoot.host', icon_url: 'https://extensions.hoot.host/assets/hoot-calendar-DcScO3SJ.jpg' },
                        { id: 17, name: 'Hoot Social', description: 'Social media management dashboard.', category: 'Social Media', tags: ['Social'], price_text: 'Included', trial_text: 'Free', external_url: 'https://hoot.host', icon_url: 'https://extensions.hoot.host/assets/hoot-social-scheduler-fdMUWiJx.jpg' }
                    ];
                    setApps(fallbackApps);
                } else {
                    const { data } = await supabase.from('marketplace_apps').select('*');
                    if (data) setApps(data as App[]);
                }
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };

        fetchApps();
    }, []);

    const filteredApps = apps.filter(app => {
        if (currentCategory === 'All') return true;
        // Simple mapping for 'Generative AI' card to 'AI' category if needed, but for now strict match or partial inclusion
        return app.category === currentCategory ||
            (currentCategory === 'SEO' && app.category === 'SEO') ||
            (currentCategory === 'Local SEO' && app.category === 'Local SEO');
    });

    // Standardized categories matching Sidebar
    const categories = [
        'All',
        'SEO',
        'Content Creation',
        'Social Media',
        'Advertising',
        'Market Research',
        'Agency Solutions',
        'E-commerce',
        'Local SEO',
        'Website Management'
    ];

    const handleCategoryClick = (cat: string) => {
        if (cat === 'All') {
            navigate('/marketplace');
        } else {
            const slug = cat.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            navigate(`/marketplace/${slug}`);
        }
    };

    const handleAppClick = (app: App) => {
        if (app.external_url) {
            window.open(app.external_url, '_blank');
        }
    };

    return (
        <DashboardLayout SidebarComponent={AppCenterSidebar}>
            <div className="content-scrollable">
                <section className="marketplace-hero" style={{ padding: '2rem', background: 'linear-gradient(135deg, #1e1e2e 0%, #2a2a3e 100%)', borderRadius: '12px', marginBottom: '2rem', color: 'white' }}>
                    <h1 className="marketplace-title" style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>App Center</h1>
                    <p style={{ opacity: 0.8, marginBottom: '2rem' }}>Discover hand-picked apps to automate your marketing tasks.</p>

                    <div className="marketplace-search" style={{ position: 'relative', maxWidth: '600px' }}>
                        <input
                            type="text"
                            className="search-input"
                            placeholder={`Search for ${currentCategory === 'All' ? 'apps' : currentCategory + ' apps'}...`}
                            style={{
                                width: '100%',
                                padding: '1rem 1rem 1rem 3rem',
                                borderRadius: '8px',
                                border: '1px solid rgba(255,255,255,0.1)',
                                background: 'rgba(255,255,255,0.05)',
                                color: 'white'
                            }}
                        />
                        <button className="search-btn" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)' }}>
                            <Search size={20} />
                        </button>
                    </div>

                    <div className="marketplace-tags-wrapper" style={{ marginTop: '2rem' }}>
                        <div className="tags-list" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    className={`tag ${currentCategory === cat ? 'active' : ''}`}
                                    onClick={() => handleCategoryClick(cat)}
                                    style={{
                                        padding: '0.5rem 1rem',
                                        borderRadius: '20px',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        background: (currentCategory === cat) || (cat === 'All' && !category) ? 'var(--brand-indigo)' : 'rgba(255,255,255,0.05)',
                                        color: (currentCategory === cat) || (cat === 'All' && !category) ? 'var(--brand-indigo-fg)' : 'white',
                                        cursor: 'pointer',
                                        fontSize: '0.9rem'
                                    }}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="marketplace-section">
                    <div className="section-header-row" style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h2 className="section-title" style={{ fontSize: '1.5rem', fontWeight: 600 }}>{currentCategory === 'All' ? 'Popular Apps' : currentCategory}</h2>
                        <a href="#" style={{ color: 'var(--brand-indigo)', fontSize: '0.9rem', textDecoration: 'none' }}>View All</a>
                    </div>

                    {loading ? (
                        <div style={{ color: 'var(--text-secondary)', padding: '2rem', textAlign: 'center' }}>Loading apps...</div>
                    ) : (
                        <div className="app-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                            {filteredApps.map(app => (
                                <div
                                    key={app.id}
                                    className="app-card glass-card"
                                    onClick={() => handleAppClick(app)}
                                    style={{
                                        padding: '1.5rem',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        height: '100%',
                                        cursor: app.external_url ? 'pointer' : 'default',
                                        transition: 'transform 0.2s',
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                                >
                                    <div className="app-header" style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                                        {app.icon_url ? (
                                            <div className="app-icon" style={{
                                                width: '48px', height: '48px', borderRadius: '12px',
                                                backgroundColor: '#fff',
                                                overflow: 'hidden',
                                                border: '1px solid var(--border-light)'
                                            }}>
                                                <img src={app.icon_url} alt={app.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                            </div>
                                        ) : (
                                            <div className="app-icon" style={{
                                                width: '48px', height: '48px', borderRadius: '12px',
                                                backgroundColor: `hsl(${Math.random() * 360}, 70%, 90%)`,
                                                color: `hsl(${Math.random() * 360}, 70%, 40%)`,
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                fontSize: '1.2rem', fontWeight: 700
                                            }}>
                                                {app.name.charAt(0)}
                                            </div>
                                        )}

                                        <div className="app-meta">
                                            <h3 className="app-name" style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.25rem' }}>{app.name}</h3>
                                            <span className="app-badge" style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem', borderRadius: '4px', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--brand-indigo)' }}>{app.category}</span>
                                        </div>
                                    </div>
                                    <p className="app-desc" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', flex: 1, marginBottom: '1.5rem', lineHeight: '1.5' }}>{app.description}</p>
                                    <div className="app-footer" style={{ borderTop: '1px solid var(--bg-input)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                                        <span className="app-trial" style={{ color: 'var(--color-success)', fontWeight: 500 }}>{app.trial_text}</span>
                                        <span className="app-price" style={{ fontWeight: 600 }}>{app.price_text}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </DashboardLayout>
    )
}

export default Marketplace
