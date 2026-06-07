import { Link, useLocation } from 'react-router-dom'
import { PawPrint, Calendar, Settings, Home, Plus } from 'lucide-react'

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  const isActive = (path: string) => location.pathname === path

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-sky-600 font-bold text-xl">
            <PawPrint className="w-6 h-6" />
            <span>Vaxtrax</span>
          </Link>
          <nav className="flex items-center gap-1">
            <NavLink to="/" active={isActive('/')} icon={<Home className="w-4 h-4" />} label="Home" />
            <NavLink to="/pets" active={isActive('/pets')} icon={<PawPrint className="w-4 h-4" />} label="Pets" />
            <NavLink to="/calendar" active={isActive('/calendar')} icon={<Calendar className="w-4 h-4" />} label="Calendar" />
            <NavLink to="/settings" active={isActive('/settings')} icon={<Settings className="w-4 h-4" />} label="Settings" />
          </nav>
        </div>
      </header>
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-6">
        {children}
      </main>
      <footer className="bg-white border-t border-gray-200 py-4 text-center text-sm text-gray-500">
        <p>Vaxtrax — Open source pet vaccine tracker. <a href="https://github.com/fpostigog/vaxtrax" className="text-sky-600 hover:underline">GitHub</a></p>
      </footer>
    </div>
  )
}

function NavLink({ to, active, icon, label }: { to: string; active: boolean; icon: React.ReactNode; label: string }) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
        active ? 'bg-sky-50 text-sky-700' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
      }`}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </Link>
  )
}
