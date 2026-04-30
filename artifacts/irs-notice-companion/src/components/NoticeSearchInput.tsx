import { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";
import { useNotice } from "@/context/NoticeContext";

export function NoticeSearchInput() {
  const { catalog, setSelectedCode, selectedCode } = useNotice();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const filtered = query.trim()
    ? catalog.filter(
        (n) =>
          n.code.toLowerCase().includes(query.toLowerCase()) ||
          n.description.toLowerCase().includes(query.toLowerCase())
      )
    : catalog;

  function handleSelect(code: string) {
    setSelectedCode(code);
    setQuery("");
    setOpen(false);
  }

  function handleClear() {
    setSelectedCode(null);
    setQuery("");
  }

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full max-w-sm">
      <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2 shadow-sm focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition-all">
        <Search className="w-4 h-4 text-slate-400 shrink-0" />
        <input
          type="text"
          placeholder="Search notice code (e.g. CP2000)"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          className="flex-1 text-sm bg-transparent outline-none text-slate-800 placeholder:text-slate-400"
        />
        {(selectedCode || query) && (
          <button
            onClick={handleClear}
            className="text-slate-400 hover:text-slate-600 transition-colors"
            aria-label="Clear selection"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {open && filtered.length > 0 && (
        <div className="absolute top-full mt-1 left-0 right-0 z-50 bg-white border border-slate-200 rounded-lg shadow-lg overflow-hidden max-h-64 overflow-y-auto">
          {filtered.map((notice) => (
            <button
              key={notice.code}
              onClick={() => handleSelect(notice.code)}
              className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0"
            >
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-blue-700">{notice.label}</span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5 leading-snug">{notice.description}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
