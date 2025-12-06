"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, UserCheck, Phone } from "lucide-react";
import { fetchSheetData, SHEET_NAMES } from "@/lib/googleSheets";
import RefreshButton from "@/components/RefreshButton";

export default function BoardMembersPage() {
  const [boardMembers, setBoardMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const data = await fetchSheetData(SHEET_NAMES.BOARD_MEMBERS);
        setBoardMembers(
          data.map((row) => ({
            name: row.name || row["పేరు"] || "",
            position: row.position || row["హోదా"] || "",
            phone: row.phone || row["మొబైల్ నెంబర్"] || "",
          }))
        );
      } catch (err) {
        console.error("Failed to load board members:", err);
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
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
              <UserCheck className="w-4 h-4 text-white" />
            </div>
            <span className="text-slate-900 dark:text-white font-semibold">
              బోర్డు
            </span>
          </div>
          <RefreshButton />
        </div>
      </header>

      {/* Title Section */}
      <div className="px-4 py-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-1">
          బోర్డు సభ్యులు
        </h1>
        <p className="text-slate-400 text-center text-sm">Board Members</p>
      </div>

      {/* Content */}
      <div className="px-4 pb-8">
        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
            <span className="ml-3 text-slate-400">లోడ్ అవుతోంది...</span>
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
            {boardMembers.map((member, index) => (
              <div
                key={index}
                className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-2xl p-5 hover:bg-slate-800 transition-colors"
              >
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-xl">
                      {member.name.charAt(0)}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-semibold text-lg">
                      {member.name}
                    </h3>
                    <p className="text-purple-400 text-sm mt-0.5">
                      {member.position}
                    </p>

                    {member.phone && (
                      <a
                        href={`tel:${member.phone}`}
                        className="inline-flex items-center gap-2 mt-3 px-3 py-1.5 bg-slate-700/50 hover:bg-slate-700 rounded-lg text-slate-300 text-sm transition-colors"
                      >
                        <Phone className="w-4 h-4" />
                        {member.phone}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="sticky bottom-0 bg-slate-900/80 backdrop-blur-lg border-t border-slate-700/50 py-3">
        <Link href="/">
          <p className="text-center text-slate-500 text-sm hover:text-slate-400 transition-colors">
            పేషి ఆర్టిసన్స్ చిట్టి
          </p>
        </Link>
      </footer>
    </div>
  );
}
