
function AttendanceTable({ employees }) {
  const statusStyles = {
    Present: "bg-green-50 text-green-700",
    Late: "bg-orange-50 text-orange-700",
    Absent: "bg-red-50 text-red-700",
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">

      <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row justify-between gap-3">

        <div>
          <h3 className="font-semibold text-slate-900">
            Today's Attendance
          </h3>

          <p className="text-xs text-slate-500 mt-1">
            Recent employee check-ins
          </p>
        </div>

        <button className="text-blue-600 text-sm font-medium">
          View All
        </button>

      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">

          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="p-4">Employee</th>
              <th className="p-4">Department</th>
              <th className="p-4">Check-in</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee) => (
              <tr
                key={employee.id}
                className="border-t border-slate-100"
              >
                <td className="p-4">
                  <p className="font-medium text-slate-800">
                    {employee.name}
                  </p>

                  <p className="text-xs text-slate-400">
                    {employee.id}
                  </p>
                </td>

                <td className="p-4 text-slate-600">
                  {employee.department}
                </td>

                <td className="p-4 text-slate-600">
                  {employee.time}
                </td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      statusStyles[employee.status] ||
                      "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {employee.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default AttendanceTable;
