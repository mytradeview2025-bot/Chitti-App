"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, CalendarDays } from "lucide-react";
import { fetchSheetData, SHEET_NAMES } from "@/lib/googleSheets";
import RefreshButton from "@/components/RefreshButton";

export default function MonthViewPage() {
  const [monthData, setMonthData] = useState([]);
  const [totals, setTotals] = useState({
    share: 0,
    loanTaken: 0,
    principal: 0,
    interest: 0,
    total: 0,
  });
  const [currentMonth, setCurrentMonth] = useState("జులై 2025");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const data = await fetchSheetData(SHEET_NAMES.MONTH_VIEW);

        const mappedData = data.map((row) => ({
          name: row.name || row["పేరు"] || "",
          share: row.share || row["షేర్ అమౌంట్"] || "",
          loanTaken: row.loanTaken || row["తీసుకున్న అప్పు"] || "",
          principal: row.principal || row["అసలు"] || "",
          interest: row.interest || row["వడ్డీ"] || "",
          cutMonths: row.cutMonths || row["కట్టిన నెలలు"] || "",
          totalMonths: row.totalMonths || row["మొత్తం నెలలు"] || "",
          remainingMonths: row.remainingMonths || row["మిగిలిన నెలలు"] || "",
          total: row.total || row["చెల్లించిన మొత్తం"] || 0,
        }));

        setMonthData(mappedData);

        const totalShare = mappedData.reduce(
          (sum, row) => sum + (Number(row.share) || 0),
          0
        );
        const totalLoan = mappedData.reduce(
          (sum, row) => sum + (Number(row.loanTaken) || 0),
          0
        );
        const totalPrincipal = mappedData.reduce(
          (sum, row) => sum + (Number(row.principal) || 0),
          0
        );
        const totalInterest = mappedData.reduce(
          (sum, row) => sum + (Number(row.interest) || 0),
          0
        );
        const grandTotal = mappedData.reduce(
          (sum, row) => sum + (Number(row.total) || 0),
          0
        );

        setTotals({
          share: totalShare,
          loanTaken: totalLoan,
          principal: totalPrincipal,
          interest: totalInterest,
          total: grandTotal,
        });

        if (data[0]?.currentMonth || data[0]?.["ప్రస్తుత నెల"]) {
          setCurrentMonth(data[0].currentMonth || data[0]["ప్రస్తుత నెల"]);
        }
      } catch (err) {
        console.error("Failed to load month view:", err);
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
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <CalendarDays className="w-4 h-4 text-white" />
            </div>
            <span className="text-slate-900 dark:text-white font-semibold">
              మంత్ వ్యూ
            </span>
          </div>
          <RefreshButton />
        </div>
      </header>

      {/* Title Section */}
      <div className="px-4 py-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-1">
          నెలవారీ వివరాలు
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-center text-sm">
          {currentMonth}
        </p>
      </div>

      {/* Content */}
      <div className="px-4 pb-8">
        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-cyan-500" />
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
            {/* Summary Stats */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              <div className="bg-white dark:bg-slate-800/50 backdrop-blur rounded-xl p-3 border border-gray-200 dark:border-slate-700/50 text-center">
                <p className="text-slate-600 dark:text-slate-400 text-xs mb-1">
                  షేర్
                </p>
                <p className="text-slate-900 dark:text-white font-bold">
                  ₹{totals.share.toLocaleString()}
                </p>
              </div>
              <div className="bg-white dark:bg-slate-800/50 backdrop-blur rounded-xl p-3 border border-gray-200 dark:border-slate-700/50 text-center">
                <p className="text-slate-600 dark:text-slate-400 text-xs mb-1">
                  అప్పు వసూలు
                </p>
                <p className="text-cyan-600 dark:text-cyan-400 font-bold">
                  ₹{(totals.principal + totals.interest).toLocaleString()}
                </p>
              </div>
              <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl p-3 border border-cyan-400 dark:border-cyan-500/30 text-center">
                <p className="text-cyan-700 dark:text-cyan-400 text-xs mb-1">
                  మొత్తం
                </p>
                <p className="text-slate-900 dark:text-white font-bold">
                  ₹{totals.total.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Member Cards */}
            {monthData.map((row, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-800/50 backdrop-blur rounded-2xl overflow-hidden border border-gray-200 dark:border-slate-700/50"
              >
                {/* Member Header */}
                <div className="bg-gradient-to-r from-cyan-100 to-blue-100 dark:from-cyan-600/20 dark:to-blue-600/20 px-4 py-3 border-b border-gray-200 dark:border-slate-700/50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                        <span className="text-white font-bold">
                          {row.name.charAt(0)}
                        </span>
                      </div>
                      <span className="text-slate-900 dark:text-white font-semibold">
                        {row.name}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-cyan-600 dark:text-cyan-400 font-bold text-lg">
                        ₹{Number(row.total).toLocaleString()}
                      </p>
                      <p className="text-slate-600 dark:text-slate-400 text-xs">
                        చెల్లింపు
                      </p>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 grid grid-cols-3 gap-3">
                  <div className="bg-gray-100 dark:bg-slate-700/30 rounded-lg p-2 text-center">
                    <p className="text-slate-600 dark:text-slate-400 text-xs mb-1">
                      షేర్
                    </p>
                    <p className="text-slate-900 dark:text-white font-semibold text-sm">
                      ₹{row.share}
                    </p>
                  </div>
                  <div className="bg-gray-100 dark:bg-slate-700/30 rounded-lg p-2 text-center">
                    <p className="text-slate-600 dark:text-slate-400 text-xs mb-1">
                      అసలు
                    </p>
                    <p className="text-slate-900 dark:text-white font-semibold text-sm">
                      ₹{row.principal}
                    </p>
                  </div>
                  <div className="bg-gray-100 dark:bg-slate-700/30 rounded-lg p-2 text-center">
                    <p className="text-slate-600 dark:text-slate-400 text-xs mb-1">
                      వడ్డీ
                    </p>
                    <p className="text-amber-600 dark:text-amber-400 font-semibold text-sm">
                      ₹{row.interest}
                    </p>
                  </div>
                </div>

                {/* Loan Progress (if has loan) */}
                {row.loanTaken && Number(row.loanTaken) > 0 && (
                  <div className="px-4 pb-4">
                    <div className="bg-gray-100 dark:bg-slate-700/30 rounded-lg p-3">
                      <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400 mb-2">
                        <span>అప్పు: ₹{row.loanTaken}</span>
                        <span>
                          {row.cutMonths}/{row.totalMonths} నెలలు
                        </span>
                      </div>
                      <div className="h-1.5 bg-gray-300 dark:bg-slate-600 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-500 to-blue-400 rounded-full"
                          style={{
                            width: `${
                              (Number(row.cutMonths) /
                                Number(row.totalMonths)) *
                              100
                            }%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Grand Total Card */}
            <div className="bg-gradient-to-r from-cyan-100 to-blue-100 dark:from-cyan-600/30 dark:to-blue-600/30 backdrop-blur rounded-2xl p-4 border border-cyan-400 dark:border-cyan-500/30 mt-6">
              <div className="flex items-center justify-between">
                <span className="text-slate-900 dark:text-white font-semibold">
                  మొత్తం వసూలు
                </span>
                <span className="text-cyan-700 dark:text-cyan-400 font-bold text-xl">
                  ₹{totals.total.toLocaleString()}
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
