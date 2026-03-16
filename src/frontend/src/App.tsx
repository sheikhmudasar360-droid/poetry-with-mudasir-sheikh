import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { Footer } from "./components/Footer";
import { Navigation } from "./components/Navigation";
import { useIsAdmin } from "./hooks/useQueries";
import { AboutPage } from "./pages/AboutPage";
import { AdminPage } from "./pages/AdminPage";
import { HomePage } from "./pages/HomePage";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 1000 * 60 * 5, retry: 1 },
  },
});

function AppContent() {
  const [currentPage, setCurrentPage] = useState("home");
  const { data: isAdmin } = useIsAdmin();

  const navigate = (page: string) => {
    if (page === "admin" && !isAdmin) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation currentPage={currentPage} onNavigate={navigate} />
      <div className="flex-1">
        {currentPage === "home" && <HomePage />}
        {currentPage === "about" && <AboutPage />}
        {currentPage === "admin" && isAdmin && <AdminPage />}
        {currentPage === "admin" && !isAdmin && (
          <div className="container mx-auto px-4 py-20 text-center">
            <p className="font-display text-xl text-muted-foreground">
              Access denied. Admin privileges required.
            </p>
          </div>
        )}
      </div>
      <Footer />
      <Toaster richColors position="bottom-right" />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
