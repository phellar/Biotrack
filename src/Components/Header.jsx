
import { FiBell, FiMenu } from "react-icons/fi";

function Header({ title, description }) {
  return (
    <header className="flex h-20 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-5 md:px-8">
      <div className="min-w-0">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 md:hidden"
            aria-label="Open navigation menu"
          >
            <FiMenu size={20} />
          </button>

          <h2 className="truncate text-xl font-semibold text-slate-800">
            {title}
          </h2>
        </div>

        <p className="mt-1 truncate text-xs text-slate-500">
          {description}
        </p>
      </div>

      <div className="ml-4 flex shrink-0 items-center gap-5">
        <button
          type="button"
          aria-label="Notifications"
          className="text-slate-500 transition hover:text-blue-600"
        >
          <FiBell size={20} />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
            AD
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">
              Admin
            </p>
            <p className="text-xs text-slate-500">
              Administrator
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
