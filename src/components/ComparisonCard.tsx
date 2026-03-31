import { CompetitorProfile } from "@/lib/types";

interface ComparisonCardProps {
  competitor: CompetitorProfile;
}

export function ComparisonCard({ competitor }: ComparisonCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          {competitor.name}
        </h3>
        <a
          href={competitor.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-blue-500 hover:underline break-all"
        >
          {competitor.url}
        </a>
      </div>

      <p className="text-sm italic text-gray-500 mb-3">
        &ldquo;{competitor.tagline}&rdquo;
      </p>

      <p className="text-sm text-gray-600 mb-4">{competitor.positioning}</p>

      <div className="text-xs text-gray-500 mb-4">
        <span className="font-medium text-gray-700">Target:</span>{" "}
        {competitor.targetAudience}
      </div>

      {/* USPs */}
      <div className="mb-4">
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
          Unique Selling Points
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {competitor.uniqueSellingPoints.map((usp, i) => (
            <span
              key={i}
              className="inline-block bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full"
            >
              {usp}
            </span>
          ))}
        </div>
      </div>

      {/* Strengths */}
      <div className="mb-3">
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
          Strengths
        </h4>
        <ul className="space-y-1">
          {competitor.strengths.map((s, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
              <span className="text-green-500 mt-0.5 shrink-0">+</span>
              {s}
            </li>
          ))}
        </ul>
      </div>

      {/* Weaknesses */}
      <div className="mt-auto">
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
          Weaknesses
        </h4>
        <ul className="space-y-1">
          {competitor.weaknesses.map((w, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
              <span className="text-red-400 mt-0.5 shrink-0">-</span>
              {w}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
