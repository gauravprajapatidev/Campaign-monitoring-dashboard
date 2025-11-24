import { getCampaigns } from "@/services/campaigns";
import { CampaignsGrid } from "@/components/campaigns/campaigns-grid";
import { ErrorToast } from "@/components/error-toast";

export default async function CampaignsPage() {
  let error: string | null = null;

  const data = await getCampaigns().catch((err) => {
    error = err?.message || "Failed to fetch campaigns";
    return null;
  });

  const campaigns = data?.campaigns.map((c) => ({
    ...c,
    startDate: c.startDate || c.created_at,
  })) ?? [];

  return (
    <div className="space-y-8">
      {error && <ErrorToast message={error} />}

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Campaigns</h1>
        <p className="text-muted-foreground">
          Inspect every campaign with real-time pacing, budgets, and outcomes.
        </p>
      </div>

      <CampaignsGrid data={campaigns} loading={!data && !error} />
    </div>
  );
}
