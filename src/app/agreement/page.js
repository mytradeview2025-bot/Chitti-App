"use client";

import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";
import { fetchSheetData, SHEET_NAMES } from "@/lib/googleSheets";

export default function AgreementPage() {
  const [agreements, setAgreements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const data = await fetchSheetData(SHEET_NAMES.AGREEMENTS);
        setAgreements(
          data.map((row, index) => ({
            id: row.id || row["క్రమ సంఖ్య"] || index + 1,
            details: row.details || row["వివరాలు"] || "",
          }))
        );
      } catch (err) {
        console.error("Failed to load agreements:", err);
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
            className="gap-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50"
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
            "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #1e40af 100%)",
        }}
      >
        {/* Decorative handshake/agreement imagery overlay */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-4 top-1/2 -translate-y-1/2">
            <svg
              width="120"
              height="100"
              viewBox="0 0 120 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Handshake silhouette */}
              <ellipse
                cx="40"
                cy="50"
                rx="35"
                ry="30"
                fill="rgba(255,255,255,0.3)"
              />
              <ellipse
                cx="80"
                cy="50"
                rx="35"
                ry="30"
                fill="rgba(255,255,255,0.3)"
              />
            </svg>
          </div>
          <div className="absolute right-8 top-1/2 -translate-y-1/2">
            <svg
              width="80"
              height="80"
              viewBox="0 0 80 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Document/paper icon */}
              <rect
                x="15"
                y="10"
                width="50"
                height="60"
                rx="5"
                fill="rgba(255,255,255,0.2)"
                stroke="rgba(255,255,255,0.4)"
                strokeWidth="2"
              />
              <line
                x1="25"
                y1="25"
                x2="55"
                y2="25"
                stroke="rgba(255,255,255,0.4)"
                strokeWidth="2"
              />
              <line
                x1="25"
                y1="35"
                x2="55"
                y2="35"
                stroke="rgba(255,255,255,0.4)"
                strokeWidth="2"
              />
              <line
                x1="25"
                y1="45"
                x2="45"
                y2="45"
                stroke="rgba(255,255,255,0.4)"
                strokeWidth="2"
              />
            </svg>
          </div>
        </div>

        {/* Title */}
        <div className="relative z-10">
          <h1
            className="text-4xl md:text-5xl font-bold tracking-wider text-center"
            style={{
              color: "#fbbf24",
              textShadow: "3px 3px 6px rgba(0,0,0,0.5)",
              letterSpacing: "0.1em",
            }}
          >
            AGREEMENT
          </h1>
        </div>
      </div>

      {/* Table Section */}
      {loading && (
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          <span className="ml-2 text-gray-600">లోడ్ అవుతోంది...</span>
        </div>
      )}

      {error && !loading && (
        <div className="flex-1 flex items-center justify-center">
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
        <div className="flex-1 px-2 sm:px-4 py-4 sm:py-6 bg-white overflow-x-auto">
          <div className="max-w-2xl mx-auto min-w-[300px]">
            <Table className="border-2 border-gray-400 w-full">
              <TableHeader>
                <TableRow className="bg-gradient-to-b from-blue-100 to-blue-50 hover:bg-blue-50">
                  <TableHead className="text-center text-red-500 font-bold text-sm sm:text-lg border-2 border-gray-400 w-16 sm:w-20 p-2">
                    <div>క్రమ</div>
                    <div>సంఖ్య</div>
                  </TableHead>
                  <TableHead className="text-center text-red-500 font-bold text-sm sm:text-lg border-2 border-gray-400 p-2">
                    వివరాలు
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {agreements.map((agreement) => (
                  <TableRow key={agreement.id} className="hover:bg-gray-50">
                    <TableCell className="text-center text-lg sm:text-xl font-semibold text-red-500 border-2 border-gray-400 align-top py-2 sm:py-4 p-2">
                      {agreement.id}
                    </TableCell>
                    <TableCell className="text-sm sm:text-lg text-yellow-600 border-2 border-gray-400 pl-2 sm:pl-4 py-2 sm:py-4 leading-relaxed p-2 break-words">
                      {agreement.details}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="bg-blue-600 py-3 px-4 mt-auto">
        <Link href="/">
          <h2 className="text-center text-xl md:text-2xl font-bold text-yellow-400 tracking-wider cursor-pointer hover:text-yellow-300 transition-colors">
            PESHI ARTISANS CHITTI
          </h2>
        </Link>
      </div>
    </div>
  );
}
