import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-red-900 text-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex flex-wrap justify-center gap-4 mb-4 text-sm">
          <Link href="/" className="hover:text-amber-200 transition-colors">Home</Link>
          <Link href="/about-us" className="hover:text-amber-200 transition-colors">About Us</Link>
          <Link href="/news" className="hover:text-amber-200 transition-colors">News & Events</Link>
          <Link href="/donors" className="hover:text-amber-200 transition-colors">Donors</Link>
          <Link href="/contact-us" className="hover:text-amber-200 transition-colors">Contact Us</Link>
          <Link href="/admin" className="hover:text-amber-200 transition-colors opacity-60">Admin</Link>
        </div>
        <p className="text-center text-sm opacity-70">
          Built with Contributors and Donors | Hindu Heritage Research Foundation (NZ)
        </p>
      </div>
    </footer>
  )
}
