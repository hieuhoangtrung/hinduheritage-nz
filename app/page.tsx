import Sidebar from '@/components/Sidebar'
import HeroCarousel from '@/components/HeroCarousel'
import Image from 'next/image'
import Link from 'next/link'

const stats = [
  { value: '2002', label: 'Est. Year', icon: '📅' },
  { value: '500+', label: 'Members', icon: '👥' },
  { value: '9', label: 'Sub-Orgs', icon: '🏛️' },
  { value: '20+', label: 'Years Serving NZ', icon: '🌿' },
]

const highlights = [
  {
    title: 'Papatoetoe Deepavali Festival of Lights',
    date: 'October–November (Annual)',
    img: '/images/diyas.jpg',
    desc: 'Our flagship celebration brings the community together for the Festival of Lights — featuring cultural performances, traditional music, food, and spectacular illuminations.',
    href: '/news/deepavali-2016',
  },
  {
    title: 'Cultural Music & Arts — Swar Jhankaar',
    date: 'Year-round classes',
    img: '/images/music.jpg',
    desc: 'Swar Jhankaar Sangeet Vidhyalay provides classical Indian music education, preserving our musical heritage for the next generation in South Auckland.',
    href: '/about-us',
  },
  {
    title: 'Community Support Services',
    date: 'Ongoing',
    img: '/images/community-support.jpg',
    desc: 'From budgeting advice to ESOL facilitation, migrant settlement support and career development — our network of services supports families across South Auckland.',
    href: '/about-us',
  },
]

export default function Home() {
  return (
    <div>
      <HeroCarousel />

      {/* Stats bar */}
      <div className="bg-red-800 text-white py-4">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {stats.map(s => (
              <div key={s.label} className="flex flex-col items-center">
                <span className="text-2xl mb-1">{s.icon}</span>
                <span className="text-2xl font-black text-amber-400">{s.value}</span>
                <span className="text-xs text-white/70 uppercase tracking-wide">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main content */}
          <div className="flex-1 space-y-8">

            {/* Welcome */}
            <article className="bg-white rounded-2xl shadow-md p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">🕉️</span>
                <h1 className="text-2xl font-bold text-red-800">Hindu Heritage Research Foundation (NZ)</h1>
              </div>
              <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg mb-5">
                <p className="text-amber-800 italic font-semibold text-lg">
                  "To promote peace and harmony in the community, bridging gaps to oneness..."
                </p>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                The Hindu Heritage Research Foundation (NZ) is a non-profit, charitable organisation 
                dedicated to promoting peace, harmony, and cultural awareness in New Zealand. Founded 
                in 2002 by Mr. Morganan in Papatoetoe, South Auckland, we serve as an umbrella organisation 
                for nine community sub-organisations, together reaching over 500 members across Auckland.
              </p>
              <p className="text-gray-700 leading-relaxed">
                The Hindu community in New Zealand has grown significantly — with 153,534 Hindus now 
                calling New Zealand home (2023 Census), representing 2.9% of the population and one of 
                the country's fastest-growing faith communities. HHRF NZ is proud to serve this vibrant 
                and growing community.
              </p>
              <Link href="/about-us" className="mt-5 inline-block btn-maroon text-sm">
                Learn More About Us →
              </Link>
            </article>

            {/* Org Chart */}
            <article className="bg-white rounded-2xl shadow-md p-8">
              <h2 className="text-lg font-bold text-gray-800 mb-5">Our Organisation Structure</h2>
              <div className="bg-amber-800 text-white rounded-xl p-6 space-y-4 text-center text-sm">
                <div className="bg-amber-900 rounded-lg p-3 font-bold text-base">BOARD OF TRUSTEES</div>
                <div className="flex justify-center"><div className="w-0.5 h-5 bg-amber-300"></div></div>
                <div className="bg-red-700 rounded-lg p-3 font-bold">Chief Executive Officer</div>
                <div className="flex justify-center"><div className="w-0.5 h-5 bg-amber-300"></div></div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  {[
                    'Papatoetoe Community Budgeting Service',
                    'Swar Jhankaar Sangeet Vidhyalay',
                    'Shiv Shakti Mothers Club',
                    'Shiv Omkaar Ramayan Sansthaa',
                    'Papatoetoe Fiji Indian Youth Group',
                    'Papatoetoe ESOL Facilitators',
                    "Papatoetoe Senior Citizens' Association",
                    'Papatoetoe Migrant Settlement Service',
                    'Papatoetoe Career Development Service',
                  ].map(org => (
                    <div key={org} className="bg-amber-700 rounded p-2 leading-tight">{org}</div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs mt-1">
                  {Array(9).fill('Management Committee').map((l, i) => (
                    <div key={i} className="bg-amber-600 rounded p-1.5 opacity-80">{l}</div>
                  ))}
                </div>
              </div>
            </article>

            {/* Activity Highlights */}
            <div>
              <h2 className="text-xl font-bold text-red-800 mb-5">Our Activities & Events</h2>
              <div className="grid grid-cols-1 gap-5">
                {highlights.map((item) => (
                  <Link key={item.title} href={item.href} className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col sm:flex-row group hover:shadow-lg transition-shadow">
                    <div className="relative h-48 sm:h-auto sm:w-48 flex-shrink-0 overflow-hidden">
                      <Image src={item.img} alt={item.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div className="p-5 flex flex-col justify-center">
                      <span className="text-xs text-amber-600 font-semibold mb-1">{item.date}</span>
                      <h3 className="font-bold text-gray-800 mb-2 text-lg">{item.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                      <span className="mt-3 text-red-700 text-sm font-semibold group-hover:underline">Learn more →</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Community impact section */}
            <div className="bg-red-800 text-white rounded-2xl p-8">
              <h2 className="text-xl font-bold mb-4">Hindu Community in New Zealand</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-center">
                <div className="bg-white/10 rounded-xl p-4">
                  <p className="text-3xl font-black text-amber-400">153,534</p>
                  <p className="text-sm text-white/80 mt-1">Hindus in NZ (2023 Census)</p>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <p className="text-3xl font-black text-amber-400">+17%</p>
                  <p className="text-sm text-white/80 mt-1">Growth 2018–2023</p>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <p className="text-3xl font-black text-amber-400">65,000+</p>
                  <p className="text-sm text-white/80 mt-1">Auckland Diwali attendees (2023)</p>
                </div>
              </div>
              <p className="text-white/80 text-sm mt-5 text-center">
                Hinduism is one of New Zealand's fastest-growing religions, fuelled by immigration from India and Fiji.
              </p>
            </div>

          </div>

          {/* Sidebar */}
          <div className="lg:w-72">
            <Sidebar />
          </div>
        </div>
      </div>
    </div>
  )
}
