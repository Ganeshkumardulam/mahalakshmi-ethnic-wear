"use client";

import React from "react";
import { ticker } from "@/config/showcase";

/** Maroon strip with gold section names scrolling — sits under the hero like the reference. */
export function GoldTicker() {
  const row = [...ticker, ...ticker];
  return (
    <div className="relative overflow-hidden border-y border-[#D9B26F]/30 bg-[#4A1028] py-3" aria-hidden="true">
      <div className="animate-ticker flex w-max items-center whitespace-nowrap">
        {[...row, ...row].map((t, i) => (
          <span key={i} className="inline-flex items-center gap-3 px-5 text-[12px]">
            <span className="text-[#D9B26F]">◆</span>
            <span className="font-semibold tracking-[0.18em] text-[#F3DFB8]">{t.title}</span>
            <span className="text-[#F8F3EC]/75">{t.note}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
