"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ExportButton } from "./ExportButton";

interface ReportViewProps {
  report: string;
}

export function ReportView({ report }: ReportViewProps) {
  return (
    <div>
      <div className="flex justify-end mb-4 gap-2">
        <ExportButton report={report} />
        <button
          onClick={() => window.print()}
          className="px-4 py-2 text-sm font-medium text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition cursor-pointer"
        >
          Print / Save PDF
        </button>
      </div>
      <article className="bg-white rounded-xl border border-gray-200 p-8 prose prose-gray max-w-none print:border-none print:shadow-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{report}</ReactMarkdown>
      </article>
    </div>
  );
}
