"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Send,
  X,
  Bot,
  Database,
  MessageCircle,
  FileText,
  ChevronDown,
  ArrowLeft,
  Maximize2,
  Minimize2,
  RotateCcw,
} from "lucide-react";
import { personalInfo } from "@/data/projects";

interface Source {
  n: number;
  source: string;
  title: string;
  score: number;
}

interface Msg {
  role: "user" | "assistant";
  text: string;
  sources?: Source[];
}

interface KBFile {
  source: string;
  title: string;
  words: number;
  text: string;
}

interface Pipeline {
  chunking: string;
  retrieval: string;
  topK: number;
  model: string;
}

const SUGGESTIONS = [
  "What's his RAG experience?",
  "Tell me about his production AI work",
  "Why should we hire Luis?",
  "What did he build at Inside Advisory?",
];

const GREETING: Msg = {
  role: "assistant",
  text: `Hi! I'm Luis's AI assistant, a mini-RAG grounded in this portfolio. Ask me anything; my answers cite their sources. (Yes, he built me into his own site 🙂)`,
};

/* Render answer text with [n] / [1, 3] citations as clickable chips */
function CitedText({
  text,
  sources,
  onView,
}: {
  text: string;
  sources?: Source[];
  onView: (source: string) => void;
}) {
  const parts = text.split(/(\[\d+(?:\s*,\s*\d+)*\])/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[(\d+(?:\s*,\s*\d+)*)\]$/);
        if (!m) return <Fragment key={i}>{part}</Fragment>;
        return (
          <Fragment key={i}>
            {m[1].split(/\s*,\s*/).map((numStr, j) => {
              const src = sources?.find((s) => s.n === Number(numStr));
              return (
                <button
                  type="button"
                  key={j}
                  title={src ? `${src.source}: ${src.title}` : undefined}
                  aria-label={src ? `Open source ${numStr}: ${src.title}` : `Source ${numStr}`}
                  onClick={() => src && onView(src.source)}
                  className="relative after:absolute after:-inset-2.5 after:content-[''] inline-flex items-center justify-center min-w-4 h-4 px-1 mx-0.5 rounded bg-[#2456F0]/10 dark:bg-[#7C97FF]/15 border border-[#2456F0]/30 dark:border-[#7C97FF]/40 text-[#2456F0] dark:text-[#7C97FF] text-[9px] font-bold align-super cursor-pointer hover:bg-[#2456F0]/20 transition-colors"
                >
                  {numStr}
                </button>
              );
            })}
          </Fragment>
        );
      })}
    </>
  );
}

/* Collapsible per-answer source list with score bars; rows open the KB */
function SourceList({
  sources,
  onView,
}: {
  sources: Source[];
  onView: (source: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-2 pt-2 border-t border-black/10 dark:border-white/10">
      <button
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1 text-[10px] font-medium text-[#9CA3AF] dark:text-[#7A8194] hover:text-[#374151] dark:text-[#C3C8D4] dark:hover:text-[#C3C8D4] transition-colors cursor-pointer"
      >
        <ChevronDown
          className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`}
        />
        {sources.length} source{sources.length > 1 ? "s" : ""} retrieved
      </button>
      {open && (
        <div className="mt-1.5 space-y-1">
          {sources.map((s) => (
            <button
              key={s.n}
              onClick={() => onView(s.source)}
              className="w-full flex items-center gap-2 text-[10px] rounded px-1 py-0.5 hover:bg-black/[0.03] dark:hover:bg-white/[0.05] transition-colors cursor-pointer text-left"
              title="View source content"
            >
              <span className="shrink-0 w-4 h-4 rounded bg-[#2456F0]/10 dark:bg-[#7C97FF]/15 border border-[#2456F0]/30 dark:border-[#7C97FF]/40 text-[#2456F0] dark:text-[#7C97FF] font-bold flex items-center justify-center text-[9px]">
                {s.n}
              </span>
              <span className="text-[#6B7280] dark:text-[#9AA1B2] font-mono truncate">
                {s.source}
              </span>
              <span className="ml-auto shrink-0 flex items-center gap-1.5">
                <span className="w-12 h-1 rounded-full bg-black/10 dark:bg-white/15 overflow-hidden">
                  <span
                    className="block h-full rounded-full bg-[#2456F0]/70"
                    style={{ width: `${Math.round(s.score * 100)}%` }}
                  />
                </span>
                <span className="text-[#9CA3AF] dark:text-[#7A8194] w-7 text-right">
                  {Math.round(s.score * 100)}%
                </span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AskAI() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"chat" | "kb">("chat");
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [kb, setKb] = useState<{ files: KBFile[]; pipeline: Pipeline } | null>(
    null
  );
  const [expandedSrc, setExpandedSrc] = useState<string | null>(null);
  const [teaser, setTeaser] = useState(false);
  const [big, setBig] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Greeting teaser: show once per session after a short delay, auto-hide
  useEffect(() => {
    let hide: ReturnType<typeof setTimeout>;
    try {
      if (sessionStorage.getItem("askai-teaser")) return;
    } catch {}
    const show = setTimeout(() => {
      setTeaser(true);
      hide = setTimeout(() => setTeaser(false), 14000);
    }, 3000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  const dismissTeaser = () => {
    setTeaser(false);
    try {
      sessionStorage.setItem("askai-teaser", "1");
    } catch {}
  };

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [msgs, busy]);

  // Keep the chat for this browser tab, so it survives a visit to another page
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("askai-chat");
      if (saved) setMsgs(JSON.parse(saved));
    } catch {}
  }, []);
  useEffect(() => {
    try {
      if (msgs.length > 1) sessionStorage.setItem("askai-chat", JSON.stringify(msgs));
      else sessionStorage.removeItem("askai-chat");
    } catch {}
  }, [msgs]);

  // On (re)open, jump straight to the latest message — not the top
  useEffect(() => {
    if (open && view === "chat") {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
    }
  }, [open, view]);

  useEffect(() => {
    if (open && view === "chat") inputRef.current?.focus();
    if (open && !kb) {
      fetch("/api/ask")
        .then((r) => r.json())
        .then((d) => d?.files && setKb(d))
        .catch(() => {});
    }
  }, [open, view, kb]);

  // When a citation opens the KB, scroll its file into view
  useEffect(() => {
    if (view === "kb" && expandedSrc) {
      document
        .getElementById(`kb-${expandedSrc}`)
        ?.scrollIntoView({ block: "start", behavior: "smooth" });
    }
  }, [view, expandedSrc, kb]);

  const viewSource = (source: string) => {
    setExpandedSrc(source);
    setView("kb");
  };

  const send = async (question?: string) => {
    const text = (question ?? input).trim();
    if (!text || busy) return;
    setInput("");
    setView("chat");
    const history = [...msgs, { role: "user" as const, text }];
    setMsgs(history);
    setBusy(true);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          // Greeting is UI sugar; strip sources from history
          messages: history.slice(1).map(({ role, text }) => ({ role, text })),
        }),
      });
      const data = await res.json();
      setMsgs((m) => [
        ...m,
        {
          role: "assistant",
          text: res.ok
            ? data.text
            : (data.error ?? "Something went wrong. Try again?"),
          sources: res.ok ? data.sources : undefined,
        },
      ]);
    } catch {
      setMsgs((m) => [
        ...m,
        {
          role: "assistant",
          text: `Network hiccup. Try again, or email ${personalInfo.email}.`,
        },
      ]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      {/* Greeting teaser — appears once per session, links to the chat */}
      <AnimatePresence>
        {teaser && !open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-[4.75rem] sm:bottom-[5.25rem] right-6 z-50 flex items-start gap-2 max-w-[240px] px-3.5 py-2.5 rounded-xl rounded-br-sm border border-[#E5E4E0] dark:border-[#252A36] bg-white dark:bg-[#161A24] shadow-lg"
          >
            <button
              onClick={() => {
                dismissTeaser();
                setOpen(true);
              }}
              className="text-left text-[12.5px] leading-snug text-[#1A1D23] dark:text-[#F2F3F7] cursor-pointer"
            >
              Hi there, I&apos;m Luis&apos;s{" "}
              <span className="text-[#2456F0] dark:text-[#7C97FF] font-semibold">
                AI assistant
              </span>
              ! 👋 Ask me anything about him.
            </button>
            <button
              onClick={dismissTeaser}
              aria-label="Dismiss"
              className="shrink-0 p-0.5 rounded text-[#9CA3AF] dark:text-[#7A8194] hover:text-[#1A1D23] dark:hover:text-[#F2F3F7] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating launcher */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        onClick={() => {
          dismissTeaser();
          setOpen((o) => !o);
        }}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 p-3.5 sm:px-4 sm:py-3 rounded-full sm:rounded-2xl bg-[#2456F0] text-white text-sm font-semibold shadow-lg hover:bg-[#1d47cc] transition-colors cursor-pointer"
        aria-label="Ask AI about Luis"
      >
        <Sparkles className="w-5 h-5 sm:w-4 sm:h-4" />
        <span className="hidden sm:inline">Ask AI about Luis</span>
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className={`fixed bottom-24 inset-x-3 sm:inset-x-auto sm:right-6 z-50 ${big ? "sm:w-[min(92vw,46rem)] h-[min(80vh,54rem,calc(100dvh-7rem))]" : "sm:w-[24rem] h-[min(70vh,32rem,calc(100dvh-7rem))]"} transition-[width,height] duration-200 flex flex-col rounded-2xl border border-[#E5E4E0] dark:border-[#252A36] bg-white dark:bg-[#161A24] shadow-2xl overflow-hidden`}
          >
            {/* Header */}
            <div className="flex items-center gap-1 sm:gap-3 px-3 sm:px-4 py-2 sm:py-3 border-b border-[#E5E4E0] dark:border-[#252A36] bg-[#FAFAF8] dark:bg-[#10131B]">
              <div className="hidden min-[360px]:flex w-8 h-8 shrink-0 rounded-lg bg-[#2456F0] items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm font-semibold text-[#1A1D23] dark:text-[#F2F3F7]">
                  Luis&apos;s AI Assistant
                </p>
                <p className="truncate text-[10px] text-[#9CA3AF] dark:text-[#7A8194]">
                  mini-RAG · cited answers · Gemini
                </p>
              </div>
              {msgs.length > 1 && (
                <button
                  onClick={() => { setMsgs([GREETING]); setView("chat"); }}
                  className="shrink-0 p-2.5 [@media(min-width:640px)_and_(pointer:fine)]:p-1.5 rounded-lg text-[#9CA3AF] dark:text-[#7A8194] hover:text-[#1A1D23] dark:hover:text-[#F2F3F7] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="New chat"
                  title="New chat"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => setBig(!big)}
                className="hidden sm:block shrink-0 p-2.5 [@media(min-width:640px)_and_(pointer:fine)]:p-1.5 rounded-lg text-[#9CA3AF] dark:text-[#7A8194] hover:text-[#1A1D23] dark:hover:text-[#F2F3F7] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                aria-label={big ? "Make chat smaller" : "Make chat larger"}
                title={big ? "Smaller" : "Larger"}
              >
                {big ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setView(view === "chat" ? "kb" : "chat")}
                className={`shrink-0 p-2.5 [@media(min-width:640px)_and_(pointer:fine)]:p-1.5 rounded-lg transition-colors cursor-pointer ${
                  view === "kb"
                    ? "text-[#2456F0] dark:text-[#7C97FF] bg-[#2456F0]/10 dark:bg-[#7C97FF]/15"
                    : "text-[#9CA3AF] dark:text-[#7A8194] hover:text-[#1A1D23] dark:text-[#F2F3F7] dark:hover:text-[#F2F3F7] hover:bg-black/5 dark:hover:bg-white/10"
                }`}
                aria-label="Toggle knowledge base"
                title="Knowledge base"
              >
                {view === "kb" ? (
                  <MessageCircle className="w-4 h-4" />
                ) : (
                  <Database className="w-4 h-4" />
                )}
              </button>
              <button
                onClick={() => setOpen(false)}
                className="shrink-0 p-2.5 [@media(min-width:640px)_and_(pointer:fine)]:p-1.5 rounded-lg text-[#9CA3AF] dark:text-[#7A8194] hover:text-[#1A1D23] dark:text-[#F2F3F7] dark:hover:text-[#F2F3F7] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {view === "kb" ? (
              /* ---------------- Knowledge base view ---------------- */
              <div data-lenis-prevent className="flex-1 overflow-y-auto px-4 pb-4">
                <button
                  onClick={() => setView("chat")}
                  className="sticky top-0 z-10 -mx-4 mb-3 w-[calc(100%+2rem)] flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#2456F0] dark:text-[#7C97FF] bg-white/95 dark:bg-[#161A24]/95 backdrop-blur border-b border-[#E5E4E0] dark:border-[#252A36] cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to chat
                </button>
                <p className="text-[11px] text-[#6B7280] dark:text-[#9AA1B2] mb-3">
                  Every answer is grounded in these{" "}
                  {kb?.files.length ?? "…"} sources, built from the same data
                  that renders this site. Click a file to read it.
                </p>
                <div className="space-y-1">
                  {kb?.files.map((f) => {
                    const expanded = expandedSrc === f.source;
                    return (
                      <div key={f.source} id={`kb-${f.source}`}>
                        <button
                          onClick={() =>
                            setExpandedSrc(expanded ? null : f.source)
                          }
                          className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer text-left ${
                            expanded
                              ? "bg-[#2456F0]/5 dark:bg-[#7C97FF]/10 border-[#2456F0]/40 dark:border-[#7C97FF]/50"
                              : "bg-white dark:bg-[#161A24] border-[#E5E4E0] dark:border-[#252A36] hover:border-[#9CA3AF] dark:hover:border-[#5A6378]"
                          }`}
                        >
                          <FileText className="w-3.5 h-3.5 text-[#2456F0] dark:text-[#7C97FF]/70 shrink-0" />
                          <div className="min-w-0 flex-1">
                            <p className="text-[11px] font-mono text-[#374151] dark:text-[#C3C8D4] truncate">
                              {f.source}
                            </p>
                            <p className="text-[10px] text-[#9CA3AF] dark:text-[#7A8194] truncate">
                              {f.title}
                            </p>
                          </div>
                          <span className="text-[9px] text-[#9CA3AF] dark:text-[#7A8194] shrink-0">
                            {f.words}w
                          </span>
                          <ChevronDown
                            className={`w-3 h-3 text-[#9CA3AF] dark:text-[#7A8194] shrink-0 transition-transform ${
                              expanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {expanded && (
                          <pre className="mt-1 mb-2 px-3 py-2.5 rounded-lg bg-[#FAFAF8] dark:bg-[#10131B] border border-[#E5E4E0] dark:border-[#252A36] text-[10px] leading-relaxed text-[#374151] dark:text-[#C3C8D4] whitespace-pre-wrap font-mono">
                            {f.text}
                          </pre>
                        )}
                      </div>
                    );
                  })}
                </div>
                {kb && (
                  <div className="mt-4 px-2.5 py-2.5 rounded-lg border border-[#2456F0]/20 dark:border-[#7C97FF]/30 bg-[#2456F0]/5 dark:bg-[#7C97FF]/10 text-[10px] leading-relaxed text-[#6B7280] dark:text-[#9AA1B2]">
                    <p className="font-semibold text-[#2456F0] dark:text-[#7C97FF] mb-1">
                      Pipeline
                    </p>
                    <p>Chunking: {kb.pipeline.chunking}</p>
                    <p>Retrieval: {kb.pipeline.retrieval}</p>
                    <p>
                      Top-{kb.pipeline.topK} chunks → {kb.pipeline.model}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              /* -------------------- Chat view -------------------- */
              <div
                ref={scrollRef}
                data-lenis-prevent
                className="flex-1 overflow-y-auto px-4 py-4 space-y-3"
              >
                {msgs.map((m, i) => (
                  <div
                    key={i}
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed whitespace-pre-wrap ${
                        m.role === "user"
                          ? "bg-[#2456F0] text-white rounded-br-sm"
                          : "bg-[#F3F4F6] dark:bg-[#1D2230] text-[#1A1D23] dark:text-[#F2F3F7] rounded-bl-sm"
                      }`}
                    >
                      {m.role === "assistant" ? (
                        <>
                          <CitedText
                            text={m.text}
                            sources={m.sources}
                            onView={viewSource}
                          />
                          {m.sources && m.sources.length > 0 && (
                            <SourceList
                              sources={m.sources}
                              onView={viewSource}
                            />
                          )}
                        </>
                      ) : (
                        m.text
                      )}
                    </div>
                  </div>
                ))}
                {busy && (
                  <div className="flex justify-start">
                    <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-[#F3F4F6] dark:bg-[#1D2230]">
                      <span className="inline-flex gap-1">
                        {[0, 1, 2].map((d) => (
                          <span
                            key={d}
                            className="w-1.5 h-1.5 rounded-full bg-[#9CA3AF] animate-bounce"
                            style={{ animationDelay: `${d * 0.15}s` }}
                          />
                        ))}
                      </span>
                    </div>
                  </div>
                )}

                {msgs.length === 1 && !busy && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => send(s)}
                        className="text-[11px] px-3 py-1.5 rounded-full border border-[#2456F0]/30 dark:border-[#7C97FF]/40 text-[#2456F0] dark:text-[#7C97FF] hover:bg-[#2456F0]/5 dark:bg-[#7C97FF]/10 transition-colors cursor-pointer"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="flex items-center gap-2 px-3 py-3 border-t border-[#E5E4E0] dark:border-[#252A36] bg-[#FAFAF8] dark:bg-[#10131B]"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about experience, projects, skills…"
                maxLength={500}
                className="flex-1 bg-white dark:bg-[#161A24] border border-[#E5E4E0] dark:border-[#252A36] rounded-xl px-3.5 py-2.5 text-[13px] text-[#1A1D23] dark:text-[#F2F3F7] placeholder:text-[#9CA3AF] dark:text-[#7A8194] outline-none focus:border-[#2456F0]/60 transition-colors"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                className="p-2.5 rounded-xl bg-[#2456F0] text-white disabled:opacity-30 hover:bg-[#1d47cc] transition-colors cursor-pointer"
                aria-label="Send"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
