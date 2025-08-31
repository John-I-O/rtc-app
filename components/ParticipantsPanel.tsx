"use client";

import React, { useEffect, useState } from "react";

export interface ParticipantsPanelProps {
  open: boolean;
  onClose: () => void;
  onSwitchTab: (tab: "chat" | "participants") => void;
}

export default function ParticipantsPanel({
  open,
  onClose,
  onSwitchTab,
}: ParticipantsPanelProps) {
  const [participants, setParticipants] = useState<
    {
      id: string;
      name: string;
      role?: string;
      muted?: boolean;
      joined?: string;
    }[]
  >([
    {
      id: "1",
      name: "Melody Onyeocha",
      role: "Host",
      muted: false,
      joined: "4m",
    },
    {
      id: "2",
      name: "Darrell Steward",
      role: "Presenter",
      muted: true,
      joined: "2m",
    },
    {
      id: "3",
      name: "Bessie Cooper",
      role: "Attendee",
      muted: false,
      joined: "60s",
    },
    {
      id: "4",
      name: "Esther Howard",
      role: "Attendee",
      muted: false,
      joined: "10s",
    },
  ]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && open) onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const toggleMute = (id: string) => {
    setParticipants((prev) =>
      prev.map((p) => (p.id === id ? { ...p, muted: !p.muted } : p))
    );
  };

  const removeParticipant = (id: string) => {
    if (!confirm("Remove participant?")) return;
    setParticipants((prev) => prev.filter((p) => p.id !== id));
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
        aria-label="Participants panel"
        className={`fixed inset-y-0 right-0 z-50 w-full sm:w-[380px] max-w-full transform transition-transform duration-200 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Panel: white in light mode, specific dark color in dark mode */}
        <div className="h-full flex flex-col bg-white dark:bg-[rgba(16,18,20,1)] shadow-lg">
          {/* header with tabs */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-[rgba(255,255,255,0.06)]">
            <div className="flex items-center gap-3">
              <div className="flex bg-gray-100 dark:bg-[rgba(30,32,35,1)] rounded-full p-1 text-sm">
                <button
                  onClick={() => onSwitchTab("chat")}
                  className="px-3 py-1 rounded-full hover:bg-gray-200 dark:hover:bg-[rgba(50,52,55,1)] text-gray-700 dark:text-gray-200"
                  aria-pressed={false}
                >
                  Chat
                </button>
                <button
                  onClick={() => onSwitchTab("participants")}
                  className="px-3 py-1 rounded-full bg-white dark:bg-[rgba(50,52,55,1)] font-semibold text-gray-900 dark:text-white"
                  aria-pressed={true}
                >
                  Participants
                </button>
              </div>

              <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                Participants
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                • {participants.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onClose()}
                aria-label="Close panel"
                className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-[rgba(255,255,255,0.02)] text-gray-700 dark:text-gray-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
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

          {/* list */}
          <div className="flex-1 overflow-auto px-4 py-3 space-y-3">
            {participants.map((p) => (
              <div key={p.id} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-[rgba(30,32,35,1)] flex items-center justify-center text-sm font-medium text-gray-700 dark:text-gray-200">
                  {p.name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="truncate">
                      <div className="text-sm font-semibold truncate text-gray-900 dark:text-gray-100">
                        {p.name}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                        {p.role}
                      </div>
                    </div>

                    <div className="text-xs text-gray-400 dark:text-gray-400">
                      {p.joined}
                    </div>
                  </div>

                  <div className="mt-2 flex items-center gap-2">
                    <button
                      onClick={() => toggleMute(p.id)}
                      className={`text-xs px-2 py-1 rounded-full border ${
                        p.muted
                          ? "bg-gray-100 dark:bg-[rgba(30,32,35,1)] text-gray-700 dark:text-gray-200"
                          : "bg-white dark:bg-[rgba(16,18,20,1)] text-gray-700 dark:text-gray-200"
                      }`}
                    >
                      {p.muted ? "Unmute" : "Mute"}
                    </button>

                    <button
                      onClick={() => removeParticipant(p.id)}
                      className="text-xs px-2 py-1 rounded-full border hover:bg-red-50 dark:hover:bg-red-900/30 text-red-600"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {participants.length === 0 && (
              <div className="text-center text-sm text-gray-500 dark:text-gray-400 py-6">
                No participants
              </div>
            )}
          </div>

          {/* footer actions */}
          <div className="px-4 py-3 border-t border-gray-200 dark:border-[rgba(255,255,255,0.06)]">
            <div className="flex items-center gap-2">
              <button
                onClick={() => alert("Invite flow (stub)")}
                className="flex-1 rounded-full border px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-[rgba(255,255,255,0.02)] text-gray-700 dark:text-gray-200"
              >
                Add user to the call
              </button>
              <button
                onClick={() => {
                  const anyUnmuted = participants.some((p) => !p.muted);
                  setParticipants((prev) =>
                    prev.map((p) => ({ ...p, muted: anyUnmuted }))
                  );
                }}
                className="rounded-full bg-gray-100 dark:bg-[rgba(30,32,35,1)] px-3 py-2 text-sm text-gray-700 dark:text-gray-200"
              >
                {participants.some((p) => !p.muted) ? "Mute all" : "Unmute all"}
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
