"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, Users } from "lucide-react";
import { fetchSheetData, SHEET_NAMES } from "@/lib/googleSheets";
import RefreshButton from "@/components/RefreshButton";
import { useLanguage } from "@/lib/useLanguage";

export default function MembersPage() {
  const { t } = useLanguage();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const data = await fetchSheetData(SHEET_NAMES.MEMBERS);
        setMembers(
          data.map((row, index) => ({
            id: row.id || row["క్రమ సంఖ్య"] || index + 1,
            name: row.name || row["పేరు"] || row["సభ్యుని పేరు"] || "",
            amount: row.amount || row["షేర్ అమౌంట్"] || row["అమౌంట్"] || 500,
          }))
        );
      } catch (err) {
        console.error("Failed to load members:", err);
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
            <span className="text-sm">{t("back")}</span>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <Users className="w-4 h-4 text-white" />
            </div>
            <span className="text-slate-900 dark:text-white font-semibold">
              {t("members")}
            </span>
          </div>
          <RefreshButton />
        </div>
      </header>

      {/* Title Section */}
      <div className="px-4 py-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-1">
          {t("membersTitle")}
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-center text-sm">
          {t("membersList")}
        </p>
      </div>

      {/* Content */}
      <div className="px-4 pb-8">
        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            <span className="ml-3 text-slate-600 dark:text-slate-400">
              {t("loading")}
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
          <div className="space-y-3">
            {/* Stats Card */}
            <div className="bg-blue-500/20 dark:bg-blue-500/20 border border-blue-400 dark:border-blue-500/30 rounded-xl p-4 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-slate-700 dark:text-slate-400">
                  మొత్తం సభ్యులు
                </span>
                <span className="text-2xl font-bold text-slate-900 dark:text-white">
                  {members.length}
                </span>
              </div>
            </div>

            {/* Members List */}
            {members.map((member, index) => (
              <div
                key={member.id}
                className="bg-white dark:bg-slate-800/50 backdrop-blur border border-gray-200 dark:border-slate-700/50 rounded-xl p-4 flex items-center gap-4 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
              >
                {/* Number */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">
                    {member.id}
                  </span>
                </div>

                {/* Name */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-slate-900 dark:text-white font-medium truncate">
                    {member.name}
                  </h3>
                </div>

                {/* Amount */}
                <div className="text-right flex-shrink-0">
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                    ₹{member.amount}
                  </span>
                </div>
              </div>
            ))}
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
