import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, Users, UserPlus, LogOut, GraduationCap, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/students', icon: Users, label: 'Students' },
  { to: '/students/add', icon: UserPlus, label: 'Add Student' },
];

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();

  const content = (
    <>
      <div className="flex items-center gap-3 border-b border-primary-700/50 px-6 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
          <GraduationCap className="h-5 w-5 text-white" />
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-white">EduBridge</h2>
          <p className="text-xs text-primary-200">Admin Panel</p>
        </div>
        <button onClick={onClose} className="ml-auto rounded-lg p-1 text-primary-200 hover:bg-white/10 lg:hidden">
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-4 py-6">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-white/15 text-white shadow-lg'
                  : 'text-primary-100 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-primary-700/50 p-4">
        <div className="mb-3 rounded-xl bg-white/10 px-4 py-3">
          <p className="text-sm font-medium text-white">{user?.name}</p>
          <p className="text-xs text-primary-200">{user?.email}</p>
        </div>
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-primary-100 transition-colors hover:bg-red-500/20 hover:text-red-200"
        >
          <LogOut className="h-5 w-5" />
          Logout
        </button>
      </div>
    </>
  );

  return (
    <>
      <aside className="hidden w-64 flex-shrink-0 flex-col bg-gradient-to-b from-primary-800 to-primary-900 lg:flex">
        {content}
      </aside>

      {isOpen && (
        <motion.aside
          initial={{ x: -280 }}
          animate={{ x: 0 }}
          exit={{ x: -280 }}
          className="fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-gradient-to-b from-primary-800 to-primary-900 lg:hidden"
        >
          {content}
        </motion.aside>
      )}
    </>
  );
};

export default Sidebar;
