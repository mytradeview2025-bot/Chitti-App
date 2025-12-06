"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Loader2,
  Newspaper,
  Calendar,
  Clock,
  Check,
  CheckCheck,
} from "lucide-react";
import { fetchSheetData, SHEET_NAMES } from "@/lib/googleSheets";
import { useNewsNotifications } from "@/lib/useNewsNotifications";
import RefreshButton from "@/components/RefreshButton";

export default function LatestNewsPage() {
  const [newsItems, setNewsItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { markAsRead, markAllAsRead, isRead, updateUnreadCount } =
    useNewsNotifications();

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const data = await fetchSheetData(SHEET_NAMES.NEWS);
        const mappedNews = data.map((row, index) => ({
          id: row.id || `news-${index + 1}`,
          content: row.content || row["వార్త"] || row["న్యూస్"] || "",
          date: row.date || row["తేదీ"] || "",
          time: row.time || row["సమయం"] || "",
        }));
        setNewsItems(mappedNews.reverse());
        updateUnreadCount(mappedNews);
      } catch (err) {
        console.error("Failed to load news:", err);
        setError("డేటా లోడ్ చేయడంలో విఫలమైంది.");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [updateUnreadCount]);

  const handleNewsClick = (newsId) => {
    markAsRead(newsId);
    updateUnreadCount(newsItems);
  };

  const handleMarkAllRead = () => {
    const allIds = newsItems.map((item) => item.id);
    markAllAsRead(allIds);
    updateUnreadCount(newsItems);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-slate-700/50">
        <div className="flex items-center justify-between px-4 py-3">
          <Link
            href="/"
            className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm">వెనుకకు</span>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center">
              <Newspaper className="w-4 h-4 text-white" />
            </div>
            <span className="text-slate-900 dark:text-white font-semibold">
              వార్తలు
            </span>
          </div>
          <RefreshButton />
        </div>
      </header>

      {/* Title Section */}
      <div className="px-4 py-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-1">
          తాజా వార్తలు
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-center text-sm">
          Latest News & Updates
        </p>
        {!loading && newsItems.length > 0 && (
          <div className="flex justify-center mt-4">
            <button
              onClick={handleMarkAllRead}
              className="flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-slate-700/50 hover:bg-gray-300 dark:hover:bg-slate-600/50 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-lg transition-colors text-sm"
            >
              <CheckCheck className="w-4 h-4" />
              అన్నింటినీ చదివాను
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="px-4 pb-8">
        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-rose-500" />
            <span className="ml-3 text-slate-600 dark:text-slate-400">
              లోడ్ అవుతోంది...
            </span>
          </div>
        )}

        {error && !loading && (
          <div className="text-center py-20">
            <p className="text-red-400 mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 text-slate-900 dark:text-white rounded-lg transition-colors"
            >
              మళ్ళీ ప్రయత్నించండి
            </button>
          </div>
        )}

        {!loading && !error && (
          <div className="space-y-4">
            {newsItems.length === 0 ? (
              <div className="text-center text-slate-600 dark:text-slate-500 py-20">
                ప్రస్తుతం వార్తలు లేవు
              </div>
            ) : (
              newsItems.map((news, index) => {
                const newsIsRead = isRead(news.id);
                return (
                  <div
                    key={news.id}
                    onClick={() => handleNewsClick(news.id)}
                    className={`relative backdrop-blur border rounded-2xl p-5 transition-all cursor-pointer overflow-hidden ${
                      newsIsRead
                        ? "bg-gray-100 dark:bg-slate-800/30 border-gray-200 dark:border-slate-700/30 opacity-75"
                        : "bg-white dark:bg-slate-800/50 border-gray-200 dark:border-slate-700/50 hover:bg-gray-50 dark:hover:bg-slate-800"
                    }`}
                  >
                    {/* Read/Unread Badge */}
                    <div className="absolute top-3 right-3 flex items-center gap-2">
                      {index === 0 && !newsIsRead && (
                        <span className="px-2 py-1 bg-rose-500 text-white text-xs font-bold rounded-full animate-pulse">
                          NEW
                        </span>
                      )}
                      {newsIsRead ? (
                        <div className="flex items-center gap-1 text-emerald-400 text-xs">
                          <CheckCheck className="w-4 h-4" />
                          <span>Read</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-blue-400 text-xs">
                          <Check className="w-4 h-4" />
                          <span>Unread</span>
                        </div>
                      )}
                    </div>

                    {/* Date and Time */}
                    {(news.date || news.time) && (
                      <div className="flex items-center gap-4 mb-3">
                        {news.date && (
                          <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400 text-sm">
                            <Calendar className="w-4 h-4" />
                            <span>{news.date}</span>
                          </div>
                        )}
                        {news.time && (
                          <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400 text-sm">
                            <Clock className="w-4 h-4" />
                            <span>{news.time}</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* News Content */}
                    <p
                      className={`leading-relaxed pr-20 ${
                        newsIsRead
                          ? "text-slate-500 dark:text-slate-400"
                          : "text-slate-900 dark:text-white"
                      }`}
                    >
                      {news.content}
                    </p>

                    {/* Decorative gradient line */}
                    <div
                      className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl ${
                        newsIsRead
                          ? "bg-gradient-to-b from-gray-300 via-gray-400 to-gray-500 dark:from-slate-500 dark:via-slate-600 dark:to-slate-700"
                          : "bg-gradient-to-b from-rose-500 via-pink-500 to-purple-500"
                      }`}
                    ></div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="sticky bottom-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-t border-gray-200 dark:border-slate-700/50 py-3">
        <Link href="/">
          <p className="text-center text-slate-600 dark:text-slate-500 text-sm hover:text-slate-900 dark:hover:text-slate-400 transition-colors">
            పేషి ఆర్టిసన్స్ చిట్టి
          </p>
        </Link>
      </footer>
    </div>
  );
}
