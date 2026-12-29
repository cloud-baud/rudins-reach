import React from 'react'
import DashboardLayout from '../components/Layout/DashboardLayout'
import AISidebar from '../components/Layout/AISidebar'
import { Plus, Info, ExternalLink, Sparkles, MessageSquare, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react'

const AIDashboard = () => {
    return (
        <DashboardLayout SidebarComponent={AISidebar}>
            <div className="content-scrollable">
                {/* Dashboard Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <h1 style={{ fontSize: '1.3rem', fontWeight: 700 }}>AI SEO Dashboard</h1>
                        <ExternalLink size={14} color="var(--text-tertiary)" />
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-primary btn-sm"><Plus size={14} /> New AI Project</button>
                    </div>
                </div>

                {/* Main Grid */}
                <div className="seo-grid">

                    {/* AI Visibility */}
                    <div className="card animate-in">
                        <div className="card-header">
                            <div className="badge-purple"><Sparkles size={12} /> AI Visibility</div>
                            <div className="card-controls"><span>Global</span></div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '1.5rem' }}>
                            <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--brand-indigo)' }}>12%</div>
                            <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Share of Voice</div>
                            <div style={{
                                height: '6px',
                                width: '100%',
                                background: 'var(--border-light)',
                                borderRadius: '3px',
                                marginTop: '1rem',
                                overflow: 'hidden'
                            }}>
                                <div style={{
                                    height: '100%',
                                    width: '12%',
                                    background: 'linear-gradient(90deg, var(--brand-indigo), #818CF8)',
                                    borderRadius: '3px',
                                    transition: 'width 0.6s ease',
                                }} />
                            </div>
                        </div>
                    </div>

                    {/* Sentiment Analysis */}
                    <div className="card animate-in stagger-1">
                        <div className="card-header">
                            <div className="badge-blue"><MessageSquare size={12} /> Sentiment</div>
                        </div>
                        <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'center', padding: '1rem 0' }}>
                            {[
                                { pct: '65%', label: 'Positive', color: 'var(--color-success)' },
                                { pct: '25%', label: 'Neutral', color: 'var(--color-warning)' },
                                { pct: '10%', label: 'Negative', color: 'var(--color-error)' },
                            ].map((s, i) => (
                                <React.Fragment key={i}>
                                    {i > 0 && <div style={{ width: '1px', height: '40px', background: 'var(--border-light)' }} />}
                                    <div style={{ textAlign: 'center', flex: 1 }}>
                                        <div style={{ fontSize: '1.5rem', fontWeight: 700, color: s.color }}>{s.pct}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{s.label}</div>
                                    </div>
                                </React.Fragment>
                            ))}
                        </div>
                    </div>

                    {/* Trending Prompts */}
                    <div className="card span-2 animate-in stagger-2">
                        <div className="card-header">
                            <h3 className="widget-title">Top AI Prompts <TrendingUp size={14} className="icon-sub" /></h3>
                        </div>
                        <table className="simple-table" style={{ marginTop: '0.5rem' }}>
                            <thead>
                                <tr>
                                    <th>Prompt / Topic</th>
                                    <th>Source</th>
                                    <th>Mentioned</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    { prompt: 'Best cloud engineering services', source: 'ChatGPT', sourceColor: 'var(--color-success)', mentioned: true },
                                    { prompt: 'Microsoft Fabric implementation partners', source: 'Copilot', sourceColor: 'var(--chart-blue)', mentioned: true },
                                    { prompt: 'Data engineering companies in US', source: 'Gemini', sourceColor: 'var(--chart-purple)', mentioned: false },
                                ].map((item, i) => (
                                    <tr key={i}>
                                        <td style={{ fontWeight: 500 }}>{item.prompt}</td>
                                        <td>
                                            <span style={{
                                                padding: '2px 8px',
                                                borderRadius: '10px',
                                                background: `color-mix(in srgb, ${item.sourceColor} 9%, transparent)`,
                                                color: item.sourceColor,
                                                fontWeight: 600,
                                                fontSize: '0.75rem',
                                            }}>
                                                {item.source}
                                            </span>
                                        </td>
                                        <td>
                                            {item.mentioned ? (
                                                <span className="badge-green">Yes</span>
                                            ) : (
                                                <span style={{ padding: '2px 8px', borderRadius: '10px', background: 'var(--color-error-bg)', color: 'var(--color-error)', fontWeight: 600, fontSize: '0.75rem' }}>No</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                </div>
            </div>
        </DashboardLayout>
    )
}

export default AIDashboard
