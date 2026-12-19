
import { NavLink, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Package,
  FileText,
  Settings,
  Search,
  Bell,
  UserCircle,
} from 'lucide-react';

const menuItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Customers', path: '/customers', icon: Users },
  { name: 'Products', path: '/products', icon: Package },
  { name: 'Invoices', path: '/invoices', icon: FileText },
  { name: 'Settings', path: '/settings', icon: Settings },
];

function DashboardLayout() {
  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* Sidebar */}
      <aside className="w-64 bg-slate-950 text-white p-5 hidden md:block">
        <h1 className="text-2xl font-bold text-blue-400 mb-10">
          BilloX
        </h1>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`
                }
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>

      {/* Main Area */}
      <main className="flex-1 min-w-0">

        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">

          <h2 className="font-semibold text-slate-800">
            Business Management
          </h2>

          <div className="flex items-center gap-5">

            {/* Search */}
            <div className="hidden sm:flex items-center gap-2 bg-slate-100 rounded-lg px-3 py-2">
              <Search size={18} className="text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent outline-none text-sm w-36"
              />
            </div>

            {/* Notifications */}
            <button className="relative text-slate-600 hover:text-blue-600">
              <Bell size={21} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            {/* Profile */}
            <button className="flex items-center gap-2 text-slate-700">
              <UserCircle size={28} />
              <span className="hidden sm:block text-sm font-medium">
                Admin
              </span>
            </button>

          </div>
        </header>

        {/* Page Content */}
        <div className="p-6">
          <Outlet />
        </div>

      </main>
    </div>
  );
}

export default DashboardLayout;
