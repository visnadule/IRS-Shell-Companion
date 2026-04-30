import { MapPin, AlertCircle } from "lucide-react";
import { useNotice } from "@/context/NoticeContext";
import { TabFooterLinks } from "@/components/TabFooterLinks";

interface WhereTabProps {
  onTabChange: (tab: "why" | "where" | "what") => void;
}

const PLACEHOLDER_STEPS = [
  { label: "IRS receives your return", done: true },
  { label: "Return selected for review", done: true },
  { label: "Notice issued to taxpayer", done: true },
  { label: "Response window open (30–90 days)", done: false, current: true },
  { label: "IRS reviews response or default action", done: false },
  { label: "Resolution / assessment finalized", done: false },
];

export function WhereTab({ onTabChange }: WhereTabProps) {
  const { selectedCode } = useNotice();

  return (
    <div className="py-6 space-y-6">
      {selectedCode ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
            <div className="flex-1">
              <h2 className="font-semibold text-amber-900 text-sm mb-3">
                IRS Process Timeline — {selectedCode}
              </h2>
              <div className="space-y-0">
                {PLACEHOLDER_STEPS.map((step, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold border-2 ${
                          step.done
                            ? "bg-green-500 border-green-500 text-white"
                            : step.current
                            ? "bg-amber-500 border-amber-500 text-white"
                            : "bg-white border-slate-300 text-slate-400"
                        }`}
                      >
                        {step.done ? "✓" : step.current ? "●" : i + 1}
                      </div>
                      {i < PLACEHOLDER_STEPS.length - 1 && (
                        <div
                          className={`w-0.5 h-8 mt-1 ${step.done ? "bg-green-300" : "bg-slate-200"}`}
                        />
                      )}
                    </div>
                    <div className="pb-4">
                      <p
                        className={`text-sm font-medium ${
                          step.current
                            ? "text-amber-800"
                            : step.done
                            ? "text-slate-600"
                            : "text-slate-400"
                        }`}
                      >
                        {step.label}
                      </p>
                      {step.current && (
                        <p className="text-xs text-amber-700 mt-0.5">
                          You are here — placeholder detail will go here
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">
          <AlertCircle className="w-8 h-8 text-slate-400 mx-auto mb-3" />
          <h2 className="font-semibold text-slate-700 mb-2">Select a notice to see your timeline</h2>
          <p className="text-sm text-slate-500">
            Each IRS notice corresponds to a specific stage in their collection or audit process.
            Search for your notice code above to see where you stand.
          </p>
        </div>
      )}

      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <h3 className="text-sm font-semibold text-slate-700 mb-1">About this timeline</h3>
        <p className="text-xs text-slate-500">
          Placeholder: A dynamic roadmap showing the IRS process stage for your specific notice
          code will be rendered here. Stages will vary based on notice type (collection, audit,
          underreporter, etc.).
        </p>
      </div>

      <TabFooterLinks currentTab="where" onTabChange={onTabChange} />
    </div>
  );
}
