import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import type { Poem } from "../backend";

const CATEGORY_COLORS: Record<string, string> = {
  Love: "bg-accent/15 text-accent border-accent/30",
  Life: "bg-primary/15 text-primary border-primary/30",
  Nature: "bg-green-800/15 text-green-700 border-green-700/30",
  Spiritual: "bg-purple-800/15 text-purple-700 border-purple-700/30",
  default: "bg-muted text-muted-foreground border-border",
};

interface PoemCardProps {
  poem: Poem;
  index: number;
  onClick: (poem: Poem) => void;
}

export function PoemCard({ poem, index, onClick }: PoemCardProps) {
  const colorClass = CATEGORY_COLORS[poem.category] ?? CATEGORY_COLORS.default;
  const preview = poem.content.split("\n").slice(0, 3).join("\n");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.08 }}
      whileHover={{ y: -4 }}
      className="cursor-pointer group"
      onClick={() => onClick(poem)}
      data-ocid={`poem.item.${index + 1}`}
    >
      <div className="h-full rounded-lg border border-border bg-card shadow-parchment hover:shadow-parchment-lg transition-shadow duration-300 overflow-hidden">
        {/* Top decorative bar */}
        <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

        <div className="p-6">
          <div className="flex items-start justify-between gap-3 mb-3">
            <h3 className="font-display text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors leading-snug">
              {poem.title}
            </h3>
            <Badge
              variant="outline"
              className={`shrink-0 text-xs ${colorClass}`}
            >
              {poem.category}
            </Badge>
          </div>

          <p className="text-muted-foreground text-sm leading-relaxed font-sans whitespace-pre-line line-clamp-3 poem-text">
            {preview}
          </p>

          <div className="mt-4 flex items-center gap-2 text-primary text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            <span>Read poem</span>
            <span>→</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
