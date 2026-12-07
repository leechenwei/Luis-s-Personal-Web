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
  { pipeline: "Meaning search only", hit: "0.95", mrr: "0.95" },
  { pipeline: "+ keyword search (hybrid)", hit: "1.00", mrr: "0.94" },
  { pipeline: "+ reranker, first test sheet", hit: "0.95", mrr: "0.84" },
  { pipeline: "+ reranker, fair test sheet", hit: "1.00", mrr: "0.89" },
  { pipeline: "+ reranker on bigger pieces (rejected)", hit: "0.95", mrr: "0.85" },
];

const DECISIONS = [
  ["Two kinds of search, combined", "Meaning search (dense embeddings) finds passages that say the same thing in other words, but it misses exact terms such as IDs, acronyms and version numbers. **Keyword search (BM25) catches those.** I merge the two result lists by rank (Reciprocal Rank Fusion). **Trade-off:** two search indexes to keep in sync."],
  ["A second model to re-order results", "A reranker (BGE cross-encoder) reads the question and each passage together, so it judges relevance more carefully. It is slow, so it **only re-checks the top 20 results**. **Trade-off:** on my data it did not beat hybrid search (see below)."],
  ["Small pieces to search, big pieces to answer", "Documents are cut into small pieces (256 characters) so the search is precise. Each small piece points to a larger piece (1,024 characters) that the AI reads, so it has enough context. **Trade-off:** each small piece stores its own copy of the larger piece. **Duplicates are removed before the AI reads them**, and at scale I would store each larger piece once."],
  ["The AI decides when to search", "The AI model (Gemini) has a search tool. It **decides when to search**, what to search for, whether to search again, and when to say it does not know. **Trade-off:** more AI calls, and less predictable behaviour."],
  ["Free and private by design", "A shared API key on a public demo runs out fast, so **visitors use their own Gemini key**. Each browser session gets its own temporary storage, and **nothing is saved** on the server. **Trade-off:** visitors need a key first, and their data is gone when they refresh."],
];

const PROD = [
  ["When documents are added or changed", "Treat it like a code change. **Replace or delete the old version** so no stale chunks remain, **re-run the golden set** so nothing old breaks, and add questions that only the new document can answer. Deploy only if the gate passes."],
  ["How to tell answers are wrong", "Separate two failures. **Retrieval failure:** the right passage was not found, which Hit@k and MRR catch. **Generation failure:** the passage was found but the answer contradicts it, which faithfulness scoring catches."],
  ["Watching real traffic", "Re-run the golden set on a schedule. Track **thumbs-down rate**, how often it says \"I don't know\", and falling retrieval scores. Have an LLM judge check **a sample of real answers** against their sources."],
  ["The eval passes but users complain", "Then **the golden set does not match real traffic**. Collect the failing questions and sort each by cause: the document is missing, the document is out of date, it was not retrieved, the answer was wrong, or the question is out of scope. Fix the cause, then **add the question to the golden set** so the eval catches it next time."],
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
        A chatbot that answers questions from your documents, and tests itself
        every time you change it.
      </p>
      <p className="mt-3 font-mono-ui text-[12px] text-[#6B7280] dark:text-[#9AA1B2]">
        Python · LangGraph · ChromaDB · BM25 · BGE reranker · Gemini ·{" "}
        <a href="https://chenwei-rag.streamlit.app/" target="_blank" rel="noopener noreferrer" className={a}>live demo ↗</a>{" "}
        ·{" "}
        <a href="https://github.com/leechenwei/Agentic-RAG" target="_blank" rel="noopener noreferrer" className={a}>github ↗</a>
      </p>

      {/* The 30-second version for non-technical readers */}
      <div className="mt-10 rounded-lg border border-[#E5E4E0] dark:border-[#252A36] bg-white dark:bg-[#161A24] p-5 md:p-6">
        <h2 className="font-semibold text-[#1A1D23] dark:text-[#F2F3F7]">In short</h2>
        <ul className="mt-2 space-y-2 text-[15px] leading-relaxed text-[#374151] dark:text-[#C3C8D4] list-disc pl-5">
          <li>Company chatbots answer from documents, and they <B>quietly get worse</B> when the documents or settings change.</li>
          <li>Mine keeps <B>a test sheet of questions with known answers</B> and scores itself on it after every change.</li>
          <li>The scores showed that one popular upgrade <B>did not help on my data</B>. I checked my test sheet first, fixed it, re-tested, and then decided with numbers.</li>
        </ul>
      </div>

      <h2 className="section-title mt-14">The problem</h2>
      <p className={body}>
        A RAG chatbot (an AI that looks up your documents before it answers)
        changes all the time. Documents are added, edited and go out of date,
        and engineers tune its settings and swap its AI model. Any of these
        can <B>quietly make answers worse</B>, and nobody notices until a user
        complains. Most demos check by reading a few answers and deciding they
        look fine. I wanted a real answer to <B>how do you know it is still
        accurate after you change it?</B>
      </p>

      <h2 className="section-title mt-12">What I built</h2>
      <p className={body}>
        Users keep a <B>golden set</B>: a list of test questions, each with the
        document the answer should come from. <B>One click runs a test</B> and
        reports four scores:
      </p>
      <ul className={`${body} list-disc pl-5 space-y-1.5`}>
        <li><B>Hit@k:</B> did the right document appear in the top results?</li>
        <li><B>MRR:</B> how near the top was it? First place scores 1.0, second place 0.5.</li>
        <li><B>Keyword pass rate:</B> does the answer contain the facts it must?</li>
        <li><B>Refusal accuracy:</B> when the documents have no answer, does it say &quot;I don&apos;t know&quot; instead of making one up?</li>
      </ul>
      <p className={body}>
        Each run is saved, and the history shows what got better or worse
        since the last one. The document-search scores <B>cost nothing to
        run</B>, because they need no AI calls.
      </p>

      <h2 className="section-title mt-12">Success, defined before I built it</h2>
      <ul className={`${body} list-disc pl-5 space-y-1.5`}>
        <li>Finds the right document: <B>Hit@5 of at least 0.90</B>. An automatic test blocks any change that scores lower.</li>
        <li>Never makes up answers: <B>refusal accuracy of 100%</B>.</li>
        <li>No silent damage: <B>no score falls from the last run</B> unless I can explain why.</li>
        <li>Free to run: <B>RM0 hosting</B>. Visitors use their own Gemini key, and the app runs on free hosting.</li>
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
        I tested each version of the search, adding one part at a time, on the
        19 answerable questions in the golden set (<code className="font-mono-ui text-[13px]">python -m eval.ablation</code>, no LLM calls).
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
      <ol className={`${body} list-decimal pl-5 space-y-2`}>
        <li>
          Adding keyword search (BM25) <B>lifted Hit@5 to 1.00</B>: hybrid
          search finds the right document for every question.
        </li>
        <li>
          The reranker at first <B>lowered MRR from 0.94 to 0.84</B>. Before I
          removed anything, I read each miss. Most were correct answers: my
          documents overlap, and the test sheet allowed only one correct file
          per question.
        </li>
        <li>
          I fixed the test sheet so each question lists <B>every file that states
          the answer</B>. With fair labels the reranker rose to Hit@5 1.00 and
          MRR 0.89.
        </li>
        <li>
          The misses left were real. The reranker judges each small 256-character
          piece alone, without context. I tested giving it the bigger pieces
          instead: it got worse (MRR 0.85), so <B>I rejected that change</B>.
        </li>
      </ol>
      <p className={body}>
        The result: on these documents, <B>hybrid search alone ranks best</B>, and
        the reranker does not earn its extra time. The app lets you switch each
        stage on or off, so this can be re-checked on new documents. The lesson:{" "}
        <B>check the test before you trust the score</B>, then decide with numbers.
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
        <li>Hit@k <B>checks the file, not the passage</B>, and keyword matching is a weak answer check. Next: chunk-level labels and LLM-as-judge faithfulness scoring.</li>
        <li>There is <B>no monitoring</B>, because the demo stores no data by design. The next section is how I would run it in production.</li>
      </ul>

      <h2 className="section-title mt-12">How I would keep it accurate in production</h2>
      <p className={body}>
        The demo does not do this today. It is the plan I would follow, and the
        reason the golden set exists. The rule: <B>the golden set is a living
        test suite that grows from real failures</B>.
      </p>
      <dl className="mt-4 border-t border-[#E5E4E0] dark:border-[#252A36]">
        {PROD.map(([term, how]) => (
          <div key={term} className="py-4 border-b border-[#E5E4E0] dark:border-[#252A36]">
            <dt className="font-semibold text-[#1A1D23] dark:text-[#F2F3F7]">{term}</dt>
            <dd className="mt-1 text-[14px] md:text-[15px] leading-relaxed text-[#374151] dark:text-[#C3C8D4]">{md(how)}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-16 pt-6 border-t border-[#E5E4E0] dark:border-[#252A36] font-mono-ui text-[12px]">
        <Link href="/#projects" className={a}>all projects</Link>
        <span className="text-[#6B7280]">{"   ·   "}</span>
        <Link href="/#contact" className={a}>contact</Link>
      </p>
    </main>
  );
}
