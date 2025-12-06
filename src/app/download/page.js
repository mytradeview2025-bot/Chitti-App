"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Download,
  Smartphone,
  Apple,
  Play,
  Share,
  Plus,
  Monitor,
  Bell,
  Zap,
  Wifi,
} from "lucide-react";
import RefreshButton from "@/components/RefreshButton";

export default function DownloadPage() {
  const features = [
    { icon: Bell, text: "పుష్ నోటిఫికేషన్లు" },
    { icon: Zap, text: "వేగవంతమైన లోడింగ్" },
    { icon: Wifi, text: "ఆఫ్‌లైన్ సపోర్ట్" },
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
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
              <Download className="w-4 h-4 text-white" />
            </div>
            <span className="text-slate-900 dark:text-white font-semibold">
              డౌన్‌లోడ్
            </span>
          </div>
          <RefreshButton />
        </div>
      </header>

      {/* Hero */}
      <div className="px-4 py-8">
        <div className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 rounded-3xl p-6 border border-green-500/30 text-center">
          <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-green-500/20">
            <Smartphone className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Get the App
          </h1>
          <p className="text-green-300 text-sm">యాప్‌ను ఇన్‌స్టాల్ చేయండి</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pb-8 space-y-4">
        {/* PWA Info */}
        <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-4">
          <p className="text-green-400 text-sm leading-relaxed">
            📱 ఇది ప్రోగ్రెసివ్ వెబ్ యాప్ (PWA). App Store లేదా Play Store అవసరం
            లేకుండా నేరుగా ఇన్‌స్టాల్ చేయవచ్చు!
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-3 gap-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur rounded-xl p-3 border border-slate-700/50 text-center"
            >
              <feature.icon className="w-6 h-6 text-green-400 mx-auto mb-2" />
              <p className="text-slate-300 text-xs">{feature.text}</p>
            </div>
          ))}
        </div>

        {/* iOS Instructions */}
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-4 border border-slate-700/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center">
              <Apple className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold">iPhone / iPad</h3>
              <p className="text-slate-400 text-xs">iOS కోసం</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                <span className="text-green-400 text-xs font-bold">1</span>
              </div>
              <p className="text-slate-300 text-sm">
                Safari లో ఈ వెబ్‌సైట్ ఓపెన్ చేయండి
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                <span className="text-green-400 text-xs font-bold">2</span>
              </div>
              <div className="flex items-center gap-2">
                <p className="text-slate-300 text-sm">Share బటన్ నొక్కండి</p>
                <Share className="w-4 h-4 text-blue-400" />
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                <span className="text-green-400 text-xs font-bold">3</span>
              </div>
              <div className="flex items-center gap-2">
                <p className="text-slate-300 text-sm">
                  &quot;Add to Home Screen&quot; ఎంచుకోండి
                </p>
                <Plus className="w-4 h-4 text-slate-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Android Instructions */}
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-4 border border-slate-700/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-600 to-green-700 flex items-center justify-center">
              <Play className="w-7 h-7 text-white fill-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold">Android</h3>
              <p className="text-slate-400 text-xs">ఆండ్రాయిడ్ కోసం</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                <span className="text-green-400 text-xs font-bold">1</span>
              </div>
              <p className="text-slate-300 text-sm">
                Chrome లో ఈ వెబ్‌సైట్ ఓపెన్ చేయండి
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                <span className="text-green-400 text-xs font-bold">2</span>
              </div>
              <p className="text-slate-300 text-sm">
                Menu (⋮) నొక్కండి → &quot;Install app&quot; లేదా &quot;Add to
                Home screen&quot;
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                <span className="text-green-400 text-xs font-bold">3</span>
              </div>
              <p className="text-slate-300 text-sm">
                &quot;Install&quot; కన్ఫర్మ్ చేయండి
              </p>
            </div>
          </div>
        </div>

        {/* Desktop */}
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-4 border border-slate-700/50">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <Monitor className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-slate-900 dark:text-white font-semibold">
                Desktop
              </h3>
              <p className="text-slate-400 text-xs">కంప్యూటర్ కోసం</p>
            </div>
          </div>
          <p className="text-slate-400 text-sm">
            Chrome లో URL బార్‌లో install icon (⊕) కనిపిస్తుంది. దాన్ని క్లిక్
            చేసి install చేయండి.
          </p>
        </div>

        {/* Note */}
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4">
          <p className="text-amber-400 text-sm">
            💡 యాప్ ఇన్‌స్టాల్ చేసిన తర్వాత, మీ Home Screen లో PAC icon
            కనిపిస్తుంది. నోటిఫికేషన్లకు అనుమతి ఇవ్వడం మర్చిపోకండి!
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
