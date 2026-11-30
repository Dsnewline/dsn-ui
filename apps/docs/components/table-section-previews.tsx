"use client";

import { useMemo } from "react";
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
  TextCell,
  type ColumnDef,
} from "@dsnewline/ui";
import type { SectionPreview } from "@/components/component-section-previews";

type Person = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "active" | "invited" | "blocked";
  salary: number;
  avatar: string;
};

const PEOPLE: Person[] = [
  {
    id: "1",
    name: "Ada Lovelace",
    email: "ada@dsn.dev",
    role: "Engineer",
    status: "active",
    salary: 128000,
    avatar: "https://i.pravatar.cc/80?u=ada",
  },
  {
    id: "2",
    name: "Grace Hopper",
    email: "grace@dsn.dev",
    role: "Architect",
    status: "active",
    salary: 142000,
    avatar: "https://i.pravatar.cc/80?u=grace",
  },
  {
    id: "3",
    name: "Alan Turing",
    email: "alan@dsn.dev",
    role: "Research",
    status: "invited",
    salary: 119000,
    avatar: "https://i.pravatar.cc/80?u=alan",
  },
  {
    id: "4",
    name: "Katherine Johnson",
    email: "kat@dsn.dev",
    role: "Analyst",
    status: "active",
    salary: 121500,
    avatar: "https://i.pravatar.cc/80?u=kat",
  },
  {
    id: "5",
    name: "Margaret Hamilton",
    email: "meg@dsn.dev",
    role: "Lead",
    status: "blocked",
    salary: 155000,
    avatar: "https://i.pravatar.cc/80?u=meg",
  },
];

function manyPeople(count: number): Person[] {
  return Array.from({ length: count }, (_, index) => {
    const base = PEOPLE[index % PEOPLE.length]!;
    return {
      ...base,
      id: String(index + 1),
      name: `${base.name} #${index + 1}`,
      email: `user${index + 1}@dsn.dev`,
      salary: base.salary + (index % 7) * 1000,
    };
  });
}

function statusTone(status: Person["status"]) {
  if (status === "active") return "success" as const;
  if (status === "invited") return "info" as const;
  return "danger" as const;
}

function personColumns(ru: boolean): ColumnDef<Person>[] {
  return [
    {
      accessorKey: "name",
      header: ru ? "Имя" : "Name",
      cell: ({ row }) => (
        <AvatarCell src={row.original.avatar} name={row.original.name} />
      ),
      meta: { label: ru ? "Имя" : "Name" },
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ row }) => <TextCell value={row.original.email} />,
      meta: { label: "Email" },
    },
    {
      accessorKey: "role",
      header: ru ? "Роль" : "Role",
      meta: { label: ru ? "Роль" : "Role" },
    },
    {
      accessorKey: "status",
      header: ru ? "Статус" : "Status",
      cell: ({ row }) => (
        <StatusCell value={row.original.status} tone={statusTone(row.original.status)} />
      ),
      meta: { label: ru ? "Статус" : "Status" },
    },
    {
      accessorKey: "salary",
      header: ru ? "Оклад" : "Salary",
      cell: ({ row }) => <CurrencyCell value={row.original.salary} currency="USD" />,
      meta: { align: "right", label: ru ? "Оклад" : "Salary" },
    },
  ];
}

function DataTableDemo({
  ru,
  selectable = false,
}: {
  ru: boolean;
  selectable?: boolean;
}) {
  const columns = useMemo(() => personColumns(ru), [ru]);
  return (
    <DataTable
      data={PEOPLE}
      columns={columns}
      getRowId={(row) => row.id}
      selectable={selectable}
      hideableColumns
      searchPlaceholder={ru ? "Поиск…" : "Search…"}
      pageSize={5}
    />
  );
}

function DataGridDemo({ ru, count = 200 }: { ru: boolean; count?: number }) {
  const data = useMemo(() => manyPeople(count), [count]);
  const columns = useMemo(() => personColumns(ru), [ru]);
  return (
    <DataGrid
      data={data}
      columns={columns}
      getRowId={(row) => row.id}
      virtualized
      selectable
      hideableColumns
      reorderableColumns
      height={360}
      pageSize={50}
      searchPlaceholder={ru ? "Поиск…" : "Search…"}
    />
  );
}

export function getTableSectionPreviews(ru: boolean): Record<string, SectionPreview> {
  return {
    preview: {
      preview: (
        <Table hoverable>
          <TableHeader>
            <TableRow>
              <TableHead>{ru ? "Имя" : "Name"}</TableHead>
              <TableHead>{ru ? "Роль" : "Role"}</TableHead>
              <TableHead>{ru ? "Статус" : "Status"}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {PEOPLE.slice(0, 3).map((person) => (
              <TableRow key={person.id}>
                <TableCell>{person.name}</TableCell>
                <TableCell>{person.role}</TableCell>
                <TableCell>{person.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ),
    },
    variants: {
      preview: (
        <div className="grid w-full gap-4">
          <Table variant="bordered" density="compact">
            <TableHeader>
              <TableRow>
                <TableHead>A</TableHead>
                <TableHead>B</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>1</TableCell>
                <TableCell>2</TableCell>
              </TableRow>
            </TableBody>
          </Table>
          <Table variant="striped" hoverable>
            <TableHeader>
              <TableRow>
                <TableHead>{ru ? "Имя" : "Name"}</TableHead>
                <TableHead>Email</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {PEOPLE.slice(0, 3).map((person) => (
                <TableRow key={person.id}>
                  <TableCell>{person.name}</TableCell>
                  <TableCell>{person.email}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ),
      code: `<Table variant="striped" hoverable density="compact">…</Table>`,
    },
  };
}

export function getDataTableSectionPreviews(ru: boolean): Record<string, SectionPreview> {
  return {
    preview: {
      preview: <DataTableDemo ru={ru} />,
    },
    search: {
      preview: <DataTableDemo ru={ru} />,
      code: `<DataTable searchable searchPlaceholder="Search…" … />`,
    },
    columns: {
      preview: <DataTableDemo ru={ru} />,
      code: `<DataTable hideableColumns … />`,
    },
    selection: {
      preview: <DataTableDemo ru={ru} selectable />,
      code: `<DataTable selectable hideableColumns … />`,
    },
  };
}

export function getDataGridSectionPreviews(ru: boolean): Record<string, SectionPreview> {
  return {
    preview: {
      preview: <DataGridDemo ru={ru} count={120} />,
    },
    virtualized: {
      preview: <DataGridDemo ru={ru} count={1000} />,
      code: `<DataGrid virtualized height={480} data={rows1000} … />`,
    },
    columns: {
      preview: <DataGridDemo ru={ru} count={80} />,
      code: `<DataGrid hideableColumns reorderableColumns … />`,
    },
    cells: {
      preview: <DataGridDemo ru={ru} count={40} />,
      code: `cell: ({ row }) => <AvatarCell … />`,
    },
    selection: {
      preview: <DataGridDemo ru={ru} count={60} />,
      code: `<DataGrid selectable … />`,
    },
  };
}
