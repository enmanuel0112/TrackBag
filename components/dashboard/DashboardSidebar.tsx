"use client";

import { BarChart3, Briefcase, Home } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: Home,
    exact: true,
  },
  {
    href: "/dashboard/baggage",
    label: "Equipajes",
    icon: Briefcase,
  },
];

function isActive(pathname: string, href: string, exact?: boolean) {
  return exact ? pathname === href : pathname.startsWith(href);
}

export function DashboardSidebar() {
  const pathname = usePathname();

  const nav = (
    <nav className="flex gap-2 lg:flex-col">
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = isActive(pathname, item.href, item.exact);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "inline-flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium transition",
              active ? "bg-primary text-white" : "text-slate-700 hover:bg-slate-100",
            )}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      <aside className="hidden min-h-screen w-64 border-r border-border bg-white px-4 py-5 lg:block">
        <Link href="/dashboard" className="mb-8 flex items-center gap-3 px-2">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary text-white">
            <BarChart3 className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-base font-semibold text-foreground">TrackBag</span>
            <span className="block text-xs text-muted">Gestion de equipajes</span>
          </span>
        </Link>
        {nav}
      </aside>

      <div className="border-b border-border bg-white px-4 py-3 lg:hidden">
        <div className="mb-3 flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-primary text-white">
            <BarChart3 className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-semibold text-foreground">TrackBag</span>
        </div>
        <div className="overflow-x-auto pb-1">{nav}</div>
      </div>
    </>
  );
}
