// ---- Input ----
export interface CompetitorInput {
  urls: [string, string, string];
}

// ---- Scraping ----
export interface ScrapedData {
  url: string;
  markdown: string;
  metadata: {
    title: string;
    description?: string;
    sourceURL: string;
  };
  success: boolean;
  error?: string;
}

// ---- Analysis (Claude output) ----
export interface CompetitorAnalysis {
  competitors: CompetitorProfile[];
  comparisons: {
    positioning: ComparisonSection;
    pricing: PricingComparison;
    features: FeatureComparison;
    targetAudience: ComparisonSection;
    uxDesign: ComparisonSection;
    seo: SEOComparison;
  };
  overallSummary: string;
  report: string;
}

export interface CompetitorProfile {
  url: string;
  name: string;
  tagline: string;
  positioning: string;
  targetAudience: string;
  strengths: string[];
  weaknesses: string[];
  uniqueSellingPoints: string[];
}

export interface ComparisonSection {
  summary: string;
  details: {
    competitorName: string;
    analysis: string;
    rating: number;
  }[];
  winner?: string;
  reasoning: string;
}

export interface PricingComparison {
  summary: string;
  tiers: {
    competitorName: string;
    plans: {
      name: string;
      price: string;
      features: string[];
      isPopular: boolean;
    }[];
    freeTrialAvailable: boolean;
    pricingModel: string;
  }[];
  valueAnalysis: string;
}

export interface FeatureComparison {
  categories: {
    categoryName: string;
    features: {
      featureName: string;
      availability: {
        competitorName: string;
        available: boolean | "partial";
        notes?: string;
      }[];
    }[];
  }[];
  summary: string;
}

export interface SEOComparison {
  summary: string;
  details: {
    competitorName: string;
    titleTag: string;
    metaDescription: string;
    headingStructure: string;
    contentQuality: string;
    rating: number;
  }[];
}

// ---- Client state ----
export type AnalysisStep =
  | "idle"
  | "scraping-1"
  | "scraping-2"
  | "scraping-3"
  | "scraping-complete"
  | "analyzing"
  | "complete"
  | "error";

export interface AnalysisState {
  step: AnalysisStep;
  scrapedData: ScrapedData[];
  analysis: CompetitorAnalysis | null;
  error: string | null;
}
