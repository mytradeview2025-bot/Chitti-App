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

export default function LoanDetailsPage() {
  const [loanData, setLoanData] = useState({
    members: [],
    loanAmount: [],
    principal: [],
    interest: [],
    totalMonths: [],
    paidMonths: [],
    remainingMonths: [],
  });
  const [totals, setTotals] = useState({
    loanAmount: 0,
    principal: 0,
    interest: 0,
    totalCollection: 0,
  });
  const [currentMonth, setCurrentMonth] = useState("జులై 2025");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const data = await fetchSheetData(SHEET_NAMES.LOAN_DETAILS);

        if (data.length > 0) {
          // Extract data from rows - each row is a member
          const members = [];
          const loanAmount = [];
          const principal = [];
          const interest = [];
          const totalMonths = [];
          const paidMonths = [];
          const remainingMonths = [];

          data.forEach((row) => {
            members.push(row.name || row["పేరు"] || "");
            loanAmount.push(row.loanAmount || row["తీసుకున్న అప్పు"] || 0);
            principal.push(row.principal || row["అసలు"] || "");
            interest.push(row.interest || row["వడ్డీ"] || "");
            totalMonths.push(row.totalMonths || row["మొత్తం నెలలు"] || 10);
            paidMonths.push(row.paidMonths || row["కట్టిన నెలలు"] || "");
            remainingMonths.push(
              row.remainingMonths || row["మిగిలిన నెలలు"] || ""
            );
          });

          setLoanData({
            members,
            loanAmount,
            principal,
            interest,
            totalMonths,
            paidMonths,
            remainingMonths,
          });

          // Calculate totals
          const totalLoan = loanAmount.reduce(
            (sum, val) => sum + (Number(val) || 0),
            0
          );
          const totalPrincipal = principal.reduce(
            (sum, val) => sum + (Number(val) || 0),
            0
          );
          const totalInterest = interest.reduce(
            (sum, val) => sum + (Number(val) || 0),
            0
          );

          setTotals({
            loanAmount: totalLoan,
            principal: totalPrincipal,
            interest: totalInterest,
            totalCollection: totalPrincipal + totalInterest,
          });

          // Check for month and note in first row metadata
          if (data[0].currentMonth || data[0]["ప్రస్తుత నెల"]) {
            setCurrentMonth(data[0].currentMonth || data[0]["ప్రస్తుత నెల"]);
          }
          if (data[0].note || data[0]["గమనిక"]) {
            setNote(data[0].note || data[0]["గమనిక"]);
          }
        }
      } catch (err) {
        console.error("Failed to load loan details:", err);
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
            "linear-gradient(135deg, #65a30d 0%, #84cc16 50%, #a3e635 100%)",
        }}
      >
        {/* Money/Rupee Icon */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2">
          <svg
            width="80"
            height="100"
            viewBox="0 0 80 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Hand holding money */}
            <path
              d="M20 70 Q10 60 15 45 Q20 30 35 35 L50 40 Q60 42 55 55 Q50 70 35 75 Z"
              fill="#1d4ed8"
              stroke="#1e40af"
              strokeWidth="2"
            />
            {/* Rupee symbol */}
            <circle
              cx="45"
              cy="25"
              r="18"
              fill="#22c55e"
              stroke="#15803d"
              strokeWidth="2"
            />
            <text
              x="45"
              y="32"
              textAnchor="middle"
              fill="white"
              fontSize="20"
              fontWeight="bold"
            >
              ₹
            </text>
          </svg>
        </div>

        {/* Title */}
        <div className="relative z-10 ml-20 text-right pr-4">
          <h1
            className="text-3xl md:text-4xl font-bold"
            style={{
              color: "#dc2626",
              textShadow: "1px 1px 2px rgba(0,0,0,0.2)",
            }}
          >
            లోన్ తీసుకున్న
          </h1>
          <h1
            className="text-3xl md:text-4xl font-bold"
            style={{
              color: "#eab308",
              textShadow: "1px 1px 2px rgba(0,0,0,0.2)",
            }}
          >
            వారి వివరాలు
          </h1>
        </div>
      </div>

      {/* Month Title */}
      <div className="py-3 bg-white border-b">
        <h2 className="text-center text-xl font-bold text-green-600">
          నెల : {currentMonth}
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
        <div className="flex-1 px-1 sm:px-2 py-4 bg-white overflow-x-auto">
          <div className="min-w-[500px] max-w-4xl mx-auto">
            <Table className="border-2 border-black text-[10px] sm:text-xs w-full">
              <TableHeader>
                <TableRow className="bg-gradient-to-b from-yellow-200 to-yellow-100">
                  <TableHead className="text-center text-gray-700 font-bold border-2 border-black text-[10px] sm:text-xs p-1">
                    పేరు --&gt;
                  </TableHead>
                  {loanData.members.map((member, idx) => (
                    <TableHead
                      key={idx}
                      className="text-center text-gray-800 font-bold border-2 border-black text-[10px] sm:text-xs p-1"
                    >
                      {member}
                    </TableHead>
                  ))}
                  <TableHead className="text-center text-gray-800 font-bold border-2 border-black text-[10px] sm:text-xs p-1">
                    మొత్తం
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {/* Loan Amount Row */}
                <TableRow className="bg-yellow-50">
                  <TableCell className="text-red-600 font-bold border-2 border-black text-[10px] sm:text-xs p-1">
                    తీసుకున్న అప్పు
                    <br />
                    మొత్తం (రూ)
                  </TableCell>
                  {loanData.loanAmount.map((amount, idx) => (
                    <TableCell
                      key={idx}
                      className="text-center text-gray-800 border-2 border-black text-[10px] sm:text-xs p-1"
                    >
                      {amount}
                    </TableCell>
                  ))}
                  <TableCell className="text-center text-gray-800 font-bold border-2 border-black text-[10px] sm:text-xs p-1">
                    {totals.loanAmount}
                  </TableCell>
                </TableRow>

                {/* Principal Row */}
                <TableRow>
                  <TableCell
                    className="text-gray-700 font-medium border-2 border-black text-[10px] sm:text-xs p-1"
                    rowSpan={1}
                  >
                    <span className="text-red-600">కడుతున్న</span>
                    <br />
                    <span className="text-red-600">సాదారణ</span>
                    <br />
                    <span className="text-red-600">అప్పు (రూ)</span>
                    <span className="text-green-700 ml-1">అసలు</span>
                  </TableCell>
                  {loanData.principal.map((amount, idx) => (
                    <TableCell
                      key={idx}
                      className="text-center text-gray-800 border-2 border-black text-[10px] sm:text-xs p-1"
                    >
                      {amount}
                    </TableCell>
                  ))}
                  <TableCell className="text-center text-gray-800 font-bold border-2 border-black text-[10px] sm:text-xs p-1">
                    {totals.principal}
                  </TableCell>
                </TableRow>

                {/* Interest Row */}
                <TableRow>
                  <TableCell className="text-green-700 font-medium border-2 border-black text-[10px] sm:text-xs p-1 pl-4 sm:pl-12">
                    వడ్డీ
                  </TableCell>
                  {loanData.interest.map((amount, idx) => (
                    <TableCell
                      key={idx}
                      className="text-center text-gray-800 border-2 border-black text-[10px] sm:text-xs p-1"
                    >
                      {amount}
                    </TableCell>
                  ))}
                  <TableCell className="text-center text-gray-800 font-bold border-2 border-black text-[10px] sm:text-xs p-1">
                    {totals.interest}
                  </TableCell>
                </TableRow>

                {/* Total Months Row */}
                <TableRow className="bg-yellow-50">
                  <TableCell className="text-red-600 font-bold border-2 border-black text-[10px] sm:text-xs p-1">
                    మొత్తం నెలలు
                  </TableCell>
                  {loanData.totalMonths.map((months, idx) => (
                    <TableCell
                      key={idx}
                      className="text-center text-gray-800 border-2 border-black text-[10px] sm:text-xs p-1"
                    >
                      {months}
                    </TableCell>
                  ))}
                  <TableCell className="text-center text-gray-800 border-2 border-black text-[10px] sm:text-xs p-1">
                    10
                  </TableCell>
                </TableRow>

                {/* Paid Months Row */}
                <TableRow>
                  <TableCell className="text-red-600 font-bold border-2 border-black text-[10px] sm:text-xs p-1">
                    కట్టిన నెలలు
                  </TableCell>
                  {loanData.paidMonths.map((months, idx) => (
                    <TableCell
                      key={idx}
                      className="text-center text-gray-800 border-2 border-black text-[10px] sm:text-xs p-1"
                    >
                      {months}
                    </TableCell>
                  ))}
                  <TableCell className="text-center text-gray-800 border-2 border-black text-[10px] sm:text-xs p-1"></TableCell>
                </TableRow>

                {/* Remaining Months Row */}
                <TableRow className="bg-yellow-50">
                  <TableCell className="text-red-600 font-bold border-2 border-black text-[10px] sm:text-xs p-1">
                    కట్ట వలసిన
                    <br />
                    నెలలు
                  </TableCell>
                  {loanData.remainingMonths.map((months, idx) => (
                    <TableCell
                      key={idx}
                      className="text-center text-gray-800 border-2 border-black text-[10px] sm:text-xs p-1"
                    >
                      {months}
                    </TableCell>
                  ))}
                  <TableCell className="text-center text-gray-800 border-2 border-black text-[10px] sm:text-xs p-1"></TableCell>
                </TableRow>

                {/* Total Collection Row */}
                <TableRow>
                  <TableCell
                    colSpan={8}
                    className="text-red-600 font-bold border-2 border-black text-[10px] sm:text-xs p-1"
                  >
                    మొత్తం వసూల్ ఐన రూపాయలు
                  </TableCell>
                  <TableCell className="text-center text-gray-800 font-bold border-2 border-black text-[10px] sm:text-xs bg-yellow-100 p-1">
                    {totals.totalCollection}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>

            {/* Note */}
            {note && (
              <div className="mt-4 px-2">
                <p className="text-red-600 text-sm font-medium">{note}</p>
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
