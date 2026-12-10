
import { Outlet, NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import {
  ShieldUser,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  CloudSun,
  Gamepad2,
  Home,
  Trophy,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { cn } from "../lib/utils";
import { type NavItem, sports, hobbies } from "./nav-config";
import { ModeToggle } from "./mode-toggle";

export function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [sportsOpen, setSportsOpen] = useState(true);
  const [hobbiesOpen, setHobbiesOpen] = useState(true);

  const location = useLocation();
  const sidebarWidth = collapsed ? "w-[72px]" : "w-64";

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "mb-1 flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors",
      isActive
        ? "bg-accent text-accent-foreground"
        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
      collapsed && "justify-center px-0"
    );

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 hidden border-r bg-card transition-[width] duration-200 md:flex md:flex-col",
          sidebarWidth
        )}
      >
        {/* Logo */}
        <div className="flex h-16 items-center gap-2 border-b px-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <ShieldUser className="size-5" />
          </div>

          {!collapsed && (
            <span className="truncate text-lg font-semibold">
              ThanosKrDev
            </span>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-2">
          {/* Overview */}
          <NavLink to="/overview" className={navLinkClass}>
            <Home className="size-4 shrink-0" />
            {!collapsed && "Overview"}
          </NavLink>

          {/* Sports */}
          <div className="mt-3">
            {collapsed ? (
              <Popover>
                <PopoverTrigger
                  className="flex h-10 w-full items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  aria-label="Open sports menu"
                >
                  <Trophy className="size-4" />
                </PopoverTrigger>

                <PopoverContent side="right" align="start" className="w-48 p-2">
                  <p className="mb-2 px-2 text-xs font-semibold uppercase text-muted-foreground">
                    Sports
                  </p>

                  <div className="space-y-1">
                    {sports.map((item) => (
                      <SidebarLink key={item.to} item={item} />
                    ))}
                  </div>
                </PopoverContent>
              </Popover>
            ) : (
              <>
                <button
                  onClick={() => setSportsOpen((value) => !value)}
                  className="flex w-full items-center rounded-md px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:bg-accent"
                  aria-expanded={sportsOpen}
                >
                  <span className="flex items-center gap-3">
                    <Trophy className="size-4 shrink-0" />
                    Sports
                  </span>

                  {sportsOpen ? (
                    <ChevronDown className="ml-auto size-4" />
                  ) : (
                    <ChevronRight className="ml-auto size-4" />
                  )}
                </button>

                {sportsOpen && (
                  <div className="mt-1 space-y-1 pl-3">
                    {sports.map((item) => (
                      <SidebarLink key={item.to} item={item} />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Hobbies */}
          <div className="mt-3">
            {collapsed ? (
              <Popover>
                <PopoverTrigger
                  className="flex h-10 w-full items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  aria-label="Open hobbies menu"
                >
                  <Gamepad2 className="size-4" />
                </PopoverTrigger>

                <PopoverContent side="right" align="start" className="w-48 p-2">
                  <p className="mb-2 px-2 text-xs font-semibold uppercase text-muted-foreground">
                    Hobbies
                  </p>

                  <div className="space-y-1">
                    {hobbies.map((item) => (
                      <SidebarLink key={item.to} item={item} />
                    ))}
                  </div>
                </PopoverContent>
              </Popover>
            ) : (
              <>
                <button
                  onClick={() => setHobbiesOpen((value) => !value)}
                  className="flex w-full items-center rounded-md px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:bg-accent"
                  aria-expanded={hobbiesOpen}
                >
                  <span className="flex items-center gap-3">
                    <Gamepad2 className="size-4 shrink-0" />
                    Hobbies
                  </span>

                  {hobbiesOpen ? (
                    <ChevronDown className="ml-auto size-4" />
                  ) : (
                    <ChevronRight className="ml-auto size-4" />
                  )}
                </button>

                {hobbiesOpen && (
                  <div className="mt-1 space-y-1 pl-3">
                    {hobbies.map((item) => (
                      <SidebarLink key={item.to} item={item} />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Weather — underneath Hobbies */}
          <div className="mt-3">
            <NavLink
              to="/weather"
              title={collapsed ? "Weather" : undefined}
              className={navLinkClass}
            >
              <CloudSun className="size-4 shrink-0" />
              {!collapsed && "Weather"}
            </NavLink>
          </div>
        </nav>

        {/* Bottom navigation */}
        <div className="border-t p-2">
          <NavLink
            to="/overview"
            className={cn(
              "flex h-10 items-center gap-3 rounded-md px-3 text-sm text-muted-foreground hover:bg-accent",
              collapsed && "justify-center px-0"
            )}
          >
            <CircleHelp className="size-4 shrink-0" />
            {!collapsed && "Help / Settings"}
          </NavLink>
        </div>

        {/* Collapse sidebar */}
        <button
          onClick={() => setCollapsed((value) => !value)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute top-16 -right-3 flex size-6 items-center justify-center rounded-full border bg-background text-muted-foreground shadow-sm transition hover:bg-accent hover:text-accent-foreground"
        >
          {collapsed ? (
            <ChevronRight className="size-3.5" />
          ) : (
            <ChevronLeft className="size-3.5" />
          )}
        </button>
      </aside>

      {/* Main content */}
      <div
        className={cn(
          "transition-[margin] duration-200",
          collapsed ? "md:ml-[72px]" : "md:ml-64"
        )}
      >
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center border-b bg-background/95 px-4 backdrop-blur md:px-6">
          <div>
            <p className="text-xs text-muted-foreground">Workspace</p>
            <h1 className="text-sm font-semibold capitalize">
              {location.pathname
                .split("/")
                .filter(Boolean)
                .join(" / ") || "Overview"}
            </h1>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <span className="hidden text-xs text-muted-foreground sm:block">
              News dashboard
            </span>
            <ModeToggle />
          </div>
        </header>

        {/* Active route renders here */}
        <main className="mx-auto max-w-7xl p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function SidebarLink({ item }: { item: NavItem }) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.to}
      className={({ isActive }) =>
        cn(
          "flex h-9 items-center gap-3 rounded-md px-3 text-sm text-muted-foreground transition-colors",
          isActive
            ? "bg-accent font-medium text-accent-foreground"
            : "hover:bg-accent hover:text-accent-foreground"
        )
      }
    >
      <Icon className="size-4" />
      {item.label}
    </NavLink>
  );
}
