import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Poem } from "../backend";

const CATEGORY_COLORS: Record<string, string> = {
  Love: "bg-accent/15 text-accent border-accent/30",
  Life: "bg-primary/15 text-primary border-primary/30",
  Nature: "bg-green-800/15 text-green-700 border-green-700/30",
  Spiritual: "bg-purple-800/15 text-purple-700 border-purple-700/30",
  default: "bg-muted text-muted-foreground border-border",
};

interface PoemDetailProps {
  poem: Poem | null;
  onClose: () => void;
}

export function PoemDetail({ poem, onClose }: PoemDetailProps) {
  const colorClass = poem
    ? (CATEGORY_COLORS[poem.category] ?? CATEGORY_COLORS.default)
    : "";

  return (
    <AnimatePresence>
      {poem && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            data-ocid="poem.detail.modal"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="relative w-full max-w-2xl max-h-[90vh] pointer-events-auto bg-card border border-border rounded-xl shadow-parchment-lg overflow-hidden flex flex-col">
              {/* Header decorative */}
              <div className="h-1 w-full bg-gradient-to-r from-transparent via-primary to-transparent" />

              <div className="flex items-start justify-between p-6 pb-4">
                <div className="space-y-2">
                  <Badge variant="outline" className={`text-xs ${colorClass}`}>
                    {poem.category}
                  </Badge>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-card-foreground">
                    {poem.title}
                  </h2>
                  <p className="text-sm text-muted-foreground font-sans">
                    by Mudasir Sheikh
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  data-ocid="poem.detail.close_button"
                  className="shrink-0 mt-1"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {/* Divider */}
              <div className="mx-6 mb-4 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

              {/* Poem content */}
              <div className="overflow-y-auto px-6 pb-8">
                <div className="poem-ornament" />
                <p className="font-display text-base sm:text-lg text-card-foreground whitespace-pre-line poem-text text-center leading-loose">
                  {poem.content}
                </p>

                {/* Closing ornament */}
                <div className="mt-8 text-center text-primary text-xl opacity-50">
                  ⁂
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
