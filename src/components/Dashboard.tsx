"use client";

import { useState } from "react";
import { CompetitorAnalysis, ScrapedData } from "@/lib/types";
import { ComparisonCard } from "./ComparisonCard";
import { SectionAccordion } from "./SectionAccordion";
import { FeatureComparisonTable } from "./FeatureComparisonTable";
import { PricingComparison } from "./PricingComparison";
import { ReportView } from "./ReportView";

interface DashboardProps {
  analysis: CompetitorAnalysis;
  scrapedData: ScrapedData[];
  onReset: () => void;
}

type Tab = "dashboard" | "report";

export function Dashboard({ analysis, onReset }: DashboardProps) {
  const [tab, setTab] = useState<Tab>("dashboard");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">
            Competitor Analysis
          </h1>
          <div className="flex items-center gap-4">
            <div className="flex rounded-lg border border-gray-300 overflow-hidden">
              <button
                onClick={() => setTab("dashboard")}
                className={`px-4 py-2 text-sm font-medium transition cursor-pointer ${
                  tab === "dashboard"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-50"
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setTab("report")}
                className={`px-4 py-2 text-sm font-medium transition cursor-pointer ${
                  tab === "report"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-50"
                }`}
              >
                Full Report
              </button>
            </div>
            <button
              onClick={onReset}
              className="px-4 py-2 text-sm font-medium text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition cursor-pointer"
            >
              New Analysis
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {tab === "dashboard" ? (
          <DashboardView analysis={analysis} />
        ) : (
          <ReportView report={analysis.report} />
        )}
      </main>
    </div>
  );
}

function DashboardView({ analysis }: { analysis: CompetitorAnalysis }) {
  return (
    <div className="space-y-8">
      {/* Executive Summary */}
      <section className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">
          Executive Summary
        </h2>
        <p className="text-gray-600 leading-relaxed whitespace-pre-line">
          {analysis.overallSummary}
        </p>
      </section>

      {/* Competitor Cards */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Competitor Profiles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {analysis.competitors.map((comp) => (
            <ComparisonCard key={comp.url} competitor={comp} />
          ))}
        </div>
      </section>

      {/* Comparison Sections */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-gray-900 mb-1">
          Detailed Comparisons
        </h2>

        <SectionAccordion
          title="Positioning"
          section={analysis.comparisons.positioning}
        />

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <details className="group">
            <summary className="px-6 py-4 cursor-pointer flex items-center justify-between hover:bg-gray-50 transition">
              <div className="flex items-center gap-3">
                <h3 className="font-medium text-gray-900">Pricing</h3>
              </div>
              <svg
                className="w-5 h-5 text-gray-400 transition-transform group-open:rotate-180"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <div className="px-6 pb-6 border-t border-gray-100 pt-4">
              <p className="text-gray-600 mb-4">
                {analysis.comparisons.pricing.summary}
              </p>
              <PricingComparison pricing={analysis.comparisons.pricing} />
              <p className="text-sm text-gray-500 mt-4 italic">
                {analysis.comparisons.pricing.valueAnalysis}
              </p>
            </div>
          </details>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <details className="group">
            <summary className="px-6 py-4 cursor-pointer flex items-center justify-between hover:bg-gray-50 transition">
              <div className="flex items-center gap-3">
                <h3 className="font-medium text-gray-900">Features</h3>
              </div>
              <svg
                className="w-5 h-5 text-gray-400 transition-transform group-open:rotate-180"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <div className="px-6 pb-6 border-t border-gray-100 pt-4">
              <p className="text-gray-600 mb-4">
                {analysis.comparisons.features.summary}
              </p>
              <FeatureComparisonTable features={analysis.comparisons.features} />
            </div>
          </details>
        </div>

        <SectionAccordion
          title="Target Audience"
          section={analysis.comparisons.targetAudience}
        />
        <SectionAccordion
          title="UX & Design"
          section={analysis.comparisons.uxDesign}
        />

        {/* SEO Section */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <details className="group">
            <summary className="px-6 py-4 cursor-pointer flex items-center justify-between hover:bg-gray-50 transition">
              <div className="flex items-center gap-3">
                <h3 className="font-medium text-gray-900">SEO</h3>
              </div>
              <svg
                className="w-5 h-5 text-gray-400 transition-transform group-open:rotate-180"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <div className="px-6 pb-6 border-t border-gray-100 pt-4">
              <p className="text-gray-600 mb-4">
                {analysis.comparisons.seo.summary}
              </p>
              <div className="space-y-4">
                {analysis.comparisons.seo.details.map((d) => (
                  <div
                    key={d.competitorName}
                    className="border border-gray-100 rounded-lg p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">
                        {d.competitorName}
                      </h4>
                      <span className="text-sm font-semibold text-blue-600">
                        {d.rating}/10
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p>
                        <span className="font-medium">Title:</span>{" "}
                        {d.titleTag}
                      </p>
                      <p>
                        <span className="font-medium">Meta:</span>{" "}
                        {d.metaDescription}
                      </p>
                      <p>
                        <span className="font-medium">Headings:</span>{" "}
                        {d.headingStructure}
                      </p>
                      <p>
                        <span className="font-medium">Content:</span>{" "}
                        {d.contentQuality}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </details>
        </div>
      </section>
    </div>
  );
}
