"use client";

import { useState } from "react";
import { Headphones, MessageSquareText, Video } from "lucide-react";

const modes = [
  {
    description: "Show your pet and speak face to face when visual context is useful.",
    icon: Video,
    label: "Video",
  },
  {
    description: "Talk through the concern when a camera is unnecessary or bandwidth is limited.",
    icon: Headphones,
    label: "Audio",
  },
  {
    description: "Exchange written details during consultations offered in chat format.",
    icon: MessageSquareText,
    label: "Chat",
  },
] as const;

export function ConsultationModeSelector() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeMode = modes[activeIndex];

  return (
    <div>
      <div className="grid min-w-0 grid-cols-3 gap-1.5 sm:gap-2" role="tablist" aria-label="Consultation formats">
        {modes.map((mode, index) => {
          const Icon = mode.icon;
          const isActive = index === activeIndex;

          return (
            <button
              aria-selected={isActive}
              className={`flex min-h-11 min-w-0 items-center justify-center gap-1 rounded-xl px-1 text-[11px] font-bold transition duration-300 min-[375px]:gap-1.5 min-[375px]:px-2 min-[375px]:text-xs ${
                isActive
                  ? "bg-[#10231a] text-white shadow-md"
                  : "bg-[#f1f5f2] text-[#53635a] hover:bg-[#e3eee8] hover:text-[#0d6f4d]"
              }`}
              key={mode.label}
              onClick={() => setActiveIndex(index)}
              role="tab"
              type="button"
            >
              <Icon aria-hidden="true" className="h-3.5 w-3.5" />
              {mode.label}
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-3 min-h-10 text-xs leading-5 text-[#65736b]">
        {activeMode.description}
      </p>
    </div>
  );
}
