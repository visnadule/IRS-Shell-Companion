import { Shield, X } from "lucide-react";
import { NoticeSearchInput } from "@/components/NoticeSearchInput";
import { useNotice } from "@/context/NoticeContext";

export function AppHeader() {
  const { selectedCode, setSelectedCode } = useNotice();

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-3 flex flex-col gap-2">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-md bg-blue-600">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-900 leading-tight">
                Aria Tax Services
              </h1>
              <p className="text-xs text-slate-500 leading-tight">
                Educational information only. Not tax advice.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <NoticeSearchInput />
            {selectedCode && (
              <div className="flex items-center gap-1.5 bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold rounded-full px-3 py-1 shrink-0">
                <span>{selectedCode}</span>
                <button
                  onClick={() => setSelectedCode(null)}
                  className="hover:text-blue-900 transition-colors"
                  aria-label="Clear selected notice"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
