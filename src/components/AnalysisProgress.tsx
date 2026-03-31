"use client";

import { AnalysisStep } from "@/lib/types";

interface AnalysisProgressProps {
  step: AnalysisStep;
}

const steps: { key: AnalysisStep; label: string }[] = [
  { key: "scraping-1", label: "Scraping Competitor 1" },
  { key: "scraping-2", label: "Scraping Competitor 2" },
  { key: "scraping-3", label: "Scraping Competitor 3" },
  { key: "analyzing", label: "Analyzing with Claude" },
];

const stepOrder: AnalysisStep[] = [
  "scraping-1",
  "scraping-2",
  "scraping-3",
  "scraping-complete",
  "analyzing",
  "complete",
];

function getStepIndex(step: AnalysisStep): number {
  return stepOrder.indexOf(step);
}

export function AnalysisProgress({ step }: AnalysisProgressProps) {
  const currentIndex = getStepIndex(step);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-8 text-gray-900">
          Analyzing Competitors
        </h2>

        <div className="space-y-4">
          {steps.map((s, i) => {
            const sIndex = getStepIndex(s.key);
            const isActive = step === s.key || (s.key === "analyzing" && step === "analyzing");
            const isDone = currentIndex > sIndex;

            return (
              <div key={s.key} className="flex items-center gap-4">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                    isDone
                      ? "bg-green-500 text-white"
                      : isActive
                        ? "bg-blue-500 text-white animate-pulse"
                        : "bg-gray-200 text-gray-400"
                  }`}
                >
                  {isDone ? (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <span className="text-sm font-medium">{i + 1}</span>
                  )}
                </div>
                <span
                  className={`text-sm font-medium ${
                    isDone
                      ? "text-green-700"
                      : isActive
                        ? "text-blue-700"
                        : "text-gray-400"
                  }`}
                >
                  {s.label}
                  {isActive && (
                    <span className="ml-2 inline-block">
                      <span className="animate-pulse">...</span>
                    </span>
                  )}
                </span>
              </div>
            );
          })}
        </div>

        <p className="text-center text-sm text-gray-400 mt-8">
          This may take up to a minute. Please don&apos;t close this tab.
        </p>
      </div>
    </div>
  );
}
