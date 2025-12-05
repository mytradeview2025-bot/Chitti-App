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

export default function TotalAbstractPage() {
  const [abstractData, setAbstractData] = useState([]);
  const [currentMonth, setCurrentMonth] = useState("July-2025");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const data = await fetchSheetData(SHEET_NAMES.ABSTRACT);
        setAbstractData(
          data.map((row) => ({
            label: row.label || row["వివరాలు"] || "",
            value: row.value || row["రూపాయలు"] || "",
            highlight:
              row.highlight === "true" ||
              row.highlight === true ||
              row["హైలైట్"] === "true",
          }))
        );

        // Get metadata from first row if available
        if (data[0]?.currentMonth || data[0]?.["ప్రస్తుత నెల"]) {
          setCurrentMonth(data[0].currentMonth || data[0]["ప్రస్తుత నెల"]);
        }
        if (data[0]?.note || data[0]?.["గమనిక"]) {
          setNote(data[0].note || data[0]["గమనిక"]);
        }
      } catch (err) {
        console.error("Failed to load abstract:", err);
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
            className="gap-2 text-green-600 hover:text-green-800 hover:bg-green-50"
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
            "linear-gradient(135deg, #84cc16 0%, #a3e635 50%, #bef264 100%)",
        }}
      >
        {/* Title */}
        <div className="relative z-10">
          <h1
            className="text-3xl md:text-4xl font-bold tracking-wider text-center"
            style={{
              color: "#713f12",
              textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
              fontStyle: "italic",
            }}
          >
            MAIN ABSTRACT
          </h1>
        </div>
      </div>

      {/* Sub Header */}
      <div className="py-4 px-4 bg-white border-b-2 border-gray-300">
        <h2 className="text-center text-xl font-bold text-red-600">
          ప్రస్తుత స్థితి
        </h2>
        <h3 className="text-center text-lg font-semibold text-red-600">
          (Abstract as on {currentMonth}
        </h3>
        <h3 className="text-center text-lg font-semibold text-red-600">
          after collection)
        </h3>
      </div>

      {/* Loading/Error States */}
      {loading && (
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-green-600" />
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

      {/* Table Section */}
      {!loading && !error && (
        <div className="flex-1 px-2 sm:px-4 py-4 bg-white overflow-x-auto">
          <div className="max-w-lg mx-auto min-w-[300px]">
            <Table className="border-2 border-gray-400 w-full">
              <TableHeader>
                <TableRow className="bg-gradient-to-b from-green-200 to-green-100">
                  <TableHead className="text-center text-red-600 font-bold text-sm sm:text-lg border-2 border-gray-400 p-2">
                    వివరాలు
                  </TableHead>
                  <TableHead className="text-center text-red-600 font-bold text-sm sm:text-lg border-2 border-gray-400 w-20 sm:w-28 p-2">
                    రూపాయలు
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {abstractData.map((row, index) => (
                  <TableRow
                    key={index}
                    className={
                      row.highlight ? "bg-yellow-100" : "hover:bg-gray-50"
                    }
                  >
                    <TableCell
                      className={`text-sm sm:text-lg border-2 border-gray-400 pl-2 sm:pl-4 p-2 break-words ${
                        row.highlight
                          ? "font-bold text-red-600"
                          : "text-yellow-700"
                      }`}
                    >
                      {row.label}
                    </TableCell>
                    <TableCell
                      className={`text-center text-base sm:text-xl border-2 border-gray-400 p-2 ${
                        row.highlight
                          ? "font-bold text-red-600"
                          : "font-bold text-gray-800"
                      }`}
                    >
                      {row.value}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {/* Note Section */}
            {note && (
              <div className="mt-6 px-2 py-3 bg-yellow-50 rounded-lg">
                <p className="text-red-600 text-sm font-medium leading-relaxed whitespace-pre-line">
                  {note}
                </p>
              </div>
            )}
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
