
import { NavLink } from "react-router-dom";
import {
  FiGrid,
  FiUsers,
  FiClock,
  FiBarChart2,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";
import { TbFingerprint } from "react-icons/tb";

const navigation = [
  {
    name: "Dashboard",
    path: "/",
    icon: FiGrid,
  },
  {
    name: "Employees",
    path: "/employees",
    icon: FiUsers,
  },
  {
    name: "Attendance",
    path: "/attendance",
    icon: FiClock,
  },
  {
    name: "Reports",
    path: "/reports",
    icon: FiBarChart2,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: FiSettings,
  },
];

const Sidebar = () => {
  return (
<aside
  className="flex h-screen w-full flex-col overflow-y-auto border-r border-slate-200 bg-white"
>
      {/* Brand */}
      <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
          <TbFingerprint size={25} />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-tight text-slate-900">
            BioTrack
          </h1>
          <p className="text-xs text-slate-500">
            Biometric Attendance
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-4 py-6">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Main Menu
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-blue-50 text-blue-600"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* User / Logout */}
      <div className="border-t border-slate-100 p-4">
        <div className="mb-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
            AD
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-slate-900">
              Administrator
            </p>
            <p className="truncate text-xs text-slate-500">
              System Admin
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => console.log("Logout clicked")}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-500 transition hover:bg-red-50 hover:text-red-600"
        >
          <FiLogOut size={18} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
