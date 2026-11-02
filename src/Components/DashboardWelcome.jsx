
import { Link } from "react-router-dom";
import { FiArrowRight, FiCalendar, FiClock } from "react-icons/fi";

const DashboardWelcome = () => {
  return (
    <div className="mb-8 flex flex-col justify-between gap-6 rounded-2xl bg-blue-600 p-8 text-white md:flex-row md:items-center">
      <div>
        <p className="mb-2 text-sm font-medium text-blue-100">
          BIOMETRIC ATTENDANCE SYSTEM
        </p>

        <h2 className="mb-3 text-2xl font-bold md:text-3xl">
          Welcome back, Administrator
        </h2>

        <p className="max-w-xl text-sm leading-6 text-blue-100">
          Monitor employee attendance, manage biometric records, and track
          daily workforce activities from one place.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-blue-100">
          <span className="flex items-center gap-2">
            <FiCalendar size={16} />
            Attendance Overview
          </span>

          <span className="flex items-center gap-2">
            <FiClock size={16} />
            Real-time Monitoring
          </span>
        </div>
      </div>

      <Link
        to="/terminal"
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
      >
        Open Attendance Terminal
        <FiArrowRight size={18} />
      </Link>
    </div>
  );
};

export default DashboardWelcome;
