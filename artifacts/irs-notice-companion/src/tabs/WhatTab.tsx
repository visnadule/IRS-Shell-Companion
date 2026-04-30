import { CheckSquare, AlertCircle, Clock, Phone, FileSearch } from "lucide-react";
import { useNotice } from "@/context/NoticeContext";
import { TabFooterLinks } from "@/components/TabFooterLinks";

interface WhatTabProps {
  onTabChange: (tab: "why" | "where" | "what") => void;
}

const PLACEHOLDER_ACTIONS = [
  {
    icon: Clock,
    label: "Check your response deadline",
    detail: "Most IRS notices require a response within 30–60 days. Find the date on your notice.",
    color: "text-red-600",
    bg: "bg-red-50 border-red-200",
  },
  {
    icon: FileSearch,
    label: "Gather your supporting documents",
    detail:
      "Collect W-2s, 1099s, and any prior-year return information mentioned in the notice.",
    color: "text-blue-600",
    bg: "bg-blue-50 border-blue-200",
  },
  {
    icon: CheckSquare,
    label: "Verify the IRS numbers are correct",
    detail:
      "Compare the amounts on the notice to your own records and your filed return.",
    color: "text-green-600",
    bg: "bg-green-50 border-green-200",
  },
  {
    icon: Phone,
    label: "Decide: respond by mail or by phone",
    detail: "Many notices can be resolved with a written response or by calling the number on the notice.",
    color: "text-purple-600",
    bg: "bg-purple-50 border-purple-200",
  },
];

export function WhatTab({ onTabChange }: WhatTabProps) {
  const { selectedCode } = useNotice();

  return (
    <div className="py-6 space-y-6">
      {selectedCode ? (
        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-4">
            <CheckSquare className="w-5 h-5 text-slate-700" />
            <h2 className="font-semibold text-slate-800 text-sm">
              Recommended action steps for {selectedCode}
            </h2>
          </div>
          {PLACEHOLDER_ACTIONS.map((action, i) => {
            const Icon = action.icon;
            return (
              <div
                key={i}
                className={`flex items-start gap-3 rounded-lg border p-4 ${action.bg}`}
              >
                <Icon className={`w-5 h-5 ${action.color} shrink-0 mt-0.5`} />
                <div>
                  <p className="text-sm font-semibold text-slate-800">{action.label}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{action.detail}</p>
                </div>
              </div>
            );
          })}
          <div className="rounded-lg border border-slate-200 bg-white p-4 mt-2">
            <p className="text-xs text-slate-500 italic">
              Placeholder: Notice-specific action steps and response scripts for {selectedCode}{" "}
              will replace these generic steps when the full content layer is added.
            </p>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">
          <AlertCircle className="w-8 h-8 text-slate-400 mx-auto mb-3" />
          <h2 className="font-semibold text-slate-700 mb-2">
            Select a notice to see recommended steps
          </h2>
          <p className="text-sm text-slate-500">
            Action steps and response templates are tailored to each notice type. Search for your
            notice code above to see what you should do next.
          </p>
        </div>
      )}

      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
        <p className="text-xs text-amber-800 font-medium leading-relaxed">
          This tool provides general educational information only and is not tax, legal, or
          financial advice. Consult a qualified tax professional before taking action on an IRS
          notice.
        </p>
      </div>

      <TabFooterLinks currentTab="what" onTabChange={onTabChange} />
    </div>
  );
}
