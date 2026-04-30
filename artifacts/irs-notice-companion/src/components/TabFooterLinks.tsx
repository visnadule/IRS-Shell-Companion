interface TabFooterLinksProps {
  currentTab: "why" | "where" | "what";
  onTabChange: (tab: "why" | "where" | "what") => void;
}

const TAB_LABELS: Record<string, string> = {
  why: "See why this happened",
  where: "See where I am in the process",
  what: "See what to do next",
};

export function TabFooterLinks({ currentTab, onTabChange }: TabFooterLinksProps) {
  const others = (["why", "where", "what"] as const).filter((t) => t !== currentTab);

  return (
    <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap gap-3 justify-center">
      {others.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className="text-sm text-blue-600 hover:text-blue-800 hover:underline transition-colors font-medium"
        >
          {TAB_LABELS[tab]}
        </button>
      ))}
    </div>
  );
}
