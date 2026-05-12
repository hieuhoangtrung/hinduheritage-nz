import type { Metadata } from 'next'
import Sidebar from '@/components/Sidebar'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'About Us | Hindu Heritage Research Foundation (NZ)',
}

const subOrgs = [
  {
    name: 'Papatoetoe Community Budgeting & Family Services',
    icon: '💰',
    desc: 'Provides free budgeting advice and family financial support services to the Papatoetoe and Otara community across South Auckland.',
  },
  {
    name: 'Swar Jhankaar Sangeet Vidhyalay',
    icon: '🎵',
    desc: 'A classical Indian music school preserving and teaching traditional music and cultural arts to young New Zealanders of Indian heritage.',
  },
  {
    name: 'Shiv Shakti Mothers Club',
    icon: '👩‍👧',
    desc: 'Supports mothers in the community through cultural activities, social gatherings, and mutual support networks.',
  },
  {
    name: 'Shiv Omkaar Ramayan Sansthaa',
    icon: '📖',
    desc: 'Promotes the reading and recitation of the Ramayan, connecting community members with Hindu spiritual traditions.',
  },
  {
    name: 'Papatoetoe Senior Citizens – Fiji Indian',
    icon: '👴',
    desc: 'Supports elderly Fiji Indian community members through social activities, cultural connections and welfare services.',
  },
  {
    name: 'Papatoetoe Fiji Indian Youth Group',
    icon: '🌟',
    desc: 'Engages young Fiji Indian New Zealanders in cultural, sporting and leadership development activities.',
  },
  {
    name: 'Papatoetoe ESOL Facilitation',
    icon: '📚',
    desc: 'Provides English language support to new migrants and refugees, helping them settle and integrate into New Zealand life.',
  },
  {
    name: 'Papatoetoe Migrant Settlement Service',
    icon: '🏠',
    desc: 'Assists new migrants with settlement needs including housing, employment, health services and community connections.',
  },
  {
    name: 'Papatoetoe Career Development Service',
    icon: '💼',
    desc: 'Supports community members with career guidance, job readiness training, and professional development opportunities.',
  },
]

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 space-y-8">

          {/* Hero image header */}
          <div className="relative rounded-2xl overflow-hidden h-52">
            <Image src="/images/hero-community.jpg" alt="Our Community" fill className="object-cover" priority />
            <div className="absolute inset-0 bg-red-900/70 flex items-center px-8">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">About Us</h1>
                <p className="text-white/85 text-base max-w-lg">
                  A non-profit organisation promoting peace, harmony and cultural heritage in New Zealand since 2002.
                </p>
              </div>
            </div>
          </div>

          {/* Our Story */}
          <article className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-xl font-bold text-red-800 mb-5 pb-3 border-b-2 border-amber-200">Our Story</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                This organisation was founded in <strong>2002</strong> by Mr. Morganan, who is a member of Hindu Heritage
                Research Foundation (India and Fiji). The organisation in Fiji hosted Pujya Sant Shree Ramesh Bhai Oza
                and also Pujya Sant Shree Chidanand Saraswati ji (Author of Encyclopedia of Hinduism). Morganan
                migrated to New Zealand in December 2001 and established Hindu Heritage Research Foundation (NZ).
              </p>
              <p>
                This is a non-profitable organisation providing services to the communities of New Zealand. It started
                with <strong>five members</strong> and today has more than <strong>500 members</strong>. The organisation
                today has nine organisations running under the umbrella of Hindu Heritage Research Foundation NZ.
              </p>
              <p>
                The Papatoetoe Deepawali Festival of Lights is celebrated by the organisation's members and is hosted
                in rotation by each organisation under the umbrella of HHRF(NZ) — keeping the tradition of the Festival
                of Lights alive in South Auckland.
              </p>
              <p>
                The organisation has its own solicitors – Douglas Hall &amp; Associates and Richard Pidgeon of Pidgeon Law,
                an accountant – A.K. Sharma &amp; Associates, and auditor Derrick D'Mello, Chartered Accountant. The
                organisation is registered under the Charitable Trusts Act 1957, the Charities Commission, and the
                Inland Revenue Department.
              </p>
              <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
                <p className="font-semibold text-amber-800">Future Plans</p>
                <p className="text-amber-700 text-sm mt-1">
                  Our future plans include purchasing land and building a community hall together with a library for
                  most of the languages spoken by people of Indian descent. The hall will be in memory of the Girmitiyas.
                  The Budget service will also be expanded as Papatoetoe Budgeting and Family Services, serving the
                  wider needs of families across South Auckland.
                </p>
              </div>
            </div>
          </article>

          {/* Key Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: '2002', label: 'Year Founded', icon: '📅' },
              { value: '500+', label: 'Members', icon: '👥' },
              { value: '9', label: 'Sub-Organisations', icon: '🏛️' },
              { value: 'Charitable', label: 'Trust Status', icon: '🤝' },
            ].map(s => (
              <div key={s.label} className="bg-white rounded-xl shadow-md p-5 text-center">
                <div className="text-3xl mb-2">{s.icon}</div>
                <p className="text-2xl font-black text-red-800">{s.value}</p>
                <p className="text-xs text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Sub-organisations */}
          <div id="communities">
            <h2 className="text-xl font-bold text-red-800 mb-5">Our Sub-Organisations</h2>
            <div className="grid grid-cols-1 gap-4">
              {subOrgs.map((org, i) => (
                <div key={org.name} className="bg-white rounded-xl shadow-md p-5 flex items-start gap-4">
                  <div className="text-3xl flex-shrink-0 w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                    {org.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded-full">#{i + 1}</span>
                      <h3 className="font-bold text-gray-800">{org.name}</h3>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{org.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hindu Community in NZ Context */}
          <article className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-xl font-bold text-red-800 mb-4">Hindu Community in New Zealand</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              The Hindu community in New Zealand has grown significantly over the past two decades. According to
              the <strong>2023 Census</strong>, there are approximately <strong>153,534 Hindus</strong> in New Zealand,
              representing 2.9% of the total population. Hinduism is one of the country's fastest-growing religions,
              with 17% growth recorded between 2018 and 2023.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              The Fiji Indian community has played a significant role in shaping South Auckland's cultural landscape.
              Following the 1987 Fijian coups, thousands of Indo-Fijians settled in Auckland, establishing a vibrant
              community with strong cultural ties to both Fiji and India.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Papatoetoe — Auckland's largest suburb by population — is home to a significant Indian New Zealand
              community, with Hunters Corner serving as a cultural and commercial hub. HHRF NZ is proud to serve
              this diverse and growing community.
            </p>
          </article>

        </div>
        <div className="lg:w-72"><Sidebar /></div>
      </div>
    </div>
  )
}
