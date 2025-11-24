"use client";

import { useEffect, useMemo, useRef } from "react";
import { ColDef, RowClickedEvent } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import { useRouter } from "next/navigation";

import type { Campaign } from "@/types/api";
import { formatCurrency, formatNumber } from "@/lib/utils";
import "@/lib/ag-grid";

interface CampaignsTableProps {
  data: Campaign[];
  loading?: boolean;
  onPaginationChange?: (page: number, pageSize: number) => void;
  page: number;
  pageSize: number;
  total: number;
}

export function CampaignsTable({
  data,
  loading,
  page,
  pageSize,
  total,
  onPaginationChange,
}: CampaignsTableProps) {
  const router = useRouter();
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
      { field: "name", headerName: "Name", flex: 1, minWidth: 200, sortable: true, filter: true },
      {
        field: "status",
        headerName: "Status",
        width: 140,
        valueFormatter: ({ value }) =>
          value ? value.toString().toUpperCase() : "",
      },
      {
        field: "spend",
        headerName: "Spend",
        width: 140,
        sortable: true,
        filter: "agNumberColumnFilter",
        valueFormatter: ({ value }) =>
          value != null ? formatCurrency(Number(value)) : "",
      },
      {
        field: "impressions",
        headerName: "Impressions",
        width: 160,
        sortable: true,
        filter: "agNumberColumnFilter",
        valueFormatter: ({ value }) =>
          value != null ? formatNumber(Number(value)) : "",
      },
      {
        field: "conversions",
        headerName: "Conversions",
        width: 150,
        sortable: true,
        filter: "agNumberColumnFilter",
        valueFormatter: ({ value }) =>
          value != null ? formatNumber(Number(value)) : "",
      },
      {
        field: "ctr",
        headerName: "CTR",
        width: 120,
        sortable: true,
        filter: "agNumberColumnFilter",
        valueFormatter: ({ value }) =>
          value != null ? `${Number(value).toFixed(2)}%` : "",
      },
      {
        field: "updatedAt",
        headerName: "Last Updated",
        width: 180,
        sortable: true,
        valueFormatter: ({ value }) =>
          value ? new Date(value as string).toLocaleString() : "",
      },
    ],
    [],
  );

  const handleRowClick = (event: RowClickedEvent<Campaign>) => {
    if (event.data?.id) {
      router.push(`/campaigns/${event.data.id}`);
    }
  };

  const handlePageChange = (newPage: number, newSize: number) => {
    onPaginationChange?.(newPage, newSize);
  };

  return (
    <div className="space-y-2">
      <div className="ag-theme-quartz w-full" style={{ height: 500 }}>
        <AgGridReact
          ref={gridRef}
          rowData={data}
          columnDefs={columnDefs}
          theme="legacy"
          pagination
          paginationPageSize={pageSize}
          paginationPageSizeSelector
          suppressRowClickSelection
          animateRows
          rowSelection="single"
          loadingOverlayComponentParams={{ loadingMessage: "Loading..." }}
          overlayLoadingTemplate="<span class='ag-overlay-loading-center'>Loading...</span>"
          onRowClicked={handleRowClick}
          onPaginationChanged={(event) => {
            if (event.api) {
              const currentPage = event.api.paginationGetCurrentPage() + 1;
              const currentSize = event.api.paginationGetPageSize();
              handlePageChange(currentPage, currentSize);
            }
          }}
          suppressPaginationPanel
          domLayout="autoHeight"
          overlayNoRowsTemplate="<span class='ag-overlay-loading-center'>No campaigns found</span>"
        />
      </div>
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Showing {(page - 1) * pageSize + 1}-
          {Math.min(page * pageSize, total)} of {total}
        </span>
        <div className="space-x-2">
          <button
            className="text-primary disabled:cursor-not-allowed disabled:opacity-50"
            disabled={page === 1}
            onClick={() => handlePageChange(page - 1, pageSize)}
          >
            Previous
          </button>
          <button
            className="text-primary disabled:cursor-not-allowed disabled:opacity-50"
            disabled={page * pageSize >= total}
            onClick={() => handlePageChange(page + 1, pageSize)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

