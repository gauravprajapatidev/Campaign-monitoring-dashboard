import { getCampaigns, getCampaignInsights } from "@/services/campaigns";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { CampaignsGrid } from "@/components/campaigns/campaigns-grid";
import { RefreshButton } from "@/components/dashboard/refresh-button";
import { ErrorToast } from "@/components/error-toast";
import { formatCurrency, formatNumber } from "@/lib/utils";

export default async function DashboardPage() {
  let campaignsError: string | null = null;
  let insightsError: string | null = null;

  const campaignsData = await getCampaigns().catch((err) => {
    campaignsError = err?.message || "Failed to fetch campaigns";
    return null;
  });

  const insightsData = await getCampaignInsights().catch((err) => {
    insightsError = err?.message || "Failed to fetch insights";
    return null;
  });

  const campaigns = campaignsData?.campaigns.map((c) => ({
    ...c,
    startDate: c.startDate || c.created_at,
  })) ?? [];

  const summaryItems = insightsData?.insights
    ? [
        {
          label: "Total Campaigns",
          value: insightsData.insights.total_campaigns.toString(),
        },
        {
          label: "Total Spend",
          value: formatCurrency(insightsData.insights.total_spend),
        },
        {
          label: "Total Impressions",
          value: formatNumber(insightsData.insights.total_impressions),
        },
        {
          label: "Total Conversions",
          value: formatNumber(insightsData.insights.total_conversions),
        },
        { label: "Avg. CTR", value: `${insightsData.insights.avg_ctr}%` },
        {
          label: "Avg. CPC",
          value: formatCurrency(insightsData.insights.avg_cpc),
        },
        {
          label: "Avg. Conv. Rate",
          value: `${insightsData.insights.avg_conversion_rate}%`,
        },
        {
          label: "Active Campaigns",
          value: insightsData.insights.active_campaigns.toString(),
        },
      ]
    : undefined;

  return (
    <div className="space-y-8">
      {campaignsError && <ErrorToast message={campaignsError} />}
      {insightsError && <ErrorToast message={insightsError} />}

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Campaign Performance
          </h1>
          <p className="text-muted-foreground mt-1">
            Monitor spend, reach, and conversions across every campaign.
          </p>
        </div>
        <RefreshButton />
      </div>

      <div className="space-y-4">
        <SummaryCards items={summaryItems} loading={!insightsData && !insightsError} />
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">Campaigns</h2>
          <p className="text-sm text-muted-foreground">
            {campaigns.length} total
          </p>
        </div>
        <CampaignsGrid data={campaigns} loading={!campaignsData && !campaignsError} />
      </div>
    </div>
  );
}
