import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  getCampaignById,
  getCampaignInsights,
  getCampaignInsightsById,
  getCampaigns,
} from "@/services/campaigns";
import type { CampaignInsightsResponse } from "@/types/api";
export const useCampaignList = () => {
  const { data: response, ...rest } = useQuery({
    queryKey: ["campaigns"],
    queryFn: () => getCampaigns(),
    staleTime: 60_000,
  });

  const campaigns = useMemo(() => {
    if (!response?.campaigns) return [];
    return response.campaigns.map((c) => ({
      ...c,
      startDate: c.startDate || c.created_at,
    }));
  }, [response]);

  return {
    data: campaigns,
    ...rest,
  };
};

export const useCampaignDetail = (campaignId: string) =>
  useQuery({
    queryKey: ["campaign", campaignId],
    queryFn: () => getCampaignById(campaignId),
    enabled: Boolean(campaignId),
  });

export const useCampaignInsights = () =>
  useQuery({
    queryKey: ["campaign-insights"],
    queryFn: () => getCampaignInsights(),
  });

export const useCampaignInsightsById = (campaignId: string) =>
  useQuery({
    queryKey: ["campaign-insights", campaignId],
    queryFn: () => getCampaignInsightsById(campaignId),
    enabled: Boolean(campaignId),
  });



