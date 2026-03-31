import { FeatureComparison } from "@/lib/types";

interface FeatureComparisonTableProps {
  features: FeatureComparison;
}

export function FeatureComparisonTable({
  features,
}: FeatureComparisonTableProps) {
  // Collect all competitor names from the first feature's availability
  const competitorNames =
    features.categories[0]?.features[0]?.availability.map(
      (a) => a.competitorName
    ) ?? [];

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-3 font-medium text-gray-500">
              Feature
            </th>
            {competitorNames.map((name) => (
              <th
                key={name}
                className="text-center py-3 px-3 font-medium text-gray-500"
              >
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {features.categories.map((cat) => (
            <>
              <tr key={cat.categoryName}>
                <td
                  colSpan={competitorNames.length + 1}
                  className="py-2 px-3 font-semibold text-gray-900 bg-gray-50 text-xs uppercase tracking-wide"
                >
                  {cat.categoryName}
                </td>
              </tr>
              {cat.features.map((feat) => (
                <tr
                  key={feat.featureName}
                  className="border-b border-gray-50 hover:bg-gray-50 transition"
                >
                  <td className="py-2.5 px-3 text-gray-700">
                    {feat.featureName}
                  </td>
                  {feat.availability.map((a) => (
                    <td key={a.competitorName} className="text-center py-2.5 px-3">
                      {a.available === true ? (
                        <span className="text-green-500" title={a.notes}>
                          <svg className="w-5 h-5 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                      ) : a.available === "partial" ? (
                        <span
                          className="text-amber-500"
                          title={a.notes || "Partial"}
                        >
                          ~
                        </span>
                      ) : (
                        <span className="text-gray-300">
                          <svg className="w-5 h-5 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </>
          ))}
        </tbody>
      </table>
    </div>
  );
}
