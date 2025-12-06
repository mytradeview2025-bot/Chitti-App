"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Info,
  Users,
  Target,
  Heart,
  Award,
  Calendar,
} from "lucide-react";
import RefreshButton from "@/components/RefreshButton";

export default function AboutPage() {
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
              <Info className="w-4 h-4 text-white" />
            </div>
            <span className="text-slate-900 dark:text-white font-semibold">
              మా గురించి
            </span>
          </div>
          <RefreshButton />
        </div>
      </header>

      {/* Hero */}
      <div className="px-4 py-8">
        <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-3xl p-6 border border-purple-500/30 text-center">
          <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <span className="text-3xl font-bold text-slate-900 dark:text-white">
              PAC
            </span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Peshi Artisans Chitti
          </h1>
          <p className="text-purple-300 text-sm">పేషి ఆర్టిసన్స్ చిట్టి</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pb-8 space-y-4">
        {/* Mission */}
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-4 border border-slate-700/50">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center flex-shrink-0">
              <Target className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-slate-900 dark:text-white font-semibold mb-2">
                మా లక్ష్యం
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                సభ్యుల ఆర్థిక అభివృద్ధికి సహాయం చేయడం మరియు పొదుపు అలవాటును
                ప్రోత్సహించడం మా ప్రధాన లక్ష్యం.
              </p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-4 border border-slate-700/50">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center flex-shrink-0">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-slate-900 dark:text-white font-semibold mb-2">
                మా విలువలు
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                నిజాయితీ, పారదర్శకత, మరియు పరస్పర విశ్వాసం మా చిట్టి యొక్క
                పునాది.
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white dark:bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-gray-200 dark:border-slate-700/50 text-center">
            <Users className="w-6 h-6 text-purple-600 dark:text-purple-400 mx-auto mb-2" />
            <p className="text-slate-900 dark:text-white font-bold text-xl">
              20
            </p>
            <p className="text-slate-600 dark:text-slate-400 text-xs">
              సభ్యులు
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-gray-200 dark:border-slate-700/50 text-center">
            <Calendar className="w-6 h-6 text-pink-600 dark:text-pink-400 mx-auto mb-2" />
            <p className="text-slate-900 dark:text-white font-bold text-xl">
              20
            </p>
            <p className="text-slate-600 dark:text-slate-400 text-xs">నెలలు</p>
          </div>
          <div className="bg-white dark:bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-gray-200 dark:border-slate-700/50 text-center">
            <Award className="w-6 h-6 text-amber-600 dark:text-amber-400 mx-auto mb-2" />
            <p className="text-slate-900 dark:text-white font-bold text-xl">
              2024
            </p>
            <p className="text-slate-600 dark:text-slate-400 text-xs">
              ప్రారంభం
            </p>
          </div>
        </div>

        {/* Story */}
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-4 border border-slate-700/50">
          <h3 className="text-slate-900 dark:text-white font-semibold mb-3">
            మా కథ
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed mb-3">
            2024 డిసెంబర్‌లో ప్రారంభమైన పేషి ఆర్టిసన్స్ చిట్టి, 20 మంది సభ్యులతో
            కూడిన ఒక సహకార పొదుపు సంఘం.
          </p>
          <p className="text-slate-300 text-sm leading-relaxed">
            ప్రతి నెల, సభ్యులు తమ షేర్ మొత్తాన్ని చెల్లిస్తారు మరియు ఒక సభ్యుడు
            చిట్టి మొత్తాన్ని పొందుతారు. ఈ విధంగా 20 నెలల్లో అందరికీ లబ్ధి
            కలుగుతుంది.
          </p>
        </div>

        {/* Contact */}
        <div className="bg-purple-500/10 border border-purple-500/30 rounded-2xl p-4">
          <h3 className="text-purple-400 font-semibold mb-2">సంప్రదించండి</h3>
          <p className="text-slate-400 text-sm">
            మరిన్ని వివరాలకు బోర్డ్ సభ్యులను సంప్రదించండి లేదా బోర్డ్ మెంబర్స్
            పేజీని చూడండి.
          </p>
          <Link
            href="/board-members"
            className="inline-block mt-3 px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 rounded-lg text-sm transition-colors"
          >
            బోర్డ్ సభ్యులు →
          </Link>
        </div>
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
