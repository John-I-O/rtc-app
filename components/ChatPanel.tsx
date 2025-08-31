"use client";

import React, { useEffect, useRef, useState } from "react";

export interface ChatPanelProps {
  open: boolean;
  onClose: () => void;
  onSwitchTab?: (tab: "chat" | "participants") => void;
}

export default function ChatPanel({
  open,
  onClose,
  onSwitchTab,
}: ChatPanelProps) {
  const [messages, setMessages] = useState<
    { id: string; author: string; text: string; time: string }[]
  >([
    {
      id: "1",
      author: "Melody Onyeocha",
      text: "No wonder they say...",
      time: "4m",
    },
    {
      id: "2",
      author: "Darrell Steward",
      text: "This is really coming together.",
      time: "2m",
    },
    {
      id: "3",
      author: "Bessie Cooper",
      text: "Could you make sure to involve the Head of R&D?",
      time: "60s",
    },
  ]);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement | null>(null);

  // close on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && open) onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // scroll to bottom
  useEffect(() => {
    if (open && listRef.current) {
      requestAnimationFrame(() => {
        listRef.current!.scrollTop = listRef.current!.scrollHeight;
      });
    }
  }, [messages, open]);

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim()) return;
    const next = {
      id: String(Date.now()),
      author: "You",
      text: input.trim(),
      time: "Now",
    };
    setMessages((s) => [...s, next]);
    setInput("");
  };

  return (
    <>
      {/* backdrop */}
      <div
        aria-hidden={!open}
        onClick={onClose}
        className={`fixed inset-0 bg-black/30 transition-opacity duration-200 ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Chat panel"
        className={`fixed inset-y-0 right-0 z-50 w-full sm:w-[380px] max-w-full transform transition-transform duration-200 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Use white in light mode, the exact dark color in dark mode */}
        <div className="h-full flex flex-col bg-white dark:bg-[rgba(16,18,20,1)] shadow-lg">
          {/* header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-[rgba(255,255,255,0.06)]">
            <div className="flex items-center gap-3">
              <div className="flex bg-gray-100 dark:bg-[rgba(30,32,35,1)] rounded-full p-1 text-sm">
                <button
                  onClick={() => onSwitchTab?.("chat")}
                  className="px-3 py-1 rounded-full bg-white dark:bg-[rgba(50,52,55,1)] font-semibold text-gray-900 dark:text-gray-100"
                  aria-pressed={true}
                >
                  Chat
                </button>
                <button
                  onClick={() => onSwitchTab?.("participants")}
                  className="px-3 py-1 rounded-full text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-[rgba(50,52,55,1)]"
                  aria-pressed={false}
                >
                  Participants
                </button>
              </div>

              <div className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                Chat
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                • 3 unread
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onClose()}
                aria-label="Close panel"
                className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-[rgba(255,255,255,0.02)]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 text-gray-700 dark:text-gray-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* messages list */}
          <div
            ref={listRef}
            className="flex-1 overflow-auto px-4 py-3 space-y-4"
          >
            {messages.map((m) => (
              <div key={m.id} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-gray-200 dark:bg-[rgba(30,32,35,1)] flex items-center justify-center text-sm font-medium text-gray-700 dark:text-gray-200">
                  {m.author
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                      {m.author}
                    </div>
                    <div className="text-xs text-gray-400 dark:text-gray-500">
                      {m.time}
                    </div>
                  </div>
                  <div className="mt-1 text-sm text-gray-700 dark:text-gray-300">
                    {m.text}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* input */}
          <form
            onSubmit={handleSend}
            className="px-3 py-3 border-t border-gray-200 dark:border-[rgba(255,255,255,0.06)]"
          >
            <div className="flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Write a message"
                aria-label="Write a message"
                className="flex-1 rounded-full px-4 py-2 text-sm outline-none bg-white dark:bg-[rgba(30,32,35,1)] border border-gray-300 dark:border-[rgba(70,70,70,1)] text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-300"
              />
              <button
                type="submit"
                className="ml-1 inline-flex items-center justify-center rounded-full bg-blue-600 hover:bg-blue-700 px-3 py-2 text-white text-sm"
                aria-label="Send message"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 -rotate-45"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 10l9-7 9 7-9 7-9-7z"
                  />
                </svg>
              </button>
            </div>
          </form>
        </div>
      </aside>
    </>
  );
}
