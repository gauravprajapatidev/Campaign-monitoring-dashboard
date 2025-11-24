export type CampaignStatus =
  | "active"
  | "paused"
  | "completed"
  | "draft"
  | "scheduled";

export interface Campaign {
  id: string;
  name: string;
  status: CampaignStatus;
  objective?: string;
  startDate?: string;
  endDate?: string;
  budget: number;
  daily_budget?: number;
  platforms?: string[];
  brand_id?: string;
  created_at?: string;
  spend?: number;
  impressions?: number;
  clicks?: number;
  ctr?: number;
  conversions?: number;
  roas?: number;
  updatedAt?: string;
}

export interface CampaignListResponse {
  campaigns: Campaign[];
  total: number;
}

export interface InsightsResponse {
  insights: {
    timestamp: string;
    total_campaigns: number;
    active_campaigns: number;
    paused_campaigns: number;
    completed_campaigns: number;
    total_impressions: number;
    total_clicks: number;
    total_conversions: number;
    total_spend: number;
    avg_ctr: number;
    avg_cpc: number;
    avg_conversion_rate: number;
  };
}

export interface CampaignInsightsResponse {
  insights: {
    campaign_id: string;
    timestamp: string;
    impressions: number;
    clicks: number;
    conversions: number;
    spend: number;
    ctr: number;
    cpc: number;
    conversion_rate: number;
  };
}

export interface CampaignDetail extends Campaign {
  description?: string;
  audience?: string[];
  kpis?: string[];
}

export interface CampaignDetailResponse {
  campaign: CampaignDetail;
}



