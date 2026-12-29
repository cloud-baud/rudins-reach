import React, { useState } from 'react';
import { Search, Globe, ChevronDown, Info, ExternalLink, ArrowUpRight, ArrowDownRight, Monitor, Smartphone, Download, Share2 } from 'lucide-react';

const DomainOverview = () => {
    const [domain, setDomain] = useState('cloudbaud.com');
    const [database, setDatabase] = useState('US');

    return (
        <div style={{ paddingBottom: '3rem' }}>
            {/* Top Control Bar */}
            <div className="glass-card" style={{ padding: '1rem', marginBottom: '2rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div className="search-bar-container" style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-input)', border: '1px solid var(--border-light)', borderRadius: '6px', padding: '0.5rem 1rem', flex: 1, maxWidth: '600px' }}>
                    <input
                        type="text"
                        value={domain}
                        onChange={(e) => setDomain(e.target.value)}
                        style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', flex: 1, outline: 'none', fontSize: '1rem' }}
                    />
                    <div style={{ width: '1px', height: '24px', background: 'var(--border-light)', margin: '0 0.5rem' }}></div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: 'var(--text-tertiary)', fontSize: '0.9rem' }}>
                        <span>WorldWide</span>
                        <ChevronDown size={14} />
                    </div>
                </div>
                <button className="btn btn-primary">Search</button>
            </div>

            {/* Main Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <div className="breadcrumbs" style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', marginBottom: '0.5rem' }}>
                        <span>SEO</span> / <span className="current">Domain Overview</span>
                    </div>
                    <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {domain}
                        <a href={`https://${domain}`} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-tertiary)' }}><ExternalLink size={18} /></a>
                    </h1>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', fontSize: '0.9rem', color: 'var(--text-tertiary)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Monitor size={14} /> Desktop</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', opacity: 0.5 }}><Smartphone size={14} /> Mobile</span>
                        <span className="badge-purple">Updated: just now</span>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-secondary btn-sm"><Download size={16} /> Export PDF</button>
                    <button className="btn btn-secondary btn-sm"><Share2 size={16} /></button>
                </div>
            </div>

            {/* Key Metrics Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                <div className="card glass-card">
                    <div className="metric-label" style={{ display: 'flex', justifyContent: 'space-between' }}>Authority Score <Info size={14} className="icon-sub" /></div>
                    <div className="metric-value-xl" style={{ marginTop: '0.5rem' }}>20</div>
                    <div className="metric-sub" style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', marginTop: '0.5rem' }}>Semrush Rank: <span style={{ color: 'var(--text-primary)' }}>4.2M</span></div>
                </div>

                <div className="card glass-card">
                    <div className="metric-label">Organic Search Traffic <Info size={14} className="icon-sub" /></div>
                    <div className="metric-value-lg" style={{ color: 'var(--chart-blue)', marginTop: '0.5rem' }}>2.1K</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', color: 'var(--color-success)', marginTop: '0.25rem' }}>
                        <ArrowUpRight size={14} /> +12%
                    </div>
                    <div className="metric-sub" style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', marginTop: '0.5rem' }}>Keywords: <span style={{ color: 'var(--text-primary)' }}>452</span></div>
                </div>

                <div className="card glass-card">
                    <div className="metric-label">Paid Search Traffic <Info size={14} className="icon-sub" /></div>
                    <div className="metric-value-lg" style={{ color: 'var(--chart-blue)', marginTop: '0.5rem' }}>0</div>
                    <div className="metric-sub" style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', marginTop: '2.5rem' }}>Keywords: <span style={{ color: 'var(--text-primary)' }}>0</span></div>
                </div>

                <div className="card glass-card">
                    <div className="metric-label">Backlinks <Info size={14} className="icon-sub" /></div>
                    <div className="metric-value-lg" style={{ color: 'var(--chart-blue)', marginTop: '0.5rem' }}>109</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', color: 'var(--color-error)', marginTop: '0.25rem' }}>
                        <ArrowDownRight size={14} /> -3%
                    </div>
                    <div className="metric-sub" style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', marginTop: '0.5rem' }}>Ref. Domains: <span style={{ color: 'var(--text-primary)' }}>87</span></div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid-2-1">

                {/* Traffic Trend Chart */}
                <div className="card glass-card">
                    <div className="card-header" style={{ marginBottom: '1.5rem' }}>
                        <h3 className="widget-title">Organic vs Paid Traffic</h3>
                        <div className="card-controls">
                            <span className={`badge-purple`} style={{ cursor: 'pointer' }}>2Y</span>
                            <span style={{ color: 'var(--text-tertiary)', cursor: 'pointer', fontSize: '0.8rem', marginLeft: '0.5rem' }}>1Y</span>
                            <span style={{ color: 'var(--text-tertiary)', cursor: 'pointer', fontSize: '0.8rem', marginLeft: '0.5rem' }}>6M</span>
                        </div>
                    </div>
                    <div style={{ height: '300px', display: 'flex', alignItems: 'flex-end', gap: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-light)' }}>
                        {/* Mock Chart */}
                        {[30, 45, 40, 55, 60, 50, 65, 75, 70, 85, 90, 80].map((h, i) => (
                            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', height: '100%', justifyContent: 'flex-end' }}>
                                <div style={{ height: `${h}%`, background: 'rgba(59, 130, 246, 0.5)', borderRadius: '4px 4px 0 0' }}></div>
                                <div style={{ height: `${h * 0.1}%`, background: 'rgba(245, 158, 11, 0.5)', borderRadius: '0 0 4px 4px' }}></div>
                            </div>
                        ))}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '1rem', fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: '10px', height: '10px', background: 'rgba(59, 130, 246, 0.8)', borderRadius: '2px' }}></div> Organic Traffic</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: '10px', height: '10px', background: 'rgba(245, 158, 11, 0.8)', borderRadius: '2px' }}></div> Paid Traffic</div>
                    </div>
                </div>

                {/* SERP Features */}
                <div className="card glass-card">
                    <div className="card-header" style={{ marginBottom: '1rem' }}>
                        <h3 className="widget-title">SERP Features</h3>
                    </div>
                    <div style={{ marginTop: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                            <span style={{ fontSize: '0.9rem' }}>Site Links</span>
                            <div style={{ flex: 1, margin: '0 1rem', height: '6px', background: 'var(--border-light)', borderRadius: '3px' }}>
                                <div style={{ width: '80%', height: '100%', background: 'var(--chart-blue)', borderRadius: '3px' }}></div>
                            </div>
                            <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>80%</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                            <span style={{ fontSize: '0.9rem' }}>Image Pack</span>
                            <div style={{ flex: 1, margin: '0 1rem', height: '6px', background: 'var(--border-light)', borderRadius: '3px' }}>
                                <div style={{ width: '45%', height: '100%', background: 'var(--chart-blue)', borderRadius: '3px' }}></div>
                            </div>
                            <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>45%</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                            <span style={{ fontSize: '0.9rem' }}>Video</span>
                            <div style={{ flex: 1, margin: '0 1rem', height: '6px', background: 'var(--border-light)', borderRadius: '3px' }}>
                                <div style={{ width: '20%', height: '100%', background: 'var(--chart-blue)', borderRadius: '3px' }}></div>
                            </div>
                            <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>20%</span>
                        </div>
                    </div>
                    <div className="widget-footer">
                        <button className="btn-text">View details</button>
                    </div>
                </div>
            </div>

            {/* Keyword Tables */}
            <div className="dashboard-grid" style={{ marginTop: '2rem' }}>
                <div className="card glass-card">
                    <div className="card-header">
                        <h3 className="widget-title">Top Organic Keywords</h3>
                        <button className="btn btn-secondary btn-sm" style={{ fontSize: '0.75rem' }}>View all 452</button>
                    </div>
                    <table className="simple-table" style={{ width: '100%', marginTop: '1rem', fontSize: '0.9rem' }}>
                        <thead>
                            <tr style={{ color: 'var(--text-tertiary)', textAlign: 'left' }}>
                                <th style={{ paddingBottom: '0.5rem' }}>Keyword</th>
                                <th style={{ paddingBottom: '0.5rem' }}>Pos</th>
                                <th style={{ paddingBottom: '0.5rem' }}>Volume</th>
                                <th style={{ paddingBottom: '0.5rem' }}>KD %</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                { k: 'cloudbaud', p: 1, v: '1.2K', kd: 12 },
                                { k: 'microsoft fabric implementation', p: 3, v: '480', kd: 45 },
                                { k: 'azure consulting', p: 7, v: '2.4K', kd: 68 },
                                { k: 'data engineering firms', p: 5, v: '320', kd: 35 },
                                { k: 'rudins reach', p: 1, v: '90', kd: 5 }
                            ].map((row, i) => (
                                <tr key={i} style={{ borderBottom: '1px solid var(--border-light)' }}>
                                    <td style={{ color: 'var(--chart-blue)', padding: '0.75rem 0' }}>{row.k}</td>
                                    <td>{row.p}</td>
                                    <td>{row.v}</td>
                                    <td>
                                        <div style={{
                                            background: row.kd > 50 ? 'var(--color-warning-bg)' : 'var(--color-success-bg)',
                                            color: row.kd > 50 ? 'var(--color-warning)' : 'var(--color-success)',
                                            padding: '2px 6px',
                                            borderRadius: '4px',
                                            fontSize: '0.75rem',
                                            display: 'inline-block',
                                            fontWeight: '600'
                                        }}>
                                            {row.kd}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="card glass-card">
                    <div className="card-header">
                        <h3 className="widget-title">Main Organic Competitors</h3>
                        <button className="btn btn-secondary btn-sm" style={{ fontSize: '0.75rem' }}>View all 1,203</button>
                    </div>
                    <table className="simple-table" style={{ width: '100%', marginTop: '1rem', fontSize: '0.9rem' }}>
                        <thead>
                            <tr style={{ color: 'var(--text-tertiary)', textAlign: 'left' }}>
                                <th style={{ paddingBottom: '0.5rem' }}>Domain</th>
                                <th style={{ paddingBottom: '0.5rem' }}>Com. Level</th>
                                <th style={{ paddingBottom: '0.5rem' }}>Com. Keywords</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                { d: 'databricks.com', l: 45, k: '2.1K' },
                                { d: 'microsoft.com', l: 30, k: '15.4K' },
                                { d: 'accenture.com', l: 25, k: '8.2K' },
                                { d: 'capgemini.com', l: 20, k: '5.6K' },
                                { d: 'slalom.com', l: 15, k: '1.2K' }
                            ].map((row, i) => (
                                <tr key={i} style={{ borderBottom: '1px solid var(--border-light)' }}>
                                    <td style={{ color: 'var(--chart-blue)', padding: '0.75rem 0' }}>{row.d}</td>
                                    <td>
                                        <div style={{ width: '80px', height: '4px', background: 'var(--border-light)', borderRadius: '2px' }}>
                                            <div style={{ width: `${row.l}%`, height: '100%', background: 'var(--brand-indigo)', borderRadius: '2px' }}></div>
                                        </div>
                                    </td>
                                    <td>{row.k}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default DomainOverview;
