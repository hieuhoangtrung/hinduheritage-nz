import type { Metadata } from 'next'
import Sidebar from '@/components/Sidebar'
import Link from 'next/link'
import Image from 'next/image'

const newsData: Record<string, { title: string; date: string; content: string; img: string; category: string }> = {
  'deepavali-2024': {
    title: 'Papatoetoe Deepavali Festival of Lights 2024',
    date: 'October 2024',
    img: '/images/fireworks.jpg',
    category: 'Festival',
    content: `The 2024 Papatoetoe Deepavali Festival of Lights was a spectacular celebration bringing together hundreds of community members for an evening of lights, culture, music and traditional food at Hunters Corner, Papatoetoe.

Hunters Corner Town Centre received $15,000 in funding to support the Diwali celebrations, reflecting the growing recognition of the festival's importance to the South Auckland community. The celebrations featured traditional performances, rangoli displays, cultural food stalls, and spectacular illuminations.

The festival is part of a broader celebration of Diwali across Auckland. The BNZ Auckland Diwali Festival 2024, held on 19–20 October at Aotea Square, attracted over 65,000 attendees — a testament to the growing significance of Diwali in New Zealand's cultural calendar. This year's festivities also featured a new 3D projection show on Auckland Town Hall, classic Bollywood movies, lightbox art exhibitions by local Indian artists, and over 250 cultural performances over the two days.

One of the cultural highlights was Ram Leela: A Timeless Tale of Valour and Devotion of Lord Rama, a dance drama featuring more than 120 artists at Auckland Town Hall.

HHRF NZ continues to be a proud supporter of Deepavali celebrations in Papatoetoe, working to keep our cultural traditions alive for future generations.`,
  },
  'auckland-diwali-2024': {
    title: 'BNZ Auckland Diwali Festival 2024 — 65,000+ Attendees',
    date: 'October 19–20, 2024',
    img: '/images/diyas.jpg',
    category: 'Community News',
    content: `The BNZ Auckland Diwali Festival 2024 was another milestone celebration for New Zealand's Indian community. Held on Saturday 19 and Sunday 20 October at Aotea Square, the festival attracted over 65,000 attendees over the two days.

This year's celebrations kicked off early with a spectacular 3D projection mapping on the Auckland Town Hall, starting from Monday 14 October — a first for the festival. The festival footprint also expanded to include Lorne Street, the Central City Library, Event Cinemas, and the Aotea Centre.

The programme featured around 250 cultural performances over the two days, with highlights including Ram Leela: A Timeless Tale of Valour and Devotion of Lord Rama, a dance drama directed by renowned dancer Anuradha Ramkumar featuring more than 120 artists.

Since its inception in 2002, the Auckland Diwali Festival has been a vibrant celebration of culture featuring traditional and contemporary music, dance, crafts, mouthwatering Indian delicacies, and public fireworks. For more than 20 years, the festival has brought together Indian communities and fellow New Zealanders in celebrating this Festival of Lights.

HHRF NZ congratulates all organisers and participants who made this year's festival a magnificent success.`,
  },
  'community-union-2025': {
    title: 'Indian Community Union NZ Formed — 14 Groups Unite',
    date: 'March 2025',
    img: '/images/community-support.jpg',
    category: 'Community News',
    content: `In a significant development for the Indian community in New Zealand, fourteen community groups came together in March 2025 to form the Indian Community Union (ICU) NZ — a new umbrella organisation to collectively advocate on issues that affect Indians in New Zealand.

The proposed organisation will have its secretariat based in South Auckland, reflecting the significant Indian community presence in the region. The formation of ICU NZ comes at a time of growing concern about community safety, representation in governance, and advocacy on immigration and social issues.

This is part of a broader trend of Indian community organising in New Zealand. The Indian community contributes approximately $60 billion to the New Zealand economy annually, according to community leaders, and is seeking stronger collective representation.

HHRF NZ welcomes this initiative and looks forward to working collaboratively with the Indian Community Union NZ to advance the wellbeing and interests of our community.`,
  },
  'deepavali-2017': {
    title: 'Papatoetoe Deepavali Festival of Lights 2017',
    date: 'November 2017',
    img: '/images/fireworks.jpg',
    category: 'Festival',
    content: `The Papatoetoe Deepavali Festival of Lights 2017 was another spectacular celebration of culture, community, and tradition. The Hindu Heritage Research Foundation (NZ) brought together community members for this wonderful annual event.

The Festival of Lights continues to grow each year, with more families and community groups participating and celebrating together. The 2017 celebration featured traditional music, dance performances, cultural displays, and a spectacular lighting ceremony.

Community members from various backgrounds came together to enjoy the festivities and strengthen community bonds. The Papatoetoe Deepavali Festival of Lights is hosted in rotation by each organisation under the umbrella of HHRF(NZ), ensuring that the rich cultural traditions are preserved and shared with future generations.`,
  },
  'deepavali-2016': {
    title: 'Papatoetoe Deepavali Festival of Lights 2016',
    date: 'November 2016',
    img: '/images/diyas.jpg',
    category: 'Festival',
    content: `The annual Deepavali Festival of Lights was celebrated in Papatoetoe with great enthusiasm by community members under the banner of the Hindu Heritage Research Foundation (NZ). The festival brought together hundreds of families to celebrate the Festival of Lights, one of the most important Hindu festivals symbolising the victory of light over darkness.

The event featured traditional music, dance performances, cultural displays, and a spectacular lighting ceremony. Community members from various backgrounds came together to enjoy the festivities and strengthen community bonds.

The Papatoetoe Deepavali Festival of Lights is hosted in rotation by each organisation under the umbrella of HHRF(NZ), ensuring that the rich cultural traditions are preserved and shared with future generations.`,
  },
  'deepavali-2015': {
    title: 'Papatoetoe Deepawali Festival of Lights – 2015',
    date: 'November 2015',
    img: '/images/fireworks.jpg',
    category: 'Festival',
    content: `The Papatoetoe Deepawali Festival of Lights 2015 was a vibrant celebration of culture and community. The festival drew large crowds from across Auckland, uniting people of all backgrounds in celebrating the Festival of Lights.

Traditional performances, cultural exhibitions, and community gatherings made this a memorable event for all attendees. The Hindu Heritage Research Foundation (NZ) was proud to host this annual celebration, continuing the tradition of bringing the community together.`,
  },
  'deepavali-2014': {
    title: 'Papatoetoe Deepavali Festival Of Lights – 2014',
    date: 'November 2014',
    img: '/images/diyas.jpg',
    category: 'Festival',
    content: `The 2014 Deepavali celebration was a vibrant cultural event showcasing the rich heritage of the Indian community in Auckland. Organised by the Hindu Heritage Research Foundation (NZ), the festival featured traditional music, dance, and lighting ceremonies.

Community members, families, and guests from across South Auckland gathered to celebrate this joyous occasion, reinforcing the spirit of unity and cultural preservation that the organisation stands for.`,
  },
}

export async function generateStaticParams() {
  return Object.keys(newsData).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const item = newsData[params.slug]
  return { title: item ? `${item.title} | HHRF NZ` : 'News | HHRF NZ' }
}

export default function NewsDetailPage({ params }: { params: { slug: string } }) {
  const item = newsData[params.slug]
  if (!item) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 text-center">
        <p className="text-gray-500">Article not found.</p>
        <Link href="/news" className="text-red-700 hover:underline mt-2 inline-block">← Back to News</Link>
      </div>
    )
  }
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1">
          <article className="bg-white rounded-2xl shadow-md overflow-hidden">
            <div className="relative h-56 overflow-hidden">
              <Image src={item.img} alt={item.title} fill className="object-cover" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
            <div className="p-8">
              <Link href="/news" className="text-red-700 hover:underline text-sm mb-4 inline-block">← Back to News</Link>
              <div className="flex items-center gap-2 mb-3">
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${item.category === 'Festival' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>{item.category}</span>
                <span className="text-xs text-gray-400">{item.date}</span>
              </div>
              <h1 className="text-2xl font-bold text-red-800 mb-6 pb-4 border-b-2 border-amber-200">{item.title}</h1>
              <div className="text-gray-700 leading-relaxed space-y-4">
                {item.content.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </article>
        </div>
        <div className="lg:w-72"><Sidebar /></div>
      </div>
    </div>
  )
}
