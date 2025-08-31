"use client";

import { useState } from "react";
import TopNav from "@/components/TopNav";
import BottomControls from "@/components/BottomControls";
import RecordingRibbon from "@/components/RecordingRibbon";
import ChatPanel from "@/components/ChatPanel";
// import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [chatPanelOpen, setChatPanelOpen] = useState(false);

  const closeMenus = () => setOpenMenu(null);
  const toggleMenu = (i: number) =>
    setOpenMenu((cur) => (cur === i ? null : i));

  const CenterIcon = () => (
    <svg
      viewBox="0 0 56 56"
      className="w-14 h-14 text-blue-300 pointer-events-none"
      aria-hidden="true"
    >
      <circle
        cx="28"
        cy="28"
        r="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="4 4"
      />
      <path
        d="M28 18v20M18 28h20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );

  const Menu = ({ i }: { i: number }) => (
    <div
      className={`absolute top-16 right-4 z-20 w-40 bg-white dark:bg-[#1c1e20] border rounded-xl shadow-lg py-1 ${
        openMenu === i ? "block" : "hidden"
      }`}
      role="menu"
      aria-label="Tile menu"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-gray-200"
        role="menuitem"
        onClick={() => {
          alert("Muted");
          closeMenus();
        }}
      >
        Mute
      </button>
      <button
        className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900 dark:text-red-400"
        role="menuitem"
        onClick={() => {
          alert("Removed");
          closeMenus();
        }}
      >
        Remove
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-[rgba(0,0,0,1))]">
      {openMenu !== null && (
        <button
          className="fixed inset-0 z-10 cursor-default"
          aria-label="Close menus"
          onClick={closeMenus}
        />
      )}
      <TopNav
        onAddUserClick={() => {
          console.log("page.tsx: onAddUserClick received");
          setChatPanelOpen(true);
        }}
      />
      <RecordingRibbon />
      <main className="max-w-6xl mx-auto p-6">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 gap-6">
          {/* Top-left */}
          <div className="bg-white dark:bg-[#1c1e20] rounded-2xl h-64 shadow-sm p-6 flex items-center justify-center relative">
            <button
              aria-haspopup="menu"
              aria-expanded={openMenu === 0}
              onClick={(e) => {
                e.stopPropagation();
                toggleMenu(0);
              }}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center hover:bg-blue-200 dark:hover:bg-blue-800"
              title="More actions"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-5 h-5 text-blue-600 dark:text-blue-300"
                fill="currentColor"
              >
                <circle cx="6.5" cy="12" r="1" />
                <circle cx="12" cy="12" r="1" />
                <circle cx="17.5" cy="12" r="1" />
              </svg>
            </button>
            <Menu i={0} />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center text-2xl font-semibold text-purple-700 dark:text-purple-300">
                MO
              </div>
            </div>

            <CenterIcon />

            <div className="absolute left-6 bottom-6">
              <span className="px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 text-sm">
                Melody Onyeocha
              </span>
            </div>
          </div>

          {/* Top-right */}
          <div className="bg-white dark:bg-[#1c1e20] rounded-2xl h-64 shadow-sm p-6 flex items-center justify-center relative">
            <button
              aria-haspopup="menu"
              aria-expanded={openMenu === 1}
              onClick={(e) => {
                e.stopPropagation();
                toggleMenu(1);
              }}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center hover:bg-blue-200 dark:hover:bg-blue-800"
              title="More actions"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-5 h-5 text-blue-600 dark:text-blue-300"
                fill="currentColor"
              >
                <circle cx="6.5" cy="12" r="1" />
                <circle cx="12" cy="12" r="1" />
                <circle cx="17.5" cy="12" r="1" />
              </svg>
            </button>
            <Menu i={1} />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-yellow-100 dark:bg-yellow-900 flex items-center justify-center text-2xl font-semibold text-yellow-700 dark:text-yellow-300">
                DS
              </div>
            </div>

            <CenterIcon />

            <div className="absolute left-6 bottom-6">
              <span className="px-3 py-1 rounded-full bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-300 text-sm">
                Darrell Steward
              </span>
            </div>
          </div>

          {/* Bottom-left */}
          <div className="bg-white dark:bg-[#1c1e20] rounded-2xl h-64 shadow-sm p-6 flex items-center justify-center relative">
            <button
              aria-haspopup="menu"
              aria-expanded={openMenu === 2}
              onClick={(e) => {
                e.stopPropagation();
                toggleMenu(2);
              }}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center hover:bg-blue-200 dark:hover:bg-blue-800"
              title="More actions"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-5 h-5 text-blue-600 dark:text-blue-300"
                fill="currentColor"
              >
                <circle cx="6.5" cy="12" r="1" />
                <circle cx="12" cy="12" r="1" />
                <circle cx="17.5" cy="12" r="1" />
              </svg>
            </button>
            <Menu i={2} />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center text-2xl font-semibold text-red-700 dark:text-red-300">
                BC
              </div>
            </div>

            <CenterIcon />

            <div className="absolute left-6 bottom-6">
              <span className="px-3 py-1 rounded-full bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 text-sm">
                Bessie Cooper
              </span>
            </div>
          </div>

          {/* Bottom-right */}
          <div className="bg-white dark:bg-[#1c1e20] rounded-2xl h-64 shadow-sm p-6 flex items-center justify-center relative">
            <button
              aria-haspopup="menu"
              aria-expanded={openMenu === 3}
              onClick={(e) => {
                e.stopPropagation();
                toggleMenu(3);
              }}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center hover:bg-blue-200 dark:hover:bg-blue-800"
              title="More actions"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-5 h-5 text-blue-600 dark:text-blue-300"
                fill="currentColor"
              >
                <circle cx="6.5" cy="12" r="1" />
                <circle cx="12" cy="12" r="1" />
                <circle cx="17.5" cy="12" r="1" />
              </svg>
            </button>
            <Menu i={3} />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center text-2xl font-semibold text-green-700 dark:text-green-300">
                EH
              </div>
            </div>

            <CenterIcon />

            <div className="absolute left-6 bottom-6">
              <span className="px-3 py-1 rounded-full bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-sm">
                Esther Howard
              </span>
            </div>
          </div>
        </div>
      </main>
      <BottomControls />
      <ChatPanel open={chatPanelOpen} onClose={() => setChatPanelOpen(false)} />
    </div>
  );
}
