"use client";

import { useAnalysis } from "@/hooks/useAnalysis";
import { CompetitorForm } from "@/components/CompetitorForm";
import { AnalysisProgress } from "@/components/AnalysisProgress";
import { Dashboard } from "@/components/Dashboard";

export default function Home() {
  const { step, analysis, scrapedData, error, startAnalysis, reset } =
    useAnalysis();

  if (step === "idle" || step === "error") {
    return <CompetitorForm onSubmit={startAnalysis} error={error} />;
  }

  if (step === "complete" && analysis) {
    return (
      <Dashboard analysis={analysis} scrapedData={scrapedData} onReset={reset} />
    );
  }

  return <AnalysisProgress step={step} />;
}
