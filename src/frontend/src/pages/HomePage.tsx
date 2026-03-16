import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronDown, Search } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import type { Poem } from "../backend";
import { PoemCard } from "../components/PoemCard";
import { PoemDetail } from "../components/PoemDetail";
import { useAllPoems } from "../hooks/useQueries";

const CATEGORIES = ["All", "Love", "Life", "Nature", "Spiritual"];
const SKELETON_KEYS = ["sk-1", "sk-2", "sk-3", "sk-4", "sk-5", "sk-6"];

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPoem, setSelectedPoem] = useState<Poem | null>(null);
  const { data: poems = [], isLoading } = useAllPoems();

  const filtered = useMemo(() => {
    let result = poems;
    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }
    if (searchQuery.trim().length > 1) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.content.toLowerCase().includes(q),
      );
    }
    return result;
  }, [poems, selectedCategory, searchQuery]);

  return (
    <main>
      {/* Hero Section */}
      <section
        className="relative min-h-[85vh] flex flex-col items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url('/assets/generated/poetry-hero-bg.dim_1600x900.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-foreground/60" />

        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-primary text-sm tracking-[0.3em] uppercase font-sans mb-4 opacity-90"
          >
            ✦ A Collection of Verses ✦
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-tight mb-2"
          >
            Poetry
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-2xl sm:text-3xl font-light italic text-primary mb-6"
          >
            with Mudasir Sheikh
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-white/75 font-sans text-lg leading-relaxed mb-10 max-w-lg mx-auto"
          >
            Where silence becomes song, and heartbeats become verses etched in
            the ink of eternity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Button
              size="lg"
              data-ocid="hero.primary_button"
              onClick={() => {
                document
                  .getElementById("poems-section")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-full px-8 py-6 text-base font-medium gap-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-parchment-lg"
            >
              Explore Poems
              <ChevronDown className="h-4 w-4" />
            </Button>
          </motion.div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Poem Collection */}
      <section id="poems-section" className="container mx-auto px-4 py-16">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2">
            The Collection
          </h2>
          <p className="text-muted-foreground font-sans">
            Verses that breathe, words that endure
          </p>
        </motion.div>

        {/* Filters & Search */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <Tabs
            value={selectedCategory}
            onValueChange={setSelectedCategory}
            className="w-full sm:w-auto"
          >
            <TabsList className="flex-wrap h-auto gap-1 bg-muted/50 p-1">
              {CATEGORIES.map((cat) => (
                <TabsTrigger
                  key={cat}
                  value={cat}
                  data-ocid="poem.tab"
                  className="text-xs sm:text-sm"
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search poems..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-ocid="poem.search_input"
              className="pl-9 bg-card border-border"
            />
          </div>
        </div>

        {/* Loading state */}
        {isLoading && (
          <div
            data-ocid="poem.loading_state"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {SKELETON_KEYS.map((key) => (
              <div
                key={key}
                className="rounded-lg border border-border bg-card p-6 space-y-3"
              >
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-12 w-full" />
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && filtered.length === 0 && (
          <div
            data-ocid="poem.empty_state"
            className="text-center py-20 text-muted-foreground"
          >
            <div className="text-4xl mb-4 opacity-30">❧</div>
            <p className="font-display text-xl">No poems found</p>
            <p className="text-sm mt-1 font-sans">
              Try a different search or category
            </p>
          </div>
        )}

        {/* Poem grid */}
        {!isLoading && filtered.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((poem, i) => (
              <PoemCard
                key={String(poem.id)}
                poem={poem}
                index={i}
                onClick={setSelectedPoem}
              />
            ))}
          </div>
        )}
      </section>

      {/* About Section */}
      <section className="bg-muted/40 border-y border-border py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
            {/* Portrait */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="shrink-0"
            >
              <div className="relative w-48 h-60 rounded-lg overflow-hidden border-2 border-primary/30 shadow-parchment-lg">
                <img
                  src="/assets/generated/mudasir-sheikh-portrait.dim_400x500.jpg"
                  alt="Mudasir Sheikh"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
              </div>
            </motion.div>

            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <div className="text-primary text-sm tracking-widest uppercase font-sans mb-3 opacity-80">
                About the Poet
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Mudasir Sheikh
              </h2>
              <div className="space-y-3 text-muted-foreground font-sans leading-relaxed">
                <p>
                  Mudasir Sheikh is a passionate poet whose verses dwell at the
                  intersection of heart and horizon. Born with ink in his veins
                  and wonder in his eyes, he weaves words into emotions — each
                  poem a window into the depths of the human experience.
                </p>
                <p>
                  His poetry traverses the landscapes of love, the philosophies
                  of life, the serenity of nature, and the transcendence of
                  spirit. He believes that every soul carries a poem waiting to
                  be heard.
                </p>
                <p className="italic text-foreground/80 font-display text-lg mt-4">
                  “In every silence, there is a verse. In every verse, a
                  universe.”
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Poem Detail Modal */}
      <PoemDetail poem={selectedPoem} onClose={() => setSelectedPoem(null)} />
    </main>
  );
}
