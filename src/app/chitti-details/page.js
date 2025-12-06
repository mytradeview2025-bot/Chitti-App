"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, CircleDollarSign, TrendingUp } from "lucide-react";
import { fetchSheetData, SHEET_NAMES } from "@/lib/googleSheets";
import RefreshButton from "@/components/RefreshButton";

export default function ChittiDetailsPage() {
  const [chittiData, setChittiData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const data = await fetchSheetData(SHEET_NAMES.CHITTI_DETAILS);
        setChittiData(
          data.map((row) => ({
            month: row.month || row["నెల"] || "",
            principal: row.principal || row["అసలు"] || 0,
            interest: row.interest || row["కలసిన వడ్డీ"] || 0,
          }))
        );
      } catch (err) {
        console.error("Failed to load chitti details:", err);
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
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
              <CircleDollarSign className="w-4 h-4 text-white" />
            </div>
            <span className="text-slate-900 dark:text-white font-semibold">
              చిట్టి
            </span>
          </div>
          <RefreshButton />
        </div>
      </header>

      {/* Title Section */}
      <div className="px-4 py-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-1">
          20 Months Chitti Details
        </h1>
        <p className="text-slate-400 text-center text-sm">
          చిట్టి మొదలైన నెల : డిసెంబర్ 2024
        </p>
      </div>

      {/* Content */}
      <div className="px-4 pb-8">
        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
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
          <div className="space-y-3">
            {/* Header Labels */}
            <div className="bg-gradient-to-r from-amber-600/30 to-orange-600/30 backdrop-blur rounded-xl p-3 border border-amber-500/30 grid grid-cols-3 gap-2">
              <span className="text-amber-400 font-semibold text-center">
                నెల
              </span>
              <span className="text-amber-400 font-semibold text-center">
                అసలు
              </span>
              <span className="text-amber-400 font-semibold text-center">
                కలసిన వడ్డీ
              </span>
            </div>

            {/* Month Cards */}
            {chittiData.map((row, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-gray-200 dark:border-slate-700/50 grid grid-cols-3 gap-2 items-center hover:bg-gray-50 dark:hover:bg-slate-800/70 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <span className="text-slate-700 dark:text-slate-300 font-medium text-sm">
                    {row.month}
                  </span>
                </div>
                <div className="text-center">
                  <span className="text-slate-900 dark:text-white font-bold">
                    ₹{Number(row.principal).toLocaleString()}
                  </span>
                </div>
                <div className="text-center flex items-center justify-center gap-1">
                  <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
                  <span className="text-green-600 dark:text-green-400 font-bold">
                    ₹{Number(row.interest).toLocaleString()}
                  </span>
                </div>
              </div>
            ))}

            {/* Summary */}
            <div className="mt-6 bg-gradient-to-r from-amber-100 to-orange-100 dark:from-amber-600/20 dark:to-orange-600/20 backdrop-blur rounded-xl p-4 border border-amber-400 dark:border-amber-500/30">
              <div className="flex justify-between items-center">
                <span className="text-amber-700 dark:text-amber-400 font-semibold">
                  మొత్తం నెలలు
                </span>
                <span className="text-slate-900 dark:text-white font-bold text-xl">
                  20
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="sticky bottom-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-t border-gray-200 dark:border-slate-700/50 py-3">
        <Link href="/">
          <p className="text-center text-slate-500 text-sm hover:text-slate-400 transition-colors">
            పేషి ఆర్టిసన్స్ చిట్టి
          </p>
        </Link>
      </footer>
    </div>
  );
}
