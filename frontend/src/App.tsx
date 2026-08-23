import { useState } from "react";
import UploadPage from "./pages/UploadPage";
import AnalysisPage from "./pages/AnalysisPage";
import ImprovePage from "./pages/ImprovePage";

type Page = "upload" | "analysis" | "improve";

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

type Rewritten = {
  rewritten_text: string;
  changes: string[];
  ai_available: boolean;
};

function App() {
  const [page, setPage] = useState<Page>("upload");

  const [file, setFile] = useState<File | null>(null);
  const [platform, setPlatform] = useState("linkedin");

  const [result, setResult] = useState<Result | null>(null);
  const [rewritten, setRewritten] = useState<Rewritten | null>(null);

  const [loading, setLoading] = useState(false);
  const [improveLoading, setImproveLoading] = useState(false);

  const [error, setError] = useState("");
  const [improveError, setImproveError] = useState("");

  // -------------------------
  // ANALYZE CONTENT
  // -------------------------

  const analyzePost = async () => {
    if (!file) {
      setError("Please upload a file first.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const formData = new FormData();

      formData.append("file", file);
      formData.append("platform", platform);

      const response = await fetch(
        "http://127.0.0.1:8000/analyze",
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error("Failed to analyze content.");
      }

      const data = await response.json();

      setResult(data);
      setPage("analysis");

    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  // -------------------------
  // IMPROVE POST
  // -------------------------

  const improvePost = async () => {
  if (!file || !result) return;

  setImproveLoading(true);
  setImproveError("");

  try {
    const formData = new FormData();

    formData.append("file", file);
    formData.append("platform", result.platform);

    const response = await fetch(
      "http://127.0.0.1:8000/rewrite",
      {
        method: "POST",
        body: formData,
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        errorData.detail || "Failed to improve the post."
      );
    }

    const data = await response.json();

    setRewritten(data);

  } catch (err) {
    console.error(err);

    setImproveError(
      err instanceof Error
        ? err.message
        : "Failed to improve the post."
    );

  } finally {
    setImproveLoading(false);
  }
};

  // -------------------------
  // RESET
  // -------------------------

  const reset = () => {
    setPage("upload");
    setFile(null);
    setResult(null);
    setRewritten(null);
    setError("");
    setImproveError("");
  };

  // -------------------------
  // NAVIGATION
  // -------------------------

  const openImprovePage = () => {
    setRewritten(null);
    setImproveError("");
    setPage("improve");
  };

  const backToAnalysis = () => {
    setPage("analysis");
  };

  // -------------------------
  // HEADER
  // -------------------------

  return (
    <div className="min-h-screen bg-slate-50">

      {/* NAVBAR */}

      <header className="border-b bg-white">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <button
            onClick={() => {
              if (page === "upload") {
                return;
              }

              setPage("upload");
            }}
            className="flex items-center gap-3"
          >

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl">
              📊
            </div>

            <div className="text-left">
              <h1 className="text-lg font-bold text-slate-900">
                Social Media Analyzer
              </h1>

              <p className="text-xs text-slate-500">
                AI-powered content optimization
              </p>
            </div>

          </button>

          {/* PAGE INDICATOR */}

          <div className="hidden items-center gap-2 sm:flex">

            <Step
              number="1"
              label="Upload"
              active={page === "upload"}
            />

            <div className="h-px w-8 bg-slate-200" />

            <Step
              number="2"
              label="Analysis"
              active={page === "analysis"}
            />

            <div className="h-px w-8 bg-slate-200" />

            <Step
              number="3"
              label="Improve"
              active={page === "improve"}
            />

          </div>

        </div>

      </header>

      {/* MAIN */}

      <main className="mx-auto max-w-7xl px-6 py-10">

        {/* PAGE 1 */}

        {page === "upload" && (
          <UploadPage
            file={file}
            platform={platform}
            loading={loading}
            error={error}
            setFile={setFile}
            setPlatform={setPlatform}
            setError={setError}
            analyzePost={analyzePost}
          />
        )}

        {/* PAGE 2 */}

        {page === "analysis" && result && (
          <AnalysisPage
            result={result}
            onImprove={openImprovePage}
            onReset={reset}
          />
        )}

        {/* PAGE 3 */}

        {page === "improve" && result && (
          <ImprovePage
            result={result}
            rewritten={rewritten}
            loading={improveLoading}
            error={improveError}
            improvePost={improvePost}
            onBack={backToAnalysis}
          />
        )}

      </main>

      {/* FOOTER */}

      <footer className="border-t bg-white">

        <div className="mx-auto max-w-7xl px-6 py-5 text-center text-xs text-slate-400">
          AI-powered social media content analysis and optimization
        </div>

      </footer>

    </div>
  );
}

function Step({
  number,
  label,
  active,
}: {
  number: string;
  label: string;
  active: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-2 text-sm font-medium ${
        active
          ? "text-blue-600"
          : "text-slate-400"
      }`}
    >

      <div
        className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
          active
            ? "bg-blue-600 text-white"
            : "bg-slate-100 text-slate-400"
        }`}
      >
        {number}
      </div>

      <span>{label}</span>

    </div>
  );
}

export default App;