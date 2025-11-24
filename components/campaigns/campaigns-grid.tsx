"use client";

import { useEffect, useMemo, useRef } from "react";
import {
  ColDef,
  ICellRendererParams,
} from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import Link from "next/link";

import type { Campaign } from "@/types/api";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import "@/lib/ag-grid";

const statusVariants: Record<string, "success" | "warning" | "default"> = {
  active: "success",
  completed: "default",
  paused: "warning",
};

const statusRenderer = (
  props: ICellRendererParams<Campaign, Campaign["status"]>,
) => {
  const value = props.value;
  return (
    <Badge variant={value ? statusVariants[value] ?? "secondary" : "secondary"}>
      {value?.toUpperCase() ?? "UNKNOWN"}
    </Badge>
  );
};

interface CampaignsGridProps {
  data: Campaign[];
  loading?: boolean;
}

export function CampaignsGrid({ data, loading }: CampaignsGridProps) {
  const gridRef = useRef<AgGridReact<Campaign>>(null);

  useEffect(() => {
    if (!gridRef.current?.api) return;
    if (loading) {
      gridRef.current.api.showLoadingOverlay();
    } else if (!data.length) {
      gridRef.current.api.showNoRowsOverlay();
    } else {
      gridRef.current.api.hideOverlay();
    }
  }, [data, loading]);

  const columnDefs = useMemo<ColDef<Campaign>[]>(
    () => [
      { 
        field: "name", 
        headerName: "Campaign Name", 
        flex: 1, 
        sortable: true,
        cellStyle: () => ({ fontWeight: 500 })
      },
      {
        field: "startDate",
        headerName: "Created Date",
        width: 140,
        sortable: true,
        valueFormatter: ({ value }) =>
          value ? new Date(value as string).toLocaleDateString() : "",
      },
      {
        field: "status",
        headerName: "Status",
        width: 140,
        cellRenderer: statusRenderer,
      },
      {
        field: "budget",
        headerName: "Budget",
        width: 140,
        sortable: true,
        cellStyle: () => ({ fontWeight: 600, color: '#7c3aed' }),
        valueFormatter: ({ value }) =>
          value != null ? formatNumber(Number(value)) : "",
      },
      {
        field: "daily_budget",
        headerName: "Daily Budget",
        width: 140,
        sortable: true,
        cellStyle: () => ({ fontWeight: 600, color: '#7c3aed' }),
        valueFormatter: ({ value }) =>
          value != null ? formatNumber(Number(value)) : "",
      },
      {
        headerName: "Action",
        width: 140,
        cellRenderer: (params: ICellRendererParams<Campaign>) => (
          <Button asChild size="sm" variant="outline" className="hover:bg-primary hover:text-primary-foreground transition-colors">
            <Link href={`/campaigns/${params.data?.id}`}>View Details</Link>
          </Button>
        ),
      },
    ],
    [],
  );

  return (
    <div className="rounded-xl border border-border/50 shadow-lg overflow-hidden bg-card">
      <div className="ag-theme-quartz w-full" style={{ height: 600 }}>
        <AgGridReact
          ref={gridRef}
          rowData={data}
          columnDefs={columnDefs}
          theme="legacy"
          animateRows
          rowHeight={56}
          headerHeight={48}
        />
      </div>
    </div>
  );
}

