import { NavLink, Outlet } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Dashboard' },
  { to: '/products', label: 'Products' },
  { to: '/orders', label: 'Orders' },
  { to: '/customers', label: 'Customers' },
  { to: '/inventory', label: 'Inventory' },
  { to: '/settings', label: 'Settings' },
]

export default function RootLayout() {
  return (
    <div className="min-h-full bg-gray-50">
      <aside className="fixed inset-y-0 left-0 w-60 bg-white border-r border-gray-200">
        <div className="h-16 flex items-center px-4 border-b">
          <div className="h-8 w-8 rounded bg-primary-600 mr-2" />
          <span className="font-semibold">Shop Manager</span>
        </div>
        <nav className="p-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-sm font-medium my-1 ${
                  isActive
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="pl-60">
        <header className="h-16 border-b bg-white flex items-center px-6 justify-between">
          <h1 className="text-lg font-semibold">SaaS Shop Management</h1>
          <div className="flex items-center gap-3">
            <input
              className="border rounded px-3 py-1 text-sm"
              placeholder="Search…"
            />
            <div className="size-8 bg-gray-200 rounded-full" />
          </div>
        </header>
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
