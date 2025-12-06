"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ShieldCheck,
  Lock,
  Server,
  Eye,
  KeyRound,
  AlertTriangle,
} from "lucide-react";
import RefreshButton from "@/components/RefreshButton";

export default function SecurityPage() {
  const features = [
    {
      icon: Lock,
      title: "ఎన్‌క్రిప్షన్",
      titleEn: "Encryption",
      description: "మీ డేటా HTTPS ద్వారా ఎన్‌క్రిప్ట్ చేయబడుతుంది.",
    },
    {
      icon: Server,
      title: "సురక్షిత సర్వర్లు",
      titleEn: "Secure Servers",
      description: "Google Cloud Infrastructure లో హోస్ట్ చేయబడింది.",
    },
    {
      icon: Eye,
      title: "యాక్సెస్ నియంత్రణ",
      titleEn: "Access Control",
      description: "కేవలం అధికారిక సభ్యులు మాత్రమే డేటా చూడగలరు.",
    },
    {
      icon: KeyRound,
      title: "API భద్రత",
      titleEn: "API Security",
      description: "సురక్షిత API keys మరియు authentication.",
    },
  ];

  const tips = [
    "మీ ఫోన్‌కు స్క్రీన్ లాక్ ఉంచండి.",
    "పబ్లిక్ WiFi లో సున్నితమైన సమాచారాన్ని చూడవద్దు.",
    "అనుమానాస్పద లింక్‌లను క్లిక్ చేయవద్దు.",
    "మీ బ్రౌజర్‌ను అప్‌డేట్‌గా ఉంచండి.",
  ];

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
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-white" />
            </div>
            <span className="text-slate-900 dark:text-white font-semibold">
              భద్రత
            </span>
          </div>
          <RefreshButton />
        </div>
      </header>

      {/* Title */}
      <div className="px-4 py-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-1">
          Security
        </h1>
        <p className="text-slate-400 text-center text-sm">భద్రతా వివరాలు</p>
      </div>

      {/* Content */}
      <div className="px-4 pb-8 space-y-4">
        {/* Intro */}
        <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-4">
          <p className="text-cyan-400 text-sm leading-relaxed">
            🛡️ మీ డేటా భద్రత మా ప్రధాన ప్రాధాన్యత. మేము పరిశ్రమ ప్రమాణాలను
            అనుసరిస్తాము.
          </p>
        </div>

        {/* Security Features */}
        <div className="grid grid-cols-2 gap-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700/50"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center mb-3">
                <feature.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-slate-900 dark:text-white font-semibold text-sm mb-1">
                {feature.title}
              </h3>
              <p className="text-slate-500 text-xs mb-1">{feature.titleEn}</p>
              <p className="text-slate-400 text-xs">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Security Tips */}
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-4 border border-slate-700/50">
          <h3 className="text-slate-900 dark:text-white font-semibold mb-3 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            భద్రతా చిట్కాలు
          </h3>
          <div className="space-y-2">
            {tips.map((tip, index) => (
              <div key={index} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 flex-shrink-0"></div>
                <p className="text-slate-300 text-sm">{tip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Report Issue */}
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4">
          <h3 className="text-amber-400 font-semibold mb-2">
            సమస్యను నివేదించండి
          </h3>
          <p className="text-slate-400 text-sm">
            ఏదైనా భద్రతా సమస్య గమనించినట్లయితే, దయచేసి వెంటనే బోర్డ్ సభ్యులను
            సంప్రదించండి.
          </p>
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
