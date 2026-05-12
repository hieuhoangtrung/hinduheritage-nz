import type { Metadata } from 'next'
import Sidebar from '@/components/Sidebar'

export const metadata: Metadata = {
  title: 'Donors | Hindu Heritage Research Foundation (NZ)',
}

export default function DonorsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1">
          <article className="bg-white rounded-2xl shadow-md p-8">
            <h1 className="text-2xl font-bold text-red-800 mb-6 pb-3 border-b-2 border-amber-200">
              Our Donors
            </h1>

            <div className="bg-amber-50 border-l-4 border-amber-500 p-5 rounded-r-lg mb-6">
              <p className="text-amber-800 leading-relaxed">
                Hindu Heritage Research Foundation (NZ) is a non-profit, charitable organisation. We are
                grateful to all our donors and contributors whose generous support makes our community
                work possible. This organisation is built with contributors and donors.
              </p>
            </div>

            <div className="text-center py-10 text-gray-400">
              <div className="text-6xl mb-4">🤝</div>
              <p className="text-lg font-medium text-gray-600">Donor listing coming soon</p>
              <p className="text-sm mt-2">
                If you would like to make a donation or be listed here,{' '}
                <a href="/contact-us" className="text-red-700 hover:underline font-semibold">contact us</a>.
              </p>
            </div>

            <div className="mt-6 bg-red-50 rounded-xl p-5 text-center">
              <p className="text-gray-700 mb-3 text-sm">
                Would you like to support our community work? Every contribution helps us serve the community better.
              </p>
              <a href="/contact-us" className="btn-maroon inline-block">
                Get in Touch →
              </a>
            </div>
          </article>
        </div>
        <div className="lg:w-72"><Sidebar /></div>
      </div>
    </div>
  )
}
