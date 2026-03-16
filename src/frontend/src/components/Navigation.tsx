import { Button } from "@/components/ui/button";
import { BookOpen, Feather, LogIn, LogOut, Shield } from "lucide-react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useIsAdmin } from "../hooks/useQueries";

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const isLoggedIn = loginStatus === "success" && !!identity;
  const { data: isAdmin } = useIsAdmin();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 font-display text-xl font-bold text-foreground hover:text-primary transition-colors"
          data-ocid="nav.link"
        >
          <Feather className="h-5 w-5 text-primary" />
          <span className="hidden sm:block">Poetry</span>
        </button>

        {/* Nav links */}
        <nav className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            data-ocid="nav.link"
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              currentPage === "home"
                ? "text-primary bg-primary/10"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            <span className="flex items-center gap-1.5">
              <BookOpen className="h-4 w-4" />
              Poems
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("about")}
            data-ocid="nav.link"
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              currentPage === "about"
                ? "text-primary bg-primary/10"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            About
          </button>

          {isAdmin && (
            <button
              type="button"
              onClick={() => onNavigate("admin")}
              data-ocid="nav.link"
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1.5 ${
                currentPage === "admin"
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <Shield className="h-4 w-4" />
              Admin
            </button>
          )}
        </nav>

        {/* Auth */}
        <div className="flex items-center gap-2">
          {isLoggedIn ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => clear()}
              data-ocid="auth.logout_button"
              className="gap-1.5"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={() => login()}
              data-ocid="auth.login_button"
              disabled={loginStatus === "logging-in"}
              className="gap-1.5"
            >
              <LogIn className="h-3.5 w-3.5" />
              Sign In
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
