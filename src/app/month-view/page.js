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

export default function MonthViewPage() {
  const [monthData, setMonthData] = useState([]);
  const [totals, setTotals] = useState({
    share: 0,
    loanTaken: 0,
    principal: 0,
    interest: 0,
    total: 0,
  });
  const [currentMonth, setCurrentMonth] = useState("జులై 2025");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const data = await fetchSheetData(SHEET_NAMES.MONTH_VIEW);

        const mappedData = data.map((row) => ({
          name: row.name || row["పేరు"] || "",
          share: row.share || row["షేర్ అమౌంట్"] || "",
          loanTaken: row.loanTaken || row["తీసుకున్న అప్పు"] || "",
          principal: row.principal || row["అసలు"] || "",
          interest: row.interest || row["వడ్డీ"] || "",
          cutMonths: row.cutMonths || row["కట్టిన నెలలు"] || "",
          totalMonths: row.totalMonths || row["మొత్తం నెలలు"] || "",
          remainingMonths: row.remainingMonths || row["మిగిలిన నెలలు"] || "",
          total: row.total || row["చెల్లించిన మొత్తం"] || 0,
        }));

        setMonthData(mappedData);

        // Calculate totals
        const totalShare = mappedData.reduce(
          (sum, row) => sum + (Number(row.share) || 0),
          0
        );
        const totalLoan = mappedData.reduce(
          (sum, row) => sum + (Number(row.loanTaken) || 0),
          0
        );
        const totalPrincipal = mappedData.reduce(
          (sum, row) => sum + (Number(row.principal) || 0),
          0
        );
        const totalInterest = mappedData.reduce(
          (sum, row) => sum + (Number(row.interest) || 0),
          0
        );
        const grandTotal = mappedData.reduce(
          (sum, row) => sum + (Number(row.total) || 0),
          0
        );

        setTotals({
          share: totalShare,
          loanTaken: totalLoan,
          principal: totalPrincipal,
          interest: totalInterest,
          total: grandTotal,
        });

        // Check for current month in metadata
        if (data[0]?.currentMonth || data[0]?.["ప్రస్తుత నెల"]) {
          setCurrentMonth(data[0].currentMonth || data[0]["ప్రస్తుత నెల"]);
        }
      } catch (err) {
        console.error("Failed to load month view:", err);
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
            "linear-gradient(135deg, #87CEEB 0%, #98D8C8 50%, #F0E68C 100%)",
        }}
      >
        {/* Plant decoration */}
        <div className="absolute left-4 bottom-0 opacity-90">
          <svg
            width="100"
            height="120"
            viewBox="0 0 100 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Pot */}
            <path d="M30 90 L70 90 L65 115 L35 115 Z" fill="#8B4513" />
            <ellipse cx="50" cy="90" rx="22" ry="6" fill="#A0522D" />
            {/* Stem */}
            <path
              d="M50 90 Q45 70 50 50"
              stroke="#228B22"
              strokeWidth="4"
              fill="none"
            />
            {/* Leaves */}
            <ellipse
              cx="35"
              cy="55"
              rx="15"
              ry="25"
              fill="#32CD32"
              transform="rotate(-30 35 55)"
            />
            <ellipse
              cx="65"
              cy="50"
              rx="12"
              ry="22"
              fill="#228B22"
              transform="rotate(30 65 50)"
            />
            <ellipse
              cx="45"
              cy="30"
              rx="10"
              ry="18"
              fill="#90EE90"
              transform="rotate(-15 45 30)"
            />
            <ellipse
              cx="60"
              cy="25"
              rx="8"
              ry="15"
              fill="#32CD32"
              transform="rotate(20 60 25)"
            />
          </svg>
        </div>

        {/* Title */}
        <div className="text-center ml-20">
          <h1
            className="text-4xl md:text-5xl font-bold italic"
            style={{
              color: "#8B0000",
              textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
            }}
          >
            Month
          </h1>
          <h1
            className="text-4xl md:text-5xl font-bold italic ml-8"
            style={{
              color: "#8B0000",
              textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
            }}
          >
            View
          </h1>
        </div>
      </div>

      {/* Month Title */}
      <div className="py-4 bg-white">
        <h2 className="text-center text-2xl font-bold text-red-600">
          {currentMonth}
        </h2>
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
        <div className="flex-1 px-1 sm:px-2 py-2 bg-white overflow-x-auto">
          <div className="min-w-[600px] max-w-4xl mx-auto">
            <Table className="border-2 border-black text-[10px] sm:text-xs w-full">
              <TableHeader>
                {/* First header row */}
                <TableRow className="bg-gradient-to-b from-yellow-200 to-yellow-100">
                  <TableHead
                    rowSpan={2}
                    className="text-center text-red-600 font-bold border-2 border-black w-20 sm:w-24 p-1"
                  >
                    పేరు
                  </TableHead>
                  <TableHead
                    rowSpan={2}
                    className="text-center text-red-600 font-bold border-2 border-black bg-orange-200 w-12 sm:w-16 p-1"
                  >
                    షేర్
                    <br />
                    అమౌంట్
                  </TableHead>
                  <TableHead
                    rowSpan={2}
                    className="text-center text-red-600 font-bold border-2 border-black bg-orange-200 w-14 sm:w-20 p-1"
                  >
                    తీసుకున్న
                    <br />
                    అప్పు
                    <br />
                    మొత్తం
                    <br />
                    (రూ)
                  </TableHead>
                  <TableHead
                    colSpan={2}
                    className="text-center text-red-600 font-bold border-2 border-black bg-orange-200 p-1"
                  >
                    సాదారణ అప్పు (రూ)
                  </TableHead>
                  <TableHead
                    colSpan={4}
                    className="text-center text-red-600 font-bold border-2 border-black p-1"
                  >
                    కిస్తీలు
                  </TableHead>
                  <TableHead
                    rowSpan={2}
                    className="text-center text-red-600 font-bold border-2 border-black w-12 sm:w-16 p-1"
                  >
                    చెల్లించిన
                    <br />
                    మొత్తం
                    <br />
                    రూ
                  </TableHead>
                </TableRow>
                {/* Second header row */}
                <TableRow className="bg-gradient-to-b from-yellow-200 to-yellow-100">
                  <TableHead className="text-center text-red-600 font-bold border-2 border-black bg-orange-200 w-10 sm:w-14 p-1">
                    అసలు
                  </TableHead>
                  <TableHead className="text-center text-red-600 font-bold border-2 border-black bg-orange-200 w-10 sm:w-12 p-1">
                    వడ్డీ
                  </TableHead>
                  <TableHead className="text-center text-red-600 font-bold border-2 border-black w-10 sm:w-12 p-1">
                    కట్టిన
                    <br />
                    నెలలు
                  </TableHead>
                  <TableHead className="text-center text-red-600 font-bold border-2 border-black w-10 sm:w-12 p-1">
                    మొత్తం
                    <br />
                    నెలలు
                  </TableHead>
                  <TableHead className="text-center text-red-600 font-bold border-2 border-black w-10 sm:w-12 p-1">
                    క్లు ఉ<br />
                    వలసిన
                    <br />
                    నెలలు
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {monthData.map((row, index) => (
                  <TableRow key={index} className="hover:bg-gray-50">
                    <TableCell className="font-medium text-gray-800 border-2 border-black p-1 pl-2">
                      {row.name}
                    </TableCell>
                    <TableCell className="text-center text-gray-800 border-2 border-black p-1">
                      {row.share}
                    </TableCell>
                    <TableCell className="text-center text-gray-800 border-2 border-black p-1">
                      {row.loanTaken}
                    </TableCell>
                    <TableCell className="text-center text-gray-800 border-2 border-black p-1">
                      {row.principal}
                    </TableCell>
                    <TableCell className="text-center text-gray-800 border-2 border-black p-1">
                      {row.interest}
                    </TableCell>
                    <TableCell className="text-center text-gray-800 border-2 border-black p-1">
                      {row.cutMonths}
                    </TableCell>
                    <TableCell className="text-center text-gray-800 border-2 border-black p-1">
                      {row.totalMonths}
                    </TableCell>
                    <TableCell className="text-center text-gray-800 border-2 border-black p-1">
                      {row.remainingMonths}
                    </TableCell>
                    <TableCell className="text-center font-bold text-gray-800 border-2 border-black p-1">
                      {row.total}
                    </TableCell>
                  </TableRow>
                ))}
                {/* Total Row */}
                <TableRow className="bg-yellow-300 font-bold">
                  <TableCell className="text-center text-red-600 font-bold border-2 border-black">
                    TOTAL
                  </TableCell>
                  <TableCell className="text-center text-gray-800 border-2 border-black">
                    {totals.share}
                  </TableCell>
                  <TableCell className="text-center text-gray-800 border-2 border-black">
                    {totals.loanTaken}
                  </TableCell>
                  <TableCell className="text-center text-gray-800 border-2 border-black">
                    {totals.principal}
                  </TableCell>
                  <TableCell className="text-center text-gray-800 border-2 border-black">
                    {totals.interest}
                  </TableCell>
                  <TableCell className="text-center border-2 border-black bg-green-300"></TableCell>
                  <TableCell className="text-center border-2 border-black bg-green-300"></TableCell>
                  <TableCell className="text-center border-2 border-black bg-green-300"></TableCell>
                  <TableCell className="text-center font-bold text-gray-800 border-2 border-black">
                    {totals.total}
                  </TableCell>
                </TableRow>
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
