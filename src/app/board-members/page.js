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

export default function BoardMembersPage() {
  const [boardMembers, setBoardMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const data = await fetchSheetData(SHEET_NAMES.BOARD_MEMBERS);
        setBoardMembers(
          data.map((row) => ({
            name: row.name || row["పేరు"] || "",
            position: row.position || row["హోదా"] || "",
            phone: row.phone || row["మొబైల్ నెంబర్"] || "",
          }))
        );
      } catch (err) {
        console.error("Failed to load board members:", err);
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
            className="gap-2 text-pink-600 hover:text-pink-800 hover:bg-pink-50"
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
            "linear-gradient(to right, #ff6b9d, #c44569, #8b2a5c, #5a1a3a)",
        }}
      >
        {/* Decorative people silhouette */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 opacity-80">
          <svg
            width="80"
            height="60"
            viewBox="0 0 80 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Three people silhouette */}
            <circle
              cx="20"
              cy="15"
              r="8"
              fill="#ff4444"
              stroke="#ffff00"
              strokeWidth="2"
            />
            <circle
              cx="40"
              cy="12"
              r="9"
              fill="#ff4444"
              stroke="#ffff00"
              strokeWidth="2"
            />
            <circle
              cx="60"
              cy="15"
              r="8"
              fill="#ff4444"
              stroke="#ffff00"
              strokeWidth="2"
            />
            <path
              d="M5 55 Q20 35 35 55"
              fill="#ff4444"
              stroke="#ffff00"
              strokeWidth="2"
            />
            <path
              d="M25 55 Q40 30 55 55"
              fill="#ff4444"
              stroke="#ffff00"
              strokeWidth="2"
            />
            <path
              d="M45 55 Q60 35 75 55"
              fill="#ff4444"
              stroke="#ffff00"
              strokeWidth="2"
            />
            {/* Table */}
            <rect
              x="10"
              y="50"
              width="60"
              height="8"
              fill="#663399"
              stroke="#ffff00"
              strokeWidth="1"
            />
          </svg>
        </div>

        {/* Title */}
        <div className="text-center ml-16">
          <h1
            className="text-3xl md:text-4xl font-bold tracking-wide"
            style={{
              color: "#1a0a4e",
              textShadow:
                "2px 2px 0px #fff, -1px -1px 0px #fff, 1px -1px 0px #fff, -1px 1px 0px #fff",
              fontVariant: "small-caps",
            }}
          >
            BOARD
          </h1>
          <h1
            className="text-3xl md:text-4xl font-bold tracking-wide ml-8"
            style={{
              color: "#1a0a4e",
              textShadow:
                "2px 2px 0px #fff, -1px -1px 0px #fff, 1px -1px 0px #fff, -1px 1px 0px #fff",
              fontVariant: "small-caps",
            }}
          >
            MEMBERS
          </h1>
        </div>
      </div>

      {/* Table Section */}
      {loading && (
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-pink-600" />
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
        <div className="flex-1 px-2 sm:px-4 py-6 bg-white overflow-x-auto">
          <div className="max-w-2xl mx-auto min-w-[320px]">
            <Table className="border-2 border-black w-full">
              <TableHeader>
                <TableRow className="bg-gradient-to-b from-yellow-200 to-yellow-100 hover:bg-yellow-100">
                  <TableHead className="text-center text-red-600 font-bold text-sm sm:text-lg border-2 border-black p-2">
                    పేరు
                  </TableHead>
                  <TableHead className="text-center text-red-600 font-bold text-sm sm:text-lg border-2 border-black p-2">
                    హోదా
                  </TableHead>
                  <TableHead className="text-center text-red-600 font-bold text-sm sm:text-lg border-2 border-black p-2">
                    <div>మొబైల్</div>
                    <div>నెంబర్</div>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {boardMembers.map((member, index) => (
                  <TableRow key={index} className="hover:bg-gray-50">
                    <TableCell className="text-sm sm:text-lg font-medium text-gray-800 border-2 border-black p-2 pl-3 break-words">
                      {member.name}
                    </TableCell>
                    <TableCell className="text-center text-sm sm:text-lg font-medium text-gray-800 border-2 border-black p-2 break-words">
                      {member.position}
                    </TableCell>
                    <TableCell className="text-center text-sm sm:text-lg font-bold text-yellow-600 border-2 border-black bg-yellow-100 p-2">
                      <a
                        href={`tel:${member.phone}`}
                        className="hover:underline"
                      >
                        {member.phone}
                      </a>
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
        className="py-3 px-4"
        style={{
          background:
            "linear-gradient(to right, #1a1a4e, #4a2c7a, #8b2a5c, #c44569)",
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
