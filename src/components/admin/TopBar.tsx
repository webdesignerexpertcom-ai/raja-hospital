'use client'
import { useRouter } from 'next/navigation'
import { FaUserCircle, FaSignOutAlt } from 'react-icons/fa'
import { toast } from 'react-hot-toast'

export default function TopBar() {
  const router = useRouter()

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/auth/logout', { method: 'POST' })
      if (res.ok) {
        toast.success('Logged out')
        router.push('/admin/login')
      }
    } catch {
      toast.error('Logout failed')
    }
  }

  return (
    <header className="h-20 bg-white border-b border-gray-200 px-6 lg:px-10 flex items-center justify-between sticky top-0 z-40">
      <h2 className="text-xl font-bold text-brand-dark lg:hidden">Raja Hospital</h2>
      <div className="lg:block hidden"></div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="text-right lg:block hidden">
            <div className="text-sm font-bold text-brand-dark">Admin</div>
            <div className="text-[10px] text-gray-500 uppercase tracking-widest">Full Access</div>
          </div>
          <div className="w-10 h-10 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center text-2xl">
            <FaUserCircle />
          </div>
        </div>
        <div className="w-px h-8 bg-gray-200"></div>
        <button 
          onClick={handleLogout}
          className="text-gray-400 hover:text-brand-red p-2 transition-colors flex items-center gap-2 font-bold text-sm"
          title="Logout"
        >
          <FaSignOutAlt /> <span className="lg:block hidden">Logout</span>
        </button>
      </div>
    </header>
  )
}
