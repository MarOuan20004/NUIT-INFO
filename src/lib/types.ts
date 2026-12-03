export type Era = "2006-2026" | "2027-2046";
export type TrustStatus = "verified" | "uncertain" | "intox";

export interface Exhibit {
  id: string;
  slug: string;
  title: string;
  year: number;
  era: Era;
  hall: string;
  inventor: string;
  summary: string;
  details: string;
  source_url?: string;
  image_url?: string;
  impact_score: number | null;
  trust_status: TrustStatus;
  similarity?: number;
  created_at?: string;
}

export interface MuseumDocument {
  id: string;
  title: string;
  category: string;
  year: number;
  source: string;
  content: string;
  added_by: string;
  similarity?: number;
  created_at: string;
}

export interface DocAgentStep {
  agent: string;
  role: string;
  output: string;
  durationMs: number;
}

export interface DocAgentDiffField {
  field: string;
  before: string;
  after: string;
  changed: boolean;
}

export interface DocAgentResult {
  steps: DocAgentStep[];
  proposedExhibit: {
    title: string;
    year: number;
    hall: string;
    inventor: string;
    summary: string;
    details: string;
    impact_score: number;
    image_url?: string;
  };
  missingOrContradictions: string[];
  diffs: DocAgentDiffField[];
  structuredSynthesisMarkdown: string;
  ragMatches: Array<{ title: string; year: number; similarity: number }>;
  usedGemini: boolean;
}

export interface InfoIntoxCriterion {
  name: string;
  score: number;
  weight: number;
  explanation: string;
}

export interface InfoIntoxResult {
  reliabilityScore: number;
  uncertaintyMargin: number;
  verdict: "Fiable" | "Incertain / À vérifier" | "Trompeur / Intox probable";
  criteria: InfoIntoxCriterion[];
  detectedClues: string[];
  uncertainties: string[];
  ragReferences: Array<{
    title: string;
    year: number;
    trust_status: TrustStatus;
    similarity: number;
  }>;
  aiExplanation: string;
  usedGemini: boolean;
}
