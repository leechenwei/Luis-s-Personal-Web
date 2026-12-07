import type { Metadata } from "next";
import Link from "next/link";

/* Case study for the Self-Evaluating Agentic RAG, told as the 7-step eval loop.
   Facts and numbers come from the repo (README, eval/golden_dataset.json,
   tests/test_retrieval.py) and Agentic_RAG_Interview_Guide.md; update together. */

export const metadata: Metadata = {
  title: "Case study: Self-Evaluating Agentic RAG | Lee Chen Wei",
  description:
    "A document chatbot built the production way: define success, build a test set, measure every change, and only ship what passes.",
};

const a = "text-[#2456F0] dark:text-[#7C97FF] underline underline-offset-[3px] decoration-[#2456F0]/30 dark:decoration-[#7C97FF]/40 hover:decoration-[#2456F0] dark:hover:decoration-[#7C97FF]";

const B = ({ children }: { children: React.ReactNode }) => (
  <strong className="font-semibold text-[#1A1D23] dark:text-[#F2F3F7]">{children}</strong>
);

const STEPS: { name: string; did: React.ReactNode }[] = [
  {
    name: "Define success",
    did: <>Before building, I wrote what &quot;good&quot; means: it <B>finds the right document</B> (Hit@5 of at least 0.90), it <B>never makes up answers</B>, and it costs RM0 to host.</>,
  },
  {
    name: "Golden dataset",
    did: <><B>21 test questions with known answers</B>. 19 list every document that holds the answer, and 2 have no answer, so the bot must say &quot;I don&apos;t know&quot;.</>,
  },
  {
    name: "Build: model + search",
    did: <>Gemini, with a search tool it <B>decides when to use</B>. The search combines meaning search with keyword search (BM25).</>,
  },
  {
    name: "Evaluate",
    did: <><B>One click scores every change</B>: did the right document come up, how near the top, and did it refuse when it should?</>,
  },
  {
    name: "Iterate",
    did: <>I changed <B>one part at a time</B> and re-tested. The results are below.</>,
  },
  {
    name: "Deploy",
    did: <>An automatic test runs on every push and <B>blocks any change below 0.90</B>. The live demo uses each visitor&apos;s own API key, so hosting is free.</>,
  },
  {
    name: "Monitor",
    did: <>Planned, not built: the demo stores no data. In production, <B>each real wrong answer becomes a new test question</B>, back at step 2.</>,
  },
];

const RESULTS = [
  { pipeline: "Meaning search only", hit: "0.95", mrr: "0.95" },
  { pipeline: "+ keyword search", hit: "1.00", mrr: "0.94", best: true },
  { pipeline: "+ reranker", hit: "1.00", mrr: "0.89" },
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
        A chatbot that answers from your documents, and tests itself every time
        you change it.
      </p>
      <p className="mt-3 font-mono-ui text-[12px] text-[#6B7280] dark:text-[#9AA1B2]">
        <a href="https://chenwei-rag.streamlit.app/" target="_blank" rel="noopener noreferrer" className={a}>live demo ↗</a>
        {"   ·   "}
        <a href="https://github.com/leechenwei/Agentic-RAG" target="_blank" rel="noopener noreferrer" className={a}>github ↗</a>
      </p>

      <p className="mt-10 text-[15px] md:text-base leading-relaxed text-[#374151] dark:text-[#C3C8D4]">
        Document chatbots <B>quietly get worse</B> when documents or settings
        change. So I built this one the way production AI should be built: decide
        what good means, then measure every change against it.
      </p>

      <h2 className="section-title mt-12">How I built it</h2>
      <ol className="mt-4 border-t border-[#E5E4E0] dark:border-[#252A36]">
        {STEPS.map((s, i) => (
          <li key={s.name} className="grid grid-cols-[2rem_1fr] gap-2 py-3.5 border-b border-[#E5E4E0] dark:border-[#252A36]">
            <span className="font-mono-ui text-[13px] text-[#2456F0] dark:text-[#7C97FF] pt-0.5">{i + 1}</span>
            <p className="text-[14px] md:text-[15px] leading-relaxed text-[#374151] dark:text-[#C3C8D4]">
              <span className="font-semibold text-[#1A1D23] dark:text-[#F2F3F7]">{s.name}.</span> {s.did}
            </p>
          </li>
        ))}
      </ol>

      <h2 className="section-title mt-12">What the tests showed</h2>
      <table className="mt-4 w-full text-left font-mono-ui text-[13px] tabular-nums border-t border-[#1A1D23] dark:border-[#8B93A7]">
        <thead>
          <tr className="text-[#6B7280] dark:text-[#9AA1B2]">
            <th className="py-2.5 font-normal">Search setup</th>
            <th className="py-2.5 font-normal text-right">Found (Hit@5)</th>
            <th className="py-2.5 font-normal text-right">Rank (MRR)</th>
          </tr>
        </thead>
        <tbody>
          {RESULTS.map((r) => (
            <tr key={r.pipeline} className={`border-t border-[#E5E4E0] dark:border-[#252A36] ${r.best ? "font-semibold text-[#0E7C66] dark:text-[#37D3A8]" : "text-[#1A1D23] dark:text-[#F2F3F7]"}`}>
              <td className="py-2.5 pr-4">{r.pipeline}</td>
              <td className="py-2.5 text-right">{r.hit}</td>
              <td className="py-2.5 text-right">{r.mrr}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 text-[15px] md:text-base leading-relaxed text-[#374151] dark:text-[#C3C8D4]">
        Keyword search found the right document for <B>19 of 19 questions</B>.
        The reranker, a popular upgrade, ranked them lower (<B>MRR 0.89 vs
        0.94</B>), so I kept the simpler setup. At first the reranker looked
        much worse, at MRR 0.84. The cause was my golden dataset: it accepted
        only one correct document per question, but my documents overlap. When
        I listed every correct document, it rose to 0.89. <B>I check the test
        before I trust the score.</B>
      </p>
      <p className="mt-3 font-mono-ui text-[12px] text-[#6B7280] dark:text-[#9AA1B2]">
        Source: <code>python -m eval.ablation</code>, no AI calls, same result on
        every run ·{" "}
        <a href="https://github.com/leechenwei/Agentic-RAG#results--what-each-retrieval-stage-adds" target="_blank" rel="noopener noreferrer" className={a}>full results ↗</a>
        {"   ·   "}
        <a href="https://github.com/leechenwei/Agentic-RAG/blob/main/tests/test_retrieval.py" target="_blank" rel="noopener noreferrer" className={a}>the 0.90 test ↗</a>
      </p>

      <p className="mt-16 pt-6 border-t border-[#E5E4E0] dark:border-[#252A36] font-mono-ui text-[12px]">
        <Link href="/#projects" className={a}>all projects</Link>
        <span className="text-[#6B7280]">{"   ·   "}</span>
        <Link href="/#contact" className={a}>contact</Link>
      </p>
    </main>
  );
}
