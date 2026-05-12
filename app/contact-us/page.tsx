import type { Metadata } from 'next'
import Sidebar from '@/components/Sidebar'

export const metadata: Metadata = {
  title: 'Contact Us | Hindu Heritage Research Foundation (NZ)',
}

export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1">
          <article className="bg-white rounded-2xl shadow-md p-8">
            <h1 className="text-2xl font-bold text-red-800 mb-6 pb-3 border-b-2 border-amber-200">
              Contact Us
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Contact Details */}
              <div>
                <h2 className="text-lg font-bold text-gray-800 mb-4">Head Office</h2>
                <div className="space-y-4 text-gray-700">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">📍</span>
                    <div>
                      <p>79 Cambridge Terrace</p>
                      <p>Papatoetoe</p>
                      <p>Auckland 2025</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">📞</span>
                    <div>
                      <p>Phone: <a href="tel:0927756060" className="text-red-700 hover:underline">(09) 277 5606</a></p>
                      <p>Fax: (09) 277 5602</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">✉️</span>
                    <a href="mailto:hhresearch.foundation@gmail.com" className="text-red-700 hover:underline">
                      hhresearch.foundation@gmail.com
                    </a>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">📘</span>
                    <a
                      href="https://www.facebook.com/pages/Hindu-Heritage-Research-FoundationNZ/190097871099918"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-red-700 hover:underline"
                    >
                      Facebook Page
                    </a>
                  </div>
                </div>

                {/* Map */}
                <div className="mt-6 rounded-xl overflow-hidden shadow">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3193.0!2d174.853842!3d-36.983285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6d0d47fb5a9ce6fb%3A0x500ef6143a29917!2s79+Cambridge+Terrace%2C+Papatoetoe%2C+Auckland+2025!5e0!3m2!1sen!2snz!4v1"
                    width="100%"
                    height="200"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="HHRF NZ Location"
                  />
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <h2 className="text-lg font-bold text-gray-800 mb-4">Send Us a Message</h2>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Email *</label>
                    <input
                      type="email"
                      required
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                      placeholder="Enter your email"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                    <input
                      type="text"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                      placeholder="Subject"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Message</label>
                    <textarea
                      rows={5}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                      placeholder="How can we help?"
                    />
                  </div>
                  <button type="submit" className="w-full btn-maroon">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </article>
        </div>
        <div className="lg:w-72"><Sidebar /></div>
      </div>
    </div>
  )
}
