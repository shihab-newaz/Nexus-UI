import { useState } from 'react'
import { ButtonPage } from './pages/ButtonPage'
import { LayoutDashboard, Component, Box, Settings, Menu, X } from 'lucide-react'
import { cn } from './lib/utils'

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  return (
    <div className="min-h-screen text-slate-200 selection:bg-cyan-500/30">

      {/* MOBILE MENU TOGGLE */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="fixed top-4 left-4 z-50 p-2 rounded-full bg-slate-800/50 backdrop-blur-md border border-white/10 lg:hidden"
      >
        {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* SIDEBAR */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-72 transform transition-transform duration-300 ease-in-out border-r border-[var(--glass-border)] bg-[#0d1117]/80 backdrop-blur-2xl lg:translate-x-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="h-full flex flex-col p-6">
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="w-8 h-8 rounded-lg bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.5)] animate-pulse" />
            <span className="text-xl font-bold font-display tracking-widest text-white">NEXUS UI</span>
          </div>

          <nav className="flex-1 space-y-2">
            <NavItem active icon={<Box />} label="Components" />
            <NavItem icon={<Component />} label="Patterns" />
            <NavItem icon={<LayoutDashboard />} label="Layouts" />
          </nav>

          <div className="mt-auto pt-6 border-t border-white/10 space-y-4">
            <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-900/20 to-purple-900/20 border border-white/5">
              <h4 className="text-sm font-semibold text-cyan-400 mb-1">System Status</h4>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Operational
              </div>
            </div>
            <button className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors text-sm">
              <Settings size={18} />
              <span>Settings</span>
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className={cn(
        "transition-all duration-300 min-h-screen",
        "lg:pl-72"
      )}>
        <div className="p-8 lg:p-12 max-w-7xl mx-auto">
          {/* BREADCRUMBS MOCK */}
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-8 font-mono">
            <span>NEXUS</span>
            <span>/</span>
            <span>LIBRARY</span>
            <span>/</span>
            <span className="text-cyan-400">BUTTON</span>
          </div>

          <ButtonPage />
        </div>
      </main>
    </div>
  )
}

function NavItem({ icon, label, active }: { icon: any, label: string, active?: boolean }) {
  return (
    <button className={cn(
      "flex items-center gap-3 px-4 py-3 w-full rounded-xl transition-all duration-200 group relative overflow-hidden",
      active
        ? "text-white bg-white/5 border border-white/10"
        : "text-slate-400 hover:text-white hover:bg-white/5"
    )}>
      {active && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-cyan-500 shadow-[0_0_10px_#06b6d4]" />
      )}
      <div className={cn("transition-transform group-hover:scale-110", active && "text-cyan-400")}>
        {icon}
      </div>
      <span className="font-medium tracking-wide text-sm">{label}</span>
    </button>
  )
}

export default App
