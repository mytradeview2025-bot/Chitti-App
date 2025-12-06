"use client";

import { useState, useEffect } from "react";
import { RotateCw } from "lucide-react";

export default function RefreshButton() {
  const [lastRefresh, setLastRefresh] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    setLastRefresh(new Date());
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setLastRefresh(new Date());
    setTimeout(() => {
      window.location.reload();
    }, 300);
  };

  const getTimeAgo = () => {
    if (!lastRefresh) return "";

    const seconds = Math.floor((new Date() - lastRefresh) / 1000);

    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  const [timeAgo, setTimeAgo] = useState("");

  useEffect(() => {
    const updateTimeAgo = () => {
      setTimeAgo(getTimeAgo());
    };

    updateTimeAgo();
    const interval = setInterval(updateTimeAgo, 1000);

    return () => clearInterval(interval);
  }, [lastRefresh]);

  return (
    <div className="flex items-center gap-2">
      {timeAgo && (
        <span className="text-xs text-slate-600 dark:text-slate-400">
          {timeAgo}
        </span>
      )}
      <button
        onClick={handleRefresh}
        disabled={isRefreshing}
        className="p-1.5 rounded-lg bg-gray-100 dark:bg-slate-700/50 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors disabled:opacity-50"
        title="Refresh"
      >
        <RotateCw
          className={`w-4 h-4 text-slate-700 dark:text-slate-300 ${
            isRefreshing ? "animate-spin" : ""
          }`}
        />
      </button>
    </div>
  );
}
