import React from 'react'
import { Plus, Search, FileText, Calendar, Star, Clock, MoreVertical, Filter } from 'lucide-react'
import DashboardLayout from '../components/Layout/DashboardLayout'
import { ReportsSidebar } from '../components/Layout/NewSidebars'
import { Link } from 'react-router-dom'

const MyReports = () => {
    // Mock data for reports
    const reports = [
        { id: 1, title: 'Monthly SEO Report - Oct 2025', date: 'Oct 31, 2025', type: 'SEO', status: 'Completed', owner: 'Me' },
        { id: 2, title: 'Competitor Analysis - Q3', date: 'Oct 15, 2025', type: 'Market Research', status: 'Completed', owner: 'Me' },
        { id: 3, title: 'Social Media Overview', date: 'Sep 30, 2025', type: 'Social', status: 'Scheduled', owner: 'Team' },
        { id: 4, title: 'Technical Audit - CloudBaud', date: 'Sep 01, 2025', type: 'Site Audit', status: 'Completed', owner: 'Me' },
    ]

    return (
        <DashboardLayout SidebarComponent={ReportsSidebar}>

            {/* Top Action Bar */}
            <div className="top-bar">
                <div className="breadcrumbs">
                    <span>Home</span> / <span className="current">My Reports</span>
                </div>
            </div>

            <div className="content-scrollable">
                <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <div>
                        <h1 style={{ fontSize: '1.8rem', fontWeight: '700', color: '#1f2937' }}>My Reports</h1>
                        <p style={{ color: '#6b7280', marginTop: '0.25rem' }}>Create, manage, and schedule your PDF reports.</p>
                    </div>
                    <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Plus size={18} />
                        Create Report
                    </button>
                </div>

                {/* Controls & Filters */}
                <div className="controls-bar glass-card" style={{ padding: '1rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <div className="search-box" style={{ position: 'relative' }}>
                            <Search size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                            <input
                                type="text"
                                placeholder="Search reports..."
                                style={{
                                    padding: '0.5rem 0.5rem 0.5rem 2rem',
                                    borderRadius: '6px',
                                    border: '1px solid #e5e7eb',
                                    fontSize: '0.9rem',
                                    width: '240px'
                                }}
                            />
                        </div>
                        <div className="filter-tabs" style={{ display: 'flex', gap: '0.5rem' }}>
                            <button className="btn-tab active" style={{ padding: '0.4rem 1rem', borderRadius: '6px', border: 'none', background: '#e0e7ff', color: '#6366f1', fontWeight: '500' }}>All</button>
                            <button className="btn-tab" style={{ padding: '0.4rem 1rem', borderRadius: '6px', border: 'none', background: 'transparent', color: '#6b7280' }}>Favorites</button>
                            <button className="btn-tab" style={{ padding: '0.4rem 1rem', borderRadius: '6px', border: 'none', background: 'transparent', color: '#6b7280' }}>Scheduled</button>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-secondary btn-sm" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Filter size={14} /> Filter</button>
                    </div>
                </div>

                {/* Reports List */}
                <div className="reports-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>

                    {/* Create New Card */}
                    <div className="report-card create-card" style={{
                        border: '2px dashed #e5e7eb',
                        borderRadius: '12px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: '240px',
                        cursor: 'pointer',
                        backgroundColor: '#f9fafb',
                        transition: 'all 0.2s ease'
                    }}
                        onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#6366f1'; e.currentTarget.style.backgroundColor = '#f5f3ff' }}
                        onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.backgroundColor = '#f9fafb' }}
                    >
                        <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#e0e7ff', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', color: '#6366f1' }}>
                            <Plus size={24} />
                        </div>
                        <span style={{ fontWeight: '600', color: '#4b5563' }}>Create New Report</span>
                        <span style={{ fontSize: '0.8rem', color: '#9ca3af', marginTop: '0.25rem' }}>Start from scratch or template</span>
                    </div>

                    {/* Report Cards */}
                    {reports.map((report) => (
                        <div key={report.id} className="report-card glass-card" style={{
                            padding: '1.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            height: '240px',
                            position: 'relative'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                <div className="icon-wrapper" style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '8px',
                                    background: report.type === 'SEO' ? '#dbeafe' : report.type === 'Social' ? '#fce7f3' : '#f3f4f6',
                                    color: report.type === 'SEO' ? '#2563eb' : report.type === 'Social' ? '#db2777' : '#4b5563',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <FileText size={20} />
                                </div>
                                <button className="btn-icon" style={{ background: 'transparent', border: 'none', color: '#9ca3af', cursor: 'pointer' }}>
                                    <MoreVertical size={16} />
                                </button>
                            </div>

                            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#1f2937', marginBottom: '0.5rem', lineHeight: '1.3' }}>{report.title}</h3>

                            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: 'auto' }}>
                                <span style={{ fontSize: '0.75rem', padding: '2px 8px', borderRadius: '12px', background: '#f3f4f6', color: '#6b7280' }}>{report.type}</span>
                                {report.status === 'Scheduled' && (
                                    <span style={{ fontSize: '0.75rem', padding: '2px 8px', borderRadius: '12px', background: '#ecfdf5', color: '#059669', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        <Calendar size={10} /> Scheduled
                                    </span>
                                )}
                            </div>

                            <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '1rem', marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', color: '#6b7280' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Clock size={14} />
                                    <span>{report.date}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Star size={14} className="hover-star" style={{ cursor: 'pointer' }} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </DashboardLayout>
    )
}

export default MyReports
