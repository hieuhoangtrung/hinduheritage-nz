import Link from 'next/link'

const newsItems = [
  { label: 'Papatoetoe Deepavali Festival 2024', href: '/news/deepavali-2024' },
  { label: 'Auckland Diwali Festival 2024 — 65,000+ Attendees', href: '/news/auckland-diwali-2024' },
  { label: 'Indian Community Union NZ Formed 2025', href: '/news/community-union-2025' },
  { label: 'Papatoetoe Deepavali Festival 2017', href: '/news/deepavali-2017' },
  { label: 'Papatoetoe Deepavali Festival 2016', href: '/news/deepavali-2016' },
]

const communities = [
  { label: 'Papatoetoe Community Budgeting Services', href: '/about-us#communities' },
  { label: 'Swar Jhankaar Sangeet Vidhyalay', href: '/about-us#communities' },
  { label: 'Shiv Shakti Mothers Club', href: '/about-us#communities' },
  { label: 'Papatoetoe Senior Citizens – Fiji Indian', href: '/about-us#communities' },
  { label: 'Shiv Omkaar Ramayan Sansthaa', href: '/about-us#communities' },
  { label: 'Papatoetoe Fiji Indian Youth Group', href: '/about-us#communities' },
  { label: 'Papatoetoe ESOL Facilitation', href: '/about-us#communities' },
  { label: 'Papatoetoe Migrant Settlement Service', href: '/about-us#communities' },
  { label: 'Papatoetoe Career Development Service', href: '/about-us#communities' },
]

const quickLinks = [
  { label: '📅 Upcoming Events', href: '/news' },
  { label: '🤝 Become a Member', href: '/contact-us' },
  { label: '❤️ Donate / Support', href: '/donors' },
  { label: '📞 Contact Us', href: '/contact-us' },
]

export default function Sidebar() {
  return (
    <aside className="space-y-5">
      {/* Quick Links */}
      <div className="bg-red-800 rounded-xl p-5">
        <h3 className="font-bold text-white text-sm uppercase tracking-wide mb-3">Quick Links</h3>
        <ul className="space-y-2">
          {quickLinks.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-amber-200 hover:text-white text-sm transition-colors block py-0.5">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* News */}
      <div className="bg-white rounded-xl shadow p-5">
        <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wide border-b border-amber-200 pb-2 mb-3">
          Latest News
        </h3>
        <ul className="space-y-2">
          {newsItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="sidebar-link text-xs leading-tight block py-0.5">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/news" className="mt-3 inline-block text-xs text-red-700 font-semibold hover:underline">
          View all news →
        </Link>
      </div>

      {/* Communities */}
      <div className="bg-white rounded-xl shadow p-5">
        <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wide border-b border-amber-200 pb-2 mb-3">
          Our Communities
        </h3>
        <ul className="space-y-2">
          {communities.map((item) => (
            <li key={item.label}>
              <Link href={item.href} className="sidebar-link text-xs leading-tight block py-0.5">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Community stats */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
        <h3 className="font-bold text-amber-800 text-sm uppercase tracking-wide mb-3">Hindu Community in NZ</h3>
        <div className="space-y-2 text-xs text-gray-700">
          <div className="flex justify-between"><span>Hindus in NZ (2023)</span><span className="font-bold text-red-800">153,534</span></div>
          <div className="flex justify-between"><span>Growth 2018–2023</span><span className="font-bold text-red-800">+17%</span></div>
          <div className="flex justify-between"><span>Indian NZers</span><span className="font-bold text-red-800">270,000+</span></div>
          <div className="flex justify-between"><span>Auckland Diwali 2023</span><span className="font-bold text-red-800">65,000+</span></div>
        </div>
        <p className="text-xs text-gray-400 mt-2">Source: 2023 NZ Census</p>
      </div>
    </aside>
  )
}
