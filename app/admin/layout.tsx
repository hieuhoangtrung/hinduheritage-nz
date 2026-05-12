export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-red-900 text-white text-center py-2 text-sm font-medium">
        🔒 Admin Area – Hindu Heritage Research Foundation (NZ)
      </div>
      {children}
    </div>
  )
}
