'use client'
import { useRouter } from 'next/navigation'
import { FaUserCircle, FaSignOutAlt, FaBell, FaSun, FaMoon, FaSearch, FaUserShield } from 'react-icons/fa'
import { toast } from 'react-hot-toast'

export default function TopBar() {
  const router = useRouter()

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/auth/logout', { method: 'POST' })
      if (res.ok) {
        toast.success('System Access Revoked')
        router.push('/admin/login')
      }
    } catch {
      toast.error('Revocation Error')
    }
  }

  return (
    <header className="h-24 bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl border-b border-slate-100 dark:border-white/5 px-8 lg:px-12 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-10">
        <h2 className="text-2xl font-black lg:hidden text-primary tracking-tighter italic">Raja OS</h2>
        
        {/* Search Intelligence */}
        <div className="hidden lg:flex items-center gap-4 glass-panel bg-slate-50 dark:bg-white/5 border-none px-6 py-3 rounded-2xl w-96 group focus-within:ring-2 ring-primary/20 transition-all duration-500">
           <FaSearch className="text-muted-foreground group-focus-within:text-primary transition-colors" />
           <input 
             type="text" 
             placeholder="Search Clinical Data..." 
             className="bg-transparent border-none outline-none text-xs font-bold w-full text-foreground placeholder:text-muted-foreground"
           />
           <div className="text-[10px] font-black text-muted-foreground/40 border border-muted-foreground/20 px-1.5 py-0.5 rounded-md uppercase tracking-widest">⌘K</div>
        </div>
      </div>

      <div className="flex items-center gap-6 lg:gap-10">
        {/* System Alerts */}
        <button className="relative w-12 h-12 glass-panel border-none flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-500 rounded-2xl group">
          <FaBell className="group-hover:rotate-12 transition-transform" />
          <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-primary rounded-full border-2 border-white dark:border-slate-900 animate-pulse shadow-glow" />
        </button>
        
        <div className="w-px h-10 bg-slate-100 dark:bg-white/5"></div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="text-right hidden lg:block">
              <div className="text-sm font-black text-foreground leading-none tracking-tighter">Bhanu Prasad</div>
              <div className="text-[10px] text-primary font-black uppercase tracking-[0.2em] mt-1.5 flex items-center justify-end gap-1.5">
                 <FaUserShield className="text-[8px]" /> Chief Administrator
              </div>
            </div>
            <div className="w-14 h-14 glass-panel border-primary/20 p-1 rounded-2xl shadow-xl shadow-primary/5 group-hover:scale-105 transition-all duration-500 relative">
               <div className="w-full h-full bg-slate-50 dark:bg-white/10 rounded-xl flex items-center justify-center text-3xl text-primary/30">
                <FaUserCircle />
               </div>
               <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-900" />
            </div>
          </div>
          
          <button 
            onClick={handleLogout}
            className="flex items-center justify-center w-12 h-12 glass-panel border-none rounded-2xl text-muted-foreground hover:text-red-500 hover:bg-red-500/10 transition-all duration-500 shadow-premium group"
            title="Secure Logout"
          >
            <FaSignOutAlt className="group-hover:-translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </header>
  )
}

