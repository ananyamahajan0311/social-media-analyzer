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

type Props = {
  result: Result;
  onImprove: () => void;
  onReset: () => void;
};

function AnalysisPage({
  result,
  onImprove,
  onReset,
}: Props) {
  return (
    <div>

      {/* HEADER */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <p className="text-sm font-semibold text-blue-600">
            {result.platform.toUpperCase()}
          </p>

          <h2 className="mt-1 text-3xl font-bold text-slate-900">
            Content Analysis
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Here's how your content performs.
          </p>
        </div>

        <button
          onClick={onReset}
          className="rounded-xl border bg-white px-5 py-2.5 text-sm font-medium hover:bg-slate-50"
        >
          ← Analyze Another
        </button>

      </div>

      {/* SCORE + METRICS */}
      <div className="grid gap-6 lg:grid-cols-3">

        {/* SCORE */}
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm">

          <p className="text-sm font-medium text-slate-500">
            Engagement Score
          </p>

          <div className="mt-6 flex justify-center">

            <div className="flex h-44 w-44 items-center justify-center rounded-full border-[14px] border-blue-100">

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

          <p className="mt-5 font-semibold">
            {result.score >= 80
              ? "Excellent content! 🚀"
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

      {/* SENTIMENT */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">

        <div className="rounded-2xl bg-white p-8 shadow-sm">

          <p className="text-sm font-medium text-slate-500">
            Overall Sentiment
          </p>

          <div className="mt-4 flex items-center gap-4">

            <span className="text-4xl">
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

          <p className="mt-4 text-2xl font-bold">
            {result.sentiment.tone}
          </p>

          <p className="mt-2 text-sm text-slate-500">
            Based on language and emotional signals.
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

      {/* RECOMMENDATIONS */}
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
              ✓ Your content looks strong.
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

      {/* AI CTA */}
      <div className="mt-6 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white p-8">

        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

          <div>

            <div className="flex items-center gap-2">
              <span className="text-xl">✨</span>

              <h3 className="font-bold text-slate-900">
                Ready to improve your post?
              </h3>
            </div>

            <p className="mt-2 text-sm text-slate-500">
              Let Gemini create a more engaging version
              while preserving your original message.
            </p>

          </div>

          <button
            onClick={onImprove}
            className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800"
          >
            ✨ Improve with AI →
          </button>

        </div>

      </div>

      {/* EXTRACTED CONTENT */}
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

export default AnalysisPage;