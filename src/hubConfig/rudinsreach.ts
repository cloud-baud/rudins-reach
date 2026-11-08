export const hubConfig = {
  role_topnav: {
    analyst: ['Dashboard', 'SEO', 'PR', 'AI', 'Marketplace', 'Reports'],
    admin: ['Dashboard', 'SEO', 'PR', 'AI', 'Marketplace', 'Reports', 'Portal', 'Settings']
  },
  leftnav_items: {
    Dashboard: ['Overview'],
    SEO: ['Domain Overview', 'Keyword Research', 'Backlink Audit', 'On-Page SEO'],
    PR: ['Brand Monitoring', 'Link Building', 'Post Tracking', 'Social Tracker', 'Social Poster'],
    AI: ['AI Dashboard', 'Content Generator'],
    Marketplace: ['Tools', 'Agencies'],
    Reports: ['My Reports'],
    Portal: ['My Account']
  },
  filter_nav: {
    'Domain Overview': ['Location: US', 'Device: Desktop', 'Date: Last 30d'],
    'Brand Monitoring': ['Mentions', 'Sentiment', 'Reach'],
    'Keyword Research': ['Volume', 'Difficulty'],
    'All': ['Date', 'Status']
  }
}