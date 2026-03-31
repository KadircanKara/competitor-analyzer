"use client";

import { useState, useCallback } from "react";
import {
  AnalysisState,
  AnalysisStep,
  CompetitorAnalysis,
  ScrapedData,
} from "@/lib/types";

export function useAnalysis() {
  const [state, setState] = useState<AnalysisState>({
    step: "idle",
    scrapedData: [],
    analysis: null,
    error: null,
  });

  const reset = useCallback(() => {
    setState({ step: "idle", scrapedData: [], analysis: null, error: null });
  }, []);

  const startAnalysis = useCallback(async (urls: string[]) => {
    setState({
      step: "scraping-1",
      scrapedData: [],
      analysis: null,
      error: null,
    });

    try {
      // Phase 1: Scrape all 3 URLs sequentially for progress feedback
      const scrapedResults: ScrapedData[] = [];

      for (let i = 0; i < urls.length; i++) {
        setState((prev) => ({
          ...prev,
          step: `scraping-${i + 1}` as AnalysisStep,
        }));

        const res = await fetch("/api/scrape", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: urls[i] }),
        });

        if (!res.ok) {
          throw new Error(`Failed to scrape ${urls[i]}`);
        }

        const data: ScrapedData = await res.json();
        if (!data.success) {
          throw new Error(
            `Failed to scrape ${urls[i]}: ${data.error || "Unknown error"}`
          );
        }
        scrapedResults.push(data);
      }

      setState((prev) => ({
        ...prev,
        step: "scraping-complete",
        scrapedData: scrapedResults,
      }));

      // Phase 2: Send to Claude for analysis (streaming)
      setState((prev) => ({ ...prev, step: "analyzing" }));

      const analysisRes = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scrapedData: scrapedResults }),
      });

      if (!analysisRes.ok) {
        const errData = await analysisRes.json().catch(() => null);
        throw new Error(errData?.error || "Analysis request failed");
      }

      const reader = analysisRes.body!.getReader();
      const decoder = new TextDecoder();
      let fullText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        fullText += decoder.decode(value, { stream: true });
      }

      // Clean up potential markdown fences around JSON
      let jsonText = fullText.trim();
      if (jsonText.startsWith("```")) {
        jsonText = jsonText.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
      }

      const analysis = JSON.parse(jsonText) as CompetitorAnalysis;
      setState({
        step: "complete",
        scrapedData: scrapedResults,
        analysis,
        error: null,
      });
    } catch (err) {
      setState((prev) => ({
        ...prev,
        step: "error",
        error:
          err instanceof Error ? err.message : "An unexpected error occurred",
      }));
    }
  }, []);

  return { ...state, startAnalysis, reset };
}
