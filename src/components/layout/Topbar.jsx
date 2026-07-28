import {
  Bell,
  LogOut,
  Menu,
  Search,
  Sun,
} from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

import {
  clearAuthSession,
  getAuthSession,
} from "../../utils/authSession";

function getInitials(name = "Student") {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function Topbar({ onMenuClick }) {
  const navigate = useNavigate();
  const session = getAuthSession();

  const user = session?.user ?? {
    name: "Student",
    email: "",
    role: "Student",
  };

  function handleLogout() {
    clearAuthSession();

    toast.success(
      "You have been signed out.",
    );

    navigate("/signin", {
      replace: true,
    });
  }

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center border-b border-slate-200 bg-white px-4 sm:px-6">
      <button
        type="button"
        aria-label="Open navigation"
        onClick={onMenuClick}
        className="mr-3 rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
      >
        <Menu size={22} />
      </button>

      <div className="hidden w-full max-w-md items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 sm:flex">
        <Search
          size={18}
          className="shrink-0 text-slate-400"
        />

        <input
          type="search"
          aria-label="Global search"
          placeholder="Search tasks, subjects or notes..."
          className="h-11 w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
        />
      </div>

      <div className="ml-auto flex items-center gap-1.5 sm:gap-3">
        <button
          type="button"
          aria-label="Change theme"
          title="Theme support will be added later"
          className="rounded-xl p-2.5 text-slate-600 transition hover:bg-slate-100"
        >
          <Sun size={20} />
        </button>

        <button
          type="button"
          aria-label="View notifications"
          title="Notifications"
          className="relative rounded-xl p-2.5 text-slate-600 transition hover:bg-slate-100"
        >
          <Bell size={20} />

          <span className="absolute right-2 top-2 size-2 rounded-full bg-red-500" />
        </button>

        <div className="ml-1 flex items-center gap-3 border-l border-slate-200 pl-3">
          <div className="hidden max-w-40 text-right sm:block">
            <p className="truncate text-sm font-semibold text-slate-900">
              {user.name}
            </p>

            <p className="truncate text-xs text-slate-500">
              {user.role}
            </p>
          </div>

          <div
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white"
            title={user.email}
          >
            {getInitials(user.name)}
          </div>

          <button
            type="button"
            onClick={handleLogout}
            aria-label="Sign out"
            title="Sign out"
            className="flex size-10 items-center justify-center rounded-xl text-slate-600 transition hover:bg-red-50 hover:text-red-600"
          >
            <LogOut size={19} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Topbar;