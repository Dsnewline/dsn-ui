"use client";

import Link from "next/link";
import { Plus, Search } from "@dsnewline/icons";
import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Checkbox,
  Input,
  Label,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@dsnewline/ui";
import type { Locale } from "@/lib/i18n";

export function LandingShowcase({ locale }: { locale: Locale }) {
  const ru = locale === "ru";

  return (
    <div className="overflow-hidden rounded-[var(--docs-shell-radius)] border border-border bg-[var(--docs-surface)] shadow-[var(--shadow-sm)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar size="sm">
            <AvatarFallback>DN</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium leading-none">DSN UI</p>
            <p className="mt-1 truncate text-[12px] text-muted-foreground">
              {ru ? "Рабочее пространство" : "Workspace"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" appearance="soft" size="sm">
            {ru ? "Онлайн" : "Online"}
          </Badge>
          <Button size="sm" before={<Plus className="size-3.5" />}>
            {ru ? "Создать" : "Create"}
          </Button>
        </div>
      </div>

      <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div className="space-y-5 p-4 sm:p-5">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              className="pl-9"
              placeholder={ru ? "Поиск компонентов…" : "Search components…"}
              aria-label={ru ? "Поиск" : "Search"}
            />
          </div>

          <Tabs defaultValue="forms">
            <TabsList>
              <TabsTrigger value="forms">{ru ? "Формы" : "Forms"}</TabsTrigger>
              <TabsTrigger value="feedback">{ru ? "Фидбек" : "Feedback"}</TabsTrigger>
              <TabsTrigger value="data">{ru ? "Данные" : "Data"}</TabsTrigger>
            </TabsList>
            <TabsContent value="forms" className="space-y-4 pt-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="landing-name">{ru ? "Имя" : "Name"}</Label>
                  <Input id="landing-name" defaultValue="Alex Rivera" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="landing-role">{ru ? "Роль" : "Role"}</Label>
                  <Input id="landing-role" defaultValue={ru ? "Дизайнер" : "Designer"} />
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <Checkbox id="landing-tokens" defaultChecked />
                  <Label htmlFor="landing-tokens">{ru ? "Синхронизировать токены" : "Sync tokens"}</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch id="landing-notify" defaultChecked />
                  <Label htmlFor="landing-notify">{ru ? "Уведомления" : "Notifications"}</Label>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button size="sm">{ru ? "Сохранить" : "Save"}</Button>
                <Button size="sm" variant="outline">
                  {ru ? "Отмена" : "Cancel"}
                </Button>
                <Button size="sm" variant="ghost">
                  {ru ? "Сбросить" : "Reset"}
                </Button>
              </div>
            </TabsContent>
            <TabsContent value="feedback" className="flex flex-wrap gap-2 pt-4">
              <Badge>Default</Badge>
              <Badge variant="secondary" appearance="soft">
                Secondary
              </Badge>
              <Badge variant="success" appearance="soft">
                Success
              </Badge>
              <Badge variant="warning" appearance="soft">
                {ru ? "Скоро" : "Soon"}
              </Badge>
              <Badge variant="destructive" appearance="soft">
                Destructive
              </Badge>
            </TabsContent>
            <TabsContent value="data" className="pt-4">
              <div className="overflow-hidden rounded-[var(--radius-md)] border border-border">
                <table className="w-full text-left text-[13px]">
                  <thead className="bg-muted/40 text-muted-foreground">
                    <tr>
                      <th className="px-3 py-2 font-medium">{ru ? "Компонент" : "Component"}</th>
                      <th className="px-3 py-2 font-medium">{ru ? "Статус" : "Status"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Button", ru ? "Готово" : "Ready"],
                      ["Data Grid", ru ? "Готово" : "Ready"],
                      ["Toast", ru ? "Готово" : "Ready"],
                    ].map(([name, status]) => (
                      <tr key={name} className="border-t border-border">
                        <td className="px-3 py-2 font-medium">{name}</td>
                        <td className="px-3 py-2">
                          <Badge variant="success" appearance="soft" size="sm">
                            {status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <aside className="border-t border-border bg-muted/20 p-4 sm:p-5 lg:border-t-0 lg:border-l">
          <p className="text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
            {ru ? "Состояние" : "State"}
          </p>
          <ul className="mt-3 space-y-3 text-sm">
            <li className="flex items-center justify-between gap-2">
              <span className="text-muted-foreground">{ru ? "Тема" : "Theme"}</span>
              <span className="font-medium">{ru ? "Системная" : "System"}</span>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span className="text-muted-foreground">{ru ? "Локаль" : "Locale"}</span>
              <span className="font-medium">{ru ? "RU / EN" : "EN / RU"}</span>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span className="text-muted-foreground">v0.1</span>
              <Badge variant="secondary" appearance="soft" size="sm">
                Community
              </Badge>
            </li>
          </ul>
          <Button asChild variant="outline" size="sm" className="mt-5 w-full">
            <Link href={`/${locale}/docs/components/button`}>
              {ru ? "Открыть компоненты" : "Browse components"}
            </Link>
          </Button>
        </aside>
      </div>
    </div>
  );
}
