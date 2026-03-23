'use client'
import Sidebar from '@/components/admin/Sidebar'
import TopBar from '@/components/admin/TopBar'
import { usePathname } from 'next/navigation'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const isLoginPage = pathname === '/admin/login'

  if (isLoginPage) {
    return <div className="min-h-screen relative overflow-hidden bg-slate-50 dark:bg-slate-950 font-inter">{children}</div>
  }

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 relative overflow-hidden font-inter">
      {/* Advanced Mesh Glow Infrastructure */}
      <div className="mesh-glow top-[-15%] left-[-15%] w-[1200px] h-[1200px] opacity-40 mix-blend-soft-light" />
      <div className="mesh-glow bottom-[-15%] right-[-15%] w-[1200px] h-[1200px] [animation-delay:3s] opacity-40 mix-blend-soft-light" />
      <div className="mesh-glow top-[30%] left-[20%] w-[600px] h-[600px] [animation-delay:6s] opacity-10 mix-blend-overlay" />
      
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-w-0 z-10 relative">
        <TopBar />
        <main className="flex-1 overflow-x-hidden overflow-y-auto px-6 py-10 lg:px-12 lg:py-16 transition-all duration-700 ease-in-out scrollbar-hide">
          <div className="max-w-[1600px] mx-auto animate-fade-up">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

