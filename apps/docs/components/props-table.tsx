import type { PropRow } from "@/lib/component-meta";
import type { Locale } from "@/lib/i18n";
import { pickLocalized } from "@/lib/i18n";

export function PropsTable({ rows, locale = "en" }: { rows: PropRow[]; locale?: Locale }) {
  const ru = locale === "ru";

  return (
    <div className="my-6 overflow-x-auto rounded-[var(--radius-lg)] border border-border">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="border-b border-border bg-muted/50">
          <tr>
            <th className="px-4 py-3 font-medium">{ru ? "Проп" : "Prop"}</th>
            <th className="px-4 py-3 font-medium">{ru ? "Тип" : "Type"}</th>
            <th className="px-4 py-3 font-medium">{ru ? "По умолч." : "Default"}</th>
            <th className="px-4 py-3 font-medium">{ru ? "Описание" : "Description"}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} className="border-b border-border last:border-0">
              <td className="px-4 py-3 font-mono text-[13px]">{row.name}</td>
              <td className="px-4 py-3 font-mono text-[12px] text-muted-foreground">{row.type}</td>
              <td className="px-4 py-3 font-mono text-[12px] text-muted-foreground">
                {row.default ?? "—"}
              </td>
              <td className="px-4 py-3 text-muted-foreground">
                {typeof row.description === "string"
                  ? row.description
                  : pickLocalized(row.description, locale)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
