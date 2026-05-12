import type { Metadata } from 'next'
import Sidebar from '@/components/Sidebar'
import Link from 'next/link'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'News & Events | Hindu Heritage Research Foundation (NZ)',
}

const newsItems = [
  {
    slug: 'deepavali-2024',
    title: 'Papatoetoe Deepavali Festival of Lights 2024',
    date: 'October 2024',
    category: 'Festival',
    img: '/images/fireworks.jpg',
    excerpt: 'The 2024 Deepavali celebrations in Papatoetoe brought together hundreds of community members for a spectacular evening of lights, culture, music and traditional food. Hunters Corner received $15,000 in funding to support the festivities.',
    featured: true,
  },
  {
    slug: 'auckland-diwali-2024',
    title: 'BNZ Auckland Diwali Festival 2024 — 65,000+ Attendees',
    date: 'October 19–20, 2024',
    category: 'Community News',
    img: '/images/diyas.jpg',
    excerpt: "The BNZ Auckland Diwali Festival 2024, held on 19-20 October at Aotea Square, attracted over 65,000 attendees. This year's celebrations featured a spectacular 3D projection mapping on Auckland Town Hall and over 250 cultural performances.",
    featured: false,
  },
  {
    slug: 'community-union-2025',
    title: 'Indian Community Union NZ Formed — 14 Groups Unite',
    date: 'March 2025',
    category: 'Community News',
    img: '/images/community-support.jpg',
    excerpt: 'Fourteen Indian community groups across New Zealand united under a new umbrella organisation called Indian Community Union (ICU) NZ in March 2025, with a secretariat based in South Auckland, to collectively advocate on governance, safety, and representation.',
    featured: false,
  },
  {
    slug: 'deepavali-2017',
    title: 'Papatoetoe Deepavali Festival of Lights 2017',
    date: 'November 2017',
    category: 'Festival',
    img: '/images/fireworks.jpg',
    excerpt: 'The Papatoetoe Deepavali Festival of Lights 2017 was another spectacular celebration of culture, community, and tradition hosted by HHRF NZ.',
    featured: false,
  },
  {
    slug: 'deepavali-2016',
    title: 'Papatoetoe Deepavali Festival of Lights 2016',
    date: 'November 2016',
    category: 'Festival',
    img: '/images/diyas.jpg',
    excerpt: 'The annual Deepavali Festival of Lights was celebrated in Papatoetoe with great enthusiasm by community members under the banner of HHRF (NZ).',
    featured: false,
  },
  {
    slug: 'deepavali-2015',
    title: 'Papatoetoe Deepawali Festival of Lights – 2015',
    date: 'November 2015',
    category: 'Festival',
    img: '/images/fireworks.jpg',
    excerpt: 'The Festival of Lights 2015 drew large crowds from across Auckland, uniting people in celebrating this joyous occasion.',
    featured: false,
  },
  {
    slug: 'deepavali-2014',
    title: 'Papatoetoe Deepavali Festival Of Lights – 2014',
    date: 'November 2014',
    category: 'Festival',
    img: '/images/diyas.jpg',
    excerpt: 'The 2014 Deepavali celebration showcased the rich heritage of the Indian community in Auckland.',
    featured: false,
  },
]

const categories = ['All', 'Festival', 'Community News']

export default function NewsPage() {
  const featured = newsItems.find(n => n.featured)
  const rest = newsItems.filter(n => !n.featured)

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1">
          {/* Header */}
          <div className="bg-gradient-to-r from-red-800 to-red-700 text-white rounded-2xl p-6 mb-7">
            <h1 className="text-2xl font-bold">News &amp; Events</h1>
            <p className="text-red-200 mt-1 text-sm">Latest news, events and community updates from HHRF (NZ)</p>
          </div>

          {/* Featured article */}
          {featured && (
            <Link href={`/news/${featured.slug}`} className="group block bg-white rounded-2xl shadow-md overflow-hidden mb-7 hover:shadow-lg transition-shadow">
              <div className="relative h-56 overflow-hidden">
                <Image src={featured.img} alt={featured.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                  <div>
                    <span className="bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded-full uppercase mb-2 inline-block">⭐ Featured</span>
                    <h2 className="text-white font-bold text-xl leading-tight">{featured.title}</h2>
                    <p className="text-white/70 text-xs mt-1">{featured.date} · {featured.category}</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 text-sm leading-relaxed">{featured.excerpt}</p>
                <span className="mt-3 inline-block text-red-700 font-semibold text-sm group-hover:underline">Read more →</span>
              </div>
            </Link>
          )}

          {/* Rest of news */}
          <div className="grid grid-cols-1 gap-5">
            {rest.map((item) => (
              <Link key={item.slug} href={`/news/${item.slug}`} className="bg-white rounded-xl shadow-md overflow-hidden flex group hover:shadow-lg transition-shadow">
                <div className="relative w-28 sm:w-40 flex-shrink-0 overflow-hidden">
                  <Image src={item.img} alt={item.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-4 flex flex-col justify-center flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${item.category === 'Festival' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                      {item.category}
                    </span>
                    <span className="text-xs text-gray-400">{item.date}</span>
                  </div>
                  <h3 className="font-bold text-gray-800 mb-1 text-sm leading-tight">{item.title}</h3>
                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{item.excerpt}</p>
                  <span className="mt-2 text-red-700 text-xs font-semibold group-hover:underline">Read more →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div className="lg:w-72"><Sidebar /></div>
      </div>
    </div>
  )
}
