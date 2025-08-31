"use client";

import React, { useEffect, useState } from "react";
import ChatPanel from "@/components/ChatPanel";
import ParticipantsPanel from "@/components/ParticipantsPanel";

export default function BottomControls() {
  const [muted, setMuted] = useState(false);
  const [chatPanelOpen, setChatPanelOpen] = useState(false);
  const [participantsPanelOpen, setParticipantsPanelOpen] = useState(false);

  const [videoOn, setVideoOn] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  // Close the more menu when clicking outside or pressing Escape
  useEffect(() => {
    function handleDocClick() {
      setMoreOpen(false);
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMoreOpen(false);
    }

    if (moreOpen) {
      document.addEventListener("click", handleDocClick);
      document.addEventListener("keydown", handleKey);
    }
    return () => {
      document.removeEventListener("click", handleDocClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [moreOpen]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    alert(next ? "Muted microphone" : "Unmuted microphone");
  };

  const toggleVideo = () => {
    if (!videoOn) {
      const go = confirm("Do you want to switch to video call?");
      if (go) {
        setVideoOn(true);
        alert("Switched to video call");
      } else {
        alert("Stayed on audio call");
      }
    } else {
      setVideoOn(false);
      alert("Video turned off");
    }
  };

  const documentAction = () => {
    alert("Open document / file options");
  };

  const endCall = () => {
    if (confirm("End call?")) {
      alert("Call ended");
    }
  };
  const leftPlaceholder = () => {};

  const openChat = () => {
    setChatPanelOpen((s) => !s);
  };

  const openInfo = () => {
    setParticipantsPanelOpen((s) => !s);
  };

  return (
    <>
      {/* Left-side placeholder */}
      <div className="fixed bottom-0 left-4 z-30">
        <button
          onClick={leftPlaceholder}
          className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full
                     bg-white dark:bg-[rgba(0,0,0,1)]
                     shadow flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800"
          title="Left placeholder"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-5 h-5 text-gray-700 dark:text-gray-100"
            aria-hidden
          >
            <path
              fillRule="evenodd"
              d="M2.625 6.75a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Zm4.875 0A.75.75 0 0 1 8.25 6h12a.75.75 0 0 1 0 1.5h-12a.75.75 0 0 1-.75-.75ZM2.625 12a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0ZM7.5 12a.75.75 0 0 1 .75-.75h12a.75.75 0 0 1 0 1.5h-12A.75.75 0 0 1 7.5 12Zm-4.875 5.25a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Zm4.875 0a.75.75 0 0 1 .75-.75h12a.75.75 0 0 1 0 1.5h-12a.75.75 0 0 1-.75-.75Z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>

      {/* Center controls (main group) */}
      <div className="fixed bottom-0 left-0 right-0 flex justify-center items-center z-30 pointer-events-auto">
        <div className="bg-transparent px-3 py-1 flex items-center gap-2 transform -translate-x-6 md:translate-x-0">
          {/* Speaker / Mute */}
          <button
            onClick={toggleMute}
            className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full
                       bg-white dark:bg-[rgba(0,0,0,1)]
                       shadow flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800"
            title={muted ? "Unmute" : "Mute"}
            aria-pressed={muted}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6 text-gray-700 dark:text-gray-100"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z"
              />
            </svg>
          </button>

          {/* Video */}
          <button
            onClick={toggleVideo}
            className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full
                       bg-white dark:bg-[rgba(0,0,0,1)]
                       shadow flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800"
            title={videoOn ? "Stop video" : "Switch to video"}
            aria-pressed={videoOn}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6 text-gray-700 dark:text-gray-100"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z"
              />
            </svg>
          </button>

          {/* Document */}
          <button
            onClick={documentAction}
            className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full
                       bg-white dark:bg-[rgba(0,0,0,1)]
                       shadow flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800"
            title="Document"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-6 h-6 text-gray-700 dark:text-gray-100"
              aria-hidden
            >
              <path
                fillRule="evenodd"
                d="M5.625 1.5H9a3.75 3.75 0 0 1 3.75 3.75v1.875c0 1.036.84 1.875 1.875 1.875H16.5a3.75 3.75 0 0 1 3.75 3.75v7.875c0 1.035-.84 1.875-1.875 1.875H5.625a1.875 1.875 0 0 1-1.875-1.875V3.375c0-1.036.84-1.875 1.875-1.875Zm5.845 17.03a.75.75 0 0 0 1.06 0l3-3a.75.75 0 1 0-1.06-1.06l-1.72 1.72V12a.75.75 0 0 0-1.5 0v4.19l-1.72-1.72a.75.75 0 0 0-1.06 1.06l3 3Z"
                clipRule="evenodd"
              />
              <path d="M14.25 5.25a5.23 5.23 0 0 0-1.279-3.434 9.768 9.768 0 0 1 6.963 6.963A5.23 5.23 0 0 0 16.5 7.5h-1.875a.375.375 0 0 1-.375-.375V5.25Z" />
            </svg>
          </button>

          {/* More (3-dot) */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setMoreOpen((s) => !s);
              }}
              className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full
                         bg-white dark:bg-[rgba(0,0,0,1)]
                         shadow flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800"
              title="More options"
              aria-expanded={moreOpen}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-6 h-6 text-gray-700 dark:text-gray-100"
                aria-hidden
              >
                <circle cx="6.5" cy="12" r="1" />
                <circle cx="12" cy="12" r="1" />
                <circle cx="17.5" cy="12" r="1" />
              </svg>
            </button>

            {moreOpen && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute -top-36 left-1/2 transform -translate-x-1/2
                           bg-white dark:bg-[rgba(0,0,0,1)] border border-gray-200 dark:border-gray-700
                           rounded-lg shadow-lg w-44 py-1 z-50"
                role="menu"
              >
                <button
                  className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-100"
                  onClick={() => {
                    alert("Share screen clicked");
                    setMoreOpen(false);
                  }}
                >
                  Share screen
                </button>
                <button
                  className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-100"
                  onClick={() => {
                    alert("Add participant clicked");
                    setMoreOpen(false);
                  }}
                >
                  Add participant
                </button>
                <button
                  className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-100"
                  onClick={() => {
                    alert("Open chat");
                    setMoreOpen(false);
                  }}
                >
                  Chat
                </button>
              </div>
            )}
          </div>

          {/* End call */}
          <button
            onClick={endCall}
            className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-red-600 flex items-center justify-center hover:bg-red-700"
            title="End call"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
              className="w-5 h-5 sm:w-6 sm:h-6 text-white"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Right-side placeholders: chat + info */}
      <div className="fixed bottom-0 right-4 z-30 flex items-center gap-2">
        <button
          onClick={openChat}
          className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full
                     bg-white dark:bg-[rgba(0,0,0,1)]
                     shadow flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800"
          title="Chat"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5 text-gray-700 dark:text-gray-100"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z"
            />
          </svg>
        </button>

        <button
          onClick={openInfo}
          className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full
                     bg-white dark:bg-[rgba(0,0,0,1)]
                     shadow flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800"
          title="Participants / Info"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5 text-gray-700 dark:text-gray-100"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z"
            />
          </svg>
        </button>
      </div>

      {/* Panels */}
      <ChatPanel
        open={chatPanelOpen}
        onClose={() => setChatPanelOpen(false)}
        onSwitchTab={(tab) => {
          if (tab === "participants") {
            setChatPanelOpen(false);
            setParticipantsPanelOpen(true);
          } else if (tab === "chat") {
            setChatPanelOpen(true);
            setParticipantsPanelOpen(false);
          }
        }}
      />

      <ParticipantsPanel
        open={participantsPanelOpen}
        onClose={() => setParticipantsPanelOpen(false)}
        onSwitchTab={(tab) => {
          if (tab === "chat") {
            setParticipantsPanelOpen(false);
            setChatPanelOpen(true);
          }
        }}
      />
    </>
  );
}
