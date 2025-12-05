"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";
import { fetchSheetData, SHEET_NAMES } from "@/lib/googleSheets";

export default function LatestNewsPage() {
  const [newsItems, setNewsItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const data = await fetchSheetData(SHEET_NAMES.NEWS);
        const mappedNews = data.map((row, index) => ({
          id: row.id || index + 1,
          content: row.content || row["వార్త"] || row["న్యూస్"] || "",
          date: row.date || row["తేదీ"] || "",
          time: row.time || row["సమయం"] || "",
        }));
        // Reverse to show newest (last row) first
        setNewsItems(mappedNews.reverse());
      } catch (err) {
        console.error("Failed to load news:", err);
        setError("డేటా లోడ్ చేయడంలో విఫలమైంది.");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Back Button */}
      <div className="bg-white px-4 py-2">
        <Link href="/">
          <Button
            variant="ghost"
            className="gap-2 text-purple-600 hover:text-purple-800 hover:bg-purple-50"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Button>
        </Link>
      </div>

      {/* Header */}
      <div
        className="relative py-8 px-4 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #06b6d4 0%, #8b5cf6 50%, #6366f1 100%)",
        }}
      >
        {/* Radial/tech pattern overlay */}
        <div className="absolute inset-0 opacity-30">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                radial-gradient(circle at 70% 50%, rgba(255,255,255,0.2) 0%, transparent 50%),
                repeating-radial-gradient(circle at 70% 50%, transparent 0px, transparent 20px, rgba(255,255,255,0.05) 20px, rgba(255,255,255,0.05) 21px)
              `,
            }}
          ></div>
        </div>

        {/* Megaphone Icon */}
        <div className="absolute left-4 top-16">
          <svg
            width="60"
            height="60"
            viewBox="0 0 60 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Megaphone body */}
            <path
              d="M15 25 L35 15 L35 45 L15 35 Z"
              fill="#1e3a5f"
              stroke="#0ea5e9"
              strokeWidth="2"
            />
            <rect
              x="8"
              y="25"
              width="8"
              height="10"
              rx="2"
              fill="#1e3a5f"
              stroke="#0ea5e9"
              strokeWidth="2"
            />
            <ellipse
              cx="38"
              cy="30"
              rx="8"
              ry="12"
              fill="#e0f2fe"
              stroke="#0ea5e9"
              strokeWidth="2"
            />
            {/* Handle */}
            <path
              d="M12 35 L12 45 L18 45 L18 35"
              fill="none"
              stroke="#0ea5e9"
              strokeWidth="2"
            />
          </svg>
        </div>

        {/* Title */}
        <div className="relative z-10 ml-16">
          <h1
            className="text-4xl md:text-5xl font-bold"
            style={{
              color: "#7c2d12",
              textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
            }}
          >
            <span className="text-5xl md:text-6xl">L</span>ATEST
          </h1>
          <div className="flex items-center gap-2 mt-1">
            <h1
              className="text-4xl md:text-5xl font-bold"
              style={{
                color: "#15803d",
                textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
              }}
            >
              <span className="text-5xl md:text-6xl">N</span>EWS
            </h1>
          </div>
        </div>
      </div>

      {/* News Content */}
      <div className="flex-1 px-4 py-8 bg-white">
        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
            <span className="ml-2 text-gray-600">లోడ్ అవుతోంది...</span>
          </div>
        )}

        {error && !loading && (
          <div className="flex items-center justify-center py-20">
            <div className="text-center text-red-600 p-4">
              <p>{error}</p>
              <Button
                onClick={() => window.location.reload()}
                className="mt-4"
                variant="outline"
              >
                మళ్ళీ ప్రయత్నించండి
              </Button>
            </div>
          </div>
        )}

        {!loading && !error && (
          <div className="max-w-2xl mx-auto space-y-6">
            {newsItems.length === 0 ? (
              <div className="text-center text-gray-400 py-20">
                ప్రస్తుతం వార్తలు లేవు
              </div>
            ) : (
              newsItems.map((news) => (
                <div
                  key={news.id}
                  className="bg-gray-50 rounded-lg p-4 border-l-4 border-purple-500"
                >
                  {/* Date and Time */}
                  {(news.date || news.time) && (
                    <div className="flex items-center gap-2 mb-2 text-sm text-gray-500">
                      {news.date && (
                        <span className="flex items-center gap-1">
                          📅 {news.date}
                        </span>
                      )}
                      {news.time && (
                        <span className="flex items-center gap-1">
                          🕐 {news.time}
                        </span>
                      )}
                    </div>
                  )}
                  {/* News text */}
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 mt-1">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M7 11V5a2 2 0 0 1 4 0v6M11 9V4a2 2 0 0 1 4 0v5M15 8V5a2 2 0 0 1 4 0v9a8 8 0 0 1-8 8H9a8 8 0 0 1-6-2.7V13a2 2 0 0 1 4 0"
                          stroke="#7c3aed"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        />
                      </svg>
                    </div>
                    <p
                      className="text-lg leading-relaxed"
                      style={{
                        color: "#a16207",
                        fontWeight: 500,
                      }}
                    >
                      {news.content}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        className="py-3 px-4 mt-auto"
        style={{
          background:
            "linear-gradient(135deg, #1e3a8a 0%, #7c3aed 50%, #db2777 100%)",
        }}
      >
        <Link href="/">
          <h2
            className="text-center text-xl md:text-2xl font-bold text-yellow-400 tracking-wider cursor-pointer hover:text-yellow-300 transition-colors"
            style={{
              textShadow: "1px 1px 2px rgba(0,0,0,0.5)",
            }}
          >
            PESHI ARTISANS CHITTI
          </h2>
        </Link>
      </div>
    </div>
  );
}
