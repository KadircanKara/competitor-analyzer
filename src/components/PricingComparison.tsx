import { PricingComparison as PricingComparisonType } from "@/lib/types";

interface PricingComparisonProps {
  pricing: PricingComparisonType;
}

export function PricingComparison({ pricing }: PricingComparisonProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {pricing.tiers.map((tier) => (
        <div
          key={tier.competitorName}
          className="border border-gray-200 rounded-lg p-4"
        >
          <h4 className="font-semibold text-gray-900 mb-1">
            {tier.competitorName}
          </h4>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
              {tier.pricingModel}
            </span>
            {tier.freeTrialAvailable && (
              <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded">
                Free trial
              </span>
            )}
          </div>

          <div className="space-y-3">
            {tier.plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-lg p-3 text-sm ${
                  plan.isPopular
                    ? "bg-blue-50 border border-blue-200"
                    : "bg-gray-50"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-gray-900">{plan.name}</span>
                  <span className="font-semibold text-gray-900">
                    {plan.price}
                  </span>
                </div>
                {plan.isPopular && (
                  <span className="text-xs text-blue-600 font-medium">
                    Most Popular
                  </span>
                )}
                <ul className="mt-2 space-y-1">
                  {plan.features.slice(0, 4).map((f, i) => (
                    <li key={i} className="text-xs text-gray-500 flex items-start gap-1">
                      <span className="text-green-500 shrink-0">&#10003;</span>
                      {f}
                    </li>
                  ))}
                  {plan.features.length > 4 && (
                    <li className="text-xs text-gray-400">
                      +{plan.features.length - 4} more
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
