import { useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { WhyTab } from "@/tabs/WhyTab";
import { WhereTab } from "@/tabs/WhereTab";
import { WhatTab } from "@/tabs/WhatTab";

type TabId = "why" | "where" | "what";

const TABS: { id: TabId; label: string }[] = [
  { id: "why", label: "Why did I get this?" },
  { id: "where", label: "Where am I in the IRS process?" },
  { id: "what", label: "What should I do?" },
];

export function MainShell() {
  const [activeTab, setActiveTab] = useState<TabId>("why");

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <AppHeader />

      <div className="flex-1 max-w-4xl mx-auto w-full px-4 pb-10">
        <div className="mt-4 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex border-b border-slate-200 overflow-x-auto">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-max px-5 py-3.5 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                  activeTab === tab.id
                    ? "border-blue-600 text-blue-700 bg-blue-50"
                    : "border-transparent text-slate-600 hover:text-slate-800 hover:bg-slate-50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="px-5 pb-2">
            {activeTab === "why" && <WhyTab onTabChange={setActiveTab} />}
            {activeTab === "where" && <WhereTab onTabChange={setActiveTab} />}
            {activeTab === "what" && <WhatTab onTabChange={setActiveTab} />}
          </div>
        </div>
      </div>
    </div>
  );
}
