import type { Metadata } from "next";
import Link from "next/link";

/* Case study for the Self-Evaluating Agentic RAG. Facts and numbers come from the
   repo README (python -m eval.ablation) and Agentic_RAG_Interview_Guide.md; update together. */

export const metadata: Metadata = {
  title: "Case study: Self-Evaluating Agentic RAG | Lee Chen Wei",
  description:
    "How I built a RAG chatbot that measures its own retrieval quality, and what the measurements showed.",
};

const a = "text-[#2456F0] dark:text-[#7C97FF] underline underline-offset-[3px] decoration-[#2456F0]/30 dark:decoration-[#7C97FF]/40 hover:decoration-[#2456F0] dark:hover:decoration-[#7C97FF]";
const body = "mt-3 text-[15px] md:text-base leading-relaxed text-[#374151] dark:text-[#C3C8D4]";

/* Bold for skim readers: <B> in JSX, **text** inside the DECISIONS strings. */
const B = ({ children }: { children: React.ReactNode }) => (
  <strong className="font-semibold text-[#1A1D23] dark:text-[#F2F3F7]">{children}</strong>
);
const md = (t: string) => t.split(/\*\*(.+?)\*\*/).map((x, k) => (k % 2 ? <B key={k}>{x}</B> : x));

const ABLATION = [
  { pipeline: "Dense only (MiniLM)", hit: "0.95", mrr: "0.95" },
  { pipeline: "Hybrid (dense + BM25, RRF)", hit: "1.00", mrr: "0.94" },
  { pipeline: "Hybrid + BGE rerank", hit: "0.95", mrr: "0.84" },
];

const DECISIONS = [
  ["Hybrid search", "Dense embeddings blur exact tokens such as IDs, acronyms and version numbers. **BM25 matches them literally.** Reciprocal Rank Fusion (k=60) combines the two rankings by rank only, so the two score scales never need to be normalised. **Trade-off:** two indexes to keep in sync."],
  ["Cross-encoder reranker", "A cross-encoder reads the query and the passage together, so it judges relevance more directly than separate embeddings. It is slow, so it **only re-scores the top 20 candidates**. **Trade-off:** it lowered MRR on my data (see below)."],
  ["Parent-child chunks", "Small chunks (256 characters) are embedded for precise matching. Their larger parents (1,024 characters) go to the LLM, so it gets enough context to answer. **Trade-off:** each child carries its own copy of the parent text, about 4 to 5 copies, so one lookup returns everything. **Retrieval removes duplicate parents** before the LLM sees them. At scale I would store each parent once in a key-value store."],
  ["Agentic loop", "Gemini calls a retrieve tool and **decides when to search**, what to search for, whether to search again, and when to refuse. The non-streaming path is a LangGraph StateGraph. **Trade-off:** more LLM calls and less predictable behaviour."],
  ["Bring your own key, no storage", "A shared key on a public demo runs out fast. Visitors paste their own Gemini key, and each browser session gets its own temporary vector store. **Nothing is saved** on the server. **Trade-off:** visitors need a key first, and data is lost on refresh."],
];

export default function AgenticRagCaseStudy() {
  return (
    <main className="mx-auto max-w-[62ch] px-6 py-16 md:py-24">
      <Link href="/#project-self-evaluating-rag" className={`font-mono-ui text-[12px] ${a}`}>
        ← back to portfolio
      </Link>

      <h1 className="mt-6 font-display text-3xl md:text-5xl font-bold text-[#1A1D23] dark:text-[#F2F3F7]">
        Self-Evaluating Agentic RAG
      </h1>
      <p className="mt-3 text-base md:text-lg text-[#6B7280] dark:text-[#9AA1B2]">
        A RAG chatbot that measures its own retrieval quality, so tuning it is
        a number instead of a guess.
      </p>
      <p className="mt-3 font-mono-ui text-[12px] text-[#6B7280] dark:text-[#9AA1B2]">
        Python · LangGraph · ChromaDB · BM25 · BGE reranker · Gemini ·{" "}
        <a href="https://chenwei-rag.streamlit.app/" target="_blank" rel="noopener noreferrer" className={a}>live demo ↗</a>{" "}
        ·{" "}
        <a href="https://github.com/leechenwei/Agentic-RAG" target="_blank" rel="noopener noreferrer" className={a}>github ↗</a>
      </p>

      <h2 className="section-title mt-14">The problem</h2>
      <p className={body}>
        Every RAG change, such as chunk size, embedding model, prompt or LLM,
        can <B>quietly make answers worse</B>. Most demos check this by reading a few
        answers and deciding they look fine. I wanted the chatbot to answer the
        question an interviewer asks: <B>how do you know it is still accurate after you change it?</B>
      </p>

      <h2 className="section-title mt-12">What I built</h2>
      <p className={body}>
        Users keep a golden set of questions with the source each answer
        should come from. <B>One click runs an evaluation</B> that reports Hit@k, MRR,
        keyword pass rate and refusal accuracy. Each run is saved with its
        configuration, and the history highlights changes from the previous
        run. A retrieval-only mode <B>runs free</B>, with no LLM calls.
      </p>

      <h2 className="section-title mt-12">Success, defined before I built it</h2>
      <ul className={`${body} list-disc pl-5 space-y-1.5`}>
        <li>Retrieval: <B>Hit@5 of at least 0.90</B> on the golden set. A pytest gate fails the build below that.</li>
        <li>Safety: <B>refusal accuracy of 100%</B>. For questions the documents cannot answer, the bot must say so.</li>
        <li>Regression: <B>no metric falls from the last run</B> unless I can explain why.</li>
        <li>Cost: <B>RM0 to host</B>, through bring-your-own-key and free Streamlit hosting.</li>
      </ul>

      <h2 className="section-title mt-12">Design decisions</h2>
      <dl className="mt-4 border-t border-[#E5E4E0] dark:border-[#252A36]">
        {DECISIONS.map(([term, why]) => (
          <div key={term} className="py-4 border-b border-[#E5E4E0] dark:border-[#252A36]">
            <dt className="font-semibold text-[#1A1D23] dark:text-[#F2F3F7]">{term}</dt>
            <dd className="mt-1 text-[14px] md:text-[15px] leading-relaxed text-[#374151] dark:text-[#C3C8D4]">{md(why)}</dd>
          </div>
        ))}
      </dl>

      <h2 className="section-title mt-12">What the measurements showed</h2>
      <p className={body}>
        I compared each retrieval stage on the 19 answerable questions in the
        golden set (<code className="font-mono-ui text-[13px]">python -m eval.ablation</code>, no LLM calls).
      </p>
      <table className="mt-5 w-full text-left font-mono-ui text-[13px] tabular-nums border-t border-[#1A1D23] dark:border-[#8B93A7]">
        <thead>
          <tr className="text-[#6B7280] dark:text-[#9AA1B2]">
            <th className="py-2.5 font-normal">Pipeline</th>
            <th className="py-2.5 font-normal text-right">Hit@5</th>
            <th className="py-2.5 font-normal text-right">MRR</th>
          </tr>
        </thead>
        <tbody>
          {ABLATION.map((r) => (
            <tr key={r.pipeline} className="border-t border-[#E5E4E0] dark:border-[#252A36] text-[#1A1D23] dark:text-[#F2F3F7]">
              <td className="py-2.5 pr-4">{r.pipeline}</td>
              <td className="py-2.5 text-right">{r.hit}</td>
              <td className="py-2.5 text-right">{r.mrr}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={body}>
        BM25 <B>lifted Hit@5 to 1.00</B>, so hybrid search finds the right document
        for every question. The reranker <B>lowered MRR from 0.94 to 0.84</B>. For 5
        questions its top result came from a different file. Those files
        overlap on purpose: the bio summarises every project, and the project
        documents mention each other. The golden set allows only one correct
        source per question, so a correct answer from an overlapping file{" "}
        <B>counted as a miss</B>.
      </p>
      <p className={body}>
        The lesson: <B>an evaluation is only as good as its labels</B>. A component
        has to earn its latency on a measurement you trust, not on reputation.
      </p>

      <h2 className="section-title mt-12">How I used AI to build it</h2>
      <p className={body}>
        I wrote the spec and made the design decisions. I gave an AI coding
        tool small tasks with clear done criteria, and I checked the results{" "}
        <B>with tests and measurements instead of trust</B>. That process caught real
        mistakes:
      </p>
      <ul className={`${body} list-disc pl-5 space-y-1.5`}>
        <li>A docstring said reranker scores ran from −10 to 10. I measured them: <B>they run from 0 to 1</B>, so a badge used the wrong thresholds.</li>
        <li>Re-uploading a shorter file left <B>20 stale chunks</B> in the index. A test now catches this.</li>
        <li>The README said chunk sizes were tokens. <B>The code uses characters.</B></li>
        <li>A refusal test accepted the word &quot;not&quot;, so it <B>almost never failed</B>.</li>
      </ul>

      <h2 className="section-title mt-12">Known limits and next steps</h2>
      <ul className={`${body} list-disc pl-5 space-y-1.5`}>
        <li>The corpus has <B>only 5 documents</B>, so scores sit near the ceiling. Next: a larger, harder corpus.</li>
        <li>Each question allows <B>only one correct source</B>. Next: several sources per question, then measure the reranker again.</li>
        <li>Hit@k <B>checks the file, not the passage</B>, and keyword matching is a weak answer check. Next: chunk-level labels and LLM-as-judge faithfulness scoring.</li>
        <li>There is <B>no monitoring</B>, because the demo stores no data by design. In production I would add tracing and user feedback, and turn each bad answer into a golden-set case.</li>
      </ul>

      <p className="mt-16 pt-6 border-t border-[#E5E4E0] dark:border-[#252A36] font-mono-ui text-[12px]">
        <Link href="/#projects" className={a}>all projects</Link>
        <span className="text-[#6B7280]">{"   ·   "}</span>
        <Link href="/#contact" className={a}>contact</Link>
      </p>
    </main>
  );
}
