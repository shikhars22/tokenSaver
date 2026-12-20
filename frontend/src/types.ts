export type DataNature = 'measured' | 'estimated' | 'stale' | 'unavailable';

export interface QuotaBucket {
  name: string;
  remaining_pct: number | null;
  reset_at: string | null;
  data_nature: DataNature;
  source: string;
  provenance_badge: string;
}

export interface CoverageInfo {
  covered_conversations: number;
  total_conversations: number;
  coverage_pct: number;
  denominator_label: string;
  display_text: string;
  source_attribution: string;
}

export interface QuotaOverview {
  product_name: string;
  active_target: string;
  five_hour_bucket: QuotaBucket;
  weekly_bucket: QuotaBucket;
  total_input_tokens: number;
  total_cache_read_tokens: number;
  total_output_tokens: number;
  est_api_equiv_usd: number | null;
  coverage: CoverageInfo;
  adapter_status: string;
  circuit_breaker_open: boolean;
  agy_cli_available: boolean;
  last_synced_at: string | null;
  warnings: string[];
}

export interface ConversationRecord {
  conversation_id: string;
  title_sanitized: string;
  model: string;
  input_tokens: number;
  cache_read_tokens: number;
  output_tokens: number;
  step_count: number;
  last_updated: string | null;
  data_nature: DataNature;
  provenance_badge: string;
  source_attribution: string;
}

export interface PromptOptimizeResponse {
  original_goal: string;
  improved_prompt: string;
  relevant_skills: string[];
  execution_strategy: string;
  efficiency_improvements: string[];
  assumptions: string[];
  missing_information: string[];
  simple_task_bypass: boolean;
}
