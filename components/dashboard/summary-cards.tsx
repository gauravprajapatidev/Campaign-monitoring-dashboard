import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface SummaryItem {
  label: string;
  value: string;
}

interface SummaryCardsProps {
  items?: SummaryItem[];
  loading?: boolean;
}

const SummaryCardSkeleton = () => (
  <Card className="border-border/40 shadow-sm hover:shadow-md transition-shadow">
    <CardHeader className="pb-3">
      <Skeleton className="h-4 w-24" />
    </CardHeader>
    <CardContent>
      <Skeleton className="h-8 w-20" />
    </CardContent>
  </Card>
);

export function SummaryCards({ items, loading }: SummaryCardsProps) {
  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <SummaryCardSkeleton key={idx} />
        ))}
      </div>
    );
  }

  if (!items) return null;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <Card
          key={item.label}
          className="border-border/40 shadow-sm hover:shadow-md transition-all hover:scale-[1.02] duration-200"
        >
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {item.label}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tracking-tight">{item.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
