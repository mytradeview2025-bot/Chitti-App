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

export default function MembersPage() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const data = await fetchSheetData(SHEET_NAMES.MEMBERS);
        // Map the sheet columns to our expected format
        // Expected columns in sheet: id, name, amount
        setMembers(
          data.map((row, index) => ({
            id: row.id || row["క్రమ సంఖ్య"] || index + 1,
            name: row.name || row["పేరు"] || row["సభ్యుని పేరు"] || "",
            amount: row.amount || row["షేర్ అమౌంట్"] || row["అమౌంట్"] || 500,
          }))
        );
      } catch (err) {
        console.error("Failed to load members:", err);
        setError("డేటా లోడ్ చేయడంలో విఫలమైంది. దయచేసి మళ్ళీ ప్రయత్నించండి.");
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
      <div className="bg-blue-600 py-4 px-4">
        <h1
          className="text-center text-3xl md:text-4xl font-bold text-white tracking-wide"
          style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.3)" }}
        >
          <span className="text-red-600 bg-white px-2 py-1 rounded">
            MEMBERS
          </span>
        </h1>
        <h1
          className="text-center text-3xl md:text-4xl font-bold text-white tracking-wide mt-1"
          style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.3)" }}
        >
          <span className="text-red-600 bg-white px-2 py-1 rounded">LIST</span>
        </h1>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          <span className="ml-2 text-gray-600">లోడ్ అవుతోంది...</span>
        </div>
      )}

      {/* Error State */}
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

      {/* Table Section */}
      {!loading && !error && (
        <div className="flex-1 px-2 sm:px-4 py-4 bg-white overflow-x-auto">
          <div className="max-w-2xl mx-auto min-w-[320px]">
            <Table className="border-2 border-gray-400 w-full table-fixed">
              <TableHeader>
                <TableRow className="bg-gradient-to-b from-yellow-200 to-yellow-100 hover:bg-yellow-100">
                  <TableHead className="text-center text-red-600 font-bold text-sm sm:text-lg border-2 border-gray-400 w-16 sm:w-20 p-2">
                    <div>క్రమ</div>
                    <div>సంఖ్య</div>
                  </TableHead>
                  <TableHead className="text-center text-red-600 font-bold text-sm sm:text-lg border-2 border-gray-400 p-2">
                    <div>సభ్యుని</div>
                    <div>పేరు</div>
                  </TableHead>
                  <TableHead className="text-center text-red-600 font-bold text-sm sm:text-lg border-2 border-gray-400 w-20 sm:w-28 p-2">
                    <div>షేర్</div>
                    <div>అమౌంట్</div>
                    <div>(రూ)</div>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {members.map((member) => (
                  <TableRow
                    key={member.id}
                    className="hover:bg-gray-50 border-b-2 border-gray-400"
                  >
                    <TableCell className="text-center text-base sm:text-xl font-semibold text-gray-700 border-2 border-gray-400 p-2">
                      {member.id}
                    </TableCell>
                    <TableCell className="text-base sm:text-xl font-medium text-gray-800 border-2 border-gray-400 p-2 pl-3 break-words">
                      {member.name}
                    </TableCell>
                    <TableCell className="text-center text-base sm:text-xl font-bold text-red-600 border-2 border-gray-400 p-2">
                      {member.amount}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="bg-blue-600 py-3 px-4">
        <Link href="/">
          <h2 className="text-center text-xl md:text-2xl font-bold text-yellow-400 tracking-wider cursor-pointer hover:text-yellow-300 transition-colors">
            PESHI ARTISANS CHITTI
          </h2>
        </Link>
      </div>
    </div>
  );
}
