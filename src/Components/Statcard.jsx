
function StatCard({ title, value, detail, icon: Icon }) {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200">

      <div className="flex justify-between items-center mb-5">

        <p className="text-sm text-slate-500">
          {title}
        </p>

        <div className="p-3 rounded-lg bg-blue-50 text-blue-600">
          <Icon size={20} />
        </div>

      </div>

      <h3 className="text-3xl font-bold text-slate-900">
        {value}
      </h3>

      <p className="text-xs text-slate-500 mt-2">
        {detail}
      </p>

    </div>
  );
}

export default StatCard;
