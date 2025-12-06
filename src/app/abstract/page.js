"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Loader2,
  PieChart,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { fetchSheetData, SHEET_NAMES } from "@/lib/googleSheets";
import RefreshButton from "@/components/RefreshButton";

export default function TotalAbstractPage() {
  const [abstractData, setAbstractData] = useState([]);
  const [currentMonth, setCurrentMonth] = useState("July-2025");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const data = await fetchSheetData(SHEET_NAMES.ABSTRACT);
        setAbstractData(
          data.map((row) => ({
            label: row.label || row["వివరాలు"] || "",
            value: row.value || row["రూపాయలు"] || "",
            highlight:
              row.highlight === "true" ||
              row.highlight === true ||
              row["హైలైట్"] === "true",
          }))
        );

        if (data[0]?.currentMonth || data[0]?.["ప్రస్తుత నెల"]) {
          setCurrentMonth(data[0].currentMonth || data[0]["ప్రస్తుత నెల"]);
        }
        if (data[0]?.note || data[0]?.["గమనిక"]) {
          setNote(data[0].note || data[0]["గమనిక"]);
        }
      } catch (err) {
        console.error("Failed to load abstract:", err);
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
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center">
              <PieChart className="w-4 h-4 text-white" />
            </div>
            <span className="text-slate-900 dark:text-white font-semibold">
              సారాంశం
            </span>
          </div>
          <RefreshButton />
        </div>
      </header>

      {/* Title Section */}
      <div className="px-4 py-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-1">
          మొత్తం సారాంశం
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-center text-sm">
          Abstract as on {currentMonth}
        </p>
      </div>

      {/* Content */}
      <div className="px-4 pb-8">
        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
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
          <div className="space-y-3">
            {abstractData.map((row, index) => (
              <div
                key={index}
                className={`rounded-xl p-4 flex items-center justify-between ${
                  row.highlight
                    ? "bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30"
                    : "bg-white dark:bg-slate-800/50 backdrop-blur border border-gray-200 dark:border-slate-700/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      row.highlight
                        ? "bg-gradient-to-br from-amber-500 to-orange-500"
                        : "bg-gray-200 dark:bg-slate-700"
                    }`}
                  >
                    {row.highlight ? (
                      <TrendingUp className="w-5 h-5 text-white" />
                    ) : (
                      <TrendingDown className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                    )}
                  </div>
                  <span
                    className={`font-medium ${
                      row.highlight
                        ? "text-amber-600 dark:text-amber-400"
                        : "text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {row.label}
                  </span>
                </div>
                <span
                  className={`font-bold text-lg ${
                    row.highlight
                      ? "text-amber-600 dark:text-amber-400"
                      : "text-slate-900 dark:text-white"
                  }`}
                >
                  ₹{row.value}
                </span>
              </div>
            ))}

            {/* Note Section */}
            {note && (
              <div className="mt-6 bg-amber-50 dark:bg-amber-500/10 border border-amber-400 dark:border-amber-500/30 rounded-xl p-4">
                <p className="text-amber-700 dark:text-amber-400 text-sm leading-relaxed whitespace-pre-line">
                  📝 {note}
                </p>
              </div>
            )}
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
