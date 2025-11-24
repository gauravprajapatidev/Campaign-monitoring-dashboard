import { apiClient } from "./api-client";
import type {
  CampaignDetail,
  CampaignDetailResponse,
  CampaignInsightsResponse,
  CampaignListResponse,
  InsightsResponse,
} from "@/types/api";

export const getCampaigns = async () => {
  const { data } = await apiClient.get<CampaignListResponse>("/campaigns");
  return data;
};

export const getCampaignById = async (campaignId: string) => {
  const { data } = await apiClient.get<CampaignDetailResponse>(
    `/campaigns/${campaignId}`,
  );
  return data;
};

export const getCampaignInsights = async () => {
  const { data } = await apiClient.get<InsightsResponse>("/campaigns/insights");
  return data;
};

export const getCampaignInsightsById = async (campaignId: string) => {
  const { data } = await apiClient.get<CampaignInsightsResponse>(
    `/campaigns/${campaignId}/insights`,
  );
  return data;
};



