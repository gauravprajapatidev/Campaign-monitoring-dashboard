"use client";

import { useCampaignInsightsStream } from "@/hooks/use-campaign-stream";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface CampaignInsightsStreamProps {
  campaignId: string;
}

export function CampaignInsightsStream({ campaignId }: CampaignInsightsStreamProps) {
  const { data: insights, isConnected } = useCampaignInsightsStream(campaignId);
  const [hasShownError, setHasShownError] = useState(false);

  useEffect(() => {
    // Show error if connection fails and we haven't shown it yet
    if (!isConnected && !insights && !hasShownError) {
      const timer = setTimeout(() => {
        toast.error("Unable to connect to live insights stream");
        setHasShownError(true);
      }, 5000); // Wait 5 seconds before showing error

      return () => clearTimeout(timer);
    }
  }, [isConnected, insights, hasShownError]);

  const summaryItems = insights?.insights
    ? [
        {
          label: "Impressions",
          value: formatNumber(insights.insights.impressions),
        },
        { label: "Clicks", value: formatNumber(insights.insights.clicks) },
        {
          label: "Conversions",
          value: formatNumber(insights.insights.conversions),
        },
        {
          label: "Spend",
          value: formatCurrency(insights.insights.spend),
        },
        { label: "CTR", value: `${insights.insights.ctr}%` },
        { label: "CPC", value: formatCurrency(insights.insights.cpc) },
        {
          label: "Conv. Rate",
          value: `${insights.insights.conversion_rate}%`,
        },
      ]
    : undefined;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold tracking-tight">Performance Insights</h2>
        {isConnected && (
          <div className="flex items-center gap-2 text-sm text-green-600">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            Live Updates
          </div>
        )}
      </div>
      <SummaryCards items={summaryItems} loading={!insights} />
    </div>
  );
}
