import React from 'react'
import { Link } from 'react-router-dom'
import DashboardLayout from '../components/Layout/DashboardLayout'
import { TrafficSidebar, ContentSidebar, SocialSidebar, AdSidebar, LocalSidebar, PRSidebar, AgencySidebar } from '../components/Layout/NewSidebars'
import { ExternalLink, BarChart2, PenTool, MessageCircle, MousePointerClick, MapPin, TrendingUp, Users, Target, Megaphone, Search, FileText, AlertCircle, Edit3, Zap, MessageSquare, Calendar, Globe, Bell, Settings, Eye, ArrowRight, Briefcase } from 'lucide-react'

// Reusable Dashboard Header
const Header = ({ title, icon: Icon, badgeColor = 'badge-purple' }: { title: string, icon: any, badgeColor?: string }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <h1 style={{ fontSize: '1.3rem', fontWeight: 700 }}>{title}</h1>
            <ExternalLink size={14} color="var(--text-tertiary)" />
        </div>
    </div>
)

// Reusable Metric Card (Mock Data)
const MetricCard = ({ label, value, subtext }: { label: string, value: string, subtext?: string }) => (
    <div className="card">
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{label}</div>
        <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>{value}</div>
        {subtext && <div style={{ fontSize: '0.8rem', color: 'var(--color-success)', fontWeight: 500 }}>{subtext}</div>}
    </div>
)

export const TrafficDashboard = () => (
    <DashboardLayout SidebarComponent={TrafficSidebar}>
        <div className="content-scrollable">
            {/* Hero Header */}
            <div style={{ marginBottom: '3rem', marginTop: '1rem' }}>
                <span className="badge badge-purple" style={{ marginBottom: '1rem', display: 'inline-block' }}>Get Started</span>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem', color: 'var(--text-primary)', lineHeight: '1.2' }}>
                    Traffic & Market insights that deliver results
                </h1>
                <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '800px' }}>
                    Instantly reveal what's working for your competitors and how to grow faster.
                </p>
            </div>

            {/* My Folders Section */}
            <div style={{ marginBottom: '3rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>My Folders</h2>
                    <button className="btn btn-primary btn-sm">
                        + Create folder
                    </button>
                </div>

                {/* Folder Item */}
                <div className="card glass-card" style={{ padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            background: 'var(--bg-body)',
                            borderRadius: '4px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <span style={{ fontWeight: 'bold', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>CB</span>
                        </div>
                        <div>
                            <div style={{ fontWeight: '600', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>cloudbaud.com</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                    <Globe size={12} /> Worldwide
                                </span>
                                <span style={{
                                    fontSize: '0.7rem',
                                    background: 'rgba(99, 102, 241, 0.1)',
                                    color: 'var(--brand-indigo)',
                                    padding: '0.1rem 0.4rem',
                                    borderRadius: '10px',
                                    border: '1px solid rgba(99, 102, 241, 0.2)'
                                }}>
                                    cloudbaud.com Main
                                </span>
                            </div>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)' }}>
                        <Bell size={18} style={{ cursor: 'pointer' }} />
                        <Settings size={18} style={{ cursor: 'pointer' }} />
                    </div>
                </div>
            </div>

            {/* Explore in One Click */}
            <div style={{ marginBottom: '4rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem', color: 'var(--text-primary)', textAlign: 'center' }}>Explore in One Click</h2>
                <div className="grid-4">

                    {/* Card 1 */}
                    <div className="card glass-card hover-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                        <div style={{ marginBottom: '1rem', background: 'rgba(99, 102, 241, 0.1)', width: 'fit-content', padding: '0.75rem', borderRadius: '8px' }}>
                            <BarChart2 size={24} color="var(--brand-indigo)" />
                        </div>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.75rem' }}>Traffic Sources & Engagement</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6', flex: 1, marginBottom: '1.5rem' }}>
                            See the channels bringing traffic to competitors and how visitors engage on their websites.
                        </p>
                        <Link to="/tools/traffic/traffic-analytics" style={{ textDecoration: 'none', color: 'var(--brand-indigo)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.9rem' }}>
                            Start now <ArrowRight size={14} />
                        </Link>
                    </div>

                    {/* Card 2 */}
                    <div className="card glass-card hover-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                        <div style={{ marginBottom: '1rem', background: 'rgba(16, 185, 129, 0.1)', width: 'fit-content', padding: '0.75rem', borderRadius: '8px' }}>
                            <TrendingUp size={24} color="var(--color-success)" />
                        </div>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.75rem' }}>Market & Industry Benchmarking</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6', flex: 1, marginBottom: '1.5rem' }}>
                            Compare your market position, growth, and reach across 190+ markets to spot gaps and scale.
                        </p>
                        <Link to="/tools/traffic/market-overview" style={{ textDecoration: 'none', color: 'var(--color-success)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.9rem' }}>
                            Start now <ArrowRight size={14} />
                        </Link>
                    </div>

                    {/* Card 3 */}
                    <div className="card glass-card hover-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                        <div style={{ marginBottom: '1rem', background: 'rgba(236, 72, 153, 0.1)', width: 'fit-content', padding: '0.75rem', borderRadius: '8px' }}>
                            <Users size={24} color="var(--chart-pink)" />
                        </div>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.75rem' }}>Audience Insights</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6', flex: 1, marginBottom: '1.5rem' }}>
                            Explore audience demographics, behavior, income, and interests to refine targeting.
                        </p>
                        <Link to="/tools/traffic/audience-overview" style={{ textDecoration: 'none', color: 'var(--chart-pink)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.9rem' }}>
                            Start now <ArrowRight size={14} />
                        </Link>
                    </div>

                    {/* Card 4 */}
                    <div className="card glass-card hover-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                        <div style={{ marginBottom: '1rem', background: 'rgba(245, 158, 11, 0.1)', width: 'fit-content', padding: '0.75rem', borderRadius: '8px' }}>
                            <Eye size={24} color="var(--color-warning)" />
                        </div>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.75rem' }}>Competitor Monitoring</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6', flex: 1, marginBottom: '1.5rem' }}>
                            Get automated alerts on competitor campaigns, content, and shifts—so you can react first.
                        </p>
                        <Link to="/tools/traffic/eyeon" style={{ textDecoration: 'none', color: 'var(--color-warning)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.9rem' }}>
                            Start now <ArrowRight size={14} />
                        </Link>
                    </div>

                </div>
            </div>

            {/* API Banner */}
            <div className="card glass-card" style={{ padding: '3rem', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'relative', zIndex: 1, maxWidth: '60%' }}>
                    <h2 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '1rem', color: 'var(--text-primary)' }}>
                        Traffic & Market Data — Use It Your Way: API or AI
                    </h2>
                    <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.6' }}>
                        From classic API integrations to instant AI conversations — get insights from Traffic & Market data any way you prefer.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button className="btn btn-primary" style={{ padding: '0.75rem 1.5rem' }}>
                            <Zap size={16} style={{ marginRight: '0.5rem' }} /> Connect now
                        </button>
                        <button className="btn btn-secondary" style={{ padding: '0.75rem 1.5rem' }}>
                            Learn more about API
                        </button>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    right: '-5%',
                    transform: 'translateY(-50%)',
                    width: '300px',
                    height: '300px',
                    background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, rgba(0,0,0,0) 70%)',
                    pointerEvents: 'none'
                }}></div>
            </div>
        </div>
    </DashboardLayout>
)

export const ContentDashboard = () => (
    <DashboardLayout SidebarComponent={ContentSidebar}>
        <div className="content-scrollable">
            <Header title="Content Marketing Toolkit" icon={PenTool} />

            <div style={{ padding: '0 0 2rem' }}>
                <div style={{ marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>Strategy</h2>
                    <div className="grid-3">
                        <Link to="/tools/content/topic-research" className="card glass-card hover-card" style={{ cursor: 'pointer', display: 'block' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '0.5rem', borderRadius: '8px' }}>
                                    <Target size={20} color="var(--brand-indigo)" />
                                </div>
                            </div>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem' }}>Topic Research</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '1.5rem' }}>
                                Find millions of content ideas. Discover the most popular headlines, questions, and related searches.
                            </p>
                            <span className="btn btn-primary btn-sm" style={{ width: '100%' }}>Get Content Ideas</span>
                        </Link>

                        <Link to="/tools/content/seo-content-template" className="card glass-card hover-card" style={{ cursor: 'pointer', display: 'block' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '0.5rem', borderRadius: '8px' }}>
                                    <FileText size={20} color="var(--color-success)" />
                                </div>
                            </div>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem' }}>SEO Content Template</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '1.5rem' }}>
                                Get actionable recommendations for SEO-friendly content based on your target keywords.
                            </p>
                            <span className="btn btn-secondary btn-sm" style={{ width: '100%' }}>Create Template</span>
                        </Link>

                        <Link to="/tools/content/content-audit" className="card glass-card hover-card" style={{ cursor: 'pointer', display: 'block' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <div style={{ background: 'rgba(239, 68, 68, 0.1)', padding: '0.5rem', borderRadius: '8px' }}>
                                    <AlertCircle size={20} color="var(--color-error)" />
                                </div>
                            </div>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem' }}>Content Audit</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '1.5rem' }}>
                                Audit your website content to identify pages that need improvement, consolidation, or updates.
                            </p>
                            <span className="btn btn-secondary btn-sm" style={{ width: '100%' }}>Audit Content</span>
                        </Link>
                    </div>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>Execution</h2>
                    <div className="grid-3">
                        <Link to="/tools/content/seo-writing-assistant" className="card glass-card hover-card" style={{ cursor: 'pointer', display: 'block' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <div style={{ background: 'rgba(245, 158, 11, 0.1)', padding: '0.5rem', borderRadius: '8px' }}>
                                    <Edit3 size={20} color="var(--color-warning)" />
                                </div>
                            </div>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem' }}>SEO Writing Assistant</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '1.5rem' }}>
                                Check your content's SEO potential and readability in real-time as you write.
                            </p>
                            <span className="btn btn-secondary btn-sm" style={{ width: '100%' }}>Check Content</span>
                        </Link>

                        <Link to="/tools/content/contentshake-ai" className="card glass-card hover-card" style={{ cursor: 'pointer', display: 'block' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '0.5rem', borderRadius: '8px' }}>
                                    <Zap size={20} color="var(--chart-blue)" />
                                </div>
                            </div>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem' }}>ContentShake AI</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '1.5rem' }}>
                                Generate SEO-rich content ideas and articles with AI.
                            </p>
                            <span className="btn btn-primary btn-sm" style={{ width: '100%' }}>Start Writing</span>
                        </Link>

                        <Link to="/tools/content/brand-monitoring" className="card glass-card hover-card" style={{ cursor: 'pointer', display: 'block' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <div style={{ background: 'rgba(139, 92, 246, 0.1)', padding: '0.5rem', borderRadius: '8px' }}>
                                    <MessageSquare size={20} color="#8b5cf6" />
                                </div>
                            </div>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem' }}>Brand Monitoring</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '1.5rem' }}>
                                Track mentions of your brand and competitors across the web and social media.
                            </p>
                            <span className="btn btn-secondary btn-sm" style={{ width: '100%' }}>Set Up Tracking</span>
                        </Link>

                        <Link to="/tools/content/content-optimizer" className="card glass-card hover-card" style={{ cursor: 'pointer', display: 'block' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '0.5rem', borderRadius: '8px' }}>
                                    <Edit3 size={20} color="var(--chart-blue)" />
                                </div>
                            </div>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem' }}>Content Optimizer</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '1.5rem' }}>
                                Optimize your content for search engines and users with real-time suggestions.
                            </p>
                            <span className="btn btn-secondary btn-sm" style={{ width: '100%' }}>Optimize Content</span>
                        </Link>

                        <Link to="/tools/content/post-tracking" className="card glass-card hover-card" style={{ cursor: 'pointer', display: 'block' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '0.5rem', borderRadius: '8px' }}>
                                    <TrendingUp size={20} color="var(--color-success)" />
                                </div>
                            </div>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem' }}>Post Tracking</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '1.5rem' }}>
                                Track the performance of your articles on external websites.
                            </p>
                            <span className="btn btn-secondary btn-sm" style={{ width: '100%' }}>Track Posts</span>
                        </Link>
                    </div>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>Management</h2>
                    <div className="grid-3">
                        <Link to="/tools/content/marketing-calendar" className="card glass-card hover-card" style={{ cursor: 'pointer', display: 'block' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <div style={{ background: 'rgba(236, 72, 153, 0.1)', padding: '0.5rem', borderRadius: '8px' }}>
                                    <Calendar size={20} color="var(--chart-pink)" />
                                </div>
                            </div>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem' }}>Marketing Calendar</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '1.5rem' }}>
                                Plan, collaborate, and schedule your content marketing activities.
                            </p>
                            <span className="btn btn-secondary btn-sm" style={{ width: '100%' }}>Open Calendar</span>
                        </Link>

                        <Link to="/tools/content/my-content" className="card glass-card hover-card" style={{ cursor: 'pointer', display: 'block' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '0.5rem', borderRadius: '8px' }}>
                                    <FileText size={20} color="var(--brand-indigo)" />
                                </div>
                            </div>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem' }}>My Content</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '1.5rem' }}>
                                Manage your content drafts and published articles in one place.
                            </p>
                            <span className="btn btn-secondary btn-sm" style={{ width: '100%' }}>Go to My Content</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    </DashboardLayout>
)

export const SocialDashboard = () => (
    <DashboardLayout SidebarComponent={SocialSidebar}>
        <div className="content-scrollable">
            <Header title="Social Media Tracker" icon={MessageCircle} />
            <div className="seo-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                <MetricCard label="Total Audience" value="45.2K" subtext="+240" />
                <MetricCard label="Engagement" value="3.8%" subtext="+0.2%" />
                <MetricCard label="Activity" value="12 Posts" />
                <MetricCard label="Mentions" value="89" />
            </div>
        </div>
    </DashboardLayout>
)

export const AdDashboard = () => (
    <DashboardLayout SidebarComponent={AdSidebar}>
        <div className="content-scrollable">
            <Header title="Advertising Research" icon={MousePointerClick} />

            {/* Domain Analysis Input */}
            <div className="card glass-card" style={{ marginBottom: '2rem', padding: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ flex: 1, position: 'relative' }}>
                    <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                    <input
                        type="text"
                        placeholder="Enter domain, URL or keyword"
                        style={{
                            width: '100%',
                            padding: '0.75rem 1rem 0.75rem 3rem',
                            background: 'var(--bg-body)',
                            border: '1px solid var(--border-light)',
                            borderRadius: '6px',
                            color: 'var(--text-primary)',
                            fontSize: '0.95rem'
                        }}
                    />
                </div>
                <button className="btn btn-primary" style={{ padding: '0.75rem 2rem' }}>Analyze</button>
            </div>

            {/* Key Metrics */}
            <div className="grid-4" style={{ marginBottom: '1.5rem' }}>
                <MetricCard label="Est. Paid Traffic" value="2.3K" subtext="-12% vs last month" />
                <MetricCard label="Paid Keywords" value="156" subtext="+5 new" />
                <MetricCard label="Est. Cost" value="$4.5K" subtext="$1.96 CPC avg" />
                <MetricCard label="Avg. Ad Position" value="2.4" subtext="Stable" />
            </div>

            {/* Visual Widgets */}
            <div className="grid-2-1" style={{ marginBottom: '1.5rem' }}>
                {/* Chart Area */}
                <div className="card glass-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <h3 className="widget-title" style={{ fontSize: '1.1rem', fontWeight: 600 }}>Paid Search Trends</h3>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', gap: '0.5rem' }}>
                            <span style={{ padding: '0.2rem 0.6rem', background: 'var(--bg-body)', borderRadius: '4px', color: 'var(--text-primary)' }}>1M</span>
                            <span style={{ padding: '0.2rem 0.6rem', cursor: 'pointer' }}>6M</span>
                            <span style={{ padding: '0.2rem 0.6rem', cursor: 'pointer' }}>1Y</span>
                            <span style={{ padding: '0.2rem 0.6rem', cursor: 'pointer' }}>All</span>
                        </div>
                    </div>
                    <div style={{
                        height: '250px',
                        background: 'linear-gradient(180deg, rgba(99, 102, 241, 0.1) 0%, rgba(99, 102, 241, 0) 100%)',
                        borderBottom: '1px solid var(--border-light)',
                        display: 'flex',
                        alignItems: 'end',
                        justifyContent: 'space-between',
                        padding: '0 1rem',
                        gap: '4px'
                    }}>
                        {/* Fake chart bars */}
                        {[30, 45, 35, 50, 60, 55, 70, 65, 80, 75, 60, 85].map((h, i) => (
                            <div key={i} style={{ width: '100%', height: `${h}%`, background: 'var(--brand-indigo)', opacity: 0.7, borderRadius: '2px 2px 0 0' }}></div>
                        ))}
                    </div>
                </div>

                {/* Top Keywords */}
                <div className="card glass-card">
                    <h3 className="widget-title" style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>Top Paid Keywords</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                        {[
                            { kw: 'marketing automation', vol: '12K', cpc: '$12.50' },
                            { kw: 'crm software', vol: '8.5K', cpc: '$24.00' },
                            { kw: 'email marketing', vol: '45K', cpc: '$4.20' },
                            { kw: 'sales pipeline', vol: '3.2K', cpc: '$18.90' },
                            { kw: 'lead generation tools', vol: '6.1K', cpc: '$15.75' }
                        ].map((item, i) => (
                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
                                <span style={{ color: 'var(--brand-indigo)' }}>{item.kw}</span>
                                <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                                    <span>{item.vol}</span>
                                    <span>{item.cpc}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid-2">
                {/* Competitors */}
                <div className="card glass-card">
                    <h3 className="widget-title" style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>Main Paid Competitors</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {[
                            { name: 'hubspot.com', common: 412, ads: '5.2K' },
                            { name: 'salesforce.com', common: 389, ads: '12.8K' },
                            { name: 'zoho.com', common: 245, ads: '1.3K' },
                            { name: 'pipedrive.com', common: 156, ads: '890' }
                        ].map((comp, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <div style={{ width: '32px', height: '32px', background: 'var(--bg-body)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold' }}>
                                        {comp.name[0].toUpperCase()}
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.95rem', fontWeight: 500 }}>{comp.name}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{comp.common} common keywords</div>
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{comp.ads}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Ads</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Sample Ads */}
                <div className="card glass-card">
                    <h3 className="widget-title" style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>Sample Text Ads</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {[
                            { title: 'Best CRM for Small Business', desc: 'Manage leads, close deals, and grow. Try free for 14 days. No credit card required.', display: 'www.example.com/crm/signup' },
                            { title: '#1 Marketing Automation Tool', desc: 'Automate your marketing campaigns with ease. Email, social, and more all in one place.', display: 'www.example.com/marketing' }
                        ].map((ad, i) => (
                            <div key={i} style={{ background: 'var(--bg-body)', padding: '1rem', borderRadius: '6px', border: '1px solid var(--border-light)' }}>
                                <div style={{ color: 'var(--color-success)', fontSize: '0.75rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>Ad</div>
                                <div style={{ color: 'var(--brand-indigo)', fontSize: '1rem', fontWeight: 600, marginBottom: '0.25rem', textDecoration: 'underline' }}>{ad.title}</div>
                                <div style={{ color: 'var(--color-success)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>{ad.display}</div>
                                <div style={{ color: 'var(--text-primary)', fontSize: '0.9rem', lineHeight: '1.4' }}>{ad.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </DashboardLayout>
)

export const LocalDashboard = () => (
    <DashboardLayout SidebarComponent={LocalSidebar}>
        <div className="content-scrollable">
            <Header title="Local Dashboard" icon={MapPin} />

            {/* Hero Section */}
            <div style={{
                background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                borderRadius: '12px',
                padding: '3rem 2rem',
                marginBottom: '2rem',
                color: 'white',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem', lineHeight: '1.2' }}>Automate your local growth</h1>
                    <p style={{ fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto 2rem auto', opacity: '0.9', lineHeight: '1.6' }}>
                        From Google to AI search—show up everywhere local customers search, with optimized Google Business Profile, listings, reviews, and rankings.
                    </p>

                    <div style={{
                        display: 'flex',
                        maxWidth: '600px',
                        margin: '0 auto',
                        background: 'white',
                        borderRadius: '8px',
                        padding: '0.5rem',
                        boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
                    }}>
                        <div style={{ position: 'relative', flex: 1 }}>
                            <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                            <input
                                type="text"
                                placeholder="Enter business name"
                                style={{
                                    width: '100%',
                                    border: 'none',
                                    padding: '0.75rem 1rem 0.75rem 3rem',
                                    fontSize: '1rem',
                                    outline: 'none',
                                    color: 'var(--text-primary)'
                                }}
                            />
                        </div>
                        <button className="btn btn-primary" style={{ padding: '0.75rem 2rem', borderRadius: '6px', fontWeight: 'bold' }}>
                            Get free audit
                        </button>
                    </div>
                </div>

                {/* Background Pattern */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    opacity: 0.1,
                    backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)',
                    backgroundSize: '30px 30px'
                }} />
            </div>

            {/* Feature Cards Grid */}
            <div className="grid-2" style={{ marginBottom: '2rem' }}>
                {/* Listing Management */}
                <div className="card glass-card hover-card" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '0.75rem', borderRadius: '12px' }}>
                            <FileText size={24} color="var(--brand-indigo)" />
                        </div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Listing Management</h3>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '1.5rem', flex: 1 }}>
                        Distribute your business data to 150+ authoritative directories. Keep your hours, address, and photos consistent everywhere.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            {['Google', 'Facebook', 'Yelp', 'Apple'].map(n => (
                                <span key={n} style={{ fontSize: '0.75rem', background: 'var(--bg-card-hover)', padding: '0.25rem 0.5rem', borderRadius: '4px', color: 'var(--text-primary)' }}>{n}</span>
                            ))}
                        </div>
                        <button className="btn btn-secondary btn-sm">Check Listings</button>
                    </div>
                </div>

                {/* Review Management */}
                <div className="card glass-card hover-card" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '0.75rem', borderRadius: '12px' }}>
                            <MessageSquare size={24} color="var(--color-success)" />
                        </div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Review Management</h3>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '1.5rem', flex: 1 }}>
                        Monitor and reply to reviews from multiple platforms in one place. Use AI to generate professional responses instantly.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ fontSize: '0.9rem', color: 'var(--color-success)', fontWeight: '600' }}>
                            <span style={{ marginRight: '0.5rem' }}>★ 4.8</span>
                            <span style={{ color: 'var(--text-secondary)', fontWeight: '400' }}>Avg. Rating</span>
                        </div>
                        <button className="btn btn-secondary btn-sm">Manage Reviews</button>
                    </div>
                </div>

                {/* Map Rank Tracker */}
                <div className="card glass-card hover-card" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <div style={{ background: 'rgba(239, 68, 68, 0.1)', padding: '0.75rem', borderRadius: '12px' }}>
                            <MapPin size={24} color="var(--color-error)" />
                        </div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Map Rank Tracker</h3>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '1.5rem', flex: 1 }}>
                        See exactly where you rank in your local area with a precision heat map. Track progress down to the street level.
                    </p>
                    <button className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }}>View Heat Map</button>
                </div>

                {/* GBP Optimization */}
                <div className="card glass-card hover-card" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <div style={{ background: 'rgba(245, 158, 11, 0.1)', padding: '0.75rem', borderRadius: '12px' }}>
                            <Zap size={24} color="var(--color-warning)" />
                        </div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>GBP Optimization</h3>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '1.5rem', flex: 1 }}>
                        Optimize your Google Business Profile to rank higher. Schedule posts, update photos, and track performance.
                    </p>
                    <button className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }}>Optimize Profile</button>
                </div>
            </div>

            {/* Bottom Callout */}
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-light)' }}>
                <p style={{ fontStyle: 'italic', fontSize: '1.1rem' }}>"All the tools you need to be the go-to local business in your area."</p>
            </div>
        </div>
    </DashboardLayout>
)

export const PRDashboard = () => (
    <DashboardLayout SidebarComponent={PRSidebar}>
        <div className="content-scrollable">
            <Header title="PR Toolkit" icon={Megaphone} />
            <div className="grid-3">
                <MetricCard label="Brand Mentions" value="1,240" subtext="+25% vs last month" />
                <MetricCard label="Backlinks Gained" value="45" subtext="High Authority" />
                <MetricCard label="Media Reach" value="450K" />
                <div className="card glass-card span-3">
                    <h3 className="widget-title">Brand Sentiment</h3>
                    <div style={{ height: '200px', background: 'var(--bg-card-hover)', marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
                        Sentiment Chart Placeholder
                    </div>
                </div>
            </div>
        </div>
    </DashboardLayout>
)

export const AgencyDashboard = () => (
    <DashboardLayout SidebarComponent={AgencySidebar}>
        <div className="content-scrollable">
            <Header title="Agency Solutions" icon={Briefcase} />

            {/* Top Metrics */}
            <div className="grid-4" style={{ marginBottom: '1.5rem' }}>
                <MetricCard label="Active Clients" value="12" subtext="+2 this month" />
                <MetricCard label="Projects" value="28" subtext="4 due this week" />
                <MetricCard label="Leads" value="156" subtext="12 new today" />
                <MetricCard label="Revenue" value="$45.2K" subtext="+15% vs last month" />
            </div>

            {/* Main Content */}
            <div className="grid-2-1">
                {/* Client List */}
                <div className="card glass-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h3 className="widget-title">Active Clients</h3>
                        <button className="btn btn-secondary btn-sm">View All</button>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {[
                            { name: 'Acme Corp', status: 'Active', project: 'SEO Audit', date: 'Due Tomorrow' },
                            { name: 'Globex Inc', status: 'Review', project: 'Content Strategy', date: 'Due in 3 days' },
                            { name: 'Soylent Corp', status: 'Active', project: 'PPC Campaign', date: 'Ongoing' },
                            { name: 'Umbrella Corp', status: 'Hold', project: 'PR Crisis', date: 'On Hold' }
                        ].map((client, i) => (
                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                                <div>
                                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{client.name}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{client.project}</div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <span style={{
                                        fontSize: '0.75rem',
                                        padding: '0.2rem 0.5rem',
                                        borderRadius: '4px',
                                        background: client.status === 'Active' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                                        color: client.status === 'Active' ? 'var(--color-success)' : 'var(--color-error)'
                                    }}>
                                        {client.status}
                                    </span>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>{client.date}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Lead Gen / Activity */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="card glass-card">
                        <h3 className="widget-title" style={{ marginBottom: '1rem' }}>Lead Generation</h3>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', padding: '1rem 0' }}>
                            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--brand-indigo)' }}>12</div>
                            <div style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>High Quality Leads</div>
                            <Link to="/tools/agency/crm" className="btn btn-primary btn-sm" style={{ textDecoration: 'none', display: 'inline-block' }}>Go to CRM</Link>
                        </div>
                    </div>

                    <div className="card glass-card">
                        <h3 className="widget-title" style={{ marginBottom: '1rem' }}>Client Portal</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                            Your clients viewed reports 45 times this week.
                        </p>
                        <button className="btn btn-secondary btn-sm" style={{ width: '100%' }}>Manage Portal</button>
                    </div>
                </div>
            </div>
        </div>
    </DashboardLayout>
)


