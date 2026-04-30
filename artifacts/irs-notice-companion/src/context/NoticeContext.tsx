import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { NOTICE_CATALOG, NoticeEntry } from "@/data/noticeCatalog";

const STORAGE_KEY = "irs_selected_notice";

interface NoticeContextValue {
  selectedCode: string | null;
  selectedNotice: NoticeEntry | null;
  setSelectedCode: (code: string | null) => void;
  catalog: NoticeEntry[];
}

const NoticeContext = createContext<NoticeContextValue | null>(null);

export function NoticeProvider({ children }: { children: ReactNode }) {
  const [selectedCode, setSelectedCodeState] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) ?? null;
    } catch {
      return null;
    }
  });

  const selectedNotice = selectedCode
    ? (NOTICE_CATALOG.find((n) => n.code === selectedCode) ?? null)
    : null;

  function setSelectedCode(code: string | null) {
    setSelectedCodeState(code);
    try {
      if (code === null) {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, code);
      }
    } catch {
    }
  }

  return (
    <NoticeContext.Provider
      value={{ selectedCode, selectedNotice, setSelectedCode, catalog: NOTICE_CATALOG }}
    >
      {children}
    </NoticeContext.Provider>
  );
}

export function useNotice() {
  const ctx = useContext(NoticeContext);
  if (!ctx) throw new Error("useNotice must be used inside NoticeProvider");
  return ctx;
}
