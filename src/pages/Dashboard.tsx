import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import DashboardLayout from '../components/Layout/DashboardLayout'
import {
    Search, FolderPlus, Share2, ChevronDown, ChevronRight, LayoutGrid,
    Globe, MapPin, FileText, Share, Megaphone, ExternalLink, MoreVertical,
    Plus, Sparkles, TrendingUp, BarChart2, PenTool, MousePointerClick,
    ArrowUpRight, CheckCircle
} from 'lucide-react'

interface Project {
    id: number;
    domain: string;
    site_health: number;
    visibility: number;
    backlinks: number;
    mentions: number;
    organic_traffic_text: string;
    ai_visibility_text: string;
}

// Mini sparkline SVG component
const Sparkline = ({ data, color = 'var(--chart-blue)', width = 80, height = 24 }: { data: number[], color?: string, width?: number, height?: number }) => {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    const points = data.map((v, i) => {
        const x = (i / (data.length - 1)) * width;
        const y = height - ((v - min) / range) * (height - 4) - 2;
        return `${x},${y}`;
    }).join(' ');

    return (
        <svg width={width} height={height} style={{ display: 'block' }}>
            <polyline points={points} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
};

const Dashboard = () => {
    const [copilotOpen, setCopilotOpen] = useState(false);
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                await new Promise(r => setTimeout(r, 400));
                setProjects([{
                    id: 1,
                    domain: 'cloudbaud.com',
                    site_health: 93,
                    visibility: 100,
                    backlinks: 116,
                    mentions: 12,
                    organic_traffic_text: '1.2K',
                    ai_visibility_text: 'High'
                }]);
            } catch (e) {
                console.error("Error", e);
            } finally {
                setLoading(false);
            }
        };
        fetchProjects();
    }, []);

    return (
        <DashboardLayout>
            <div className="content-scrollable">

                {/* Feature Cards — Semrush "Quick Access" Row */}
                <div className="grid-3" style={{ marginBottom: '2rem' }}>
                    {[
                        { title: 'SERP Gap Analyzer', desc: 'Expose competitor weaknesses and sharpen your ranking strategy.', icon: <LayoutGrid size={22} />, color: 'var(--brand-indigo)', badge: 'For you' },
                        { title: 'Traffic & Market', desc: 'Track competitors, analyze markets, uncover growth opportunities.', icon: <Globe size={22} />, color: 'var(--chart-blue)', badge: null },
                        { title: 'Local SEO', desc: 'Manage reviews, boost local search visibility, track local competitors.', icon: <MapPin size={22} />, color: 'var(--brand-orange)', badge: null },
                        { title: 'Content Marketing', desc: 'Create SEO-friendly content with AI and competitive data.', icon: <PenTool size={22} />, color: 'var(--color-success)', badge: null },
                        { title: 'Social Media', desc: 'Find influencers and manage the entire social media cycle.', icon: <Share size={22} />, color: 'var(--chart-pink)', badge: null },
                        { title: 'Advertising', desc: 'Research competitors, launch and optimize Google and Meta ads.', icon: <MousePointerClick size={22} />, color: 'var(--color-warning)', badge: null },
                    ].map((card, i) => (
                        <div key={i} className="card animate-in" style={{
                            cursor: 'pointer',
                            transition: 'box-shadow 0.2s, transform 0.2s',
                        }}
                            onMouseEnter={e => {
                                e.currentTarget.style.boxShadow = '0 8px 24px -6px rgba(0,0,0,0.1)';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.boxShadow = '';
                                e.currentTarget.style.transform = '';
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                                <div style={{
                                    background: `color-mix(in srgb, ${card.color} 9%, transparent)`,
                                    padding: '10px',
                                    borderRadius: '10px',
                                    color: card.color,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    {card.icon}
                                </div>
                                {card.badge && (
                                    <span className="badge-purple">{card.badge}</span>
                                )}
                            </div>
                            <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.4rem', color: 'var(--text-primary)' }}>{card.title}</h3>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{card.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Copilot Section */}
                <div style={{ marginBottom: '1.5rem' }}>
                    <div className="card" style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.75rem 1.25rem',
                        cursor: 'pointer',
                        background: copilotOpen ? 'linear-gradient(90deg, var(--brand-indigo-soft) 0%, #FFFFFF 100%)' : 'var(--bg-card)',
                        borderLeft: copilotOpen ? '3px solid var(--brand-indigo)' : '3px solid transparent',
                    }} onClick={() => setCopilotOpen(!copilotOpen)}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <Sparkles size={18} color="var(--brand-indigo)" />
                            <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>CopilotAI</span>
                            <span style={{ color: 'var(--text-secondary)', fontWeight: 400, fontSize: '0.85rem' }}>— your personal recommendations</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                            <span>{copilotOpen ? 'Hide' : 'Open'}</span>
                            <ChevronDown size={14} style={{ transform: copilotOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                        </div>
                    </div>

                    {copilotOpen && (
                        <div className="card" style={{ marginTop: '0.5rem', padding: '1.25rem' }}>
                            <div className="grid-3" style={{ gap: '1rem' }}>
                                {[
                                    { text: 'Fix 4 warnings found in your site audit', action: 'View Audit', type: 'warning' },
                                    { text: 'Track 3 new competitor keywords discovered', action: 'View Keywords', type: 'info' },
                                    { text: 'Your backlink profile grew +10.13% this month', action: 'View Report', type: 'success' },
                                ].map((rec, i) => (
                                    <div key={i} style={{
                                        padding: '1rem',
                                        background: rec.type === 'warning' ? 'var(--color-warning-bg)' : rec.type === 'success' ? 'var(--color-success-bg)' : 'var(--color-info-bg)',
                                        borderRadius: 'var(--radius-md)',
                                        borderLeft: `3px solid ${rec.type === 'warning' ? 'var(--color-warning)' : rec.type === 'success' ? 'var(--color-success)' : 'var(--color-info)'}`,
                                    }}>
                                        <p style={{ fontSize: '0.85rem', marginBottom: '0.75rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>{rec.text}</p>
                                        <button className="btn btn-sm btn-secondary">{rec.action}</button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Folders Section */}
                <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Projects</h2>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button className="btn btn-secondary btn-sm"><Share2 size={14} /> Share</button>
                            <button className="btn btn-primary btn-sm"><FolderPlus size={14} /> Create Folder</button>
                        </div>
                    </div>

                    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                        {loading && (
                            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                <div style={{
                                    display: 'inline-block',
                                    width: '24px',
                                    height: '24px',
                                    border: '3px solid var(--border-light)',
                                    borderTopColor: 'var(--brand-orange)',
                                    borderRadius: '50%',
                                    animation: 'spin 0.6s linear infinite'
                                }} />
                                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                                <p style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>Loading projects...</p>
                            </div>
                        )}

                        {!loading && projects.map(project => (
                            <Link key={project.id} to="/seo" style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
                                <div style={{
                                    padding: '1.25rem 1.5rem',
                                    borderBottom: '1px solid var(--border-light)',
                                    transition: 'background 0.15s',
                                    cursor: 'pointer',
                                }}
                                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-card-hover)'}
                                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                                >
                                    {/* Project Header */}
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <div style={{
                                                width: '28px',
                                                height: '28px',
                                                background: 'var(--bg-topnav)',
                                                borderRadius: 'var(--radius-sm)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center'
                                            }}>
                                                <Globe size={14} color="white" />
                                            </div>
                                            <span style={{ fontWeight: 600, color: 'var(--text-link)', fontSize: '0.95rem' }}>{project.domain}</span>
                                            <ExternalLink size={12} color="var(--text-tertiary)" />
                                        </div>
                                        <MoreVertical size={16} color="var(--text-tertiary)" style={{ cursor: 'pointer' }} />
                                    </div>

                                    {/* Metrics Row */}
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(90px, 1fr))', gap: '1rem' }}>
                                        <div>
                                            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.25rem', fontWeight: 600, letterSpacing: '0.03em' }}>SEO</div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                <CheckCircle size={14} color="var(--color-success)" />
                                            </div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.25rem', fontWeight: 600, letterSpacing: '0.03em' }}>AI Visibility</div>
                                            <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem' }}>{project.ai_visibility_text}</div>
                                            <Sparkline data={[2, 4, 3, 5, 7, 6, 8]} color="var(--brand-indigo)" width={60} height={16} />
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.25rem', fontWeight: 600, letterSpacing: '0.03em' }}>Mentions</div>
                                            <div style={{ fontWeight: 700, color: 'var(--chart-blue)', fontSize: '1rem' }}>{project.mentions}</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.25rem', fontWeight: 600, letterSpacing: '0.03em' }}>Site Health</div>
                                            <div style={{ fontWeight: 700, color: project.site_health > 80 ? 'var(--color-success)' : 'var(--color-warning)', fontSize: '1rem' }}>{project.site_health}%</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.25rem', fontWeight: 600, letterSpacing: '0.03em' }}>Visibility</div>
                                            <div style={{ fontWeight: 700, color: 'var(--chart-blue)', fontSize: '1rem' }}>{project.visibility}%</div>
                                            <Sparkline data={[95, 96, 98, 97, 100, 100, 100]} color="var(--color-success)" width={60} height={16} />
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.25rem', fontWeight: 600, letterSpacing: '0.03em' }}>Traffic</div>
                                            <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem' }}>{project.organic_traffic_text}</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.25rem', fontWeight: 600, letterSpacing: '0.03em' }}>Backlinks</div>
                                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                                                <span style={{ fontWeight: 700, color: 'var(--chart-blue)', fontSize: '1rem' }}>{project.backlinks}</span>
                                                <span className="metric-change-up" style={{ fontSize: '0.7rem' }}>
                                                    <ArrowUpRight size={10} /> +18%
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Domains for Monitoring */}
                <div className="card" style={{ padding: '0.75rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Domains for monitoring</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                        <span>Open</span>
                        <ChevronDown size={14} />
                    </div>
                </div>

            </div>
        </DashboardLayout>
    )
}

export default Dashboard
