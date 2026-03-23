'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'
import { FaShieldAlt, FaArrowRight, FaLock, FaUserShield, FaFingerprint, FaHospital } from 'react-icons/fa'

export default function AdminLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (res.ok) {
        toast.success('Institutional Access Authorized')
        router.push('/admin')
        router.refresh()
      } else {
        toast.error(data.error || 'Identity Verification Failure')
      }
    } catch (err) {
      toast.error('Clinical OS Connection Protocol Error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center p-8 bg-slate-50 dark:bg-slate-950 overflow-hidden font-inter">
      {/* Advanced Mesh Background */}
      <div className="mesh-glow top-[-20%] left-[-20%] w-[1000px] h-[1000px] opacity-40" />
      <div className="mesh-glow bottom-[-20%] right-[-20%] w-[1000px] h-[1000px] [animation-delay:4s] opacity-40" />
      <div className="mesh-glow top-[40%] left-[30%] w-[600px] h-[600px] [animation-delay:2s] opacity-10" />

      <div className="w-full max-w-xl z-20 animate-fade-up">
        <div className="text-center mb-14">
          <div className="w-24 h-24 bg-gradient-to-br from-primary to-blue-700 text-white rounded-[2.5rem] flex items-center justify-center text-5xl font-black mx-auto mb-8 shadow-premium border-4 border-white/20 transform hover:rotate-6 transition-transform duration-700 animate-float">
            <FaHospital className="text-4xl" />
          </div>
          <h1 className="text-5xl font-black tracking-tighter text-foreground mb-4">Portal <span className="text-primary italic font-serif">Access.</span></h1>
          <p className="text-xl text-muted-foreground font-medium">Coordinate Secure Management for Raja Hospital</p>
        </div>

        <div className="glass-panel p-12 lg:p-20 border-none shadow-premium relative overflow-hidden group bg-white dark:bg-slate-900 rounded-[3.5rem]">
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px] -mr-40 -mt-40 transition-transform group-hover:scale-150 duration-1000" />
          
          <form onSubmit={handleLogin} className="space-y-10 relative z-10">
            <div className="space-y-4">
              <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1 flex items-center gap-2">
                <FaUserShield className="opacity-40" /> Identity Intelligence
              </label>
              <div className="relative group">
                <input 
                  type="email" 
                  required 
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="input-stunning px-8 h-18 text-lg"
                  placeholder="admin@rajahospital.in"
                />
              </div>
            </div>
            <div className="space-y-4">
              <label className="text-[10px] font-black text-primary uppercase tracking-[0.3em] ml-1 flex items-center gap-2">
                <FaLock className="opacity-40" /> Clinical Passkey
              </label>
              <div className="relative group">
                <input 
                  type="password" 
                  required 
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="input-stunning px-8 h-18 text-lg"
                  placeholder="••••••••"
                />
              </div>
            </div>
            
            <button 
              type="submit" 
              disabled={loading}
              className="w-full btn-premium h-20 text-xl flex items-center justify-center gap-4 active:scale-[0.98] group"
            >
              {loading ? (
                <div className="w-8 h-8 border-3 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Verify Identity <FaFingerprint className="text-2xl opacity-40 group-hover:scale-110 transition-transform" />
                  <FaArrowRight className="text-sm opacity-40 group-hover:translate-x-2 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-16 flex items-center justify-center gap-4 text-[10px] font-black text-muted-foreground uppercase tracking-[0.25em] bg-slate-50/50 dark:bg-white/5 py-5 rounded-[2rem] border border-slate-100 dark:border-white/5 shadow-inner">
            <FaShieldAlt className="text-primary text-sm shadow-glow" /> 256-Bit Tactical Encryption Active
          </div>
        </div>

        <div className="mt-12 text-center">
            <p className="text-muted-foreground text-sm font-black uppercase tracking-[0.15em] opacity-40 italic">Precision Engineering for Raja Hospital Healthcare Group</p>
        </div>
      </div>
    </div>
  )
}

