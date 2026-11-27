import { describe, expect, it } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "./data-table";

type Row = { id: string; name: string; email: string };

const rows: Row[] = [
  { id: "1", name: "Ada", email: "ada@dsn.dev" },
  { id: "2", name: "Grace", email: "grace@dsn.dev" },
  { id: "3", name: "Alan", email: "alan@dsn.dev" },
];

const columns: ColumnDef<Row>[] = [
  { accessorKey: "name", header: "Name", meta: { label: "Name" } },
  { accessorKey: "email", header: "Email", meta: { label: "Email" } },
];

describe("DataTable", () => {
  it("renders rows and filters by search", async () => {
    const user = userEvent.setup();
    render(
      <DataTable
        data={rows}
        columns={columns}
        getRowId={(row) => row.id}
        searchable
        hideableColumns
        pageSize={10}
      />,
    );

    expect(screen.getByText("Ada")).toBeInTheDocument();
    expect(screen.getByText("Grace")).toBeInTheDocument();

    await user.type(screen.getByPlaceholderText(/search/i), "Grace");
    await waitFor(() => {
      expect(screen.queryByText("Ada")).not.toBeInTheDocument();
      expect(screen.getByText("Grace")).toBeInTheDocument();
    });
  });

  it("can hide a column via column manager", async () => {
    const user = userEvent.setup();
    render(
      <DataTable
        data={rows}
        columns={columns}
        getRowId={(row) => row.id}
        searchable={false}
        hideableColumns
        pageSize={10}
      />,
    );

    const table = screen.getByRole("table");
    expect(within(table).getByText("Email")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /columns/i }));
    await user.click(screen.getByRole("menuitemcheckbox", { name: /^Email$/i }));
    await user.keyboard("{Escape}");

    await waitFor(() => {
      expect(within(screen.getByRole("table")).queryByText("Email")).not.toBeInTheDocument();
      expect(within(screen.getByRole("table")).getByText("Name")).toBeInTheDocument();
    });
  });
});
