"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, CalendarDays, Calendar } from "lucide-react";
import { fetchSheetData, SHEET_NAMES } from "@/lib/googleSheets";
import RefreshButton from "@/components/RefreshButton";

export default function EventsDetailsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const data = await fetchSheetData(SHEET_NAMES.EVENTS);
        setEvents(
          data.map((row, index) => ({
            id: row.id || index + 1,
            title: row.title || row["టైటిల్"] || "",
            date: row.date || row["తేదీ"] || "",
            description: row.description || row["వివరాలు"] || "",
          }))
        );
      } catch (err) {
        console.error("Failed to load events:", err);
        setError("డేటా లోడ్ చేయడంలో విఫలమైంది.");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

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
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center">
              <CalendarDays className="w-4 h-4 text-white" />
            </div>
            <span className="text-slate-900 dark:text-white font-semibold">
              ఈవెంట్స్
            </span>
          </div>
          <RefreshButton />
        </div>
      </header>

      {/* Title Section */}
      <div className="px-4 py-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-1">
          ఈవెంట్స్
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-center text-sm">
          Upcoming Events
        </p>
      </div>

      {/* Content */}
      <div className="px-4 pb-8">
        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-pink-500" />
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
            {events.length === 0 ? (
              <div className="text-center text-slate-600 dark:text-slate-500 py-20">
                ప్రస్తుతం ఈవెంట్స్ లేవు
              </div>
            ) : (
              events.map((event) => (
                <div
                  key={event.id}
                  className="bg-white dark:bg-slate-800/50 backdrop-blur border border-gray-200 dark:border-slate-700/50 rounded-2xl overflow-hidden hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
                >
                  {/* Date Banner */}
                  {event.date && (
                    <div className="bg-gradient-to-r from-pink-500 to-rose-500 px-4 py-2 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-white" />
                      <span className="text-slate-900 dark:text-white font-medium text-sm">
                        {event.date}
                      </span>
                    </div>
                  )}

                  {/* Content */}
                  <div className="p-4">
                    {event.title && (
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                        {event.title}
                      </h3>
                    )}
                    {event.description && (
                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                        {event.description}
                      </p>
                    )}
                  </div>
                </div>
              ))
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
