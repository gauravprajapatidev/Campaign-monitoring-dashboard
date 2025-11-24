import { getCampaignById } from "@/services/campaigns";
import { Button } from "@/components/ui/button";
import { CampaignHeader } from "@/components/campaigns/campaign-header";
import { CampaignInsightsStream } from "@/components/campaigns/campaign-insights-stream";
import { ErrorToast } from "@/components/error-toast";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default async function CampaignDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: campaignId } = await params;
  let error: string | null = null;

  const campaign = await getCampaignById(campaignId).catch((err) => {
    error = err?.message || "Failed to load campaign";
    return null;
  });

  return (
    <div className="space-y-8">
      {error && <ErrorToast message={error} />}

      <div className="flex items-center gap-4">
        <Button asChild variant="ghost" className="gap-2 px-0 hover:bg-transparent">
          <Link href="/campaigns">
            <ArrowLeft className="h-4 w-4" />
            Back to Campaigns
          </Link>
        </Button>
      </div>

      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Campaign Details</h1>
        <p className="text-muted-foreground">
          View detailed performance metrics and insights
        </p>
      </div>

      {campaign && (
        <>
          <CampaignHeader campaign={campaign.campaign} />
          <CampaignInsightsStream campaignId={campaignId} />
        </>
      )}
    </div>
  );
}
