'use client'

export default function MeshBackground() {
  return (
    <div className="mesh-bg">
      <div className="mesh-ball w-[600px] h-[600px] bg-primary/20 top-[-10%] left-[-10%]" />
      <div className="mesh-ball w-[500px] h-[500px] bg-purple-500/10 top-[20%] right-[-10%] animation-delay-2000" />
      <div className="mesh-ball w-[700px] h-[700px] bg-indigo-500/15 bottom-[-20%] left-[20%] animation-delay-4000" />
    </div>
  )
}
