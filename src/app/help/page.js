"use client";

import Link from "next/link";
import {
  ArrowLeft,
  HelpCircle,
  MessageCircle,
  Phone,
  Mail,
  ChevronRight,
} from "lucide-react";
import RefreshButton from "@/components/RefreshButton";

export default function HelpPage() {
  const faqs = [
    {
      question: "చిట్టిలో ఎలా చేరాలి?",
      answer:
        "ప్రస్తుత చిట్టి పూర్తయిన తర్వాత కొత్త చిట్టి ప్రారంభమైనప్పుడు చేరవచ్చు. బోర్డ్ సభ్యులను సంప్రదించండి.",
    },
    {
      question: "నెలవారీ చెల్లింపు ఎలా చేయాలి?",
      answer:
        "ప్రతి నెల 10వ తేదీలోపు బోర్డ్ సభ్యులకు నగదు లేదా UPI ద్వారా చెల్లించవచ్చు.",
    },
    {
      question: "లోన్ ఎలా తీసుకోవాలి?",
      answer:
        "చిట్టి పొందిన తర్వాత, మీరు లోన్ తీసుకోవచ్చు. వడ్డీ రేటు బోర్డ్ నిర్ణయిస్తుంది.",
    },
    {
      question: "చిట్టి మధ్యలో విడిచిపెట్టవచ్చా?",
      answer:
        "లేదు, చిట్టి మధ్యలో విడిచిపెట్టడం అనుమతించబడదు. ఇది ఒప్పంద ఉల్లంఘన.",
    },
    {
      question: "నోటిఫికేషన్లు ఎలా పొందాలి?",
      answer:
        "బ్రౌజర్ నోటిఫికేషన్లకు అనుమతి ఇవ్వండి. వార్తలు, ఈవెంట్లు వచ్చినప్పుడు అలర్ట్ వస్తుంది.",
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
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center">
              <HelpCircle className="w-4 h-4 text-white" />
            </div>
            <span className="text-slate-900 dark:text-white font-semibold">
              సహాయం
            </span>
          </div>
          <RefreshButton />
        </div>
      </header>

      {/* Title */}
      <div className="px-4 py-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-1">
          Help & Support
        </h1>
        <p className="text-slate-400 text-center text-sm">సహాయం & మద్దతు</p>
      </div>

      {/* Content */}
      <div className="px-4 pb-8 space-y-4">
        {/* Quick Contact */}
        <div className="bg-orange-500/10 border border-orange-500/30 rounded-2xl p-4">
          <h3 className="text-orange-400 font-semibold mb-3">
            త్వరిత సంప్రదింపు
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/board-members"
              className="flex items-center gap-2 bg-slate-800/50 rounded-xl p-3 hover:bg-slate-800 transition-colors"
            >
              <Phone className="w-5 h-5 text-orange-400" />
              <span className="text-slate-300 text-sm">ఫోన్ చేయండి</span>
            </Link>
            <div className="flex items-center gap-2 bg-slate-800/50 rounded-xl p-3">
              <MessageCircle className="w-5 h-5 text-orange-400" />
              <span className="text-slate-300 text-sm">WhatsApp</span>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl border border-slate-700/50 overflow-hidden">
          <div className="p-4 border-b border-slate-700/50">
            <h3 className="text-slate-900 dark:text-white font-semibold flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-orange-400" />
              తరచుగా అడిగే ప్రశ్నలు
            </h3>
          </div>
          <div className="divide-y divide-slate-700/50">
            {faqs.map((faq, index) => (
              <div key={index} className="p-4">
                <h4 className="text-slate-900 dark:text-white font-medium text-sm mb-2 flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                  {faq.question}
                </h4>
                <p className="text-slate-400 text-sm pl-6">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Still Need Help */}
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-4 border border-slate-700/50">
          <h3 className="text-slate-900 dark:text-white font-semibold mb-2">
            ఇంకా సహాయం కావాలా?
          </h3>
          <p className="text-slate-400 text-sm mb-3">
            మీ ప్రశ్నకు సమాధానం కనుగొనలేకపోతే, దయచేసి బోర్డ్ సభ్యులను
            సంప్రదించండి.
          </p>
          <Link
            href="/board-members"
            className="inline-block px-4 py-2 bg-orange-500/20 hover:bg-orange-500/30 text-orange-400 rounded-lg text-sm transition-colors"
          >
            బోర్డ్ సభ్యులను సంప్రదించండి →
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
