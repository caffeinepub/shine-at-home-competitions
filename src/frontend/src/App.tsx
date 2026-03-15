import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { motion } from "motion/react";

export default function App() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-background px-4 py-10 gap-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-2xl"
      >
        <img
          src="/assets/uploads/file_00000000eb8471fa9566aad990562c60-1.png"
          alt="Competition poster"
          className="w-full h-auto rounded-2xl shadow-2xl object-contain"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <a
          href="https://form.jotform.com/260731647697065"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button
            data-ocid="participate.primary_button"
            size="lg"
            className="font-display text-xl px-10 py-7 rounded-full shadow-lg bg-primary hover:bg-accent text-primary-foreground transition-all duration-200 hover:scale-105 active:scale-95 gap-2"
          >
            Participate Now
            <ExternalLink className="w-5 h-5" />
          </Button>
        </a>
      </motion.div>

      <footer className="mt-auto pt-8 text-sm text-muted-foreground">
        © {new Date().getFullYear()}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-foreground transition-colors"
        >
          caffeine.ai
        </a>
      </footer>
    </main>
  );
}
