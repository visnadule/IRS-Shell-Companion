import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { NoticeProvider } from "@/context/NoticeContext";
import { MainShell } from "@/pages/MainShell";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <NoticeProvider>
          <MainShell />
        </NoticeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
