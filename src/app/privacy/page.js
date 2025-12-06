"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Shield,
  Eye,
  Lock,
  Database,
  UserCheck,
  Bell,
} from "lucide-react";
import RefreshButton from "@/components/RefreshButton";

export default function PrivacyPage() {
  const sections = [
    {
      icon: Eye,
      title: "సమాచార సేకరణ",
      titleEn: "Information We Collect",
      content:
        "ఈ యాప్ మీ పేరు, ఫోన్ నంబర్, మరియు చిట్టి సభ్యత్వ వివరాలను ప్రదర్శిస్తుంది. ఈ సమాచారం చిట్టి నిర్వహణ కోసం మాత్రమే.",
    },
    {
      icon: Database,
      title: "సమాచార నిల్వ",
      titleEn: "Data Storage",
      content:
        "మీ సమాచారం సురక్షితంగా నిల్వ చేయబడుతుంది. కేవలం అధికారిక నిర్వాహకులు మాత్రమే డేటాను నిర్వహించగలరు.",
    },
    {
      icon: Lock,
      title: "సమాచార భద్రత",
      titleEn: "Data Security",
      content:
        "మేము మీ వ్యక్తిగత సమాచారాన్ని మూడవ పక్షాలతో పంచుకోము. మీ డేటా పూర్తిగా గోప్యంగా ఉంచబడుతుంది.",
    },
    {
      icon: Bell,
      title: "నోటిఫికేషన్లు",
      titleEn: "Notifications",
      content:
        "మీరు పుష్ నోటిఫికేషన్లకు అనుమతి ఇస్తే, చిట్టి సంబంధిత వార్తలు మరియు అప్‌డేట్‌లను అందుకుంటారు. మీరు ఎప్పుడైనా వీటిని నిలిపివేయవచ్చు.",
    },
    {
      icon: UserCheck,
      title: "మీ హక్కులు",
      titleEn: "Your Rights",
      content:
        "మీ సమాచారాన్ని చూడటానికి, సవరించడానికి లేదా తొలగించడానికి మీకు హక్కు ఉంది. దయచేసి బోర్డ్ సభ్యులను సంప్రదించండి.",
    },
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
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="text-slate-900 dark:text-white font-semibold">
              గోప్యత
            </span>
          </div>
          <RefreshButton />
        </div>
      </header>

      {/* Title */}
      <div className="px-4 py-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-1">
          Privacy Policy
        </h1>
        <p className="text-slate-400 text-center text-sm">గోప్యతా విధానం</p>
      </div>

      {/* Content */}
      <div className="px-4 pb-8 space-y-4">
        {/* Intro Card */}
        <div className="bg-blue-500/10 border border-blue-500/30 rounded-2xl p-4">
          <p className="text-blue-400 text-sm leading-relaxed">
            🔒 పేషి ఆర్టిసన్స్ చిట్టి మీ గోప్యతను గౌరవిస్తుంది. ఈ విధానం మీ
            సమాచారాన్ని మేము ఎలా సేకరిస్తాము, ఉపయోగిస్తాము మరియు రక్షిస్తామో
            వివరిస్తుంది.
          </p>
        </div>

        {/* Sections */}
        {sections.map((section, index) => (
          <div
            key={index}
            className="bg-slate-800/50 backdrop-blur rounded-2xl p-4 border border-slate-700/50"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                <section.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-slate-900 dark:text-white font-semibold mb-1">
                  {section.title}
                </h3>
                <p className="text-slate-500 text-xs mb-2">{section.titleEn}</p>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {section.content}
                </p>
              </div>
            </div>
          </div>
        ))}

        {/* Last Updated */}
        <div className="text-center pt-4">
          <p className="text-slate-500 text-xs">
            చివరిగా అప్‌డేట్ చేయబడింది: డిసెంబర్ 2024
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
