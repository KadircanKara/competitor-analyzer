import { ScrapedData } from "./types";

const MAX_CONTENT_LENGTH = 15000;

export function buildAnalysisPrompt(scrapedData: ScrapedData[]): string {
  const competitorSections = scrapedData
    .map(
      (data, i) => `
<competitor_${i + 1}>
<url>${data.url}</url>
<page_title>${data.metadata.title}</page_title>
<page_content>
${data.markdown.slice(0, MAX_CONTENT_LENGTH)}
</page_content>
</competitor_${i + 1}>`
    )
    .join("\n");

  return `You are an expert marketing strategist and competitive analyst. You have been given the website content of 3 competing companies. Perform a comprehensive competitive analysis.

${competitorSections}

Analyze these three competitors and produce a structured JSON response. Be specific, cite actual content from the websites, and provide actionable insights. Do not be generic — reference actual product names, features, pricing, and messaging you found.

Your response must be valid JSON matching this exact structure:

{
  "competitors": [
    {
      "url": "string - the competitor URL",
      "name": "string - company/product name extracted from the site",
      "tagline": "string - their main tagline or headline",
      "positioning": "string - 2-3 sentence summary of how they position themselves",
      "targetAudience": "string - who they are targeting based on messaging and features",
      "strengths": ["string array - 3-5 key strengths"],
      "weaknesses": ["string array - 3-5 key weaknesses or gaps"],
      "uniqueSellingPoints": ["string array - 2-3 things that make them unique"]
    }
  ],
  "comparisons": {
    "positioning": {
      "summary": "string - overall comparison of positioning strategies",
      "details": [
        { "competitorName": "string", "analysis": "string - detailed positioning analysis", "rating": "number 1-10" }
      ],
      "winner": "string - which competitor has the strongest positioning",
      "reasoning": "string - why they win"
    },
    "pricing": {
      "summary": "string - overall pricing comparison",
      "tiers": [
        {
          "competitorName": "string",
          "plans": [
            { "name": "string", "price": "string", "features": ["string"], "isPopular": false }
          ],
          "freeTrialAvailable": true,
          "pricingModel": "string - per-seat, usage-based, flat-rate, etc."
        }
      ],
      "valueAnalysis": "string - which offers the best value and why"
    },
    "features": {
      "categories": [
        {
          "categoryName": "string",
          "features": [
            {
              "featureName": "string",
              "availability": [
                { "competitorName": "string", "available": true, "notes": "optional string" }
              ]
            }
          ]
        }
      ],
      "summary": "string"
    },
    "targetAudience": {
      "summary": "string",
      "details": [{ "competitorName": "string", "analysis": "string", "rating": "number 1-10" }],
      "winner": "string",
      "reasoning": "string"
    },
    "uxDesign": {
      "summary": "string",
      "details": [{ "competitorName": "string", "analysis": "string", "rating": "number 1-10" }],
      "winner": "string",
      "reasoning": "string"
    },
    "seo": {
      "summary": "string",
      "details": [
        {
          "competitorName": "string",
          "titleTag": "string",
          "metaDescription": "string",
          "headingStructure": "string",
          "contentQuality": "string",
          "rating": "number 1-10"
        }
      ]
    }
  },
  "overallSummary": "string - 3-5 paragraph executive summary of the competitive landscape",
  "report": "string - A comprehensive markdown-formatted report (2000+ words) covering all analysis areas with headers, bullet points, tables, and actionable recommendations. This should be a standalone document suitable for sharing with stakeholders."
}

Important instructions:
- Return ONLY valid JSON, no markdown code fences, no explanatory text before or after.
- If pricing information is not found on a competitor's page, note "Pricing not publicly available" rather than guessing.
- The "report" field should be a complete, well-structured markdown document that could be shared as a standalone competitive analysis report.
- Be specific and reference actual content. Do not be generic.
- Rate competitors honestly on a 1-10 scale based on evidence from their websites.
- The "available" field in features can be true, false, or "partial".`;
}
