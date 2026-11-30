import type { Meta, StoryObj } from "@storybook/react";
import {
  AvatarCell,
  CurrencyCell,
  DataGrid,
  DataTable,
  StatusCell,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type ColumnDef,
} from "@dsnewline/ui";

type Row = {
  id: string;
  name: string;
  email: string;
  status: "active" | "invited";
  salary: number;
};

const rows: Row[] = Array.from({ length: 40 }, (_, index) => ({
  id: String(index + 1),
  name: `User ${index + 1}`,
  email: `user${index + 1}@dsn.dev`,
  status: index % 3 === 0 ? "invited" : "active",
  salary: 90000 + index * 1200,
}));

const columns: ColumnDef<Row>[] = [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => <AvatarCell name={row.original.name} />,
  },
  { accessorKey: "email", header: "Email" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <StatusCell
        value={row.original.status}
        tone={row.original.status === "active" ? "success" : "info"}
      />
    ),
  },
  {
    accessorKey: "salary",
    header: "Salary",
    cell: ({ row }) => <CurrencyCell value={row.original.salary} />,
    meta: { align: "right" },
  },
];

const meta = {
  title: "Data/DataGrid",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const SemanticTable: Story = {
  render: () => (
    <Table hoverable variant="striped">
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.slice(0, 5).map((row) => (
          <TableRow key={row.id}>
            <TableCell>{row.name}</TableCell>
            <TableCell>{row.email}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

export const DataTableStory: Story = {
  name: "DataTable",
  render: () => (
    <DataTable data={rows} columns={columns} selectable hideableColumns pageSize={8} />
  ),
};

export const VirtualGrid: Story = {
  render: () => (
    <DataGrid
      data={Array.from({ length: 1000 }, (_, index) => ({
        ...rows[index % rows.length]!,
        id: String(index + 1),
        name: `User ${index + 1}`,
        email: `user${index + 1}@dsn.dev`,
      }))}
      columns={columns}
      getRowId={(row) => row.id}
      virtualized
      height={420}
      pageSize={100}
      hideableColumns
      reorderableColumns
      selectable
    />
  ),
};
