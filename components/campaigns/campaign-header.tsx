import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import type { CampaignDetail } from "@/types/api";

interface CampaignHeaderProps {
  campaign: CampaignDetail;
}

export function CampaignHeader({ campaign }: CampaignHeaderProps) {

  return (
    <Card className="border-border/40 shadow-sm">
      <CardHeader className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between space-y-0 pb-4">
        <div className="space-y-1.5">
          <CardTitle className="text-2xl font-bold tracking-tight">
            {campaign.name}
          </CardTitle>
        </div>
        <Badge
          variant={(campaign.status || "draft") === "active" ? "default" : "secondary"}
          className="self-start"
        >
          {campaign.status?.toUpperCase()}
        </Badge>
      </CardHeader>
      <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Metric label="Budget" value={formatCurrency(campaign.budget)} />
        <Metric label="Daily Budget" value={formatCurrency(campaign.daily_budget || 0)} />
        <Metric
          label="Created Date"
          value={
            campaign.created_at && campaign.created_at
              ? `${new Date(campaign.created_at).toLocaleDateString()}`
              : "—"
          }
        />
      </CardContent>
    </Card>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
      <p className="text-xl font-semibold tracking-tight">{value}</p>
    </div>
  );
}

