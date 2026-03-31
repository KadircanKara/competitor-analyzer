import { ComparisonSection } from "@/lib/types";

interface SectionAccordionProps {
  title: string;
  section: ComparisonSection;
}

export function SectionAccordion({ title, section }: SectionAccordionProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <details className="group">
        <summary className="px-6 py-4 cursor-pointer flex items-center justify-between hover:bg-gray-50 transition">
          <div className="flex items-center gap-3">
            <h3 className="font-medium text-gray-900">{title}</h3>
            {section.winner && (
              <span className="text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full font-medium">
                Winner: {section.winner}
              </span>
            )}
          </div>
          <svg
            className="w-5 h-5 text-gray-400 transition-transform group-open:rotate-180"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </summary>
        <div className="px-6 pb-6 border-t border-gray-100 pt-4">
          <p className="text-gray-600 mb-4">{section.summary}</p>

          <div className="space-y-3">
            {section.details.map((d) => (
              <div
                key={d.competitorName}
                className="border border-gray-100 rounded-lg p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">
                    {d.competitorName}
                  </h4>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded-full"
                        style={{ width: `${d.rating * 10}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-blue-600">
                      {d.rating}/10
                    </span>
                  </div>
                </div>
                <p className="text-sm text-gray-600">{d.analysis}</p>
              </div>
            ))}
          </div>

          {section.reasoning && (
            <div className="mt-4 bg-amber-50 rounded-lg p-3">
              <p className="text-sm text-amber-800">
                <span className="font-medium">Why {section.winner} wins:</span>{" "}
                {section.reasoning}
              </p>
            </div>
          )}
        </div>
      </details>
    </div>
  );
}
