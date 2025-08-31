"use client";
/* RecordingRibbon.tsx STUFF */
import React from "react";

function Avatar({ name, bg }: { name: string; bg?: string }) {
  return (
    <div
      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium text-white ${
        bg || "bg-indigo-500"
      }`}
      title={name}
    >
      {name[0]}
    </div>
  );
}

export default function RecordingRibbon() {
  return (
    // light: white-ish / border, dark: rgba(16,18,20,1)
    <div className="border-b bg-white dark:bg-[rgba(16,18,20,1)] dark:border-[rgba(255,255,255,0.04)]">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Left: Recording badge */}
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg border border-red-200 bg-red-50 text-red-700 text-sm dark:border-red-800 dark:bg-red-900/30 dark:text-red-300">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse inline-block" />
            Recording
          </span>

          <div className="text-sm text-gray-700 dark:text-gray-200">
            Navigating the path to success.
          </div>
        </div>

        {/* Right: compact avatar cluster */}
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            <Avatar name="Ada" bg="bg-pink-400" />
            <Avatar name="Chidi" bg="bg-green-400" />
            <Avatar name="Kemi" bg="bg-yellow-500" />
            <Avatar name="Tunde" bg="bg-orange-500" />
          </div>
        </div>
      </div>
    </div>
  );
}
