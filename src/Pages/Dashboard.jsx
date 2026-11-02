
import DashboardWelcome from "../Components/DashboardWelcome";
import StatCard from "../Components/StatCard";
import AttendanceTable from "../Components/AttendanceTable";

import { stats, employees } from "../data/mockData";

function Dashboard() {
  return (
    <div>

      <DashboardWelcome />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            detail={stat.detail}
            icon={stat.icon}
          />
        ))}
      </div>

      <AttendanceTable employees={employees} />

    </div>
  );
}

export default Dashboard;
