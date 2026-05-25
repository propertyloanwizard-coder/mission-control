import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Mission Control',
  description: 'Gregory Vassiloperas — Central Command Hub',
  base: '/mission-control/',
  themeConfig: {
    logo: '🎯',
    nav: [
      { text: 'Dashboard', link: '/' },
      { text: 'Projects', link: '/projects/index' },
      { text: 'Skills', link: '/skills/index' },
      { text: 'Kanban', link: '/kanban' },
      { text: 'Activity', link: '/activity' }
    ],
    sidebar: {
      '/': [
        { text: '📋 Dashboard', link: '/' },
        { text: '📋 Kanban Board', link: '/kanban' },
        { text: '📖 Activity History', link: '/activity' },
      ],
      '/projects/': [
        { text: '🗂 All Projects', link: '/projects/index' },
        {
          text: '🏀 NBA 2K26 Edge',
          items: [
            { text: 'Overview', link: '/projects/nba-2k26-edge/index' },
            { text: 'META', link: '/projects/nba-2k26-edge/wiki/META' },
            { text: 'EXPLOITS', link: '/projects/nba-2k26-edge/wiki/EXPLOITS' },
            { text: 'OFFENSE', link: '/projects/nba-2k26-edge/wiki/OFFENSE' },
            { text: 'DEFENSE', link: '/projects/nba-2k26-edge/wiki/DEFENSE' },
            { text: 'GRINDING', link: '/projects/nba-2k26-edge/wiki/GRINDING' },
            { text: 'ONLINE DOMINATION', link: '/projects/nba-2k26-edge/wiki/ONLINE-DOMINATION' },
            { text: 'COMMUNITY INTEL', link: '/projects/nba-2k26-edge/wiki/COMMUNITY-INTEL' },
            { text: 'Daily Briefing', link: '/projects/nba-2k26-edge/briefings/2026-05-25-daily' },
          ]
        },
        {
          text: '📄 PA DOS Auto-Filing',
          items: [
            { text: 'Overview', link: '/projects/pa-dos/index' },
          ]
        }
      ],
      '/skills/': [
        { text: '⚡ Skills Index', link: '/skills/index' },
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/propertyloanwizard-coder' }
    ]
  }
})
