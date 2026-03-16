import { Feather, Heart } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const utmUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer className="border-t border-border bg-background py-10 mt-16">
      <div className="container mx-auto px-4 text-center">
        {/* Ornamental divider */}
        <div className="flex items-center justify-center gap-4 text-primary/50 mb-6">
          <div className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-primary/30" />
          <Feather className="h-4 w-4" />
          <div className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-primary/30" />
        </div>

        <p className="font-display text-lg text-muted-foreground italic mb-2">
          "Words are the music of the soul"
        </p>
        <p className="text-sm text-muted-foreground/60 font-sans">
          — Mudasir Sheikh
        </p>

        <div className="mt-6 text-xs text-muted-foreground/50 font-sans">
          © {year}. Built with{" "}
          <Heart className="inline h-3 w-3 text-accent fill-accent" /> using{" "}
          <a
            href={utmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-primary transition-colors"
          >
            caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
