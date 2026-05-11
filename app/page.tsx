"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { examples } from "@/lib/data";
import { generateCommitMessage } from "@/lib/utils";
import { OutputCard } from "@/lib/components/OutputCard";
import { ExampleButton } from "@/lib/components/ExampleButton";

export default function HomePage() {
  const [diffInput, setDiffInput] = useState("");
  const [commitMessage, setCommitMessage] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleGenerate = useCallback(() => {
    const trimmed = diffInput.trim();
    if (!trimmed) {
      setError("Please paste a git diff to analyze.");
      setCommitMessage("");
      return;
    }
    setError(null);
    setIsGenerating(true);
    // Simulate a short delay to feel like real processing
    setTimeout(() => {
      try {
        const result = generateCommitMessage(trimmed);
        setCommitMessage(result);
      } catch (e) {
        setError("Could not parse diff. Make sure it's a valid git diff.");
        setCommitMessage("");
      } finally {
        setIsGenerating(false);
      }
    }, 200);
  }, [diffInput]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        handleGenerate();
      }
    },
    [handleGenerate]
  );

  const handleExampleClick = useCallback((exampleDiff: string) => {
    setDiffInput(exampleDiff);
    setCommitMessage("");
    setError(null);
    textareaRef.current?.focus();
  }, []);

  const handleClear = useCallback(() => {
    setDiffInput("");
    setCommitMessage("");
    setError(null);
    textareaRef.current?.focus();
  }, []);

  // Auto-generate when user presses Cmd+Enter
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        handleGenerate();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [handleGenerate]);

  return (
    <main className="min-h-screen bg-zinc-1050 text-zinc-100 font-mono">
      <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
        {/* Tight header */}
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-emerald-400 text-2xl">⚡</span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              commitgen
            </h1>
          </div>
          <p className="text-zinc-400 text-sm sm:text-base">
            Paste a git diff and get a conventional commit message in seconds.
          </p>
        </header>

        {/* Input area */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <label htmlFor="diff-input" className="text-xs uppercase tracking-widest text-zinc-500">
              Git diff input
            </label>
            <div className="flex gap-2">
              <button
                onClick={handleClear}
                className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                Clear
              </button>
            </div>
          </div>

          <textarea
            ref={textareaRef}
            id="diff-input"
            value={diffInput}
            onChange={(e) => {
              setDiffInput(e.target.value);
              setError(null);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Paste your git diff here..."
            rows={10}
            className="w-full bg-zinc-900 border border-zinc-700 rounded-lg p-4 text-sm font-mono text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-y"
            spellCheck={false}
          />

          {/* Example buttons */}
          <div className="flex flex-wrap gap-2">
            {examples.map((ex, i) => (
              <ExampleButton key={i} label={ex.label} onClick={() => handleExampleClick(ex.diff)} />
            ))}
          </div>

          {/* Action button */}
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full py-3 px-6 bg-emerald-600 hover:bg-emerald-500 disabled:bg-zinc-700 disabled:text-zinc-500 text-white font-semibold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-zinc-950"
          >
            {isGenerating ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Generating…
              </span>
            ) : (
              "Generate commit message"
            )}
          </button>

          {/* Keyboard shortcut hint */}
          <p className="text-xs text-zinc-600 text-center">
            Press <kbd className="px-1 py-0.5 bg-zinc-800 rounded text-zinc-400">⌘+Enter</kbd> to generate
          </p>
        </section>

        {/* Output area */}
        <section className="mt-8">
          {error && (
            <div className="bg-red-900/30 border border-red-700/50 rounded-lg p-4 text-sm text-red-300">
              {error}
            </div>
          )}
          {commitMessage && !error && (
            <OutputCard message={commitMessage} />
          )}
        </section>
      </div>
    </main>
  );
}
