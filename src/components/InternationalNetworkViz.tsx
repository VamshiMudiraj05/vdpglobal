"use client";

import { useState } from "react";
import { GLOBAL_CORRIDORS } from "@/data/site-content";
import { Plane, ArrowRight } from "lucide-react";

export function InternationalNetworkViz() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const active = GLOBAL_CORRIDORS[selectedIndex];

  return (
    <div className="border border-white/15 bg-neutral-950 text-white">
      {/* Top Technical Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
          <span className="mono-kicker text-white/80">
            ORIGIN HUB: HYDERABAD (HYD) · TELANGANA, IN
          </span>
        </div>
        <span className="mono-kicker text-white/50">
          ROUTING SUBJECT TO DESTINATION RULES
        </span>
      </div>

      {/* Main Split: Stylized SVG Air Corridor Diagram + Corridor Selector */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Crisp Architectural World-Corridor Diagram */}
        <div className="lg:col-span-7 relative p-6 sm:p-10 border-b lg:border-b-0 lg:border-r border-white/15 flex flex-col justify-between min-h-[300px] sm:min-h-[360px] overflow-hidden">
          {/* Subtle technical grid background */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 flex items-center justify-between">
            <span className="mono-kicker text-white/55">AIR FORWARDING NETWORK</span>
            <span className="mono-kicker text-white/85 flex items-center gap-1.5">
              <Plane className="h-3.5 w-3.5" aria-hidden="true" />
              {active.code}
            </span>
          </div>

          {/* Minimal Swiss Route Arc SVG */}
          <div className="relative z-10 my-6">
            <svg
              viewBox="0 0 640 220"
              className="w-full h-auto"
              role="img"
              aria-label={`International air forwarding corridor from Hyderabad to ${active.region}`}
            >
              {/* Baseline */}
              <line x1="40" y1="170" x2="600" y2="170" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />

              {/* Corridor Arcs */}
              <path
                d="M 110 170 Q 320 25 540 170"
                fill="none"
                stroke={selectedIndex === 0 ? "#0ba954" : "rgba(255,255,255,0.22)"}
                strokeWidth={selectedIndex === 0 ? "2" : "1"}
                strokeDasharray={selectedIndex === 0 ? "none" : "4 4"}
              />
              <path
                d="M 110 170 Q 290 50 470 170"
                fill="none"
                stroke={selectedIndex === 1 ? "#0ba954" : "rgba(255,255,255,0.22)"}
                strokeWidth={selectedIndex === 1 ? "2" : "1"}
                strokeDasharray={selectedIndex === 1 ? "none" : "4 4"}
              />
              <path
                d="M 110 170 Q 210 85 310 170"
                fill="none"
                stroke={selectedIndex === 2 ? "#0ba954" : "rgba(255,255,255,0.22)"}
                strokeWidth={selectedIndex === 2 ? "2" : "1"}
                strokeDasharray={selectedIndex === 2 ? "none" : "4 4"}
              />
              <path
                d="M 110 170 Q 260 65 410 170"
                fill="none"
                stroke={selectedIndex === 3 ? "#0ba954" : "rgba(255,255,255,0.22)"}
                strokeWidth={selectedIndex === 3 ? "2" : "1"}
                strokeDasharray={selectedIndex === 3 ? "none" : "4 4"}
              />
              <path
                d="M 110 170 Q 245 95 380 170"
                fill="none"
                stroke={selectedIndex === 4 ? "#0ba954" : "rgba(255,255,255,0.22)"}
                strokeWidth={selectedIndex === 4 ? "2" : "1"}
                strokeDasharray={selectedIndex === 4 ? "none" : "4 4"}
              />
              <path
                d="M 110 170 Q 345 45 580 170"
                fill="none"
                stroke={selectedIndex === 5 ? "#0ba954" : "rgba(255,255,255,0.22)"}
                strokeWidth={selectedIndex === 5 ? "2" : "1"}
                strokeDasharray={selectedIndex === 5 ? "none" : "4 4"}
              />

              {/* Origin Node: HYD */}
              <circle cx="110" cy="170" r="6" fill="#ffffff" />
              <circle cx="110" cy="170" r="12" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
              <text x="110" y="198" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="monospace">
                HYD
              </text>

              {/* Destination Nodes */}
              {[
                { x: 540, label: "JFK", idx: 0 },
                { x: 470, label: "LHR", idx: 1 },
                { x: 310, label: "DXB", idx: 2 },
                { x: 410, label: "FRA", idx: 3 },
                { x: 380, label: "SIN", idx: 4 },
                { x: 580, label: "SYD", idx: 5 },
              ].map((node) => {
                const isSel = selectedIndex === node.idx;
                return (
                  <g key={node.label}>
                    <circle
                      cx={node.x}
                      cy="170"
                      r={isSel ? "5.5" : "3.5"}
                      fill={isSel ? "#0ba954" : "rgba(255,255,255,0.55)"}
                    />
                    <text
                      x={node.x}
                      y="198"
                      textAnchor="middle"
                      fill={isSel ? "#ffffff" : "rgba(255,255,255,0.5)"}
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 pt-2 border-t border-white/10">
            <div>
              <p className="mono-kicker text-white/50">Active Corridor</p>
              <p className="text-lg font-medium text-white mt-1">{active.route}</p>
            </div>
            <p className="text-xs text-white/60 max-w-xs">
              Documents, medicines, food/pickles, clothes &amp; electronics — dispatched with route-specific compliance checks.
            </p>
          </div>
        </div>

        {/* Right: Corridor Selector List */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 divide-y divide-white/12 sm:divide-x lg:divide-x-0">
          {GLOBAL_CORRIDORS.map((corridor, idx) => {
            const isActive = idx === selectedIndex;
            return (
              <button
                key={corridor.code}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`w-full text-left px-6 py-4 sm:px-7 sm:py-5 flex items-center justify-between transition-colors ${
                  isActive
                    ? "bg-white text-black"
                    : "bg-transparent text-white hover:bg-white/5"
                }`}
              >
                <div>
                  <span
                    className={`mono-kicker block ${
                      isActive ? "text-black/60" : "text-white/50"
                    }`}
                  >
                    {corridor.code}
                  </span>
                  <span className="text-base font-medium mt-0.5 block">
                    {corridor.region}
                  </span>
                </div>
                <ArrowRight
                  className={`h-4 w-4 transition-transform ${
                    isActive ? "text-black translate-x-0.5" : "text-white/40"
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
