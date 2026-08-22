type Rewritten = {
  rewritten_text: string;
  changes: string[];
  ai_available: boolean;
};

type Props = {
  result: {
    text: string;
    platform: string;
  };

  rewritten: Rewritten | null;
  loading: boolean;
  error: string;

  improvePost: () => void;
  onBack: () => void;
};

function ImprovePage({
  result,
  rewritten,
  loading,
  error,
  improvePost,
  onBack,
}: Props) {
  const copyText = async () => {
    if (!rewritten) return;

    await navigator.clipboard.writeText(
      rewritten.rewritten_text
    );
  };

  return (
    <div className="mx-auto max-w-6xl">

      {/* HEADER */}
      <div className="mb-8">

        <button
          onClick={onBack}
          className="mb-5 text-sm font-medium text-slate-500 hover:text-slate-900"
        >
          ← Back to Analysis
        </button>

        <div className="flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
            ✨
          </div>

          <div>
            <p className="text-sm font-semibold text-blue-600">
              AI OPTIMIZATION
            </p>

            <h2 className="text-3xl font-bold text-slate-900">
              Improve Your Post
            </h2>
          </div>

        </div>

        <p className="mt-3 max-w-2xl text-sm text-slate-500">
          Gemini analyzes your original content and creates a
          platform-optimized version while preserving your message.
        </p>

      </div>

      {/* GENERATE */}
      {!rewritten && !loading && (
        <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-10 text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm">
            🤖
          </div>

          <h3 className="mt-5 text-xl font-bold">
            Ready to optimize?
          </h3>

          <p className="mx-auto mt-2 max-w-lg text-sm text-slate-500">
            Generate an improved {result.platform} version
            with a stronger hook, readability and engagement.
          </p>

          <button
            onClick={improvePost}
            className="mt-7 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            ✨ Generate Improved Post
          </button>

        </div>
      )}

      {/* LOADING */}
      {loading && (
        <div className="rounded-2xl bg-blue-50 p-12 text-center">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-2xl">
            🤖
          </div>

          <h3 className="mt-5 font-bold text-blue-900">
            AI is working...
          </h3>

          <p className="mt-2 text-sm text-blue-700">
            Gemini is optimizing your content.
          </p>

        </div>
      )}

      {/* ERROR */}
      {error && (
        <div className="mt-5 rounded-xl bg-red-50 p-4 text-center text-sm text-red-600">
          ⚠ {error}
        </div>
      )}

      {/* RESULTS */}
      {rewritten && (
        <div>

          {/* STATUS */}
          <div className="mb-6 flex items-center justify-between rounded-xl border bg-white p-4">

            <div className="flex items-center gap-3">

              <span className="text-xl">
                {rewritten.ai_available
                  ? "✅"
                  : "⚠️"}
              </span>

              <div>
                <p className="text-sm font-semibold">
                  {rewritten.ai_available
                    ? "AI optimization complete"
                    : "AI fallback recommendations"}
                </p>

                <p className="text-xs text-slate-500">
                  Platform: {result.platform}
                </p>
              </div>

            </div>

            <button
              onClick={copyText}
              className="rounded-lg border bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50"
            >
              📋 Copy
            </button>

          </div>

          {/* BEFORE / AFTER */}
          <div className="grid gap-6 lg:grid-cols-2">

            {/* ORIGINAL */}
            <div className="rounded-2xl bg-white p-7 shadow-sm">

              <div className="mb-4 flex items-center justify-between">

                <h3 className="text-sm font-bold text-slate-500">
                  ORIGINAL POST
                </h3>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500">
                  Before
                </span>

              </div>

              <div className="min-h-64 whitespace-pre-wrap rounded-xl bg-slate-50 p-6 text-sm leading-7 text-slate-700">
                {result.text}
              </div>

            </div>

            {/* IMPROVED */}
            <div className="rounded-2xl border border-blue-100 bg-white p-7 shadow-sm">

              <div className="mb-4 flex items-center justify-between">

                <h3 className="text-sm font-bold text-blue-600">
                  AI-OPTIMIZED POST
                </h3>

                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-600">
                  After
                </span>

              </div>

              <div className="min-h-64 whitespace-pre-wrap rounded-xl bg-blue-50 p-6 text-sm leading-7 text-slate-800">
                {rewritten.rewritten_text}
              </div>

              <button
                onClick={copyText}
                className="mt-4 w-full rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white hover:bg-slate-800"
              >
                📋 Copy Improved Post
              </button>

            </div>

          </div>

          {/* CHANGES */}
          <div className="mt-6 rounded-2xl bg-white p-8 shadow-sm">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50">
                ✓
              </div>

              <div>
                <h3 className="font-bold">
                  What AI changed
                </h3>

                <p className="text-sm text-slate-500">
                  Key improvements made to your content
                </p>
              </div>

            </div>

            <div className="mt-6 grid gap-3">

              {rewritten.changes.map(
                (change, index) => (

                  <div
                    key={index}
                    className="flex gap-3 rounded-xl bg-green-50 p-4 text-sm text-green-800"
                  >
                    <span className="font-bold">
                      ✓
                    </span>

                    <span>
                      {change}
                    </span>
                  </div>

                )
              )}

            </div>

          </div>

          {/* AGAIN */}
          <div className="mt-6 flex justify-center">

            <button
              onClick={onBack}
              className="rounded-xl border bg-white px-6 py-3 text-sm font-semibold hover:bg-slate-50"
            >
              ← Return to Analysis
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default ImprovePage;