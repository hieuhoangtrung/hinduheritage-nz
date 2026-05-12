'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'

type NewsArticle = { id: string; title: string; date: string; category: string; excerpt: string; content: string; img: string; featured: boolean; active: boolean }
type CommunityOrg = { id: string; name: string; icon: string; description: string; active: boolean }
type Donor = { id: string; name: string; year: string }

const availableImages = [
  '/images/hero-diwali.jpg', '/images/hero-community.jpg', '/images/hero-temple.jpg',
  '/images/diyas.jpg', '/images/rangoli.jpg', '/images/community-support.jpg',
  '/images/music.jpg', '/images/education.jpg', '/images/fireworks.jpg',
  '/images/nz-auckland.jpg', '/images/indian-food.jpg', '/images/hero-culture.jpg',
]

const defaultNews: NewsArticle[] = [
  { id: 'deepavali-2024', title: 'Papatoetoe Deepavali Festival of Lights 2024', date: 'October 2024', category: 'Festival', excerpt: 'The 2024 Deepavali celebrations in Papatoetoe brought together hundreds of community members for a spectacular evening of lights, culture, music and traditional food.', content: '', img: '/images/fireworks.jpg', featured: true, active: true },
  { id: 'auckland-diwali-2024', title: 'BNZ Auckland Diwali Festival 2024 — 65,000+ Attendees', date: 'October 2024', category: 'Community News', excerpt: 'The BNZ Auckland Diwali Festival 2024 attracted over 65,000 attendees and featured 250+ cultural performances.', content: '', img: '/images/diyas.jpg', featured: false, active: true },
  { id: 'community-union-2025', title: 'Indian Community Union NZ Formed — 14 Groups Unite', date: 'March 2025', category: 'Community News', excerpt: 'Fourteen Indian community groups united under Indian Community Union (ICU) NZ in March 2025.', content: '', img: '/images/community-support.jpg', featured: false, active: true },
  { id: 'deepavali-2016', title: 'Papatoetoe Deepavali Festival of Lights 2016', date: 'November 2016', category: 'Festival', excerpt: 'Annual Deepavali celebration in Papatoetoe.', content: '', img: '/images/diyas.jpg', featured: false, active: true },
]

const defaultCommunities: CommunityOrg[] = [
  { id: 'budgeting', name: 'Papatoetoe Community Budgeting Services', icon: '💰', description: 'Free budgeting advice and family financial support.', active: true },
  { id: 'swar', name: 'Swar Jhankaar Sangeet Vidhyalay', icon: '🎵', description: 'Classical Indian music school.', active: true },
  { id: 'shivshakti', name: 'Shiv Shakti Mothers Club', icon: '👩‍👧', description: 'Support for mothers through cultural activities.', active: true },
  { id: 'ramayan', name: 'Shiv Omkaar Ramayan Sansthaa', icon: '📖', description: 'Promotion of Ramayan recitation and Hindu traditions.', active: true },
  { id: 'seniors', name: 'Papatoetoe Senior Citizens – Fiji Indian', icon: '👴', description: 'Support for elderly Fiji Indian community.', active: true },
  { id: 'youth', name: 'Papatoetoe Fiji Indian Youth Group', icon: '🌟', description: 'Cultural and leadership development for youth.', active: true },
  { id: 'esol', name: 'Papatoetoe ESOL Facilitation', icon: '📚', description: 'English language support for new migrants.', active: true },
  { id: 'migrant', name: 'Papatoetoe Migrant Settlement Service', icon: '🏠', description: 'Settlement support for new migrants.', active: true },
  { id: 'career', name: 'Papatoetoe Career Development Service', icon: '💼', description: 'Career guidance and job readiness training.', active: true },
]

export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState<'news' | 'communities' | 'donors' | 'home' | 'contact'>('news')

  useEffect(() => {
    if (typeof window !== 'undefined' && sessionStorage.getItem('hh_admin') === 'true') setAuthed(true)
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === (process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin123')) {
      sessionStorage.setItem('hh_admin', 'true')
      setAuthed(true)
    } else setError('Incorrect password.')
  }

  if (!authed) return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <div className="text-center mb-6">
          <div className="text-5xl mb-2">🕉️</div>
          <h1 className="text-2xl font-bold text-red-800">Admin Login</h1>
          <p className="text-gray-500 text-sm">Hindu Heritage Research Foundation (NZ)</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <input type="password" value={password} onChange={e => setPassword(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
            placeholder="Enter admin password" required />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button type="submit" id="admin-login-btn" className="w-full btn-maroon">Login</button>
        </form>
      </div>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-red-800">Admin Dashboard</h1>
          <p className="text-gray-500 text-sm">Hindu Heritage Research Foundation (NZ)</p>
        </div>
        <button onClick={() => { sessionStorage.removeItem('hh_admin'); setAuthed(false) }}
          className="text-sm text-gray-400 hover:text-red-500 transition-colors">Logout →</button>
      </div>

      <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-200 pb-2">
        {[
          { key: 'news', label: '📰 News & Events' },
          { key: 'communities', label: '🏛️ Communities' },
          { key: 'donors', label: '❤️ Donors' },
          { key: 'home', label: '🏠 Home Page' },
          { key: 'contact', label: '📞 Contact' },
        ].map(({ key, label }) => (
          <button key={key} onClick={() => setActiveTab(key as any)}
            className={`px-4 py-2 rounded-t-lg font-medium text-sm transition-colors ${activeTab === key ? 'bg-red-800 text-white' : 'bg-gray-100 text-gray-600 hover:bg-red-100'}`}>
            {label}
          </button>
        ))}
      </div>

      {activeTab === 'news' && <NewsManager />}
      {activeTab === 'communities' && <CommunitiesManager />}
      {activeTab === 'donors' && <DonorsManager />}
      {activeTab === 'home' && <HomeEditor />}
      {activeTab === 'contact' && <ContactEditor />}
    </div>
  )
}

// ─── News Manager ──────────────────────────────────────────────────────────────
function NewsManager() {
  const [articles, setArticles] = useState<NewsArticle[]>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('hh_news_articles')
      return stored ? JSON.parse(stored) : defaultNews
    }
    return defaultNews
  })
  const [editId, setEditId] = useState<string | null>(null)
  const [showAdd, setShowAdd] = useState(false)
  const [saved, setSaved] = useState(false)
  const [newArticle, setNewArticle] = useState<Partial<NewsArticle>>({ category: 'Festival', img: '/images/diyas.jpg', active: true, featured: false })

  const save = (arts: NewsArticle[]) => {
    setArticles(arts)
    localStorage.setItem('hh_news_articles', JSON.stringify(arts))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const update = (id: string, updates: Partial<NewsArticle>) => save(articles.map(a => a.id === id ? { ...a, ...updates } : a))
  const remove = (id: string) => { if (confirm('Delete this article?')) save(articles.filter(a => a.id !== id)) }
  const add = () => {
    if (!newArticle.title?.trim()) return
    const art: NewsArticle = {
      id: `news_${Date.now()}`,
      title: newArticle.title || '',
      date: newArticle.date || new Date().toLocaleDateString('en-NZ', { month: 'long', year: 'numeric' }),
      category: newArticle.category || 'Festival',
      excerpt: newArticle.excerpt || '',
      content: newArticle.content || '',
      img: newArticle.img || '/images/diyas.jpg',
      featured: newArticle.featured || false,
      active: true,
    }
    save([art, ...articles])
    setNewArticle({ category: 'Festival', img: '/images/diyas.jpg', active: true, featured: false })
    setShowAdd(false)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-lg font-bold text-gray-800">News &amp; Events</h2>
        <div className="flex gap-2 items-center">
          {saved && <span className="text-green-600 text-sm font-semibold">✓ Saved!</span>}
          <button onClick={() => setShowAdd(!showAdd)} className="btn-maroon text-sm">+ Add Article</button>
        </div>
      </div>

      {showAdd && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-5 mb-5">
          <h3 className="font-bold text-gray-800 mb-4">Add New Article</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Title *</label>
              <input value={newArticle.title || ''} onChange={e => setNewArticle({ ...newArticle, title: e.target.value })}
                className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 focus:outline-none" placeholder="Article title" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Date</label>
              <input value={newArticle.date || ''} onChange={e => setNewArticle({ ...newArticle, date: e.target.value })}
                className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 focus:outline-none" placeholder="e.g. October 2024" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Category</label>
              <select value={newArticle.category || 'Festival'} onChange={e => setNewArticle({ ...newArticle, category: e.target.value })}
                className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 focus:outline-none">
                <option value="Festival">Festival</option>
                <option value="Community News">Community News</option>
                <option value="Announcement">Announcement</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Excerpt</label>
              <textarea value={newArticle.excerpt || ''} onChange={e => setNewArticle({ ...newArticle, excerpt: e.target.value })}
                rows={2} className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 focus:outline-none" placeholder="Short summary..." />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Full Content</label>
              <textarea value={newArticle.content || ''} onChange={e => setNewArticle({ ...newArticle, content: e.target.value })}
                rows={4} className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 focus:outline-none" placeholder="Full article content..." />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Image</label>
              <select value={newArticle.img || ''} onChange={e => setNewArticle({ ...newArticle, img: e.target.value })}
                className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 focus:outline-none">
                {availableImages.map(img => <option key={img} value={img}>{img.split('/').pop()}</option>)}
              </select>
            </div>
            <div className="flex items-center gap-4 mt-4">
              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input type="checkbox" checked={newArticle.featured || false} onChange={e => setNewArticle({ ...newArticle, featured: e.target.checked })} className="rounded" />
                Featured article
              </label>
            </div>
            {newArticle.img && (
              <div className="sm:col-span-2">
                <div className="relative h-20 w-32 rounded overflow-hidden">
                  <Image src={newArticle.img} alt="preview" fill className="object-cover" />
                </div>
              </div>
            )}
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={add} className="btn-maroon text-sm">Add Article</button>
            <button onClick={() => setShowAdd(false)} className="text-sm text-gray-500 hover:text-gray-700 px-3 py-2">Cancel</button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-red-50 border-b border-red-100">
            <tr>
              <th className="text-left px-4 py-3 text-gray-600 font-semibold">Article</th>
              <th className="text-left px-4 py-3 text-gray-600 font-semibold hidden md:table-cell">Category</th>
              <th className="text-left px-4 py-3 text-gray-600 font-semibold hidden lg:table-cell">Date</th>
              <th className="text-center px-4 py-3 text-gray-600 font-semibold">Featured</th>
              <th className="text-center px-4 py-3 text-gray-600 font-semibold">Active</th>
              <th className="text-right px-4 py-3 text-gray-600 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {articles.map(article => (
              <tr key={article.id} className={`hover:bg-gray-50 transition-colors ${!article.active ? 'opacity-50' : ''}`}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-10 w-10 rounded overflow-hidden flex-shrink-0">
                      <Image src={article.img} alt="" fill className="object-cover" />
                    </div>
                    {editId === article.id ? (
                      <input value={article.title} onChange={e => update(article.id, { title: e.target.value })}
                        className="border rounded px-2 py-1 text-sm focus:ring-2 focus:ring-red-400 focus:outline-none w-48" />
                    ) : (
                      <span className="font-medium text-gray-800 text-xs leading-tight">{article.title}</span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3 hidden md:table-cell">
                  {editId === article.id ? (
                    <select value={article.category} onChange={e => update(article.id, { category: e.target.value })}
                      className="border rounded px-2 py-1 text-xs focus:ring-2 focus:ring-red-400 focus:outline-none">
                      <option>Festival</option>
                      <option>Community News</option>
                      <option>Announcement</option>
                    </select>
                  ) : (
                    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${article.category === 'Festival' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>{article.category}</span>
                  )}
                </td>
                <td className="px-4 py-3 hidden lg:table-cell text-gray-500 text-xs">
                  {editId === article.id ? (
                    <input value={article.date} onChange={e => update(article.id, { date: e.target.value })}
                      className="border rounded px-2 py-1 text-xs focus:ring-2 focus:ring-red-400 focus:outline-none w-28" />
                  ) : article.date}
                </td>
                <td className="px-4 py-3 text-center">
                  <button onClick={() => update(article.id, { featured: !article.featured })}
                    className={`text-lg ${article.featured ? 'text-amber-500' : 'text-gray-300 hover:text-amber-400'}`}>★</button>
                </td>
                <td className="px-4 py-3 text-center">
                  <button onClick={() => update(article.id, { active: !article.active })}
                    className={`w-10 h-5 rounded-full transition-colors relative ${article.active ? 'bg-green-400' : 'bg-gray-300'}`}>
                    <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${article.active ? 'left-5' : 'left-0.5'}`} />
                  </button>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-1">
                    {editId === article.id ? (
                      <>
                        <select value={article.img} onChange={e => update(article.id, { img: e.target.value })}
                          className="border rounded px-1 py-1 text-xs max-w-[120px] focus:outline-none">
                          {availableImages.map(img => <option key={img} value={img}>{img.split('/').pop()}</option>)}
                        </select>
                        <button onClick={() => setEditId(null)} className="text-xs text-green-600 font-semibold px-2 py-1 bg-green-50 rounded">Done</button>
                      </>
                    ) : (
                      <button onClick={() => setEditId(article.id)} className="text-xs text-red-600 font-semibold px-2 py-1 bg-red-50 rounded">Edit</button>
                    )}
                    <button onClick={() => remove(article.id)} className="text-xs text-red-400 hover:text-red-600 font-semibold px-2 py-1 bg-red-50 rounded">×</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-gray-400 mt-3">Changes saved automatically to localStorage. Connect Supabase for cross-device persistence.</p>
    </div>
  )
}

// ─── Communities Manager ───────────────────────────────────────────────────────
function CommunitiesManager() {
  const [orgs, setOrgs] = useState<CommunityOrg[]>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('hh_communities_v2')
      return stored ? JSON.parse(stored) : defaultCommunities
    }
    return defaultCommunities
  })
  const [showAdd, setShowAdd] = useState(false)
  const [newOrg, setNewOrg] = useState<Partial<CommunityOrg>>({ icon: '🏛️', active: true })
  const [saved, setSaved] = useState(false)

  const save = (data: CommunityOrg[]) => {
    setOrgs(data)
    localStorage.setItem('hh_communities_v2', JSON.stringify(data))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const update = (id: string, updates: Partial<CommunityOrg>) => save(orgs.map(o => o.id === id ? { ...o, ...updates } : o))
  const remove = (id: string) => { if (confirm('Remove this organisation?')) save(orgs.filter(o => o.id !== id)) }
  const add = () => {
    if (!newOrg.name?.trim()) return
    save([...orgs, { id: `org_${Date.now()}`, name: newOrg.name, icon: newOrg.icon || '🏛️', description: newOrg.description || '', active: true }])
    setNewOrg({ icon: '🏛️', active: true })
    setShowAdd(false)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-lg font-bold text-gray-800">Sub-Organisations</h2>
        <div className="flex gap-2 items-center">
          {saved && <span className="text-green-600 text-sm font-semibold">✓ Saved!</span>}
          <button onClick={() => setShowAdd(!showAdd)} className="btn-maroon text-sm">+ Add Organisation</button>
        </div>
      </div>

      {showAdd && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-5 mb-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Organisation Name *</label>
              <input value={newOrg.name || ''} onChange={e => setNewOrg({ ...newOrg, name: e.target.value })}
                className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 focus:outline-none" placeholder="Name" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Icon (emoji)</label>
              <input value={newOrg.icon || ''} onChange={e => setNewOrg({ ...newOrg, icon: e.target.value })}
                className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 focus:outline-none" placeholder="🏛️" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Description</label>
              <input value={newOrg.description || ''} onChange={e => setNewOrg({ ...newOrg, description: e.target.value })}
                className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 focus:outline-none" placeholder="Brief description" />
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={add} className="btn-maroon text-sm">Add</button>
            <button onClick={() => setShowAdd(false)} className="text-sm text-gray-500 px-3 py-2">Cancel</button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {orgs.map((org, i) => (
          <div key={org.id} className={`bg-white rounded-xl shadow p-4 flex gap-3 items-start ${!org.active ? 'opacity-60' : ''}`}>
            <div className="text-2xl w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">{org.icon}</div>
            <div className="flex-1 min-w-0">
              <input value={org.name} onChange={e => update(org.id, { name: e.target.value })}
                className="w-full font-semibold text-gray-800 text-sm border-0 border-b border-transparent hover:border-gray-200 focus:border-red-300 focus:outline-none bg-transparent" />
              <input value={org.description} onChange={e => update(org.id, { description: e.target.value })}
                className="w-full text-xs text-gray-500 border-0 border-b border-transparent hover:border-gray-200 focus:border-red-300 focus:outline-none bg-transparent mt-1" placeholder="Add description..." />
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button onClick={() => update(org.id, { active: !org.active })}
                className={`w-9 h-5 rounded-full transition-colors relative ${org.active ? 'bg-green-400' : 'bg-gray-300'}`}>
                <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${org.active ? 'left-4' : 'left-0.5'}`} />
              </button>
              <button onClick={() => remove(org.id)} className="text-red-300 hover:text-red-600 text-lg font-bold leading-none">×</button>
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-400 mt-3">Changes saved automatically. Click on name/description to edit inline.</p>
    </div>
  )
}

// ─── Donors Manager ───────────────────────────────────────────────────────────
function DonorsManager() {
  const [donors, setDonors] = useState<Donor[]>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('hh_donors_v2')
      return stored ? JSON.parse(stored) : []
    }
    return []
  })
  const [newName, setNewName] = useState('')
  const [newYear, setNewYear] = useState(new Date().getFullYear().toString())
  const [saved, setSaved] = useState(false)

  const save = (data: Donor[]) => {
    setDonors(data)
    localStorage.setItem('hh_donors_v2', JSON.stringify(data))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const add = () => {
    if (!newName.trim()) return
    save([...donors, { id: `donor_${Date.now()}`, name: newName.trim(), year: newYear }])
    setNewName('')
  }

  return (
    <div className="max-w-2xl">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-lg font-bold text-gray-800">Donors</h2>
        {saved && <span className="text-green-600 text-sm font-semibold">✓ Saved!</span>}
      </div>
      <div className="bg-white rounded-xl shadow p-5 mb-4">
        <div className="flex gap-2 mb-4">
          <input value={newName} onChange={e => setNewName(e.target.value)} onKeyDown={e => e.key === 'Enter' && add()}
            className="flex-1 border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 focus:outline-none" placeholder="Donor name" />
          <input value={newYear} onChange={e => setNewYear(e.target.value)}
            className="w-20 border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 focus:outline-none" placeholder="Year" />
          <button onClick={add} className="btn-maroon text-sm px-4">Add</button>
        </div>
        {donors.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-4">No donors added yet. Add your first donor above.</p>
        ) : (
          <div className="space-y-2">
            {donors.map(d => (
              <div key={d.id} className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-0">
                <span className="text-amber-500">❤️</span>
                <span className="flex-1 text-sm font-medium text-gray-700">{d.name}</span>
                <span className="text-xs text-gray-400">{d.year}</span>
                <button onClick={() => save(donors.filter(x => x.id !== d.id))} className="text-red-300 hover:text-red-600 text-sm">×</button>
              </div>
            ))}
          </div>
        )}
      </div>
      <p className="text-xs text-gray-400">Changes saved automatically.</p>
    </div>
  )
}

// ─── Home Editor ──────────────────────────────────────────────────────────────
function HomeEditor() {
  const [tagline, setTagline] = useState('')
  const [intro, setIntro] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setTagline(localStorage.getItem('hh_tagline') || 'To promote peace and harmony in the community, bridging gaps to oneness...')
    setIntro(localStorage.getItem('hh_intro') || 'The Hindu Heritage Research Foundation (NZ) is a non-profit organisation dedicated to promoting peace, harmony, and cultural awareness in New Zealand.')
  }, [])

  const save = () => {
    localStorage.setItem('hh_tagline', tagline)
    localStorage.setItem('hh_intro', intro)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="bg-white rounded-xl shadow p-6 space-y-5 max-w-2xl">
      <h2 className="text-lg font-bold text-gray-800">Home Page Content</h2>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Tagline / Mission Statement</label>
        <input value={tagline} onChange={e => setTagline(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 focus:outline-none" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Introduction Paragraph</label>
        <textarea value={intro} onChange={e => setIntro(e.target.value)} rows={4}
          className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 focus:outline-none" />
      </div>
      <button onClick={save} className="btn-maroon">{saved ? '✓ Saved!' : 'Save Changes'}</button>
      <p className="text-xs text-gray-400">Note: Connect Supabase for cross-device persistence.</p>
    </div>
  )
}

// ─── Contact Editor ───────────────────────────────────────────────────────────
function ContactEditor() {
  const [info, setInfo] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('hh_contact')
      return stored ? JSON.parse(stored) : {
        address: '79 Cambridge Terrace, Papatoetoe, Auckland 2025',
        phone: '(09) 277 5606', fax: '(09) 277 5602',
        email: 'hhresearch.foundation@gmail.com',
        facebook: 'https://www.facebook.com/pages/Hindu-Heritage-Research-FoundationNZ/190097871099918',
      }
    }
    return {}
  })
  const [saved, setSaved] = useState(false)

  const labels: Record<string, string> = { address: 'Address', phone: 'Phone', fax: 'Fax', email: 'Email', facebook: 'Facebook URL' }

  const save = () => {
    localStorage.setItem('hh_contact', JSON.stringify(info))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="bg-white rounded-xl shadow p-6 space-y-4 max-w-lg">
      <h2 className="text-lg font-bold text-gray-800">Contact Information</h2>
      {Object.entries(info).map(([k, v]) => (
        <div key={k}>
          <label className="block text-sm font-medium text-gray-700 mb-1">{labels[k] || k}</label>
          <input value={v as string} onChange={e => setInfo({ ...info, [k]: e.target.value })}
            className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 focus:outline-none" />
        </div>
      ))}
      <button onClick={save} className="btn-maroon">{saved ? '✓ Saved!' : 'Save Changes'}</button>
      <p className="text-xs text-gray-400">Note: Connect Supabase for cross-device persistence.</p>
    </div>
  )
}
