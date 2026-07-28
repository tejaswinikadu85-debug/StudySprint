import {
  BarChart3,
  CalendarDays,
  FileCode2,
  GraduationCap,
  Info,
  LayoutDashboard,
  ListTodo,
  NotebookText,
  Settings,
  X,
} from "lucide-react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router";

import { selectShowMotivation } from "../../features/settings/settingsSlice";
import BrandLogo from "../common/BrandLogo";

const primaryNavigation = [
  {
    label: "Dashboard",
    to: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Tasks",
    to: "/tasks",
    icon: ListTodo,
  },
  {
    label: "Statistics",
    to: "/statistics",
    icon: BarChart3,
  },
  {
    label: "Redux Documentation",
    to: "/documentation",
    icon: FileCode2,
  },
  {
    label: "About Project",
    to: "/about",
    icon: Info,
  },
];

const secondaryNavigation = [
  {
    label: "Calendar",
    to: "/calendar",
    icon: CalendarDays,
  },
  {
    label: "Subjects",
    to: "/subjects",
    icon: GraduationCap,
  },
  {
    label: "Notes",
    to: "/notes",
    icon: NotebookText,
  },
  {
    label: "Settings",
    to: "/settings",
    icon: Settings,
  },
];

function NavigationLink({
  item,
  onNavigate,
}) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.to}
      end={item.to === "/dashboard"}
      onClick={onNavigate}
      className={({ isActive }) =>
        [
          "flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5",
          "text-sm font-medium transition-colors",
          isActive
            ? "bg-blue-600 text-white shadow-sm"
            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
        ].join(" ")
      }
    >
      <Icon
        size={19}
        aria-hidden="true"
      />

      <span>{item.label}</span>
    </NavLink>
  );
}

function Sidebar({
  open,
  onClose,
}) {
  const showMotivation = useSelector(
    selectShowMotivation,
  );

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[1px] lg:hidden"
        />
      )}

      <aside
        className={[
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col",
          "border-r border-slate-200 bg-white",
          "transition-transform duration-200 ease-out",
          open
            ? "translate-x-0"
            : "-translate-x-full",
          "lg:translate-x-0",
        ].join(" ")}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-100 px-5">
          <BrandLogo />

          <button
            type="button"
            aria-label="Close sidebar"
            onClick={onClose}
            className="flex size-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus:ring-4 focus:ring-blue-100 lg:hidden"
          >
            <X
              size={21}
              aria-hidden="true"
            />
          </button>
        </div>

        <nav
          aria-label="Main navigation"
          className="flex-1 overflow-y-auto px-4 py-4"
        >
          <div className="space-y-1">
            {primaryNavigation.map(
              (item) => (
                <NavigationLink
                  key={item.to}
                  item={item}
                  onNavigate={onClose}
                />
              ),
            )}
          </div>

          <div className="my-4 border-t border-slate-200" />

          <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Other
          </p>

          <div className="space-y-1">
            {secondaryNavigation.map(
              (item) => (
                <NavigationLink
                  key={item.to}
                  item={item}
                  onNavigate={onClose}
                />
              ),
            )}
          </div>
        </nav>

        {showMotivation && (
          <div className="m-4 rounded-2xl border border-blue-100 bg-blue-50 p-4">
            <p className="font-semibold text-slate-900">
              Keep learning
            </p>

            <p className="mt-1 text-sm leading-6 text-slate-600">
              Small daily progress creates meaningful results.
            </p>
          </div>
        )}
      </aside>
    </>
  );
}

export default Sidebar;