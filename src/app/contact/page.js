"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Loader2,
} from "lucide-react";
import { fetchSheetData, SHEET_NAMES } from "@/lib/googleSheets";
import RefreshButton from "@/components/RefreshButton";

export default function ContactPage() {
  const [boardMembers, setBoardMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchSheetData(SHEET_NAMES.BOARD_MEMBERS);
        setBoardMembers(
          data.slice(0, 3).map((row) => ({
            name: row.name || row["పేరు"] || "",
            position: row.position || row["పదవి"] || "",
            phone: row.phone || row["ఫోన్"] || "",
          }))
        );
      } catch (err) {
        console.error("Failed to load contacts:", err);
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
              <Phone className="w-4 h-4 text-white" />
            </div>
            <span className="text-slate-900 dark:text-white font-semibold">
              సంప్రదించండి
            </span>
          </div>
          <RefreshButton />
        </div>
      </header>

      {/* Title */}
      <div className="px-4 py-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-1">
          Contact Us
        </h1>
        <p className="text-slate-400 text-center text-sm">
          మమ్మల్ని సంప్రదించండి
        </p>
      </div>

      {/* Content */}
      <div className="px-4 pb-8 space-y-4">
        {/* Quick Info */}
        <div className="bg-teal-500/10 border border-teal-500/30 rounded-2xl p-4">
          <p className="text-teal-400 text-sm leading-relaxed">
            📞 ఏదైనా సందేహాలు లేదా సహాయం కోసం క్రింది బోర్డ్ సభ్యులను
            సంప్రదించండి.
          </p>
        </div>

        {/* Board Members Contact */}
        {loading ? (
          <div className="flex items-center justify-center py-10">
            <Loader2 className="w-6 h-6 animate-spin text-teal-500" />
          </div>
        ) : (
          <div className="space-y-3">
            {boardMembers.map((member, index) => (
              <div
                key={index}
                className="bg-slate-800/50 backdrop-blur rounded-2xl p-4 border border-slate-700/50"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center">
                      <span className="text-white font-bold text-lg">
                        {member.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-slate-900 dark:text-white font-semibold">
                        {member.name}
                      </h3>
                      <p className="text-teal-400 text-sm">{member.position}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={`tel:${member.phone}`}
                      className="w-10 h-10 rounded-full bg-green-500/20 hover:bg-green-500/30 flex items-center justify-center transition-colors"
                    >
                      <Phone className="w-5 h-5 text-green-400" />
                    </a>
                    <a
                      href={`https://wa.me/91${member.phone.replace(
                        /\D/g,
                        ""
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 flex items-center justify-center transition-colors"
                    >
                      <MessageCircle className="w-5 h-5 text-emerald-400" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Meeting Info */}
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-4 border border-slate-700/50">
          <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
            <Clock className="w-5 h-5 text-teal-400" />
            సమావేశ సమయాలు
          </h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">నెలవారీ సమావేశం</span>
              <span className="text-slate-300">ప్రతి నెల 10వ తేదీ</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">సమయం</span>
              <span className="text-slate-300">సాయంత్రం 6:00</span>
            </div>
          </div>
        </div>

        {/* Location */}
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-4 border border-slate-700/50">
          <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-teal-400" />
            సమావేశ స్థలం
          </h3>
          <p className="text-slate-300 text-sm">
            బోర్డ్ సభ్యులు తెలియజేసిన ప్రదేశంలో సమావేశం జరుగుతుంది.
          </p>
        </div>

        {/* All Board Members Link */}
        <Link href="/board-members" className="block">
          <div className="bg-teal-500/20 hover:bg-teal-500/30 rounded-2xl p-4 border border-teal-500/30 text-center transition-colors">
            <p className="text-teal-400 font-semibold">
              అన్ని బోర్డ్ సభ్యులను చూడండి →
            </p>
          </div>
        </Link>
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
