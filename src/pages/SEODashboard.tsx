import React from 'react'
import DashboardLayout from '../components/Layout/DashboardLayout'
import SEOSidebar from '../components/Layout/SEOSidebar'
import { Plus, Share, Settings, Info, RefreshCw, Download, ExternalLink, Globe, BarChart2, MousePointer, Search, Link as LinkIcon, FileText, CheckCircle, AlertTriangle, AlertCircle, ArrowUpRight, ArrowDownRight } from 'lucide-react'

// Donut Chart component
const DonutChart = ({ value, size = 100, strokeWidth = 10, color = 'var(--chart-blue)', label }: {
    value: number, size?: number, strokeWidth?: number, color?: string, label?: string
}) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (value / 100) * circumference;

    return (
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
            <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--border-light)" strokeWidth={strokeWidth} />
            <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={strokeWidth}
                strokeDasharray={circumference} strokeDashoffset={offset}
                strokeLinecap="round" style={{ transition: 'stroke-dashoffset 0.6s ease' }} />
        </svg>
    );
};

// Mini bar chart
const MiniBarChart = ({ data, color = 'var(--chart-blue)' }: { data: number[], color?: string }) => (
    <div style={{ display: 'flex', alignItems: 'end', gap: '2px', height: '40px' }}>
        {data.map((v, i) => (
            <div key={i} style={{
                width: '8px',
                height: `${v}%`,
                background: color,
                borderRadius: '2px 2px 0 0',
                opacity: 0.5 + (v / 200),
                transition: 'height 0.3s ease',
            }} />
        ))}
    </div>
);

const SEODashboard = () => {
    return (
        <DashboardLayout SidebarComponent={SEOSidebar}>
            <div className="content-scrollable">
                {/* Dashboard Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <h1 style={{ fontSize: '1.3rem', fontWeight: 700 }}>SEO Dashboard</h1>
                        <span style={{ color: 'var(--text-link)', fontWeight: 500, fontSize: '0.9rem' }}>cloudbaud.com</span>
                        <ExternalLink size={14} color="var(--text-tertiary)" />
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-primary btn-sm"><Plus size={14} /> Create SEO Project</button>
                        <button className="btn btn-secondary btn-sm">Share</button>
                        <button className="btn btn-secondary btn-sm"><Settings size={14} /></button>
                    </div>
                </div>

                {/* Full-width Grid */}
                <div className="dashboard-grid">

                    {/* AI Search Widget - Full Width */}
                    <div className="card span-full animate-in">
                        <div className="card-header">
                            <div className="badge-purple"><span style={{ fontSize: '0.9em' }}>✦</span> AI Search</div>
                            <div className="card-controls">
                                <span>🇺🇸 United States</span>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(90px, 1fr))', gap: '1.5rem', marginTop: '0.5rem', marginBottom: '1.5rem' }}>
                            <div>
                                <div className="metric-label">AI Visibility</div>
                                <div className="metric-value-lg" style={{ color: 'var(--brand-indigo)' }}>0</div>
                                <div style={{ height: '3px', width: '40px', background: 'linear-gradient(90deg, var(--brand-indigo), var(--border-light))', borderRadius: '2px', marginTop: '4px' }} />
                            </div>
                            <div>
                                <div className="metric-label">Mentions</div>
                                <div className="metric-value-lg">0</div>
                            </div>
                            <div>
                                <div className="metric-label">Cited pages</div>
                                <div className="metric-value-lg">0</div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {[
                                { source: 'ChatGPT', icon: '🟢', vis: 0, mentions: 0 },
                                { source: 'AI Overview', icon: '🔴', vis: 0, mentions: 0 },
                                { source: 'AI Mode', icon: '🔵', vis: 0, mentions: 0 },
                                { source: 'Gemini', icon: '✦', vis: 0, mentions: 0 },
                            ].map((item, i) => (
                                <div key={i} style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    padding: '0.5rem 0.75rem',
                                    borderRadius: 'var(--radius-sm)',
                                    background: i % 2 === 0 ? 'var(--bg-body)' : 'transparent',
                                    fontSize: '0.85rem'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <span>{item.icon}</span>
                                        <span style={{ fontWeight: 500 }}>{item.source}</span>
                                    </div>
                                    <div style={{ display: 'flex', gap: '2rem', color: 'var(--text-secondary)' }}>
                                        <span>{item.vis}</span>
                                        <span>{item.mentions}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* SEO Metrics Widget - Full Width */}
                    <div className="card span-full animate-in stagger-1">
                        <div className="card-header">
                            <div className="badge-blue">SEO</div>
                            <div className="card-controls">
                                <span>Root Domain</span> • <span>🇺🇸 United States</span> • <span>Desktop</span>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: '1rem', marginTop: '0.5rem' }}>
                            <div style={{ borderRight: '1px solid var(--border-light)', paddingRight: '1rem' }}>
                                <div className="metric-label">Authority Score <Info size={10} /></div>
                                <div className="metric-value-xl" style={{ color: 'var(--chart-blue)' }}>20</div>
                                <div className="metric-sub">Semrush Rank —</div>
                            </div>
                            <div style={{ borderRight: '1px solid var(--border-light)', paddingRight: '1rem' }}>
                                <div className="metric-label">Organic Traffic <Info size={10} /></div>
                                <div className="metric-value-lg">0%</div>
                                <MiniBarChart data={[10, 15, 8, 20, 12, 18, 25, 30]} color="var(--chart-blue)" />
                            </div>
                            <div style={{ borderRight: '1px solid var(--border-light)', paddingRight: '1rem' }}>
                                <div className="metric-label">Organic Keywords <Info size={10} /></div>
                                <div className="metric-value-lg">0%</div>
                                <MiniBarChart data={[5, 10, 12, 8, 15, 20, 18, 22]} color="var(--chart-green)" />
                            </div>
                            <div style={{ borderRight: '1px solid var(--border-light)', paddingRight: '1rem' }}>
                                <div className="metric-label">Paid Keywords <Info size={10} /></div>
                                <div className="metric-value-lg">0%</div>
                                <div className="metric-sub">Paid Traffic 0</div>
                            </div>
                            <div>
                                <div className="metric-label">Ref. Domains <Info size={10} /></div>
                                <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                                    <span className="metric-value-lg" style={{ color: 'var(--chart-blue)' }}>87</span>
                                    <span className="metric-change-up"><ArrowUpRight size={12} /> +10.13%</span>
                                </div>
                                <div className="metric-sub">Backlinks <span style={{ color: 'var(--chart-blue)', fontWeight: 600 }}>109</span></div>
                            </div>
                        </div>
                    </div>

                    {/* Position Tracking */}
                    <div className="card animate-in stagger-2">
                        <div className="card-header">
                            <div>
                                <h3 className="widget-title">Position Tracking <Info size={12} className="icon-sub" /></h3>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                                    🇺🇸 United States (Google) • English
                                </div>
                            </div>
                            <div className="card-controls">
                                <span style={{ padding: '2px 8px', background: 'var(--bg-body)', borderRadius: 'var(--radius-sm)', fontSize: '0.75rem', fontWeight: 500 }}>Last 7 Days</span>
                            </div>
                        </div>

                        <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>
                                <div className="metric-label">Visibility <Info size={10} /></div>
                                <div className="metric-value-xl" style={{ color: 'var(--chart-blue)' }}>100%</div>
                            </div>

                            {/* Chart area visualization */}
                            <svg width="100%" height="60" viewBox="0 0 300 60" preserveAspectRatio="none">
                                <defs>
                                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="var(--chart-blue)" stopOpacity="0.15" />
                                        <stop offset="100%" stopColor="var(--chart-blue)" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                <path d="M0,10 L43,12 L86,8 L129,10 L172,5 L215,8 L258,5 L300,5 L300,60 L0,60 Z" fill="url(#areaGrad)" />
                                <polyline points="0,10 43,12 86,8 129,10 172,5 215,8 258,5 300,5" fill="none" stroke="var(--chart-blue)" strokeWidth="2" />
                            </svg>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <div className="metric-label">Est. Traffic</div>
                                    <div style={{ fontWeight: 600 }}>0</div>
                                </div>
                                <div>
                                    <div className="metric-label">Average Position</div>
                                    <div style={{ fontWeight: 600 }}>10.5</div>
                                </div>
                            </div>

                            {/* Keywords table */}
                            <div style={{ marginTop: '0.5rem' }}>
                                <div className="metric-label" style={{ marginBottom: '0.5rem' }}>Top Keywords</div>
                                <table className="simple-table">
                                    <thead>
                                        <tr>
                                            <th>Keywords</th>
                                            <th>Pos</th>
                                            <th>Vis</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td style={{ color: 'var(--text-link)' }}>cloudbaud.com</td>
                                            <td>1</td>
                                            <td>100%</td>
                                        </tr>
                                        <tr>
                                            <td style={{ color: 'var(--text-link)' }}>cloudbaud</td>
                                            <td>1</td>
                                            <td>100%</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="widget-footer">
                            <button className="btn-text">View full report →</button>
                        </div>
                    </div>

                    {/* Site Audit */}
                    <div className="card animate-in stagger-3">
                        <div className="card-header">
                            <h3 className="widget-title">Site Audit <Info size={12} className="icon-sub" /></h3>
                        </div>

                        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', padding: '1rem 0' }}>
                            {/* Donut chart */}
                            <div style={{ position: 'relative', width: '100px', height: '100px', flexShrink: 0 }}>
                                <DonutChart value={93} size={100} strokeWidth={10} color="var(--color-success)" />
                                <div style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%)',
                                    textAlign: 'center'
                                }}>
                                    <div style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--color-success)' }}>93%</div>
                                    <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)' }}>Health</div>
                                </div>
                            </div>

                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <AlertCircle size={14} color="var(--color-error)" />
                                        <span style={{ fontSize: '0.85rem' }}>Errors</span>
                                    </div>
                                    <span style={{ fontWeight: 700, color: 'var(--color-error)' }}>0</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <AlertTriangle size={14} color="var(--color-warning)" />
                                        <span style={{ fontSize: '0.85rem' }}>Warnings</span>
                                    </div>
                                    <span style={{ fontWeight: 700, color: 'var(--color-warning)' }}>4</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Info size={14} color="var(--chart-blue)" />
                                        <span style={{ fontSize: '0.85rem' }}>Notices</span>
                                    </div>
                                    <span style={{ fontWeight: 700, color: 'var(--chart-blue)' }}>12</span>
                                </div>
                            </div>
                        </div>

                        <div style={{ marginTop: '0.5rem' }}>
                            <div className="metric-label">Crawled Pages</div>
                            <div className="metric-value-lg" style={{ color: 'var(--chart-blue)' }}>5</div>
                        </div>

                        <div className="widget-footer">
                            <button className="btn-text">View full report →</button>
                        </div>
                    </div>

                    {/* On Page SEO Checker */}
                    <div className="card animate-in stagger-4">
                        <div className="card-header">
                            <h3 className="widget-title">On Page SEO Checker <Info size={12} className="icon-sub" /></h3>
                        </div>
                        <div style={{ padding: '2rem 1rem', textAlign: 'center' }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '50%',
                                background: 'var(--brand-indigo-soft)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 1rem'
                            }}>
                                <FileText size={22} color="var(--brand-indigo)" />
                            </div>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.85rem', lineHeight: 1.5 }}>
                                Collect ideas on strategy, content, backlinks, technical SEO and more.
                            </p>
                            <button className="btn btn-primary btn-sm">Set up</button>
                        </div>
                    </div>

                    {/* Backlink Audit */}
                    <div className="card animate-in stagger-5">
                        <div className="card-header">
                            <h3 className="widget-title">Backlink Audit <Info size={12} className="icon-sub" /></h3>
                        </div>
                        <div style={{ padding: '2rem 1rem', textAlign: 'center' }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '50%',
                                background: 'var(--color-info-bg)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 1rem'
                            }}>
                                <LinkIcon size={22} color="var(--chart-blue)" />
                            </div>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.85rem', lineHeight: 1.5 }}>
                                Detoxify your backlink portfolio and strengthen your website rankings.
                            </p>
                            <button className="btn btn-primary btn-sm">Set up</button>
                        </div>
                    </div>

                    {/* Link Building Tool */}
                    <div className="card animate-in stagger-5">
                        <div className="card-header">
                            <h3 className="widget-title">Link Building Tool <Info size={12} className="icon-sub" /></h3>
                        </div>
                        <div style={{ padding: '2rem 1rem', textAlign: 'center' }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '50%',
                                background: 'var(--color-success-bg)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 1rem'
                            }}>
                                <LinkIcon size={22} color="var(--color-success)" />
                            </div>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.85rem', lineHeight: 1.5 }}>
                                Uncover backlink opportunities in your niche.
                            </p>
                            <button className="btn btn-primary btn-sm">Set up</button>
                        </div>
                    </div>

                    {/* Organic Traffic Insights */}
                    <div className="card animate-in stagger-6">
                        <div className="card-header">
                            <h3 className="widget-title">Organic Traffic Insights <Info size={12} className="icon-sub" /></h3>
                        </div>
                        <div style={{ padding: '2rem 1rem', textAlign: 'center' }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '50%',
                                background: 'var(--accent-soft)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 1rem'
                            }}>
                                <BarChart2 size={22} color="var(--brand-orange)" />
                            </div>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.85rem', lineHeight: 1.5 }}>
                                Uncover "not provided" keywords combining GA, GSC and Semrush data.
                            </p>
                            <button className="btn btn-primary btn-sm">Set up</button>
                        </div>
                    </div>

                </div>
            </div>
        </DashboardLayout>
    )
}

export default SEODashboard
