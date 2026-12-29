import React from 'react'
import { Link } from 'react-router-dom'
import { ResponsiveCopy } from 'synolic.core/blueprints'
import { BrandLogo } from 'synolic.core/theme'
import { Search, ArrowRight, CheckCircle, BarChart2, Globe, Sparkles, Users, TrendingUp, Shield } from 'lucide-react'

const Portal = () => {
    return (
        <div className="portal-wrapper" style={{
            height: '100dvh',
            background: 'linear-gradient(150deg, #1E1B4B 0%, #312E81 40%, #4338CA 100%)',
            color: 'white',
            overflowY: 'auto',
            overflowX: 'hidden',
        }}>
            {/* Header / Nav */}
            <header className="portal-header" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem 3rem',
                position: 'relative',
                zIndex: 10,
            }}>
                <div className="logo">
                    <span className="logo-tile"><BrandLogo className="object-contain" sizePx={32} /></span>
                    <span className="logo-text" style={{ fontWeight: 800, fontSize: '1.3rem' }}>Rudins Reach</span>
                </div>
                <div className="portal-actions" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <a href="#features" className="nav-link">Features</a>
                    <a href="#" className="nav-link">Pricing</a>
                    <a href="#" className="nav-link">Enterprise</a>
                    <a href="/dashboard" className="btn btn-secondary btn-sm" style={{ background: 'transparent', borderColor: 'rgba(255,255,255,0.3)', color: 'white' }}>Sign in</a>
                    <Link to="/dashboard" className="btn btn-lg" style={{ background: 'var(--brand-orange)', color: 'var(--accent-fg)', fontWeight: 700, border: 'none', padding: '10px 24px', fontSize: '0.9rem' }}>Try It Free →</Link>
                </div>
            </header>

            {/* Hero */}
            <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 3rem', position: 'relative' }}>
                <section style={{ padding: '5rem 0 4rem', position: 'relative' }}>
                    <div className="hero-split">
                        <div style={{ position: 'relative', zIndex: 2 }}>
                            <div style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                background: 'rgba(255,255,255,0.1)',
                                padding: '6px 14px',
                                borderRadius: '20px',
                                fontSize: '0.8rem',
                                marginBottom: '1.5rem',
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(255,255,255,0.1)'
                            }}>
                                <Sparkles size={14} color="#F59E0B" />
                                <span>AI-Powered SEO Intelligence</span>
                            </div>

                            <h1 style={{
                                fontSize: '3.5rem',
                                fontWeight: 800,
                                lineHeight: 1.08,
                                marginBottom: '1.5rem',
                                letterSpacing: '-0.02em',
                            }}>
                                Own <span style={{ color: '#4ADE80' }}>every</span><br />
                                <span style={{ color: '#4ADE80' }}>search</span><br />
                                experience
                            </h1>

                            <p style={{
                                fontSize: '1.15rem',
                                color: 'rgba(255,255,255,0.75)',
                                lineHeight: 1.6,
                                marginBottom: '2rem',
                                maxWidth: '460px',
                            }}>
                                <ResponsiveCopy
                                    desktop="Get measurable results from online marketing. SEO, content, competitor research, PPC, and social media — all in one platform."
                                    mobile="SEO, content, ads and social in one platform."
                                />
                            </p>

                            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem' }}>
                                <Link to="/dashboard" className="btn btn-lg" style={{
                                    background: 'var(--brand-orange)',
                                    color: 'var(--accent-fg)',
                                    fontWeight: 700,
                                    border: 'none',
                                    boxShadow: '0 4px 20px rgba(255, 100, 45, 0.4)',
                                    fontSize: '1rem',
                                    padding: '14px 32px',
                                    textDecoration: 'none',
                                }}>
                                    Try Free For 7 Days
                                </Link>
                                <button className="btn btn-lg" style={{
                                    background: 'rgba(255,255,255,0.1)',
                                    color: 'white',
                                    border: '1px solid rgba(255,255,255,0.2)',
                                    fontWeight: 600,
                                    backdropFilter: 'blur(10px)',
                                    fontSize: '1rem',
                                    padding: '14px 32px',
                                }}>
                                    Live Demo
                                </button>
                            </div>

                            <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>
                                {['No credit card required', 'Cancel anytime', 'Free trial'].map((t, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        <CheckCircle size={14} color="#4ADE80" />
                                        <span>{t}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Hero Right — Domain Input Card */}
                        <div style={{ position: 'relative', zIndex: 2 }}>
                            <div style={{
                                background: 'white',
                                borderRadius: '16px',
                                padding: '2rem',
                                color: '#191B23',
                                boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
                            }}>
                                <div style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', color: '#6B7280', marginBottom: '0.25rem' }}>Domain</div>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>Enter a domain or subdomain</h3>
                                <div style={{
                                    display: 'flex',
                                    border: '2px solid #E5E7EB',
                                    borderRadius: '8px',
                                    overflow: 'hidden',
                                    marginBottom: '1.5rem',
                                }}>
                                    <input type="text" placeholder="example.com" style={{
                                        flex: 1,
                                        padding: '0.85rem 1rem',
                                        border: 'none',
                                        outline: 'none',
                                        fontSize: '1rem',
                                        color: '#191B23',
                                    }} />
                                    <Link to="/dashboard" style={{
                                        background: 'var(--brand-orange)',
                                        color: 'var(--accent-fg)',
                                        padding: '0.85rem 1.5rem',
                                        border: 'none',
                                        fontWeight: 700,
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '6px',
                                        textDecoration: 'none',
                                        fontSize: '0.9rem',
                                    }}>
                                        Analyze <ArrowRight size={16} />
                                    </Link>
                                </div>

                                {/* Mini metrics preview */}
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                                    {[
                                        { label: 'Authority Score', value: '—', icon: <Shield size={16} color="#6366F1" /> },
                                        { label: 'Organic Traffic', value: '—', icon: <TrendingUp size={16} color="#008B4B" /> },
                                        { label: 'Backlinks', value: '—', icon: <Globe size={16} color="#006DFF" /> },
                                    ].map((m, i) => (
                                        <div key={i} style={{
                                            textAlign: 'center',
                                            padding: '0.75rem',
                                            background: '#F9FAFB',
                                            borderRadius: '8px',
                                        }}>
                                            <div style={{ marginBottom: '0.25rem' }}>{m.icon}</div>
                                            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#191B23' }}>{m.value}</div>
                                            <div style={{ fontSize: '0.7rem', color: '#6B7280' }}>{m.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Background Glow */}
                    <div style={{
                        position: 'absolute',
                        top: '-20%',
                        right: '-10%',
                        width: '600px',
                        height: '600px',
                        background: 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 70%)',
                        pointerEvents: 'none',
                        zIndex: 0,
                    }} />
                    <div style={{
                        position: 'absolute',
                        bottom: '-30%',
                        left: '-5%',
                        width: '400px',
                        height: '400px',
                        background: 'radial-gradient(circle, rgba(255,100,45,0.15) 0%, transparent 70%)',
                        pointerEvents: 'none',
                        zIndex: 0,
                    }} />
                </section>

                {/* Stats Bar */}
                <section style={{
                    padding: '2rem 3rem',
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: '16px',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
                    gap: '2rem',
                    textAlign: 'center',
                    marginBottom: '4rem',
                    border: '1px solid rgba(255,255,255,0.08)',
                    backdropFilter: 'blur(10px)',
                }}>
                    {[
                        { value: '10M+', label: 'Users worldwide' },
                        { value: '26B', label: 'Keywords in database' },
                        { value: '808M', label: 'Domain profiles' },
                        { value: '43T', label: 'Backlinks analyzed' },
                    ].map((stat, i) => (
                        <div key={i}>
                            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'white', marginBottom: '0.25rem' }}>{stat.value}</div>
                            <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>{stat.label}</div>
                        </div>
                    ))}
                </section>

                {/* Features Section */}
                <section id="features" style={{ paddingBottom: '4rem' }}>
                    <h2 style={{ fontSize: '2rem', fontWeight: 800, textAlign: 'center', marginBottom: '0.5rem' }}>Everything you need to dominate search</h2>
                    <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.6)', marginBottom: '3rem', fontSize: '1.1rem' }}>55+ tools for SEO, PPC, content, social media, and competitive research.</p>

                    <div className="grid-3">
                        {[
                            { title: 'SEO Toolkit', desc: 'Boost organic traffic with domain analytics, keyword research, backlink audit, and site audit tools.', icon: <Search size={24} />, color: '#006DFF' },
                            { title: 'Content Marketing', desc: 'Plan and execute a winning content strategy with topic research and AI writing assistant.', icon: <BarChart2 size={24} />, color: '#008B4B' },
                            { title: 'Competitive Research', desc: 'Discover competitors\' strategies in display advertising, organic search, and paid search.', icon: <Users size={24} />, color: '#E91E63' },
                            { title: 'Advertising Toolkit', desc: 'Launch smarter PPC campaigns with keyword research and ad analysis tools.', icon: <TrendingUp size={24} />, color: '#E8A800' },
                            { title: 'Social Media', desc: 'Schedule and post across platforms. Track performance and find influencers.', icon: <Globe size={24} />, color: '#6366F1' },
                            { title: 'AI-Powered Insights', desc: 'Leverage AI to get actionable recommendations, content ideas, and optimization tips.', icon: <Sparkles size={24} />, color: '#FF642D' },
                        ].map((feat, i) => (
                            <div key={i} style={{
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid rgba(255,255,255,0.08)',
                                borderRadius: '12px',
                                padding: '1.5rem',
                                backdropFilter: 'blur(10px)',
                                transition: 'transform 0.2s, border-color 0.2s',
                                cursor: 'pointer',
                            }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.transform = 'translateY(-4px)';
                                    e.currentTarget.style.borderColor = feat.color;
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.transform = '';
                                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                                }}
                            >
                                <div style={{
                                    width: '48px',
                                    height: '48px',
                                    borderRadius: '12px',
                                    background: `color-mix(in srgb, ${feat.color} 13%, transparent)`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: feat.color,
                                    marginBottom: '1rem',
                                }}>
                                    {feat.icon}
                                </div>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>{feat.title}</h3>
                                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>{feat.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CTA */}
                <section style={{
                    textAlign: 'center',
                    padding: '4rem 0',
                    borderTop: '1px solid rgba(255,255,255,0.08)',
                }}>
                    <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>Ready to grow your online presence?</h2>
                    <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '2rem', fontSize: '1.1rem' }}>Join 10 million marketers who use Rudins Reach to get measurable results.</p>
                    <Link to="/dashboard" className="btn btn-lg" style={{
                        background: 'var(--brand-orange)',
                        color: 'var(--accent-fg)',
                        fontWeight: 700,
                        border: 'none',
                        boxShadow: '0 4px 20px rgba(255, 100, 45, 0.4)',
                        fontSize: '1.05rem',
                        padding: '16px 40px',
                        textDecoration: 'none',
                    }}>
                        Start your free trial →
                    </Link>
                </section>
            </main>
        </div>
    )
}

export default Portal
