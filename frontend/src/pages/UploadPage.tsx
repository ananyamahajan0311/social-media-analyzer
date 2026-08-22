import { useState } from "react";

type Props = {
  file: File | null;
  platform: string;
  loading: boolean;
  error: string;
  setFile: (file: File | null) => void;
  setPlatform: (platform: string) => void;
  setError: (error: string) => void;
  analyzePost: () => void;
};

function UploadPage({
  file,
  platform,
  loading,
  error,
  setFile,
  setPlatform,
  setError,
  analyzePost,
}: Props) {
  const [dragging, setDragging] = useState(false);

  const handleFile = (selectedFile: File | undefined) => {
    if (!selectedFile) return;

    const allowed = [
      "application/pdf",
      "image/png",
      "image/jpeg",
    ];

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

  return (
    <div className="mx-auto max-w-4xl">

      {/* HERO */}
      <div className="mb-10 text-center">

        <div className="mb-4 inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600">
          ✨ AI-powered content optimization
        </div>

        <h2 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Make every post
          <span className="text-blue-600"> count.</span>
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-slate-500">
          Upload your social media content and get an explainable
          engagement score, sentiment analysis and actionable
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
        className={`rounded-3xl border-2 border-dashed p-12 text-center transition ${
          dragging
            ? "border-blue-500 bg-blue-50"
            : "border-slate-300 bg-white"
        }`}
      >

        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50 text-4xl">
          📄
        </div>

        <h3 className="text-xl font-bold text-slate-900">
          Drop your content here
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Upload a PDF or image containing your social media post
        </p>

        <label className="mt-7 inline-block cursor-pointer rounded-xl bg-slate-900 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800">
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

        {/* FILE */}
        {file && (
          <div className="mx-auto mt-7 flex max-w-lg items-center justify-between rounded-xl border border-green-200 bg-green-50 p-4 text-left">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white">
                📎
              </div>

              <div>
                <p className="max-w-xs truncate text-sm font-semibold text-green-800">
                  {file.name}
                </p>

                <p className="mt-1 text-xs text-green-600">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>

            </div>

            <button
              onClick={() => setFile(null)}
              className="text-sm font-medium text-green-700 hover:underline"
            >
              Remove
            </button>

          </div>
        )}

      </div>

      {/* SETTINGS */}
      <div className="mt-6 rounded-2xl border bg-white p-7 shadow-sm">

        <div className="grid gap-6 md:grid-cols-2">

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Analyze for
            </label>

            <select
              value={platform}
              onChange={(e) =>
                setPlatform(e.target.value)
              }
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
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
          </div>

          <div className="flex items-end">

            <button
              onClick={analyzePost}
              disabled={loading || !file}
              className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? "Analyzing..."
                : "Analyze Content →"}
            </button>

          </div>

        </div>

        {loading && (
          <div className="mt-5 rounded-xl bg-blue-50 p-4 text-center text-sm text-blue-700">
            <span className="mr-2">⏳</span>
            Extracting text and analyzing engagement...
          </div>
        )}

        {error && (
          <div className="mt-5 rounded-xl bg-red-50 p-4 text-center text-sm text-red-600">
            ⚠ {error}
          </div>
        )}

      </div>

      {/* FEATURES */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">

        <Feature
          icon="📊"
          title="Engagement Score"
          text="Measure content effectiveness."
        />

        <Feature
          icon="💡"
          title="Actionable Tips"
          text="Get specific improvements."
        />

        <Feature
          icon="🤖"
          title="AI Optimization"
          text="Rewrite content with Gemini."
        />

      </div>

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
    <div className="rounded-2xl border bg-white p-6 text-center shadow-sm">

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

export default UploadPage;