"use client";

import React from "react";
import { Plus } from "lucide-react";

interface TopNavProps {
  onAddUserClick?: () => void;
  onSwitchTab?: (tab: "chat" | "participants") => void;
}

export default function TopNav({ onAddUserClick, onSwitchTab }: TopNavProps) {
  const handleAddUserClick = () => {
    console.log("TopNav: add user clicked");
    onAddUserClick?.();
    onSwitchTab?.("chat");
  };

  return (
    <header className="bg-white dark:bg-[rgba(0,0,0,1)]">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-2 sm:px-4 py-2 sm:py-3">
        {/* Left: window chrome */}
        <div className="flex items-center gap-1 sm:gap-2">
          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-400 shadow-sm" />
          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-400 shadow-sm" />
          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-400 shadow-sm" />
        </div>

        {/* Center: app name box */}
        <div className="flex-1 flex justify-center px-2">
          <div className="w-40 sm:w-64 h-7 sm:h-8 bg-gray-100 dark:bg-gray-800 rounded-md flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-200 truncate">
            Appname
          </div>
        </div>

        {/* Right: add user + avatar */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={handleAddUserClick}
            className="flex items-center gap-1 sm:gap-2 px-2 py-1 sm:px-3 rounded-md 
                       bg-blue-50 dark:bg-blue-900/30 
                       border border-blue-100 dark:border-blue-800 
                       text-blue-700 dark:text-blue-300 
                       text-xs sm:text-sm"
            aria-label="Add user to call"
            title="Add user to the call"
          >
            <Plus size={14} />
            <span className="hidden sm:inline">Add user to call</span>
          </button>

          {/* small avatar */}
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-pink-400 dark:bg-pink-600 flex items-center justify-center text-white text-xs sm:text-sm font-semibold">
            M
          </div>
        </div>
      </div>
    </header>
  );
}
