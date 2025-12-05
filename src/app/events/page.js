"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";
import { fetchSheetData, SHEET_NAMES } from "@/lib/googleSheets";

export default function EventsDetailsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const data = await fetchSheetData(SHEET_NAMES.EVENTS);
        setEvents(
          data.map((row, index) => ({
            id: row.id || index + 1,
            title: row.title || row["టైటిల్"] || "",
            date: row.date || row["తేదీ"] || "",
            description: row.description || row["వివరాలు"] || "",
          }))
        );
      } catch (err) {
        console.error("Failed to load events:", err);
        setError("డేటా లోడ్ చేయడంలో విఫలమైంది.");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Back Button */}
      <div className="bg-white px-4 py-2">
        <Link href="/">
          <Button
            variant="ghost"
            className="gap-2 text-teal-600 hover:text-teal-800 hover:bg-teal-50"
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
            "linear-gradient(135deg, #00CED1 0%, #20B2AA 30%, #008B8B 60%, #006666 100%)",
        }}
      >
        {/* Tech/Tunnel effect overlay */}
        <div className="absolute inset-0 opacity-30">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
              radial-gradient(circle at 50% 50%, transparent 20%, rgba(0,100,100,0.3) 70%),
              repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(0,255,255,0.1) 50px, rgba(0,255,255,0.1) 51px),
              repeating-linear-gradient(0deg, transparent, transparent 50px, rgba(0,255,255,0.1) 50px, rgba(0,255,255,0.1) 51px)
            `,
            }}
          ></div>
          {/* Perspective lines effect */}
          <div
            className="absolute right-0 top-0 bottom-0 w-1/2"
            style={{
              background:
                "linear-gradient(to right, transparent, rgba(0,255,255,0.1))",
            }}
          ></div>
        </div>

        {/* Title */}
        <div className="relative z-10">
          <h1
            className="text-5xl md:text-6xl font-bold italic"
            style={{
              color: "#8B0000",
              textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
            }}
          >
            Events
          </h1>
          <h1
            className="text-5xl md:text-6xl font-bold italic text-right"
            style={{
              color: "#8B0000",
              textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
            }}
          >
            Details
          </h1>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 px-4 py-8 bg-white">
        <div className="max-w-2xl mx-auto">
          {loading && (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-teal-600" />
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
            <>
              {events.length === 0 ? (
                <div className="text-center text-gray-400 py-20">
                  ప్రస్తుతం ఈవెంట్స్ లేవు
                </div>
              ) : (
                <div className="space-y-6">
                  {events.map((event) => (
                    <div
                      key={event.id}
                      className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                    >
                      {event.title && (
                        <h3 className="text-xl font-bold text-teal-700 mb-2">
                          {event.title}
                        </h3>
                      )}
                      {event.date && (
                        <p className="text-base font-semibold text-orange-600 mb-2">
                          📅 {event.date}
                        </p>
                      )}
                      {event.description && (
                        <p className="text-gray-700">{event.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Footer */}
      <div
        className="py-3 px-4"
        style={{
          background:
            "linear-gradient(135deg, #00CED1 0%, #20B2AA 50%, #008B8B 100%)",
        }}
      >
        <Link href="/">
          <h2
            className="text-center text-xl md:text-2xl font-bold tracking-wider cursor-pointer hover:opacity-80 transition-opacity"
            style={{
              color: "#1a0a4e",
              textShadow: "1px 1px 2px rgba(255,255,255,0.3)",
            }}
          >
            PESHI ARTISANS CHITTI
          </h2>
        </Link>
      </div>
    </div>
  );
}
