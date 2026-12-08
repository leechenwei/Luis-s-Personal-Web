import type { Metadata } from "next";
import Link from "next/link";

/* Case study for the Self-Evaluating Agentic RAG.
   Every number comes from the repo (README results, eval/golden_dataset.json,
   tests/test_retrieval.py) or Agentic_RAG_Interview_Guide.md; update together. */

export const metadata: Metadata = {
  title: "Case study: Self-Evaluating Agentic RAG | Lee Chen Wei",
  description:
    "A document chatbot that tests itself: the problem, the solution, how I measure it, and the results.",
};

const a = "text-[#2456F0] dark:text-[#7C97FF] underline underline-offset-[3px] decoration-[#2456F0]/30 dark:decoration-[#7C97FF]/40 hover:decoration-[#2456F0] dark:hover:decoration-[#7C97FF]";
const body = "mt-3 text-[15px] md:text-base leading-relaxed text-[#374151] dark:text-[#C3C8D4]";
const list = `${body} list-disc pl-5 space-y-1.5`;
const th = "py-2.5 font-normal";
const row = "border-t border-[#E5E4E0] dark:border-[#252A36]";

const B = ({ children }: { children: React.ReactNode }) => (
  <strong className="font-semibold text-[#1A1D23] dark:text-[#F2F3F7]">{children}</strong>
);

const SUCCESS = [
  { goal: "Finds the right document (Hit@5)", target: "≥ 0.90", result: "1.00", ok: true },
  { goal: "No score drops after a change", target: "Blocked by test", result: "Runs on every push", ok: true },
  { goal: "Says \"I don't know\" when there is no answer", target: "2 of 2", result: "Live AI test, not yet published", ok: false },
  { goal: "AI judge agrees with my own labels", target: "12 of 12", result: "12 of 12", ok: true },
  { goal: "Hosting cost", target: "RM0", result: "RM0", ok: true },
];

const RESULTS = [
  { setup: "Meaning search only", hit: "0.95", mrr: "0.95" },
  { setup: "Keyword search only (BM25)", hit: "1.00", mrr: "0.95" },
  { setup: "Both combined (default)", hit: "1.00", mrr: "0.94", best: true },
  { setup: "Both + reranker (optional)", hit: "1.00", mrr: "0.89" },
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

      <h2 className="section-title mt-12">Why I built it</h2>
      <p className={body}>
        At Inside Advisory I built <B>Inside Assistant</B>, an AI assistant that
        8–10 staff used daily. It answered from company knowledge and each
        person&apos;s memory. Then I moved it to a cheaper AI model, and one
        question stayed with me: <B>how do I prove the answers are still
        correct?</B> A new model, a changed prompt or one more document can
        change every answer. I built this project to answer that question
        properly.
      </p>

      <h2 className="section-title mt-12">The problem</h2>
      <p className={body}>
        Document chatbots <B>quietly get worse</B>. Documents are added and go
        out of date, and engineers change settings and models. Most teams
        check quality by reading a few answers, so nobody notices until a user
        complains.
      </p>

      <h2 className="section-title mt-12">The solution</h2>
      <ul className={list}>
        <li>A <B>golden dataset</B>: 21 test questions with known answers. 19 list every document that holds the answer, and 2 have no answer.</li>
        <li><B>One click tests the chatbot</B> against it and shows what changed since the last run. Any chat answer can be <B>added to the golden dataset</B> in one click.</li>
        <li>An <B>AI judge</B> splits each answer into claims and checks every claim against the source, to catch invented facts.</li>
        <li>The chatbot itself: Gemini with a search tool it <B>decides when to use</B>, searching by meaning and by keyword.</li>
      </ul>
      <p className="mt-3 font-mono-ui text-[12px] text-[#6B7280] dark:text-[#9AA1B2]">
        Define → golden dataset → build → evaluate → iterate → deploy → monitor
      </p>

      <h2 className="section-title mt-12">How I measure it</h2>
      <ul className={list}>
        <li><B>Hit@5:</B> did the right document appear in the top 5 results?</li>
        <li><B>MRR:</B> how near the top was it? First place scores 1.0, second place 0.5.</li>
        <li><B>Keyword pass rate:</B> does the answer contain the facts it must?</li>
        <li><B>Refusal accuracy:</B> with no answer in the documents, does it say &quot;I don&apos;t know&quot;?</li>
      </ul>

      <h2 className="section-title mt-12">Success metrics</h2>
      <table className="mt-4 w-full text-left text-[13px] md:text-[14px] border-t border-[#1A1D23] dark:border-[#8B93A7]">
        <thead>
          <tr className="font-mono-ui text-[12px] text-[#6B7280] dark:text-[#9AA1B2]">
            <th className={th}>Goal</th>
            <th className={`${th} px-3`}>Target</th>
            <th className={th}>Result</th>
          </tr>
        </thead>
        <tbody>
          {SUCCESS.map((s) => (
            <tr key={s.goal} className={`${row} align-top text-[#1A1D23] dark:text-[#F2F3F7]`}>
              <td className="py-2.5 pr-3">{s.goal}</td>
              <td className="py-2.5 px-3 font-mono-ui tabular-nums whitespace-nowrap">{s.target}</td>
              <td className={`py-2.5 font-mono-ui tabular-nums ${s.ok ? "text-[#0E7C66] dark:text-[#37D3A8]" : "text-[#6B7280] dark:text-[#9AA1B2]"}`}>{s.result}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 className="section-title mt-12">What I found</h2>
      <table className="mt-4 w-full text-left font-mono-ui text-[13px] tabular-nums border-t border-[#1A1D23] dark:border-[#8B93A7]">
        <thead>
          <tr className="text-[#6B7280] dark:text-[#9AA1B2]">
            <th className={th}>Search setup</th>
            <th className={`${th} text-right`}>Hit@5</th>
            <th className={`${th} text-right`}>MRR</th>
          </tr>
        </thead>
        <tbody>
          {RESULTS.map((r) => (
            <tr key={r.setup} className={`${row} text-[#1A1D23] dark:text-[#F2F3F7] ${r.best ? "font-semibold" : ""}`}>
              <td className="py-2.5 pr-4">{r.setup}</td>
              <td className="py-2.5 text-right">{r.hit}</td>
              <td className="py-2.5 text-right">{r.mrr}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={body}>
        On 19 questions, the first three setups are <B>statistically tied</B>:
        their 95% confidence ranges overlap. I made the combined setup the
        default because it covers both exact words and reworded questions, not
        because it won. The reranker, a popular upgrade, <B>ranked lower (MRR
        0.89 vs 0.94)</B>, so it is optional and off by default.
      </p>
      <p className={body}>
        At first the reranker looked much worse, at MRR 0.84. The cause was my
        golden dataset: it accepted only one correct document per question, but
        my documents overlap. When I listed every correct document, it rose to
        0.89. <B>Before I blame the model, I check the test.</B>
      </p>
      <p className="mt-3 font-mono-ui text-[12px] text-[#6B7280] dark:text-[#9AA1B2]">
        Source: <code>python -m eval.ablation</code>, no AI calls, same result on
        every run. Tests run on every push (GitHub Actions) ·{" "}
        <a href="https://github.com/leechenwei/Agentic-RAG#results--what-each-retrieval-stage-adds" target="_blank" rel="noopener noreferrer" className={a}>full results ↗</a>
        {"   ·   "}
        <a href="https://github.com/leechenwei/Agentic-RAG/blob/main/tests/test_retrieval.py" target="_blank" rel="noopener noreferrer" className={a}>the 0.90 test ↗</a>
      </p>

      <h2 className="section-title mt-12">How I approach it</h2>
      <ul className={list}>
        <li><B>Measure, don&apos;t assume.</B> The reranker is a popular upgrade, but it scored lower here (MRR 0.89 vs 0.94), so it stays off by default.</li>
        <li><B>Check the test, not only the score.</B> I fixed my own golden dataset when it blamed the reranker unfairly. I also checked the AI judge against 12 answers I labelled by hand, 6 with planted mistakes, before I trusted it.</li>
        <li><B>Define done before I start.</B> Each version ended with a question it could not answer, and that question became the next version.</li>
      </ul>
      <p className="mt-3 font-mono-ui text-[12px] leading-relaxed text-[#6B7280] dark:text-[#9AA1B2]">
        v1 &quot;Can it answer from documents?&quot; → v2 &quot;Does it stay good after a change?&quot; → v3 &quot;Are my own claims true?&quot; → next &quot;Can real users rely on it at scale?&quot;
      </p>

      <h2 className="section-title mt-12">Next steps</h2>
      <ul className={list}>
        <li><B>A harder, larger golden dataset.</B> Scores are near 1.00 today, so a drop is hard to see.</li>
        <li><B>Monitoring</B> with thumbs up or down, so each real wrong answer becomes a new test question.</li>
        <li><B>Logins and saved data</B>, so each company sees only its own documents.</li>
        <li><B>A bigger check of the AI judge</B>, using real chat answers. 12 cases prove the method, not accuracy at scale.</li>
      </ul>

      <p className="mt-16 pt-6 border-t border-[#E5E4E0] dark:border-[#252A36] font-mono-ui text-[12px]">
        <Link href="/#projects" className={a}>all projects</Link>
        <span className="text-[#6B7280]">{"   ·   "}</span>
        <Link href="/#contact" className={a}>contact</Link>
      </p>
    </main>
  );
}
