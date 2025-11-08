import { Link, NavLink, Outlet } from 'react-router-dom'
// import { ThemeToggle } from '../components/ThemeToggle'
import { ThemeSwitchFancy } from '../components/ThemeSwitchFancy'
import { Logo } from '../components/Logo'

export default function AppLayout() {
  const navLink = 'px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700'
  const active = 'bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-gray-100'
  return (
    <div className="min-h-full">
        <header className="bg-white/90 dark:bg-gray-800/80 backdrop-blur border-b border-gray-200 dark:border-gray-700">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2">
            <Logo className="h-7 w-7" />
            <span className="text-xl font-semibold">ExtremeStats</span>
          </Link>
          <nav className="flex items-center gap-1">
            <NavLink to="/athletes" className={({isActive})=> `${navLink} ${isActive?active:''}`}>Athletes</NavLink>
            <NavLink to="/events" className={({isActive})=> `${navLink} ${isActive?active:''}`}>Events</NavLink>
            <NavLink to="/rankings" className={({isActive})=> `${navLink} ${isActive?active:''}`}>Rankings</NavLink>
            <div className="ml-2">
              <ThemeSwitchFancy />
            </div>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  )
}
