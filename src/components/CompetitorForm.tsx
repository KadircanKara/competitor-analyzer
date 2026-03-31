"use client";

import { useState } from "react";

interface CompetitorFormProps {
  onSubmit: (urls: string[]) => void;
  error?: string | null;
}

function isValidUrl(str: string): boolean {
  try {
    const url = new URL(str);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function CompetitorForm({ onSubmit, error }: CompetitorFormProps) {
  const [urls, setUrls] = useState(["", "", ""]);

  const allValid = urls.every((u) => isValidUrl(u));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (allValid) onSubmit(urls);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-3">
            Competitor Analyzer
          </h1>
          <p className="text-lg text-gray-500">
            Enter three competitor websites to get an AI-powered comparative
            analysis of their positioning, pricing, features, and more.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {urls.map((url, i) => (
            <div key={i}>
              <label
                htmlFor={`url-${i}`}
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Competitor {i + 1}
              </label>
              <input
                id={`url-${i}`}
                type="url"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => {
                  const next = [...urls];
                  next[i] = e.target.value;
                  setUrls(next);
                }}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition"
              />
              {url && !isValidUrl(url) && (
                <p className="text-sm text-red-500 mt-1">
                  Enter a valid URL starting with https://
                </p>
              )}
            </div>
          ))}

          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={!allValid}
            className="w-full rounded-lg bg-blue-600 px-4 py-3 text-white font-medium hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
          >
            Analyze Competitors
          </button>
        </form>
      </div>
    </div>
  );
}
