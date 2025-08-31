"use client";

import { useState } from "react";

export default function Navbar({
  onSelect,
}: {
  onSelect: (section: string) => void;
}) {
  const buttons = ["Recording", "Streaming", "Settings"];

  return (
    <nav className="flex justify-center gap-4 p-4 bg-gray-800 text-white">
      {buttons.map((btn) => (
        <button
          key={btn}
          className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700"
          onClick={() => onSelect(btn)}
        >
          {btn}
        </button>
      ))}
    </nav>
  );
}
