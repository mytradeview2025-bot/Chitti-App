"use client";

import Link from "next/link";
import { ArrowLeft, ScrollText, CheckCircle2, Shield } from "lucide-react";
import RefreshButton from "@/components/RefreshButton";

export default function TermsPage() {
  const terms = [
    "ప్రతి సభ్యుడు నెలవారీ షేర్ మొత్తాన్ని నిర్ణీత తేదీలోపు చెల్లించాలి.",
    "లోన్ తీసుకున్న సభ్యులు నెలవారీ అసలు మరియు వడ్డీని సకాలంలో చెల్లించాలి.",
    "చిట్టి మధ్యలో విడిచిపెట్టడం అనుమతించబడదు.",
    "అన్ని లావాదేవీలు బోర్డ్ సభ్యుల ఆమోదంతో మాత్రమే జరుగుతాయి.",
    "వివాదాల విషయంలో బోర్డ్ సభ్యుల నిర్ణయమే అంతిమం.",
    "సభ్యత్వ వివరాలలో మార్పులు రాతపూర్వకంగా తెలియజేయాలి.",
    "చిట్టి సమావేశాలకు క్రమం తప్పకుండా హాజరు కావాలి.",
    "నిబంధనల ఉల్లంఘనపై జరిమానా విధించబడవచ్చు.",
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
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
              <ScrollText className="w-4 h-4 text-white" />
            </div>
            <span className="text-slate-900 dark:text-white font-semibold">
              నిబంధనలు
            </span>
          </div>
          <RefreshButton />
        </div>
      </header>

      {/* Title */}
      <div className="px-4 py-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-1">
          Terms of Service
        </h1>
        <p className="text-slate-400 text-center text-sm">సేవా నిబంధనలు</p>
      </div>

      {/* Content */}
      <div className="px-4 pb-8 space-y-4">
        {/* Intro */}
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4">
          <p className="text-emerald-400 text-sm leading-relaxed">
            📋 ఈ యాప్ పేషి ఆర్టిసన్స్ చిట్టి సమాచారాన్ని అందిస్తుంది. యాప్ వాడకం
            కోసం ఈ నిబంధనలను అంగీకరించడం తప్పనిసరి.
          </p>
        </div>

        {/* Terms List */}
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-4 border border-slate-700/50">
          <h3 className="text-slate-900 dark:text-white font-semibold mb-4 flex items-center gap-2">
            <ScrollText className="w-5 h-5 text-emerald-400" />
            సభ్యత్వ నిబంధనలు
          </h3>
          <div className="space-y-3">
            {terms.map((term, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-emerald-400 text-xs font-bold">
                    {index + 1}
                  </span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{term}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Acceptance */}
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-4 border border-slate-700/50">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-400" />
            <div>
              <h3 className="text-slate-900 dark:text-white font-semibold">
                అంగీకారం
              </h3>
              <p className="text-slate-400 text-sm">
                ఈ యాప్ వాడటం ద్వారా మీరు పై నిబంధనలకు అంగీకరిస్తున్నారు.
              </p>
            </div>
          </div>
        </div>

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
