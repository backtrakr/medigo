import React, { useState } from "react";
import { LogOut, Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import clsx from "clsx";
import { useLogout } from "../../hooks/useLogout";

export interface PortalSidebarItem {
  label: string;
  to: string;
  icon: React.ReactNode;
  badge?: number;
}

interface PortalSidebarProps {
  title: string;
  description: string;
  items: PortalSidebarItem[];
}

const PortalSidebar: React.FC<PortalSidebarProps> = ({
  title,
  description,
  items,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const logout = useLogout();

  const renderNavList = () => (
    <nav
      aria-label={`${title} navigation`}
      className="flex-1 overflow-y-auto px-3 py-5"
    >
      <p className="px-3 pb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-700">
        Navigation
      </p>
      <div className="space-y-1">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              clsx(
                "group flex min-h-12 items-center gap-3 rounded-lg border px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2",
                isActive
                  ? "border-blue-100 bg-blue-50 text-blue-800"
                  : "border-transparent text-gray-700 hover:bg-gray-50 hover:text-gray-900",
              )
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={clsx(
                    "flex h-8 w-8 flex-shrink-0 items-center justify-center transition-colors",
                    isActive
                      ? "text-blue-700"
                      : "text-gray-700 group-hover:text-gray-900",
                  )}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
                {!!item.badge && item.badge > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red-100 px-1.5 text-[10px] font-bold leading-none text-red-800">
                    {item.badge > 99 ? "99+" : item.badge}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );

  const renderLogout = () => (
    <div className="border-t border-gray-100 px-3 py-4">
      <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-700">
        Account
      </p>
      <button
        type="button"
        onClick={logout}
        className="flex min-h-11 w-full items-center gap-3 rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:border-red-200 hover:bg-gray-50 hover:text-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
      >
        <LogOut size={18} aria-hidden="true" />
        Logout
      </button>
    </div>
  );

  return (
    <>
      <aside className="fixed left-0 top-0 z-30 hidden min-h-screen w-60 flex-col border-r border-gray-200 bg-white shadow-sm md:flex">
        <div className="border-b border-gray-100 px-5 py-5">
          <h2 className="text-base font-semibold tracking-tight text-gray-900">
            {title}
          </h2>
          <p className="mt-1 text-xs leading-5 text-gray-700">{description}</p>
        </div>
        {renderNavList()}
        {renderLogout()}
      </aside>

      <div className="fixed left-0 right-0 top-0 z-40 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-2.5 md:hidden">
        <span className="text-sm font-semibold text-gray-900">{title}</span>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          className="flex min-h-11 min-w-11 items-center justify-center rounded-lg text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          <Menu size={22} />
        </button>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <button
            type="button"
            className="fixed inset-0 cursor-default bg-gray-900/40"
            aria-label="Close navigation menu"
            onClick={() => setMobileOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} navigation menu`}
            className="medigo-drawer relative flex h-full w-72 max-w-[85vw] flex-col border-r border-gray-200 bg-white shadow-xl"
          >
            <div className="flex items-start justify-between border-b border-gray-100 px-5 py-4">
              <div className="pr-3">
                <h2 className="text-base font-semibold text-gray-900">
                  {title}
                </h2>
                <p className="mt-1 text-xs leading-5 text-gray-700">
                  {description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex min-h-11 min-w-11 flex-shrink-0 items-center justify-center rounded-lg text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <X size={20} />
              </button>
            </div>
            {renderNavList()}
            {renderLogout()}
          </div>
        </div>
      )}
    </>
  );
};

export default PortalSidebar;
