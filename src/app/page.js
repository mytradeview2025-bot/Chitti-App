"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageSelector from "@/components/LanguageSelector";
import { fetchSheetData, SHEET_NAMES } from "@/lib/googleSheets";
import { useNewsNotifications } from "@/lib/useNewsNotifications";
import { useLanguage } from "@/lib/useLanguage";
import {
  Users,
  FileText,
  UserCheck,
  Newspaper,
  Calendar,
  Wallet,
  CalendarDays,
  PieChart,
  Banknote,
  Bell,
} from "lucide-react";

export default function Home() {
  const { unreadCount, updateUnreadCount } = useNewsNotifications();
  const { t } = useLanguage();

  useEffect(() => {
    async function loadNews() {
      try {
        const data = await fetchSheetData(SHEET_NAMES.NEWS);
        const mappedNews = data.map((row, index) => ({
          id: row.id || `news-${index + 1}`,
        }));
        updateUnreadCount(mappedNews);
      } catch (error) {
        console.error("Failed to load news for notifications:", error);
      }
    }
    loadNews();
  }, [updateUnreadCount]);

  const menuItems = [
    {
      href: "/members",
      icon: Users,
      labelKey: "membersList",
      color: "from-blue-500 to-blue-600",
    },
    {
      href: "/agreement",
      icon: FileText,
      labelKey: "agreement",
      color: "from-emerald-500 to-emerald-600",
    },
    {
      href: "/board-members",
      icon: UserCheck,
      labelKey: "boardMembers",
      color: "from-purple-500 to-purple-600",
    },
    {
      href: "/news",
      icon: Newspaper,
      labelKey: "latestNews",
      color: "from-rose-500 to-rose-600",
    },
    {
      href: "/month-view",
      icon: Calendar,
      labelKey: "monthView",
      color: "from-amber-500 to-amber-600",
    },
    {
      href: "/loan-details",
      icon: Wallet,
      labelKey: "loanDetails",
      color: "from-cyan-500 to-cyan-600",
    },
    {
      href: "/events",
      icon: CalendarDays,
      labelKey: "events",
      color: "from-pink-500 to-pink-600",
    },
    {
      href: "/abstract",
      icon: PieChart,
      labelKey: "abstract",
      color: "from-indigo-500 to-indigo-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Decorative Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/20 dark:bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-purple-500/20 dark:bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 right-1/3 w-80 h-80 bg-emerald-500/20 dark:bg-emerald-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="pt-8 pb-6 px-4">
          {/* Theme Toggle & Language Selector - Top Right */}
          <div className="flex justify-end items-center gap-3 mb-4">
            <LanguageSelector />
            <ThemeToggle />
          </div>

          {/* Logo */}
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-red-500 flex items-center justify-center shadow-2xl shadow-orange-500/30 rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="w-20 h-20 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center">
                  <span className="text-3xl font-black text-white tracking-tighter">
                    PAC
                  </span>
                </div>
              </div>
              {/* Notification dot */}
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center animate-pulse">
                <Bell className="w-3 h-3 text-white" />
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-1">
              {t("appTitle")}
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-sm tracking-widest uppercase">
              {t("appSubtitle")}
            </p>
          </div>
        </header>

        {/* Main Chitti Card */}
        <div className="px-4 mb-6">
          <Link href="/chitti-details">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 p-[2px] group cursor-pointer">
              <div className="relative bg-white dark:bg-slate-900/90 backdrop-blur rounded-2xl p-5 flex items-center justify-between group-hover:bg-gray-50 dark:group-hover:bg-slate-900/70 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
                    <Banknote className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                      {t("chittiDetails")}
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">
                      20 Months Chitti Details
                    </p>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-900/10 dark:bg-white/10 flex items-center justify-center group-hover:bg-slate-900/20 dark:group-hover:bg-white/20 transition-colors">
                  <svg
                    className="w-5 h-5 text-slate-900 dark:text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
              {/* Shine effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
              </div>
            </div>
          </Link>
        </div>

        {/* Menu Grid */}
        <div className="px-4 pb-8">
          <div className="grid grid-cols-2 gap-3">
            {menuItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-800/50 backdrop-blur border border-gray-200 dark:border-slate-700/50 p-4 hover:border-gray-300 dark:hover:border-slate-600 transition-all duration-300 hover:shadow-lg hover:shadow-slate-900/10 dark:hover:shadow-black/20 hover:-translate-y-1">
                  {/* Notification Badge for News */}
                  {item.href === "/news" && unreadCount > 0 && (
                    <div className="absolute -top-1 -right-1 z-10">
                      <div className="relative">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center shadow-lg animate-pulse">
                          <span className="text-white text-xs font-bold">
                            {unreadCount > 9 ? "9+" : unreadCount}
                          </span>
                        </div>
                        <div className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-75"></div>
                      </div>
                    </div>
                  )}

                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <item.icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Text */}
                  <h3 className="text-slate-900 dark:text-white font-semibold text-base mb-0.5">
                    {t(item.labelKey)}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-500 text-xs">
                    {item.labelKey}
                  </p>

                  {/* Hover Glow */}
                  <div
                    className={`absolute -inset-1 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 rounded-2xl blur-xl transition-opacity duration-300`}
                  ></div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="px-4 pb-6">
          <div className="bg-white dark:bg-slate-800/30 backdrop-blur rounded-2xl p-4 border border-gray-200 dark:border-slate-700/30">
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs">
              <Link
                href="/about"
                className="text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                {t("aboutUs")}
              </Link>
              <Link
                href="/contact"
                className="text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                {t("contactUs")}
              </Link>
              <Link
                href="/help"
                className="text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                {t("help")}
              </Link>
              <Link
                href="/download"
                className="text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                {t("downloadApp")}
              </Link>
            </div>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs mt-2">
              <Link
                href="/privacy"
                className="text-slate-600 dark:text-slate-500 hover:text-slate-800 dark:hover:text-slate-300 transition-colors"
              >
                {t("privacy")}
              </Link>
              <Link
                href="/terms"
                className="text-slate-600 dark:text-slate-500 hover:text-slate-800 dark:hover:text-slate-300 transition-colors"
              >
                {t("terms")}
              </Link>
              <Link
                href="/security"
                className="text-slate-600 dark:text-slate-500 hover:text-slate-800 dark:hover:text-slate-300 transition-colors"
              >
                {t("security")}
              </Link>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="pb-6 px-4">
          <div className="text-center space-y-2">
            <p className="text-slate-600 dark:text-slate-600 text-xs">
              © 2025 Peshi Artisans Chitti
            </p>
            <p className="text-slate-500 dark:text-slate-500 text-xs">
              {t("madeBy")}{" "}
              <a
                href="https://SRIS7.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors font-semibold"
              >
                SRIS7
              </a>
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
