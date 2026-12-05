"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Code,
  FileText,
  Film,
  FolderGit2,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Palette,
  Settings,
  Users,
  X,
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

type WorkspaceMode = "overview" | "development" | "creative";

const DEV_ROUTES = [
  { name: "Dev Hub", href: "/admin/development", icon: Code },
  { name: "Freelance Hub", href: "/admin/freelance", icon: Briefcase },
  { name: "Website Requests", href: "/admin/requests", icon: FileText },
  { name: "Projects", href: "/admin/projects", icon: FolderGit2 },
  { name: "Skills", href: "/admin/skills", icon: Code },
  { name: "Services", href: "/admin/services", icon: Briefcase },
  { name: "Experience", href: "/admin/experience", icon: Briefcase },
  { name: "Certificates", href: "/admin/certificates", icon: Award },
  { name: "Testimonials", href: "/admin/testimonials", icon: MessageSquare },
  { name: "Messages", href: "/admin/messages", icon: MessageSquare },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

const CREATIVE_ROUTES = [
  { name: "Creative Hub", href: "/admin/creative", icon: Film },
  { name: "Editing Requests", href: "/admin/creative/requests", icon: FileText },
  { name: "Creative Clients", href: "/admin/creative/clients", icon: Users },
  { name: "Client Projects & Review", href: "/admin/creative/projects", icon: FolderKanban },
  { name: "Portfolio CMS", href: "/admin/creative/content", icon: Palette },
];

export function BhargavWorkspaceShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const mode: WorkspaceMode = pathname.startsWith("/admin/creative")
    ? "creative"
    : pathname === "/admin"
    ? "overview"
    : "development";

  const sidebarLinks =
    mode === "creative"
      ? CREATIVE_ROUTES
      : mode === "development"
      ? DEV_ROUTES
      : [
          { name: "Unified Overview", href: "/admin", icon: LayoutDashboard },
          { name: "Development Workspace", href: "/admin/development", icon: Code },
          { name: "Creative Studio", href: "/admin/creative", icon: Film },
        ];

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0F172A] dark:text-[#F8FAFC]">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:flex flex-col border-r border-slate-200 dark:border-[#334155] bg-white/90 dark:bg-[#1E293B]/90 backdrop-blur-xl transition-all duration-200 ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        <div className="p-4 border-b border-slate-200 dark:border-[#334155] flex items-center justify-between gap-2">
          {!collapsed && (
            <Link href="/admin" className="min-w-0">
              <p className="text-sm font-black tracking-tight truncate">Bhargav Workspace</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Unified Management Console
              </p>
            </Link>
          )}
          <button
            type="button"
            onClick={() => setCollapsed((p) => !p)}
            aria-label="Toggle sidebar"
            className="rounded-lg border border-slate-200 dark:border-[#334155] p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        {/* Workspace Switcher */}
        {!collapsed && (
          <div className="p-3 border-b border-slate-200 dark:border-[#334155] grid grid-cols-3 gap-1 text-[11px] font-bold">
            <Link
              href="/admin"
              className={`rounded-lg py-1.5 text-center transition-colors ${
                mode === "overview"
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              Overview
            </Link>
            <Link
              href="/admin/development"
              className={`rounded-lg py-1.5 text-center transition-colors ${
                mode === "development"
                  ? "bg-[#10B981] text-white"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              Dev
            </Link>
            <Link
              href="/admin/creative"
              className={`rounded-lg py-1.5 text-center transition-colors ${
                mode === "creative"
                  ? "bg-[#8B5CF6] text-white"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              Creative
            </Link>
          </div>
        )}

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {sidebarLinks.map((link) => {
            const Icon = link.icon;
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                title={link.name}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? mode === "creative"
                      ? "bg-[#8B5CF6]/15 text-[#8B5CF6]"
                      : mode === "development"
                      ? "bg-[#10B981]/15 text-[#10B981]"
                      : "bg-slate-200/70 dark:bg-slate-800 text-slate-900 dark:text-white"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {!collapsed && <span className="truncate">{link.name}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-200 dark:border-[#334155]">
          <Link
            href="/api/auth/signout"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-rose-500 hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!collapsed && <span>Sign Out</span>}
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white/80 dark:bg-[#1E293B]/80 backdrop-blur-xl border-b border-slate-200 dark:border-[#334155] flex items-center justify-between px-4 md:px-6 sticky top-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label="Toggle workspace menu"
              className="md:hidden rounded-lg border border-slate-200 dark:border-[#334155] p-1.5 cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold truncate">
              <Link href="/admin" className="text-slate-500 dark:text-slate-400 hover:underline">
                Bhargav Workspace
              </Link>
              <span className="text-slate-400">/</span>
              <span
                className={
                  mode === "creative"
                    ? "text-[#8B5CF6]"
                    : mode === "development"
                    ? "text-[#10B981]"
                    : ""
                }
              >
                {mode === "creative"
                  ? "Creative Studio"
                  : mode === "development"
                  ? "Development"
                  : "Overview"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/"
              target="_blank"
              className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 hover:underline"
            >
              View Site
            </Link>
            <ThemeToggle />
          </div>
        </header>

        {mobileOpen && (
          <div className="md:hidden border-b border-slate-200 dark:border-[#334155] bg-white dark:bg-[#1E293B] p-4 space-y-3">
            <div className="grid grid-cols-3 gap-2 text-xs font-bold">
              <Link href="/admin" onClick={() => setMobileOpen(false)} className="rounded-lg border p-2 text-center">
                Overview
              </Link>
              <Link href="/admin/development" onClick={() => setMobileOpen(false)} className="rounded-lg border border-[#10B981]/40 p-2 text-center text-[#10B981]">
                Dev
              </Link>
              <Link href="/admin/creative" onClick={() => setMobileOpen(false)} className="rounded-lg border border-[#8B5CF6]/40 p-2 text-center text-[#8B5CF6]">
                Creative
              </Link>
            </div>
            <nav className="space-y-1">
              {sidebarLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm"
                  >
                    <Icon className="h-4 w-4" />
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        )}

        <main className="flex-1 p-4 md:p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
