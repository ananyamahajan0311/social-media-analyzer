import { useState } from "react";

type Result = {
  platform: string;
  score: number;
  text: string;
  metrics: {
    word_count: number;
    character_count: number;
    hashtags: number;
    questions: number;
    has_cta: boolean;
    emoji_count: number;
  };
  breakdown: {
    length: number;
    hook: number;
    cta: number;
    readability: number;
    hashtags: number;
  };
    sentiment: {
    sentiment: string;
    tone: string;
    confidence: number;
  };
  suggestions: string[];
};

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [platform, setPlatform] = useState("linkedin");
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");

  const [rewritten, setRewritten] = useState<{
  rewritten_text: string;
  changes: string[];
  ai_available: boolean;
} | null>(null);

  const [rewriteLoading, setRewriteLoading] = useState(false);
    const improvePost = async () => {
    if (!file) return;

    setRewriteLoading(true);
    setError("");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("platform", platform);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/rewrite",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Rewrite failed");
      }

      setRewritten(data);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Rewrite failed."
      );
    } finally {
      setRewriteLoading(false);
    }
  };
  const handleFile = (selectedFile: File | undefined) => {
    if (!selectedFile) return;

    const allowed = [
      "application/pdf",
      "image/png",
      "image/jpeg",
    ];
    const improvePost = async () => {
  if (!file) return;

  setRewriteLoading(true);
  setError("");

  const formData = new FormData();
  formData.append("file", file);
  formData.append("platform", platform);

  try {
    const response = await fetch(
      "http://127.0.0.1:8000/rewrite",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Rewrite failed");
    }

    setRewritten(data);

  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Rewrite failed."
    );
  } finally {
    setRewriteLoading(false);
  }
};

    if (!allowed.includes(selectedFile.type)) {
      setError("Please upload a PDF, PNG, or JPG file.");
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("File size must be below 10 MB.");
      return;
    }

    setFile(selectedFile);
    setError("");
  };

  const analyzePost = async () => {
    if (!file) {
      setError("Please upload a file first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("platform", platform);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/analyze",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Analysis failed");
      }

      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
  setFile(null);
  setResult(null);
  setRewritten(null);
  setError("");
};

  return (
    <div className="min-h-screen bg-slate-50">

      {/* NAVBAR */}
      <nav className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <div>
            <h1 className="text-xl font-bold tracking-tight">
              Social<span className="text-blue-600">Lens</span>
            </h1>

            <p className="text-xs text-slate-500">
              Social Media Content Analyzer
            </p>
          </div>

          <div className="hidden rounded-full bg-blue-50 px-4 py-2 text-xs font-medium text-blue-700 sm:block">
            AI-Powered Content Insights
          </div>

        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 py-12">

        {!result ? (

          /* ================= UPLOAD SCREEN ================= */

          <div className="mx-auto max-w-3xl">

            <div className="mb-10 text-center">

              <div className="mb-4 inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600">
                ✨ Optimize your content
              </div>

              <h2 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                Make every post
                <span className="text-blue-600"> count.</span>
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-slate-500">
                Upload your social media content and get an
                explainable engagement score with actionable
                recommendations.
              </p>

            </div>

            {/* UPLOAD CARD */}

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                handleFile(e.dataTransfer.files[0]);
              }}
              className={`rounded-2xl border-2 border-dashed p-12 text-center transition ${
                dragging
                  ? "border-blue-500 bg-blue-50"
                  : "border-slate-300 bg-white"
              }`}
            >

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
                📄
              </div>

              <h3 className="text-lg font-semibold">
                Drop your content here
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                or choose a file from your computer
              </p>

              <label className="mt-6 inline-block cursor-pointer rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                Choose File

                <input
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg"
                  className="hidden"
                  onChange={(e) =>
                    handleFile(e.target.files?.[0])
                  }
                />
              </label>

              <p className="mt-4 text-xs text-slate-400">
                PDF, PNG or JPG • Maximum 10 MB
              </p>

              {file && (
                <div className="mx-auto mt-6 flex max-w-md items-center justify-between rounded-lg bg-green-50 p-4 text-left">

                  <div>
                    <p className="text-sm font-semibold text-green-800">
                      ✓ {file.name}
                    </p>

                    <p className="mt-1 text-xs text-green-600">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>

                  <button
                    onClick={() => setFile(null)}
                    className="text-sm text-green-700 hover:underline"
                  >
                    Remove
                  </button>

                </div>
              )}

            </div>

            {/* SETTINGS */}

            <div className="mt-6 rounded-2xl border bg-white p-6 shadow-sm">

              <label className="mb-2 block text-sm font-semibold">
                Analyze for
              </label>

              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="linkedin">
                  LinkedIn
                </option>

                <option value="instagram">
                  Instagram
                </option>

                <option value="x">
                  X (Twitter)
                </option>
              </select>

              <button
                onClick={analyzePost}
                disabled={loading || !file}
                className="mt-5 w-full rounded-lg bg-blue-600 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading
                  ? "Analyzing your content..."
                  : "Analyze Content →"}
              </button>

              {loading && (
                <div className="mt-4 text-center text-sm text-slate-500">
                  Extracting text and analyzing engagement...
                </div>
              )}

              {error && (
                <div className="mt-4 rounded-lg bg-red-50 p-3 text-center text-sm text-red-600">
                  {error}
                </div>
              )}

            </div>

            {/* FEATURES */}

            <div className="mt-8 grid gap-4 sm:grid-cols-3">

              <Feature
                icon="📊"
                title="Engagement Score"
                text="Understand your content performance."
              />

              <Feature
                icon="💡"
                title="Actionable Tips"
                text="Get specific ways to improve."
              />

              <Feature
                icon="🤖"
                title="AI Insights"
                text="Optimize content with intelligence."
              />

            </div>

          </div>

        ) : (

          /* ================= RESULTS SCREEN ================= */

          <div>

            {/* RESULT HEADER */}

            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <p className="text-sm font-medium text-blue-600">
                  {result.platform.toUpperCase()}
                </p>

                <h2 className="mt-1 text-3xl font-bold">
                  Content Analysis
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Here's how your content performs.
                </p>
              </div>

              <button
                onClick={reset}
                className="rounded-lg border bg-white px-5 py-2.5 text-sm font-medium hover:bg-slate-50"
              >
                ← Analyze Another
              </button>

            </div>

            {/* TOP CARDS */}

            <div className="grid gap-6 lg:grid-cols-3">

              {/* SCORE */}

              <div className="rounded-2xl bg-white p-8 text-center shadow-sm">

                <p className="text-sm font-medium text-slate-500">
                  Engagement Score
                </p>

                <div className="mt-5">

                  <div className="mx-auto flex h-40 w-40 items-center justify-center rounded-full border-[14px] border-blue-100">

                    <div>
                      <div className="text-5xl font-bold text-blue-600">
                        {result.score}
                      </div>

                      <div className="text-xs text-slate-400">
                        / 100
                      </div>
                    </div>

                  </div>

                </div>

                <p className="mt-5 text-sm font-medium">
                  {result.score >= 80
                    ? "Excellent content!"
                    : result.score >= 60
                    ? "Good, with room to improve."
                    : "Needs improvement."}
                </p>

              </div>

              {/* METRICS */}

              <div className="rounded-2xl bg-white p-8 shadow-sm lg:col-span-2">

                <h3 className="mb-6 text-lg font-bold">
                  Content Overview
                </h3>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">

                  <Metric
                    label="Words"
                    value={result.metrics.word_count}
                  />

                  <Metric
                    label="Characters"
                    value={result.metrics.character_count}
                  />

                  <Metric
                    label="Hashtags"
                    value={result.metrics.hashtags}
                  />

                  <Metric
                    label="Questions"
                    value={result.metrics.questions}
                  />

                  <Metric
                    label="CTA"
                    value={
                      result.metrics.has_cta
                        ? "Detected"
                        : "Missing"
                    }
                  />

                  <Metric
                    label="Emojis"
                    value={result.metrics.emoji_count}
                  />

                </div>

              </div>

            </div>
            {/* TONE ANALYSIS */}

<div className="mt-6 grid gap-6 md:grid-cols-2">

  <div className="rounded-2xl bg-white p-8 shadow-sm">

    <p className="text-sm font-medium text-slate-500">
      Overall Sentiment
    </p>

    <div className="mt-3 flex items-center gap-3">

      <span className="text-3xl">
        {result.sentiment.sentiment === "Positive"
          ? "😊"
          : result.sentiment.sentiment === "Negative"
          ? "😟"
          : "😐"}
      </span>

      <div>
        <p className="text-2xl font-bold">
          {result.sentiment.sentiment}
        </p>

        <p className="text-sm text-slate-500">
          {result.sentiment.confidence}% confidence
        </p>
      </div>

    </div>

  </div>


  <div className="rounded-2xl bg-white p-8 shadow-sm">

    <p className="text-sm font-medium text-slate-500">
      Detected Tone
    </p>

    <p className="mt-3 text-2xl font-bold">
      {result.sentiment.tone}
    </p>

    <p className="mt-2 text-sm text-slate-500">
      Based on the language and emotional signals in your content.
    </p>

  </div>

</div>

            {/* BREAKDOWN */}

            <div className="mt-6 rounded-2xl bg-white p-8 shadow-sm">

              <h3 className="text-lg font-bold">
                Engagement Breakdown
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Each factor contributes to your overall score.
              </p>

              <div className="mt-7 grid gap-6 sm:grid-cols-2">

                {Object.entries(result.breakdown).map(
                  ([name, score]) => (

                    <div key={name}>

                      <div className="mb-2 flex justify-between text-sm">

                        <span className="font-medium capitalize">
                          {name}
                        </span>

                        <span className="font-semibold">
                          {score}/20
                        </span>

                      </div>

                      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">

                        <div
                          className="h-full rounded-full bg-blue-600 transition-all"
                          style={{
                            width: `${score * 5}%`,
                          }}
                        />

                      </div>

                    </div>

                  )
                )}

              </div>

            </div>

            {/* SUGGESTIONS */}

            <div className="mt-6 rounded-2xl bg-white p-8 shadow-sm">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50">
                  💡
                </div>

                <div>
                  <h3 className="font-bold">
                    Recommendations
                  </h3>

                  <p className="text-sm text-slate-500">
                    Ways to improve your content
                  </p>
                </div>

              </div>

              <div className="mt-6 space-y-3">

                {result.suggestions.length === 0 ? (

                  <div className="rounded-xl bg-green-50 p-4 text-sm text-green-700">
                    ✓ Your content looks strong. No major issues detected.
                  </div>

                ) : (

                  result.suggestions.map(
                    (suggestion, index) => (

                      <div
                        key={index}
                        className="flex gap-3 rounded-xl bg-amber-50 p-4 text-sm text-amber-900"
                      >
                        <span>→</span>
                        <span>{suggestion}</span>
                      </div>

                    )
                  )

                )}

              </div>

            </div>
{/* AI IMPROVEMENT */}

<div className="mt-6 rounded-2xl bg-white p-8 shadow-sm">

  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

    <div className="flex items-center gap-3">

      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-lg">
        ✨
      </div>

      <div>
        <h3 className="font-bold">
          Improve My Post
        </h3>

        <p className="text-sm text-slate-500">
          Generate a more engaging version using AI.
        </p>
      </div>

    </div>

    {!rewritten && (
      <button
        onClick={improvePost}
        disabled={rewriteLoading}
        className="rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {rewriteLoading
          ? "Improving..."
          : "✨ Improve My Post"}
      </button>
    )}

  </div>

  {rewriteLoading && (
    <div className="mt-6 rounded-xl bg-blue-50 p-5 text-center text-sm text-blue-700">
      🤖 AI is analyzing your content and creating an optimized version...
    </div>
  )}

  {rewritten && (
    <>
      <div className="mt-7 grid gap-6 lg:grid-cols-2">

        {/* ORIGINAL */}

        <div>

          <p className="mb-3 text-sm font-semibold text-slate-500">
            ORIGINAL
          </p>

          <div className="min-h-48 whitespace-pre-wrap rounded-xl bg-slate-50 p-5 text-sm leading-7 text-slate-700">
            {result?.text}
          </div>

        </div>

        {/* AI VERSION */}

        <div>

          <p className="mb-3 text-sm font-semibold text-blue-600">
            AI-OPTIMIZED VERSION
          </p>

          <div className="min-h-48 whitespace-pre-wrap rounded-xl border border-blue-100 bg-blue-50 p-5 text-sm leading-7 text-slate-800">
            {rewritten.rewritten_text}
          </div>

        </div>

      </div>

      {/* CHANGES */}

      <div className="mt-6">

        <p className="mb-3 text-sm font-semibold">
          What changed
        </p>

        <div className="space-y-2">

          {rewritten.changes.map((change, index) => (

            <div
              key={index}
              className="flex gap-3 rounded-lg bg-green-50 p-3 text-sm text-green-800"
            >
              <span>✓</span>
              <span>{change}</span>
            </div>

          ))}

        </div>

      </div>
    </>
  )}

</div>
            {/* EXTRACTED TEXT */}

            <div className="mt-6 rounded-2xl bg-white p-8 shadow-sm">

              <h3 className="text-lg font-bold">
                Extracted Content
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Text extracted from your uploaded document.
              </p>

              <div className="mt-5 max-h-80 overflow-y-auto whitespace-pre-wrap rounded-xl bg-slate-50 p-6 text-sm leading-7 text-slate-700">
                {result.text}
              </div>

            </div>

          </div>

        )}

      </main>

      <footer className="border-t bg-white py-6 text-center text-xs text-slate-400">
        SocialLens • Social Media Content Analyzer
      </footer>

    </div>
  );
}


function Feature({
  icon,
  title,
  text,
}: {
  icon: string;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-xl border bg-white p-5 text-center">

      <div className="text-2xl">
        {icon}
      </div>

      <h3 className="mt-3 text-sm font-semibold">
        {title}
      </h3>

      <p className="mt-1 text-xs text-slate-500">
        {text}
      </p>

    </div>
  );
}


function Metric({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="rounded-xl bg-slate-50 p-4">

      <p className="text-xs text-slate-500">
        {label}
      </p>

      <p className="mt-1 text-xl font-bold text-slate-900">
        {value}
      </p>

    </div>
  );
}


export default App;