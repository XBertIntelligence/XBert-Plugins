import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { CopyButton } from "./CopyButton";

export interface AskPromptProps {
  /** The example prompt, verbatim, WITHOUT surrounding quotes — the component renders them. */
  text: string;
  /** Stagger index for the whileInView cascade. */
  index?: number;
  className?: string;
}

/**
 * Claude Desktop's documented prompt link (support.claude.com/en/articles/14729294,
 * "Open Claude Desktop with a link", 30 Jun 2026): it opens a new chat with the
 * prompt filled in for the person to review and send — it never sends on its own.
 * macOS, Windows and Linux only; there is no documented web (https) form, and
 * ChatGPT documents none, so this is the one prompt deep link we can offer.
 */
const claudeDesktopPromptUrl = (text: string) =>
  `claude://claude.ai/new?q=${encodeURIComponent(text)}`;

/**
 * An "Ask it" example prompt — chat-style monospace bubble with a copy
 * affordance and an "Open in Claude Desktop" link. The copy button copies the
 * raw prompt (no quote marks).
 *
 *   <AskPrompt text="Who owes us the most right now, across every client?" index={i} />
 */
export function AskPrompt({ text, index = 0, className = "" }: AskPromptProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.35, delay: 0.05 * index, ease: "easeOut" }}
      className={`group flex items-center justify-between gap-3 rounded-xl border border-black/10 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.03] px-4 py-3 ${className}`}
    >
      <span className="font-mono text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed">
        <span aria-hidden className="select-none mr-2 text-xbert-indigo dark:text-xbert-cyan">
          ›
        </span>
        &ldquo;{text}&rdquo;
      </span>
      <span className="flex flex-shrink-0 items-center gap-2 opacity-100 md:opacity-70 md:group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
        <a
          href={claudeDesktopPromptUrl(text)}
          title="Open this prompt in Claude Desktop, ready to review and send"
          className="hidden sm:inline-flex items-center gap-1 rounded-md border border-black/10 bg-black/[0.05] hover:bg-black/[0.10] dark:border-white/10 dark:bg-white/10 dark:hover:bg-white/20 px-3 py-1.5 text-xs font-medium tracking-wide transition"
        >
          Claude Desktop
          <ArrowUpRight size={12} aria-hidden />
          <span className="sr-only"> — open this prompt in Claude Desktop</span>
        </a>
        <CopyButton text={text} />
      </span>
    </motion.div>
  );
}
