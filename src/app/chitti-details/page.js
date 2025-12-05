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

export default function ChittiDetailsPage() {
  const [chittiData, setChittiData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const data = await fetchSheetData(SHEET_NAMES.CHITTI_DETAILS);
        // Map sheet columns: month, principal (అసలు), interest (కలసిన వడ్డీ)
        setChittiData(
          data.map((row) => ({
            month: row.month || row["నెల"] || "",
            principal: row.principal || row["అసలు"] || 0,
            interest: row.interest || row["కలసిన వడ్డీ"] || 0,
          }))
        );
      } catch (err) {
        console.error("Failed to load chitti details:", err);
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
        className="relative py-6 px-4 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #6366f1 100%)",
        }}
      >
        {/* Money bag icon */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
          <svg
            width="70"
            height="80"
            viewBox="0 0 70 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Sparkles */}
            <path d="M55 10 L58 5 L55 8 L52 5 Z" fill="#fbbf24" />
            <path d="M60 15 L65 12 L62 15 L65 18 Z" fill="#fbbf24" />
            {/* Money bag */}
            <ellipse cx="35" cy="55" rx="25" ry="22" fill="#65a30d" />
            <path
              d="M25 35 Q35 25 45 35"
              fill="#84cc16"
              stroke="#65a30d"
              strokeWidth="2"
            />
            <ellipse cx="35" cy="35" rx="8" ry="4" fill="#a3e635" />
            {/* Rupee symbol */}
            <text
              x="35"
              y="62"
              textAnchor="middle"
              fill="#fbbf24"
              fontSize="24"
              fontWeight="bold"
            >
              ₹
            </text>
          </svg>
        </div>

        {/* Title */}
        <div className="relative z-10">
          <h1
            className="text-3xl md:text-4xl font-bold"
            style={{
              color: "#fbbf24",
              textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
            }}
          >
            20 Months
          </h1>
          <h1
            className="text-3xl md:text-4xl font-bold ml-8"
            style={{
              color: "#fbbf24",
              textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
            }}
          >
            Chitti Details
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
          <div className="max-w-lg mx-auto min-w-[280px]">
            <Table className="border-2 border-black w-full">
              {/* Title Row */}
              <TableHeader>
                <TableRow>
                  <TableHead
                    colSpan={3}
                    className="text-center text-red-600 font-bold text-sm sm:text-lg border-2 border-black bg-white py-2 sm:py-3 p-2"
                  >
                    చిట్టి మొదలైన నెల : డిసెంబర్ 2024
                  </TableHead>
                </TableRow>
                <TableRow className="bg-gradient-to-b from-yellow-200 to-yellow-100">
                  <TableHead className="text-center text-yellow-700 font-bold text-sm sm:text-base border-2 border-black p-2">
                    నెల
                  </TableHead>
                  <TableHead className="text-center text-yellow-700 font-bold text-sm sm:text-base border-2 border-black p-2">
                    అసలు
                  </TableHead>
                  <TableHead className="text-center text-yellow-700 font-bold text-sm sm:text-base border-2 border-black p-2">
                    కలసిన వడ్డీ
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {chittiData.map((row, index) => (
                  <TableRow key={index} className="hover:bg-gray-50">
                    <TableCell className="text-center text-yellow-700 font-medium text-sm sm:text-base border-2 border-black p-2">
                      {row.month}
                    </TableCell>
                    <TableCell className="text-center text-gray-800 font-bold text-base sm:text-lg border-2 border-black p-2">
                      {row.principal}
                    </TableCell>
                    <TableCell className="text-center text-gray-800 font-bold text-base sm:text-lg border-2 border-black p-2">
                      {row.interest}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      )}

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
