import { FileText, AlertCircle } from "lucide-react";
import { useNotice } from "@/context/NoticeContext";
import { TabFooterLinks } from "@/components/TabFooterLinks";

interface WhyTabProps {
  onTabChange: (tab: "why" | "where" | "what") => void;
}

export function WhyTab({ onTabChange }: WhyTabProps) {
  const { selectedNotice, selectedCode } = useNotice();

  return (
    <div className="py-6 space-y-6">
      {selectedCode ? (
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
          <div className="flex items-start gap-3">
            <FileText className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
            <div>
              <h2 className="font-semibold text-blue-900 text-sm mb-1">
                Notice {selectedCode} — What it means
              </h2>
              {selectedNotice && (
                <p className="text-sm text-blue-800 mb-3">{selectedNotice.description}</p>
              )}
              <div className="bg-white border border-blue-100 rounded-lg p-4">
                <p className="text-sm text-slate-600 italic">
                  Detailed narrative explanation for {selectedCode} will appear here. This section
                  will explain in plain language why the IRS sent this notice, what triggered it,
                  and what it means for your tax situation.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">
          <AlertCircle className="w-8 h-8 text-slate-400 mx-auto mb-3" />
          <h2 className="font-semibold text-slate-700 mb-2">Select a notice code to get started</h2>
          <p className="text-sm text-slate-500">
            Use the search bar above to find your IRS notice code (e.g., CP2000, CP14). Once
            selected, you'll see a plain-English explanation of why you received it.
          </p>
        </div>
      )}

      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <h3 className="text-sm font-semibold text-slate-700 mb-2">Sample notice codes</h3>
        <div className="flex flex-wrap gap-2">
          {["CP2000", "CP14", "CP503", "CP504", "LT11", "Letter 1058", "Letter 2205-A", "Letter 2202"].map(
            (code) => (
              <span
                key={code}
                className="text-xs bg-slate-100 text-slate-600 rounded-full px-3 py-1 font-mono"
              >
                {code}
              </span>
            )
          )}
        </div>
        <p className="text-xs text-slate-400 mt-3">
          Placeholder: Narrative explanations for each code will be loaded here.
        </p>
      </div>

      <TabFooterLinks currentTab="why" onTabChange={onTabChange} />
    </div>
  );
}
