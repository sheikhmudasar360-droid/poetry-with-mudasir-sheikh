import { BookOpen, Feather, Heart, Leaf } from "lucide-react";
import { motion } from "motion/react";

const THEMES = [
  {
    icon: Heart,
    label: "Love",
    desc: "Verses on longing, devotion, and the ache of connection",
  },
  {
    icon: BookOpen,
    label: "Life",
    desc: "Reflections on existence, time, and the human condition",
  },
  {
    icon: Leaf,
    label: "Nature",
    desc: "The beauty of the world mirrored in poetic language",
  },
  {
    icon: Feather,
    label: "Spiritual",
    desc: "Transcendence, faith, and the search for meaning",
  },
];

export function AboutPage() {
  return (
    <main className="container mx-auto px-4 py-16 max-w-4xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <div className="text-primary text-sm tracking-[0.25em] uppercase font-sans mb-3 opacity-80">
          The Poet
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
          Mudasir Sheikh
        </h1>
        <div className="ornamental-divider max-w-xs mx-auto">
          <span className="text-primary text-xl">❧</span>
        </div>
      </motion.div>

      {/* Portrait + Bio */}
      <div className="flex flex-col md:flex-row gap-12 items-start mb-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="shrink-0 mx-auto md:mx-0"
        >
          <div className="relative w-56 h-72 rounded-xl overflow-hidden border-2 border-primary/30 shadow-parchment-lg">
            <img
              src="/assets/generated/mudasir-sheikh-portrait.dim_400x500.jpg"
              alt="Mudasir Sheikh"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="space-y-4 text-muted-foreground font-sans leading-relaxed"
        >
          <p className="text-foreground text-lg font-display italic">
            "I do not write poetry. Poetry writes me."
          </p>
          <p>
            Mudasir Sheikh is a passionate poet and storyteller whose words
            carry the weight of lived experience and the lightness of wonder. He
            grew up surrounded by the rhythms of language — in the morning
            prayers, the folk songs, the whispered conversations of elders — and
            learned early that words could build worlds.
          </p>
          <p>
            His poetry explores the quiet moments between heartbeats: the pause
            before a goodbye, the shimmer of dew on morning grass, the invisible
            thread between two souls across a crowded room. He writes from the
            marrow of emotion, sculpting verse that lingers long after the last
            word is read.
          </p>
          <p>
            Through his collection, Mudasir invites readers on a journey through
            love and loss, belonging and exile, doubt and devotion — the full
            spectrum of what it means to be alive.
          </p>
        </motion.div>
      </div>

      {/* Themes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="font-display text-2xl font-bold text-foreground text-center mb-8">
          Themes & Voices
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {THEMES.map(({ icon: Icon, label, desc }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex items-start gap-4 p-5 rounded-lg border border-border bg-card shadow-parchment"
            >
              <div className="shrink-0 p-2.5 rounded-md bg-primary/10">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground mb-1">
                  {label}
                </h3>
                <p className="text-sm text-muted-foreground font-sans">
                  {desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Quote */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mt-16 text-center py-10 px-8 rounded-xl bg-muted/50 border border-border"
      >
        <div className="text-primary text-3xl mb-4 opacity-40">❝</div>
        <p className="font-display text-xl sm:text-2xl italic text-foreground leading-relaxed mb-4">
          In every silence, there is a verse.
          <br />
          In every verse, a universe.
        </p>
        <p className="text-muted-foreground text-sm font-sans">
          — Mudasir Sheikh
        </p>
      </motion.div>
    </main>
  );
}
