import { useEffect, useState } from "react";
import type { CampaignInsightsResponse } from "@/types/api";

export const useCampaignInsightsStream = (campaignId: string) => {
  const [data, setData] = useState<CampaignInsightsResponse | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!campaignId) return;

    const eventSource = new EventSource(
      `https://mixo-fe-backend-task.vercel.app/campaigns/${campaignId}/insights/stream`,
    );

    eventSource.onopen = () => {
      setIsConnected(true);
    };

    eventSource.onmessage = (event) => {
      try {
        const parsedData = JSON.parse(event.data);
        setData({ insights: parsedData });
      } catch (error) {
        console.error("Failed to parse stream data:", error);
      }
    };

    eventSource.onerror = (error) => {
      console.error("EventSource failed:", error);
      eventSource.close();
      setIsConnected(false);
    };

    return () => {
      eventSource.close();
      setIsConnected(false);
    };
  }, [campaignId]);

  return { data, isConnected };
};
