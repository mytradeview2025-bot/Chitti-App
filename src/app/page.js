"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section with Background */}
      <div className="relative w-full min-h-[50vh] bg-gradient-to-b from-sky-400 via-sky-300 to-sky-200 overflow-hidden">
        {/* Floating Island Effect */}
        <div className="absolute inset-0">
          {/* Sky gradient */}
          <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-sky-500 to-transparent"></div>
          {/* Clouds */}
          <div className="absolute top-10 left-10 w-32 h-12 bg-white/60 rounded-full blur-md"></div>
          <div className="absolute top-20 right-20 w-40 h-14 bg-white/50 rounded-full blur-lg"></div>
          <div className="absolute top-5 right-1/3 w-24 h-10 bg-white/40 rounded-full blur-md"></div>
          {/* Green floating island */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-40 bg-gradient-to-b from-green-500 to-green-700 rounded-[50%] blur-sm opacity-60"></div>
          {/* Tree silhouette */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-20 h-32 bg-green-800/40 rounded-full blur-md"></div>
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full min-h-[50vh] px-4 py-8">
          {/* Logo */}
          <div className="mb-6">
            <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-green-400 via-teal-500 to-blue-600 flex items-center justify-center shadow-2xl border-4 border-white/40 overflow-hidden">
              {/* Globe effect */}
              <div className="absolute inset-2 rounded-full bg-gradient-to-br from-green-300 via-blue-400 to-green-500 opacity-80"></div>
              <div className="absolute top-3 left-3 w-4 h-4 bg-white/50 rounded-full blur-sm"></div>
              <div className="relative text-center leading-tight">
                <span className="block text-2xl font-extrabold text-purple-700 drop-shadow-lg">
                  P
                </span>
                <span className="block text-xl font-extrabold text-yellow-500 drop-shadow-lg -mt-1">
                  A
                </span>
                <span className="block text-xl font-extrabold text-green-700 drop-shadow-lg -mt-1">
                  C
                </span>
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="text-center space-y-0">
            <h1 className="text-5xl md:text-6xl font-serif tracking-wide leading-none">
              <span
                className="text-red-800 drop-shadow-[0_3px_6px_rgba(0,0,0,0.4)]"
                style={{ fontVariant: "small-caps", fontWeight: 700 }}
              >
                P
              </span>
              <span
                className="text-red-700 drop-shadow-[0_3px_6px_rgba(0,0,0,0.4)] text-4xl md:text-5xl font-serif"
                style={{ fontWeight: 400 }}
              >
                ESHI
              </span>
            </h1>
            <h1 className="text-5xl md:text-6xl font-serif tracking-wide leading-none">
              <span
                className="text-red-800 drop-shadow-[0_3px_6px_rgba(0,0,0,0.4)] ml-8"
                style={{ fontVariant: "small-caps", fontWeight: 700 }}
              >
                A
              </span>
              <span
                className="text-red-700 drop-shadow-[0_3px_6px_rgba(0,0,0,0.4)] text-4xl md:text-5xl font-serif"
                style={{ fontWeight: 400 }}
              >
                RTISANS
              </span>
            </h1>
            <h1 className="text-5xl md:text-6xl font-serif tracking-wide leading-none">
              <span
                className="text-red-800 drop-shadow-[0_3px_6px_rgba(0,0,0,0.4)] ml-16"
                style={{ fontVariant: "small-caps", fontWeight: 700 }}
              >
                C
              </span>
              <span
                className="text-red-700 drop-shadow-[0_3px_6px_rgba(0,0,0,0.4)] text-4xl md:text-5xl font-serif"
                style={{ fontWeight: 400 }}
              >
                HITTI
              </span>
            </h1>
          </div>
        </div>

        {/* Bottom gradient transition */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-indigo-950 via-indigo-900/80 to-transparent"></div>
      </div>

      {/* Menu Section */}
      <div
        className="flex-1 py-10 px-4 relative overflow-hidden"
        style={{
          background: "linear-gradient(to bottom, #1a1a4e, #2d1b4e, #1e1e5a)",
        }}
      >
        {/* Decorative Glowing Mushrooms/Jellyfish Background */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Orange mushroom left */}
          <div className="absolute top-10 left-5 w-24 h-28 opacity-40">
            <div className="w-full h-16 bg-gradient-to-b from-orange-400 to-red-600 rounded-t-full"></div>
            <div className="w-3 h-12 bg-gradient-to-b from-orange-300 to-orange-500 mx-auto"></div>
          </div>
          {/* Cyan jellyfish right */}
          <div className="absolute top-20 right-8 w-20 h-32 opacity-50">
            <div className="w-full h-14 bg-gradient-to-b from-cyan-300 to-blue-500 rounded-t-full"></div>
            <div className="w-1 h-16 bg-gradient-to-b from-cyan-400 to-transparent mx-auto"></div>
            <div className="absolute top-14 left-2 w-0.5 h-12 bg-cyan-400/50"></div>
            <div className="absolute top-14 right-2 w-0.5 h-10 bg-cyan-400/50"></div>
          </div>
          {/* Bottom mushrooms */}
          <div className="absolute bottom-20 left-1/4 w-16 h-20 opacity-30">
            <div className="w-full h-10 bg-gradient-to-b from-purple-400 to-pink-600 rounded-t-full"></div>
          </div>
          <div className="absolute bottom-10 right-1/4 w-20 h-24 opacity-35">
            <div className="w-full h-12 bg-gradient-to-b from-orange-500 to-red-700 rounded-t-full"></div>
          </div>
        </div>

        <div className="max-w-md mx-auto space-y-5 relative z-10">
          {/* Row 1 */}
          <div className="grid grid-cols-2 gap-4">
            <Link href="/members">
              <Button className="w-full h-14 text-sm font-bold bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-gray-800 border-2 border-yellow-300/80 rounded-lg shadow-lg shadow-yellow-500/20 transition-all hover:scale-105">
                MEMBERS LIST
              </Button>
            </Link>
            <Link href="/agreement">
              <Button className="w-full h-14 text-sm font-bold bg-gradient-to-r from-cyan-400 to-teal-400 hover:from-cyan-500 hover:to-teal-500 text-gray-800 border-2 border-cyan-300/80 rounded-lg shadow-lg shadow-cyan-500/20 transition-all hover:scale-105">
                AGREEMENT
              </Button>
            </Link>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-2 gap-4">
            <Link href="/board-members">
              <Button className="w-full h-14 text-sm font-bold bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-gray-800 border-2 border-yellow-300/80 rounded-lg shadow-lg shadow-yellow-500/20 transition-all hover:scale-105">
                BOARD MEMBERS
              </Button>
            </Link>
            <Link href="/news">
              <Button className="w-full h-14 text-sm font-bold bg-gradient-to-r from-cyan-400 to-teal-400 hover:from-cyan-500 hover:to-teal-500 text-gray-800 border-2 border-cyan-300/80 rounded-lg shadow-lg shadow-cyan-500/20 transition-all hover:scale-105">
                LATEST NEWS
              </Button>
            </Link>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-2 gap-4">
            <Link href="/month-view">
              <Button className="w-full h-14 text-sm font-bold bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-gray-800 border-2 border-yellow-300/80 rounded-lg shadow-lg shadow-yellow-500/20 transition-all hover:scale-105">
                MONTH VIEW
              </Button>
            </Link>
            <Link href="/loan-details">
              <Button className="w-full h-14 text-sm font-bold bg-gradient-to-r from-cyan-400 to-teal-400 hover:from-cyan-500 hover:to-teal-500 text-gray-800 border-2 border-cyan-300/80 rounded-lg shadow-lg shadow-cyan-500/20 transition-all hover:scale-105">
                LOAN DETAILS
              </Button>
            </Link>
          </div>

          {/* Row 4 */}
          <div className="grid grid-cols-2 gap-4">
            <Link href="/events">
              <Button className="w-full h-14 text-sm font-bold bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-gray-800 border-2 border-yellow-300/80 rounded-lg shadow-lg shadow-yellow-500/20 transition-all hover:scale-105">
                EVENTS DETAILS
              </Button>
            </Link>
            <Link href="/abstract">
              <Button className="w-full h-14 text-sm font-bold bg-gradient-to-r from-cyan-400 to-teal-400 hover:from-cyan-500 hover:to-teal-500 text-gray-800 border-2 border-cyan-300/80 rounded-lg shadow-lg shadow-cyan-500/20 transition-all hover:scale-105">
                TOTAL ABSTRACT
              </Button>
            </Link>
          </div>

          {/* Bottom Button */}
          <div className="flex justify-center pt-4">
            <Link href="/chitti-details">
              <Button className="h-14 px-10 text-sm font-bold bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-gray-800 border-2 border-yellow-300/80 rounded-lg shadow-lg shadow-yellow-500/20 transition-all hover:scale-105">
                20 MONTHS CHITTI
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
