import React, { useState } from 'react'
import { Plus, Search, MoreVertical, Calendar, DollarSign, User, AlertCircle } from 'lucide-react'

const CRMTool = () => {
    // Kanban or List view state
    const [view, setView] = useState<'kanban' | 'list'>('kanban');

    // Mock Leads Data
    const leads = [
        { id: 1, name: 'Acme Corp', contact: 'John Doe', stage: 'New', value: '$12,000', probability: '20%' },
        { id: 2, name: 'Globex Inc', contact: 'Jane Smith', stage: 'Qualification', value: '$8,500', probability: '40%' },
        { id: 3, name: 'Soylent Corp', contact: 'Adam Jensen', stage: 'Proposal', value: '$45,000', probability: '60%' },
        { id: 4, name: 'Initech', contact: 'Peter Gibbons', stage: 'New', value: '$5,000', probability: '10%' },
        { id: 5, name: 'Umbrella Corp', contact: 'Albert', stage: 'Negotiation', value: '$120,000', probability: '80%' },
        { id: 6, name: 'Cyberdyne', contact: 'Sarah Connor', stage: 'Closed Won', value: '$250,000', probability: '100%' },
        { id: 7, name: 'Massive Dynamic', contact: 'William Bell', stage: 'Qualification', value: '$60,000', probability: '35%' },
    ];

    const stages = ['New', 'Qualification', 'Proposal', 'Negotiation', 'Closed Won'];

    return (
        <div>
            {/* Toolbar */}
            <div className="card glass-card" style={{ padding: '0.75rem 1rem', marginBottom: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                    <div style={{ display: 'flex', background: 'var(--border-light)', padding: '0.2rem', borderRadius: '6px' }}>
                        <button
                            onClick={() => setView('kanban')}
                            style={{
                                padding: '0.4rem 0.8rem',
                                background: view === 'kanban' ? 'var(--brand-indigo)' : 'transparent',
                                color: view === 'kanban' ? 'var(--brand-indigo-fg)' : 'var(--text-tertiary)',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '0.9rem'
                            }}
                        >
                            Kanban
                        </button>
                        <button
                            onClick={() => setView('list')}
                            style={{
                                padding: '0.4rem 0.8rem',
                                background: view === 'list' ? 'var(--brand-indigo)' : 'transparent',
                                color: view === 'list' ? 'var(--brand-indigo-fg)' : 'var(--text-tertiary)',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '0.9rem'
                            }}
                        >
                            List
                        </button>
                    </div>
                    <div style={{ position: 'relative' }}>
                        <Search size={16} color="var(--text-tertiary)" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
                        <input
                            type="text"
                            placeholder="Search leads..."
                            style={{
                                background: 'var(--bg-input)',
                                border: '1px solid var(--border-light)',
                                borderRadius: '6px',
                                padding: '0.5rem 1rem 0.5rem 2.5rem',
                                color: 'var(--text-primary)',
                                fontSize: '0.9rem',
                                width: '250px'
                            }}
                        />
                    </div>
                </div>
                <button className="btn btn-primary btn-sm">
                    <Plus size={16} /> Add Deal
                </button>
            </div>

            {/* Kanban View */}
            {view === 'kanban' && (
                <div className="kanban-board" style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '1rem' }}>
                    {stages.map(stage => (
                        <div key={stage} style={{ minWidth: '280px', flex: 1, background: 'var(--bg-card-hover)', borderRadius: '8px', padding: '1rem', border: '1px solid var(--border-light)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-light)' }}>
                                <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>{stage}</h3>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', background: 'var(--bg-card-hover)', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>
                                    {leads.filter(l => l.stage === stage).length}
                                </span>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                {leads.filter(l => l.stage === stage).map(lead => (
                                    <div key={lead.id} className="card glass-card hover-card" style={{ padding: '0.75rem', cursor: 'grab', border: '1px solid var(--border-light)' }}>
                                        <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>{lead.name}</div>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)', marginBottom: '0.5rem' }}>{lead.contact}</div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem' }}>
                                            <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>{lead.value}</span>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-secondary)' }}>
                                                <AlertCircle size={12} /> {lead.probability}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* List View */}
            {view === 'list' && (
                <div className="card glass-card">
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--border-light)', color: 'var(--text-tertiary)', textAlign: 'left' }}>
                                <th style={{ padding: '1rem' }}>Deal Name</th>
                                <th style={{ padding: '1rem' }}>Contact</th>
                                <th style={{ padding: '1rem' }}>Stage</th>
                                <th style={{ padding: '1rem' }}>Value</th>
                                <th style={{ padding: '1rem' }}>Probability</th>
                                <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {leads.map(lead => (
                                <tr key={lead.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                                    <td style={{ padding: '1rem', color: 'var(--text-primary)', fontWeight: 500 }}>{lead.name}</td>
                                    <td style={{ padding: '1rem', color: 'var(--text-tertiary)' }}>{lead.contact}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{
                                            padding: '0.25rem 0.6rem',
                                            borderRadius: '4px',
                                            background: lead.stage === 'Closed Won' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(99, 102, 241, 0.1)',
                                            color: lead.stage === 'Closed Won' ? 'var(--color-success)' : 'var(--brand-indigo)',
                                            fontSize: '0.8rem'
                                        }}>
                                            {lead.stage}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1rem', color: 'var(--color-success)', fontWeight: 600 }}>{lead.value}</td>
                                    <td style={{ padding: '1rem', color: 'var(--text-tertiary)' }}>{lead.probability}</td>
                                    <td style={{ padding: '1rem', textAlign: 'right', color: 'var(--text-secondary)' }}>
                                        <MoreVertical size={16} style={{ cursor: 'pointer' }} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}

export default CRMTool
