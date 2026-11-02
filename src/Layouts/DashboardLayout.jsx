import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const pages = {
  "/": ["Dashboard", "Overview of your attendance system"],
  "/employee": ["Employees", "Manage registered employees"],
  "/attendance": ["Attendance", "View attendance records"],
  "/fingerprint-test": ["Fingerprint Test", "Test your fingerprint scanner"],
};

export default function DashboardLayout() {
  const location = useLocation();
  const [title, description] = pages[location.pathname] || [
    "BioTrack",
    "Attendance management",
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      {/* Fixed sidebar */}
      <div className="h-screen w-[260px] min-w-[260px] shrink-0">
        <Sidebar />
      </div>

      {/* Main section */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Header stays at the top */}
        <div className="z-20 shrink-0">
          <Header title={title} description={description} />
        </div>

        {/* Only this section scrolls */}
        <main className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden p-5 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}