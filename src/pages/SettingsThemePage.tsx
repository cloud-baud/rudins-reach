import { lazy, Suspense } from 'react'
import { Link, useParams } from 'react-router-dom'
import DashboardLayout from '../components/Layout/DashboardLayout'

const ThemeStudio = lazy(() => import('synolic.core/blueprints').then((m) => ({ default: m.ThemeBrandingWorkspace })))

// ThemeBrandingWorkspace matches on these exact labels.
const FILTERS: Record<string, string> = {
    all: 'All Studio',
    branding: 'Brand Identity',
    colors: 'Color & Theme',
    typography: 'Typography',
    layout: 'Layout & Shell',
}

const SettingsThemePage = () => {
    const { filter = 'all' } = useParams()
    const active = FILTERS[filter] ? filter : 'all'

    return (
        <DashboardLayout>
            <nav className="settings-tabs" aria-label="Theme settings">
                {Object.entries(FILTERS).map(([slug, label]) => (
                    <Link key={slug} to={`/settings/theme/${slug}`} aria-current={slug === active ? 'page' : undefined}>{label}</Link>
                ))}
            </nav>
            <div className="flex-1 min-h-0 overflow-auto">
                <Suspense fallback={<div className="page-loading">Loading…</div>}>
                    <ThemeStudio selectedFilter={FILTERS[active]} routePath={`/settings/theme/${active}`} />
                </Suspense>
            </div>
        </DashboardLayout>
    )
}

export default SettingsThemePage
