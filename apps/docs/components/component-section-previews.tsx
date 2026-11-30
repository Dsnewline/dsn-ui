"use client";

import type { ComponentProps, ReactNode } from "react";
import { useState } from "react";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
  AvatarInteractive,
  AvatarPlaceholder,
  AvatarRing,
  AvatarSkeleton,
  AvatarStatus,
  AvatarUpload,
  AvatarWithText,
  Badge,
  Button,
  AspectRatio,
  Carousel,
  CarouselContent,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselThumbnails,
  Image,
  ImageViewer,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFace,
  CardFooter,
  CardHeader,
  CardMedia,
  CardOverlay,
  CardScroll,
  CardTitle,
  cardScrollRatios,
  Checkbox,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Flag,
  Input,
  Label,
  MultiSelect,
  NativeDialog,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Skeleton,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TruncatedTooltip,
  toast,
  CountrySelect,
} from "@dsnewline/ui";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Bell,
  CheckCircle2,
  Download,
  Globe,
  Home,
  Info,
  Plus,
  Search,
  Settings,
  Star,
  User,
  Boxes,
  ExternalLink,
} from "@dsnewline/icons";
import { getPhoneInputPreviews } from "@/components/phone-input-previews";
import { getDropdownMenuSectionPreviews } from "@/components/dropdown-menu-section-previews";
import { getSkeletonSectionPreviews } from "@/components/skeleton-section-previews";
import { getToastSectionPreviews } from "@/components/toast-section-previews";
import {
  getDataGridSectionPreviews,
  getDataTableSectionPreviews,
  getTableSectionPreviews,
} from "@/components/table-section-previews";
import {
  getCalendarSectionPreviews,
  getComboboxSectionPreviews,
  getCommonSectionPreviews,
  getDatePickerSectionPreviews,
  getFormSectionPreviews,
  getInputOtpSectionPreviews,
  getLabelSectionPreviews,
  getMultiSelectDocsPreviews,
  getRadioGroupSectionPreviews,
  getSliderSectionPreviews,
  getTextareaSectionPreviews,
  getTimePickerSectionPreviews,
  getToggleGroupSectionPreviews,
  getToggleSectionPreviews,
} from "@/components/common-section-previews";
import type { Locale } from "@/lib/i18n";

export type SectionPreview = {
  preview?: ReactNode;
  code?: string;
};

function DialogSidesDemo({ ru }: { ru: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      {(["left", "right", "top", "bottom"] as const).map((side) => (
        <Dialog key={side}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm">
              {side}
            </Button>
          </DialogTrigger>
          <DialogContent side={side}>
            <DialogHeader>
              <DialogTitle>
                {ru ? "Сторона" : "Side"}: {side}
              </DialogTitle>
              <DialogDescription>
                {ru ? "С отступами от края" : "With edge inset"}
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}

const selectPeople = [
  {
    value: "ada",
    label: "Ada Lovelace",
    description: "Design lead",
    avatarSrc: "https://i.pravatar.cc/80?u=ada-lovelace",
    avatarFallback: "AL",
  },
  {
    value: "alan",
    label: "Alan Turing",
    description: "Engineering",
    avatarSrc: "https://i.pravatar.cc/80?u=alan-turing",
    avatarFallback: "AT",
  },
  {
    value: "grace",
    label: "Grace Hopper",
    description: "Platform",
    avatarSrc: "https://i.pravatar.cc/80?u=grace-hopper",
    avatarFallback: "GH",
  },
  {
    value: "linus",
    label: "Linus Torvalds",
    description: "Infrastructure",
    avatarSrc: "https://i.pravatar.cc/80?u=linus-torvalds",
    avatarFallback: "LT",
    disabled: true,
  },
] as const;

function SelectClearableDemo({ ru }: { ru: boolean }) {
  const [value, setValue] = useState("apple");
  return (
    <Select value={value || undefined} onValueChange={setValue}>
      <SelectTrigger
        className="w-56"
        clearable={Boolean(value)}
        onClear={() => setValue("")}
        clearLabel={ru ? "Сбросить" : "Clear"}
      >
        <SelectValue placeholder={ru ? "Выберите…" : "Choose…"} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">{ru ? "Яблоко" : "Apple"}</SelectItem>
        <SelectItem value="orange">{ru ? "Апельсин" : "Orange"}</SelectItem>
        <SelectItem value="banana">{ru ? "Банан" : "Banana"}</SelectItem>
      </SelectContent>
    </Select>
  );
}

function SelectMultiDemo({ ru }: { ru: boolean }) {
  const [value, setValue] = useState(["ada", "grace"]);
  return (
    <MultiSelect
      multiple
      className="w-full max-w-md"
      value={value}
      onValueChange={setValue}
      placeholder={ru ? "Команда" : "Team"}
      searchPlaceholder={ru ? "Поиск…" : "Search…"}
      emptyText={ru ? "Ничего не найдено" : "Nothing found"}
      options={[...selectPeople]}
    />
  );
}

function InputAvatarSelectDemo({ ru }: { ru: boolean }) {
  const [value, setValue] = useState<string[]>([]);
  return (
    <MultiSelect
      multiple={false}
      searchable
      defaultOpen
      className="w-full max-w-sm"
      value={value}
      onValueChange={setValue}
      placeholder={ru ? "Участник" : "Member"}
      searchPlaceholder={ru ? "Найти по имени…" : "Search by name…"}
      emptyText={ru ? "Ничего не найдено" : "Nothing found"}
      options={[
        {
          value: "ada",
          label: "Ada Lovelace",
          description: "Design",
          avatarSrc: "https://i.pravatar.cc/80?img=47",
          avatarFallback: "AL",
        },
        {
          value: "alan",
          label: "Alan Turing",
          description: "Engineering",
          avatarSrc: "https://i.pravatar.cc/80?img=12",
          avatarFallback: "AT",
        },
        {
          value: "grace",
          label: "Grace Hopper",
          description: "Platform",
          avatarSrc: "https://i.pravatar.cc/80?img=32",
          avatarFallback: "GH",
        },
        {
          value: "linus",
          label: "Linus Torvalds",
          description: "Infrastructure",
          avatarSrc: "https://i.pravatar.cc/80?img=68",
          avatarFallback: "LT",
        },
      ]}
    />
  );
}

function BadgeRemovableDemo({ ru }: { ru: boolean }) {
  const [tags, setTags] = useState(
    ru ? ["Дизайн", "React", "DSN"] : ["Design", "React", "DSN"],
  );

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Badge
          key={tag}
          variant="secondary"
          appearance="soft"
          onRemove={() => setTags((prev) => prev.filter((t) => t !== tag))}
          removeLabel={ru ? `Удалить ${tag}` : `Remove ${tag}`}
        >
          {tag}
        </Badge>
      ))}
      {tags.length === 0 ? (
        <span className="text-sm text-muted-foreground">{ru ? "Пусто" : "Empty"}</span>
      ) : null}
    </div>
  );
}

function ImageViewerDemo({
  ru,
  items,
}: {
  ru: boolean;
  items: { src: string; width: number; height: number; alt: string }[];
}) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Image
        gap={3}
        radius="lg"
        maxHeight={280}
        viewer={false}
        items={items.slice(0, 4)}
        onItemClick={(i) => {
          setIndex(i);
          setOpen(true);
        }}
      />
      <Button
        size="sm"
        variant="outline"
        onClick={() => {
          setIndex(0);
          setOpen(true);
        }}
      >
        {ru ? "Открыть ImageViewer" : "Open ImageViewer"}
      </Button>
      <ImageViewer open={open} onOpenChange={setOpen} items={items} index={index} onIndexChange={setIndex} />
    </div>
  );
}

function TabsClosableDemo({ ru }: { ru: boolean }) {
  const [tabs, setTabs] = useState([
    { value: "main", label: ru ? "Главная" : "Main" },
    { value: "docs", label: ru ? "Доки" : "Docs" },
    { value: "api", label: "API" },
  ]);
  const [active, setActive] = useState("main");

  const closeTab = (value: string) => {
    setTabs((prev) => {
      const next = prev.filter((t) => t.value !== value);
      if (active === value) setActive(next[0]?.value ?? "");
      return next;
    });
  };

  if (tabs.length === 0) {
    return <p className="text-sm text-muted-foreground">{ru ? "Нет вкладок" : "No tabs"}</p>;
  }

  return (
    <Tabs value={active} onValueChange={setActive} variant="underline">
      <TabsList>
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab.value}
            value={tab.value}
            closable
            closeLabel={ru ? `Закрыть ${tab.label}` : `Close ${tab.label}`}
            onClose={() => closeTab(tab.value)}
          >
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((tab) => (
        <TabsContent key={tab.value} value={tab.value}>
          {tab.label}
        </TabsContent>
      ))}
    </Tabs>
  );
}

function TabsDynamicDemo({ ru }: { ru: boolean }) {
  const [tabs, setTabs] = useState([
    { value: "a", label: "Tab A" },
    { value: "b", label: "Tab B" },
    { value: "c", label: "Tab C" },
  ]);
  const [active, setActive] = useState("a");
  const [seq, setSeq] = useState(4);

  const addTab = () => {
    const value = `t${seq}`;
    setTabs((prev) => [...prev, { value, label: `Tab ${String.fromCharCode(64 + seq)}` }]);
    setSeq((n) => n + 1);
    setActive(value);
  };

  const closeTab = (value: string) => {
    setTabs((prev) => {
      const next = prev.filter((t) => t.value !== value);
      if (active === value) setActive(next[Math.max(0, prev.findIndex((t) => t.value === value) - 1)]?.value ?? next[0]?.value ?? "");
      return next;
    });
  };

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex items-center gap-2">
        <Button size="sm" before={<Plus />} onClick={addTab}>
          {ru ? "Добавить" : "Add tab"}
        </Button>
      </div>
      {tabs.length === 0 ? (
        <p className="text-sm text-muted-foreground">{ru ? "Добавьте вкладку" : "Add a tab"}</p>
      ) : (
        <Tabs
          value={active}
          onValueChange={setActive}
          variant="segmented"
          onReorder={(order) => {
            setTabs((prev) =>
              order
                .map((value) => prev.find((t) => t.value === value))
                .filter(Boolean) as typeof prev,
            );
          }}
        >
          <TabsList scrollable>
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                closable
                draggableTab
                closeLabel={ru ? `Закрыть ${tab.label}` : `Close ${tab.label}`}
                onClose={() => closeTab(tab.value)}
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {tabs.map((tab) => (
            <TabsContent key={tab.value} value={tab.value}>
              {ru ? `Контент «${tab.label}» — перетащите вкладки.` : `${tab.label} content — drag tabs to reorder.`}
            </TabsContent>
          ))}
        </Tabs>
      )}
    </div>
  );
}

function SwitchSettingsDemo({ ru }: { ru: boolean }) {
  const [notify, setNotify] = useState(true);
  const [sound, setSound] = useState(false);
  const [sync, setSync] = useState(true);

  const rows = [
    {
      id: "sw-notify",
      label: ru ? "Уведомления" : "Notifications",
      hint: ru ? "Пуши и письма" : "Push and email",
      checked: notify,
      onChange: setNotify,
    },
    {
      id: "sw-sound",
      label: ru ? "Звук" : "Sound",
      hint: ru ? "Системные сигналы" : "System alerts",
      checked: sound,
      onChange: setSound,
    },
    {
      id: "sw-sync",
      label: ru ? "Синхронизация (locked)" : "Sync (locked)",
      hint: ru ? "Управляется политикой" : "Managed by policy",
      checked: sync,
      onChange: setSync,
      locked: true,
    },
  ] as const;

  return (
    <div className="flex w-full max-w-md flex-col divide-y divide-border rounded-lg border border-border">
      {rows.map((row) => (
        <div key={row.id} className="flex items-center justify-between gap-4 px-3.5 py-3">
          <div className="min-w-0">
            <Label htmlFor={row.id}>{row.label}</Label>
            <p className="text-xs text-muted-foreground">{row.hint}</p>
          </div>
          <Switch
            id={row.id}
            checked={row.checked}
            locked={"locked" in row ? row.locked : false}
            onCheckedChange={row.onChange}
          />
        </div>
      ))}
    </div>
  );
}

function CheckboxGroupDemo({ ru }: { ru: boolean }) {
  const options = ru
    ? [
        { id: "read", label: "Чтение" },
        { id: "write", label: "Запись" },
        { id: "admin", label: "Админ", locked: true },
      ]
    : [
        { id: "read", label: "Read" },
        { id: "write", label: "Write" },
        { id: "admin", label: "Admin", locked: true },
      ];
  const [values, setValues] = useState<Record<string, boolean>>({
    read: true,
    write: false,
    admin: true,
  });

  const unlocked = options.filter((o) => !o.locked);
  const allOn = unlocked.every((o) => values[o.id]);
  const noneOn = unlocked.every((o) => !values[o.id]);

  return (
    <div className="flex w-full max-w-sm flex-col gap-2.5">
      <div className="flex items-center gap-2 border-b border-border pb-2">
        <Checkbox
          id="c-all"
          checked={allOn ? true : noneOn ? false : "indeterminate"}
          onCheckedChange={(v) => {
            const next = v === true;
            setValues((prev) => {
              const copy = { ...prev };
              for (const o of unlocked) copy[o.id] = next;
              return copy;
            });
          }}
        />
        <Label htmlFor="c-all">{ru ? "Все права" : "All permissions"}</Label>
      </div>
      {options.map((o) => (
        <div key={o.id} className="flex items-center gap-2 pl-1">
          <Checkbox
            id={`c-g-${o.id}`}
            checked={values[o.id]}
            locked={o.locked}
            onCheckedChange={(v) => setValues((prev) => ({ ...prev, [o.id]: v === true }))}
          />
          <Label htmlFor={`c-g-${o.id}`}>
            {o.label}
            {o.locked ? (
              <span className="ml-1.5 text-[11px] text-muted-foreground">
                ({ru ? "locked" : "locked"})
              </span>
            ) : null}
          </Label>
        </div>
      ))}
    </div>
  );
}

function DialogStackDemo({ ru }: { ru: boolean }) {
  const [left, setLeft] = useState(false);
  const [right, setRight] = useState(false);
  const [sideCenter, setSideCenter] = useState(false);
  const [m1, setM1] = useState(false);
  const [m2, setM2] = useState(false);
  const [m3, setM3] = useState(false);

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        onClick={() => {
          setLeft(true);
          setRight(false);
          setSideCenter(false);
        }}
      >
        {ru ? "Стороны: слева → справа" : "Sides: left → right"}
      </Button>
      <Button
        onClick={() => {
          setM1(true);
          setM2(false);
          setM3(false);
        }}
      >
        {ru ? "Модалка → модалка → модалка" : "Modal → modal → modal"}
      </Button>

      <Dialog modal={false} open={left} onOpenChange={setLeft}>
        <DialogContent side="left" overlay={false} size="sm">
          <DialogHeader>
            <DialogTitle>{ru ? "Слева" : "Left"}</DialogTitle>
            <DialogDescription>{ru ? "Первая панель" : "First panel"}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button size="sm" onClick={() => setRight(true)}>
              {ru ? "Открыть справа" : "Open right"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog modal={false} open={right} onOpenChange={setRight}>
        <DialogContent side="right" overlay={false} size="sm">
          <DialogHeader>
            <DialogTitle>{ru ? "Справа" : "Right"}</DialogTitle>
            <DialogDescription>{ru ? "Поверх левой" : "Over the left"}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button size="sm" onClick={() => setSideCenter(true)}>
              {ru ? "Открыть центр" : "Open center"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog modal={false} open={sideCenter} onOpenChange={setSideCenter}>
        <DialogContent overlay={false} draggable size="sm">
          <DialogHeader>
            <DialogTitle>{ru ? "Центр" : "Center"}</DialogTitle>
            <DialogDescription>{ru ? "Поверх панелей" : "On top of panels"}</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <Dialog modal={false} open={m1} onOpenChange={setM1}>
        <DialogContent size="sm" overlay={false}>
          <DialogHeader>
            <DialogTitle>{ru ? "Модалка 1" : "Modal 1"}</DialogTitle>
            <DialogDescription>{ru ? "Остаётся открытой" : "Stays open"}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button size="sm" onClick={() => setM2(true)}>
              {ru ? "Открыть 2" : "Open 2"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog modal={false} open={m2} onOpenChange={setM2}>
        <DialogContent
          size="sm"
          overlay={false}
          style={{ translate: "calc(-50% + 1.25rem) calc(-50% + 1.25rem)" }}
        >
          <DialogHeader>
            <DialogTitle>{ru ? "Модалка 2" : "Modal 2"}</DialogTitle>
            <DialogDescription>{ru ? "Поверх первой" : "Over the first"}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button size="sm" onClick={() => setM3(true)}>
              {ru ? "Открыть 3" : "Open 3"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog modal={false} open={m3} onOpenChange={setM3}>
        <DialogContent
          size="sm"
          style={{ translate: "calc(-50% + 2.5rem) calc(-50% + 2.5rem)" }}
        >
          <DialogHeader>
            <DialogTitle>{ru ? "Модалка 3" : "Modal 3"}</DialogTitle>
            <DialogDescription>{ru ? "Все три открыты" : "All three stay open"}</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function NativeDialogDemo({ ru }: { ru: boolean }) {
  const [kind, setKind] = useState<"alert" | "confirm" | "error" | "loading" | "locked" | null>(null);

  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" size="sm" onClick={() => setKind("alert")}>
        Alert
      </Button>
      <Button variant="outline" size="sm" onClick={() => setKind("confirm")}>
        {ru ? "Подтверждение" : "Confirm"}
      </Button>
      <Button variant="outline" size="sm" onClick={() => setKind("error")}>
        {ru ? "Ошибка" : "Error"}
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => {
          setKind("loading");
          window.setTimeout(() => setKind((k) => (k === "loading" ? null : k)), 1800);
        }}
      >
        Preloader
      </Button>
      <Button variant="outline" size="sm" onClick={() => setKind("locked")}>
        {ru ? "Без закрытия" : "No dismiss"}
      </Button>

      <NativeDialog
        open={kind === "alert"}
        onOpenChange={(o) => !o && setKind(null)}
        variant="alert"
        title={ru ? "Готово" : "Done"}
        description={ru ? "Изменения сохранены." : "Changes saved."}
        confirmLabel="OK"
      />
      <NativeDialog
        open={kind === "confirm"}
        onOpenChange={(o) => !o && setKind(null)}
        variant="confirm"
        title={ru ? "Удалить?" : "Delete?"}
        description={ru ? "Это действие нельзя отменить." : "This cannot be undone."}
        confirmLabel={ru ? "Удалить" : "Delete"}
        cancelLabel={ru ? "Отмена" : "Cancel"}
      />
      <NativeDialog
        open={kind === "error"}
        onOpenChange={(o) => !o && setKind(null)}
        variant="error"
        title={ru ? "Ошибка" : "Error"}
        description={ru ? "Не удалось выполнить запрос." : "Request failed."}
        confirmLabel={ru ? "Повторить" : "Retry"}
        cancelLabel={ru ? "Закрыть" : "Close"}
      />
      <NativeDialog
        open={kind === "loading"}
        onOpenChange={(o) => !o && setKind(null)}
        variant="loading"
        title={ru ? "Загрузка…" : "Loading…"}
        description={ru ? "Подождите немного." : "Please wait."}
      />
      <NativeDialog
        open={kind === "locked"}
        onOpenChange={(o) => !o && setKind(null)}
        variant="confirm"
        dismissible={false}
        title={ru ? "Заблокировано" : "Locked"}
        description={ru ? "Только кнопками ниже." : "Only via actions below."}
        confirmLabel={ru ? "Понятно" : "Got it"}
        cancelLabel={ru ? "Отмена" : "Cancel"}
      />
    </div>
  );
}

function DialogSizesDemo({ ru }: { ru: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      {(["sm", "md", "lg", "xl", "full"] as const).map((size) => (
        <Dialog key={size}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm">
              {size}
            </Button>
          </DialogTrigger>
          <DialogContent size={size}>
            <DialogHeader>
              <DialogTitle>
                {ru ? "Размер" : "Size"}: {size}
              </DialogTitle>
              <DialogDescription>
                {ru ? "size на DialogContent / NativeDialog" : "size on DialogContent / NativeDialog"}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button size="sm">{ru ? "Понятно" : "Got it"}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}

export function getSectionPreviews(
  name: string,
  locale: Locale,
): Record<string, SectionPreview> {
  const ru = locale === "ru";

  if (name === "button") {
    return {
      variants: {
        preview: (
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="link">Link</Button>
          </div>
        ),
        code: `<Button>Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="link">Link</Button>`,
      },
      sizes: {
        preview: (
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
            <Button size="icon" aria-label="Add" before={<Plus />} />
            <Button size="icon-sm" aria-label="Add" before={<Plus />} />
          </div>
        ),
        code: `<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
<Button size="icon" aria-label="Add" before={<Plus />} />`,
      },
      icons: {
        preview: (
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button aria-label={ru ? "Добавить" : "Add"} before={<Plus />} />
            <Button before={<Plus />}>{ru ? "Добавить" : "Add"}</Button>
            <Button after={<ArrowRight />}>{ru ? "Далее" : "Continue"}</Button>
            <Button variant="outline" before={<Download />}>
              {ru ? "Скачать" : "Download"}
            </Button>
            <Button after={<Badge variant="secondary">16</Badge>}>
              {ru ? "Открыть" : "Open"}
            </Button>
          </div>
        ),
        code: `<Button aria-label="Add" before={<Plus />} />
<Button before={<Plus />}>Add</Button>
<Button after={<ArrowRight />}>Continue</Button>
<Button after={<Badge>16</Badge>}>Open</Button>`,
      },
      states: {
        preview: (
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button loading>{ru ? "Загрузка" : "Loading"}</Button>
            <Button variant="outline" loading before={<Download />}>
              {ru ? "Сохранение" : "Saving"}
            </Button>
            <Button loading aria-label="Add" before={<Plus />} />
            <Button disabled>{ru ? "Выключена" : "Disabled"}</Button>
          </div>
        ),
        code: `<Button loading>Loading</Button>
<Button loading before={<Download />}>Saving</Button>
<Button loading aria-label="Add" before={<Plus />} />
<Button disabled>Disabled</Button>`,
      },
      motion: {
        preview: (
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button>{ru ? "Наведи / нажми" : "Hover / press"}</Button>
            <Button variant="secondary" before={<Plus />}>
              {ru ? "С иконкой" : "With icon"}
            </Button>
          </div>
        ),
        code: `// Motion is built-in (hover lift + tap scale)
<Button>Hover / press</Button>`,
      },
    };
  }

  if (name === "badge") {
    return {
      preview: {
        preview: (
          <div className="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="success" dot>
              {ru ? "Онлайн" : "Online"}
            </Badge>
            <Badge variant="info" loading appearance="soft">
              {ru ? "Синхронизация" : "Syncing"}
            </Badge>
            <Badge variant="secondary" appearance="soft" before={<Globe />}>
              EN
            </Badge>
          </div>
        ),
      },
      variants: {
        preview: (
          <div className="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="info">Info</Badge>
          </div>
        ),
        code: `<Badge>Default</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="destructive">Destructive</Badge>
<Badge variant="info">Info</Badge>`,
      },
      sizes: {
        preview: (
          <div className="flex flex-wrap items-center gap-2">
            <Badge size="sm">{ru ? "Малый" : "Small"}</Badge>
            <Badge size="md">{ru ? "Средний" : "Medium"}</Badge>
            <Badge size="lg">{ru ? "Большой" : "Large"}</Badge>
          </div>
        ),
        code: `<Badge size="sm">Small</Badge>
<Badge size="md">Medium</Badge>
<Badge size="lg">Large</Badge>`,
      },
      appearance: {
        preview: (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              <Badge appearance="solid" variant="success">
                solid
              </Badge>
              <Badge appearance="solid" variant="warning">
                solid
              </Badge>
              <Badge appearance="solid" variant="destructive">
                solid
              </Badge>
              <Badge appearance="solid" variant="info">
                solid
              </Badge>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge appearance="soft" variant="success">
                soft
              </Badge>
              <Badge appearance="soft" variant="warning">
                soft
              </Badge>
              <Badge appearance="soft" variant="destructive">
                soft
              </Badge>
              <Badge appearance="soft" variant="info">
                soft
              </Badge>
            </div>
          </div>
        ),
        code: `<Badge appearance="solid" variant="success">solid</Badge>
<Badge appearance="soft" variant="success">soft</Badge>`,
      },
      loading: {
        preview: (
          <div className="flex flex-wrap gap-2">
            <Badge loading>{ru ? "Загрузка" : "Loading"}</Badge>
            <Badge loading variant="info" appearance="soft">
              {ru ? "Синхронизация" : "Syncing"}
            </Badge>
            <Badge loading variant="warning" size="lg">
              {ru ? "Ожидание" : "Pending"}
            </Badge>
            <Badge loading variant="secondary" appearance="soft" size="sm">
              …
            </Badge>
          </div>
        ),
        code: `<Badge loading>Loading</Badge>
<Badge loading variant="info" appearance="soft">Syncing</Badge>`,
      },
      icons: {
        preview: (
          <div className="flex flex-wrap gap-2">
            <Badge variant="success" before={<CheckCircle2 />}>
              {ru ? "Готово" : "Done"}
            </Badge>
            <Badge variant="warning" appearance="soft" before={<AlertTriangle />}>
              {ru ? "Внимание" : "Warning"}
            </Badge>
            <Badge variant="destructive" before={<AlertCircle />}>
              {ru ? "Ошибка" : "Error"}
            </Badge>
            <Badge variant="info" appearance="soft" before={<Info />} after={<ArrowRight />}>
              {ru ? "Подробнее" : "Details"}
            </Badge>
            <Badge variant="success" dot appearance="soft">
              {ru ? "В сети" : "Online"}
            </Badge>
            <Badge variant="destructive" dot>
              {ru ? "Офлайн" : "Offline"}
            </Badge>
          </div>
        ),
        code: `<Badge before={<CheckCircle2 />}>Done</Badge>
<Badge dot variant="success" appearance="soft">Online</Badge>`,
      },
      removable: {
        preview: <BadgeRemovableDemo ru={ru} />,
        code: `<Badge onRemove={() => remove(tag)} removeLabel="Remove">
  {tag}
</Badge>`,
      },
    };
  }

  if (name === "select") {
    return {
      preview: {
        preview: (
          <div className="flex w-full max-w-sm flex-col gap-3">
            <Select defaultValue="apple">
              <SelectTrigger className="w-full">
                <SelectValue placeholder={ru ? "Фрукт" : "Fruit"} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="apple">{ru ? "Яблоко" : "Apple"}</SelectItem>
                <SelectItem value="orange">{ru ? "Апельсин" : "Orange"}</SelectItem>
                <SelectItem value="banana">{ru ? "Банан" : "Banana"}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        ),
      },
      anatomy: {
        preview: (
          <Select defaultValue="apple">
            <SelectTrigger className="w-56">
              <SelectValue placeholder="Fruit" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="orange">Orange</SelectItem>
              <SelectItem value="banana">Banana</SelectItem>
            </SelectContent>
          </Select>
        ),
        code: `<Select defaultValue="apple">
  <SelectTrigger><SelectValue /></SelectTrigger>
  <SelectContent>
    <SelectItem value="apple">Apple</SelectItem>
  </SelectContent>
</Select>`,
      },
      filled: {
        preview: (
          <div className="flex w-full max-w-sm flex-col gap-3">
            <Select defaultValue="design">
              <SelectTrigger filled className="w-full">
                <SelectValue placeholder={ru ? "Команда" : "Team"} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="design">Design</SelectItem>
                <SelectItem value="eng">Engineering</SelectItem>
                <SelectItem value="ops">Ops</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="design">
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="design">outline (default)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        ),
        code: `<SelectTrigger filled>…</SelectTrigger>`,
      },
      clearable: {
        preview: <SelectClearableDemo ru={ru} />,
        code: `<Select value={value} onValueChange={setValue}>
  <SelectTrigger clearable={!!value} onClear={() => setValue("")}>
    <SelectValue placeholder="…" />
  </SelectTrigger>
</Select>`,
      },
      locked: {
        preview: (
          <div className="flex w-full max-w-sm flex-col gap-3">
            <Select value="pro">
              <SelectTrigger locked className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pro">Pro (locked)</SelectItem>
              </SelectContent>
            </Select>
            <Select value="pro" disabled>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pro">Pro (disabled)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        ),
        code: `<SelectTrigger locked>…</SelectTrigger>
<Select disabled>…</Select>`,
      },
      "with-icon": {
        preview: (
          <div className="flex w-full max-w-sm flex-col gap-3">
            <Select defaultValue="globe">
              <SelectTrigger before={<Globe />} className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="globe" before={<Globe />}>
                  {ru ? "Глобальный" : "Global"}
                </SelectItem>
                <SelectItem value="search" before={<Search />}>
                  {ru ? "Поиск" : "Search"}
                </SelectItem>
              </SelectContent>
            </Select>
            <MultiSelect
              multiple={false}
              className="w-full"
              placeholder={ru ? "Участник" : "Member"}
              searchPlaceholder={ru ? "Найти…" : "Search…"}
              emptyText={ru ? "Ничего не найдено" : "Nothing found"}
              defaultValue={["ada"]}
              options={[...selectPeople].filter((o) => !("disabled" in o && o.disabled))}
            />
          </div>
        ),
        code: `<SelectTrigger before={<Globe />}>…</SelectTrigger>
<MultiSelect multiple={false} options={[{ avatarSrc: "https://…", … }]} />`,
      },
      multi: {
        preview: <SelectMultiDemo ru={ru} />,
        code: `<MultiSelect
  multiple
  searchable
  options={options}
  value={value}
  onValueChange={setValue}
/>`,
      },
      search: {
        preview: (
          <MultiSelect
            multiple={false}
            className="w-full max-w-sm"
            placeholder={ru ? "Город" : "City"}
            searchPlaceholder={ru ? "Поиск города…" : "Search city…"}
            emptyText={ru ? "Ничего не найдено" : "Nothing found"}
            options={[
              { value: "msk", label: ru ? "Москва" : "Moscow" },
              { value: "spb", label: ru ? "Санкт-Петербург" : "Saint Petersburg" },
              { value: "nsk", label: ru ? "Новосибирск" : "Novosibirsk" },
              { value: "kzn", label: ru ? "Казань" : "Kazan" },
            ]}
          />
        ),
        code: `<MultiSelect
  searchable
  emptyText="Ничего не найдено"
  options={cities}
/>`,
      },
    };
  }

  if (name === "tabs") {
    const panel = (text: string) => (
      <p className="text-sm text-muted-foreground">{text}</p>
    );

    return {
      preview: {
        preview: (
          <Tabs defaultValue="one" variant="segmented" animation="spring">
            <TabsList>
              <TabsTrigger value="one">{ru ? "Аккаунт" : "Account"}</TabsTrigger>
              <TabsTrigger value="two">{ru ? "Пароль" : "Password"}</TabsTrigger>
              <TabsTrigger value="three">{ru ? "Команда" : "Team"}</TabsTrigger>
            </TabsList>
            <TabsContent value="one">{panel(ru ? "Настройки аккаунта" : "Account settings")}</TabsContent>
            <TabsContent value="two">{panel(ru ? "Смена пароля" : "Password settings")}</TabsContent>
            <TabsContent value="three">{panel(ru ? "Участники" : "Team members")}</TabsContent>
          </Tabs>
        ),
      },
      segmented: {
        preview: (
          <Tabs defaultValue="one" variant="segmented">
            <TabsList>
              <TabsTrigger value="one">Account</TabsTrigger>
              <TabsTrigger value="two">Password</TabsTrigger>
              <TabsTrigger value="three">Team</TabsTrigger>
            </TabsList>
            <TabsContent value="one">{panel("Segmented")}</TabsContent>
            <TabsContent value="two">{panel("Password")}</TabsContent>
            <TabsContent value="three">{panel("Team")}</TabsContent>
          </Tabs>
        ),
        code: `<Tabs variant="segmented" defaultValue="one">
  <TabsList>
    <TabsTrigger value="one">Account</TabsTrigger>
    …
  </TabsList>
</Tabs>`,
      },
      underline: {
        preview: (
          <Tabs defaultValue="one" variant="underline">
            <TabsList>
              <TabsTrigger value="one">Overview</TabsTrigger>
              <TabsTrigger value="two">Activity</TabsTrigger>
              <TabsTrigger value="three">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="one">{panel("Underline")}</TabsContent>
            <TabsContent value="two">{panel("Activity")}</TabsContent>
            <TabsContent value="three">{panel("Settings")}</TabsContent>
          </Tabs>
        ),
        code: `<Tabs variant="underline" defaultValue="one">…</Tabs>`,
      },
      pill: {
        preview: (
          <Tabs defaultValue="one" variant="pill">
            <TabsList>
              <TabsTrigger value="one">Day</TabsTrigger>
              <TabsTrigger value="two">Week</TabsTrigger>
              <TabsTrigger value="three">Month</TabsTrigger>
            </TabsList>
            <TabsContent value="one">{panel("Pill")}</TabsContent>
            <TabsContent value="two">{panel("Week")}</TabsContent>
            <TabsContent value="three">{panel("Month")}</TabsContent>
          </Tabs>
        ),
        code: `<Tabs variant="pill" defaultValue="one">…</Tabs>`,
      },
      outline: {
        preview: (
          <Tabs defaultValue="one" variant="outline">
            <TabsList>
              <TabsTrigger value="one">Design</TabsTrigger>
              <TabsTrigger value="two">Code</TabsTrigger>
              <TabsTrigger value="three">Docs</TabsTrigger>
            </TabsList>
            <TabsContent value="one">{panel("Outline")}</TabsContent>
            <TabsContent value="two">{panel("Code")}</TabsContent>
            <TabsContent value="three">{panel("Docs")}</TabsContent>
          </Tabs>
        ),
        code: `<Tabs variant="outline" defaultValue="one">…</Tabs>`,
      },
      sizes: {
        preview: (
          <div className="flex w-full flex-col gap-4">
            {(["xs", "sm", "md", "lg"] as const).map((size) => (
              <Tabs key={size} defaultValue="one" size={size} variant="segmented">
                <TabsList>
                  <TabsTrigger value="one">{size}</TabsTrigger>
                  <TabsTrigger value="two">Tab</TabsTrigger>
                  <TabsTrigger value="three">Tab</TabsTrigger>
                </TabsList>
              </Tabs>
            ))}
          </div>
        ),
        code: `<Tabs size="xs|sm|md|lg" … />`,
      },
      vertical: {
        preview: (
          <Tabs defaultValue="one" orientation="vertical" variant="underline" className="min-h-40">
            <TabsList>
              <TabsTrigger value="one">General</TabsTrigger>
              <TabsTrigger value="two">Security</TabsTrigger>
              <TabsTrigger value="three">Billing</TabsTrigger>
            </TabsList>
            <TabsContent value="one">{panel(ru ? "Общие" : "General")}</TabsContent>
            <TabsContent value="two">{panel(ru ? "Безопасность" : "Security")}</TabsContent>
            <TabsContent value="three">{panel(ru ? "Оплата" : "Billing")}</TabsContent>
          </Tabs>
        ),
        code: `<Tabs orientation="vertical" variant="underline">…</Tabs>`,
      },
      icons: {
        preview: (
          <Tabs defaultValue="home" variant="segmented">
            <TabsList>
              <TabsTrigger value="home" icon={<Home />} aria-label="Home" />
              <TabsTrigger value="user" icon={<User />} aria-label="Profile" />
              <TabsTrigger value="bell" icon={<Bell />} aria-label="Alerts" />
              <TabsTrigger value="settings" icon={<Settings />} aria-label="Settings" />
            </TabsList>
            <TabsContent value="home">{panel("Home")}</TabsContent>
            <TabsContent value="user">{panel("Profile")}</TabsContent>
            <TabsContent value="bell">{panel("Alerts")}</TabsContent>
            <TabsContent value="settings">{panel("Settings")}</TabsContent>
          </Tabs>
        ),
        code: `<TabsTrigger value="home" icon={<Home />} aria-label="Home" />`,
      },
      badges: {
        preview: (
          <Tabs defaultValue="inbox" variant="underline">
            <TabsList>
              <TabsTrigger value="inbox" badge={12}>
                {ru ? "Входящие" : "Inbox"}
              </TabsTrigger>
              <TabsTrigger value="mentions" badge={3}>
                {ru ? "Упоминания" : "Mentions"}
              </TabsTrigger>
              <TabsTrigger value="done" badge={0}>
                {ru ? "Готово" : "Done"}
              </TabsTrigger>
            </TabsList>
            <TabsContent value="inbox">{panel("12 new")}</TabsContent>
            <TabsContent value="mentions">{panel("3 mentions")}</TabsContent>
            <TabsContent value="done">{panel("Done")}</TabsContent>
          </Tabs>
        ),
        code: `<TabsTrigger value="inbox" badge={12}>Inbox</TabsTrigger>`,
      },
      scrollable: {
        preview: (
          <div className="w-full max-w-sm">
            <Tabs defaultValue="t1" variant="underline">
              <TabsList scrollable>
                {Array.from({ length: 10 }, (_, i) => (
                  <TabsTrigger key={i} value={`t${i + 1}`}>
                    {ru ? `Вкладка ${i + 1}` : `Tab ${i + 1}`}
                  </TabsTrigger>
                ))}
              </TabsList>
              <TabsContent value="t1">{panel(ru ? "Наведите — стрелки" : "Hover for arrows")}</TabsContent>
            </Tabs>
          </div>
        ),
        code: `<TabsList scrollable>…</TabsList>`,
      },
      closable: {
        preview: <TabsClosableDemo ru={ru} />,
        code: `<TabsTrigger closable onClose={() => remove(id)}>Docs</TabsTrigger>`,
      },
      dynamic: {
        preview: <TabsDynamicDemo ru={ru} />,
        code: `<Tabs onReorder={setOrder}>
  <TabsTrigger draggableTab closable … />
</Tabs>`,
      },
      "full-width": {
        preview: (
          <Tabs defaultValue="one" fullWidth variant="segmented">
            <TabsList>
              <TabsTrigger value="one">One</TabsTrigger>
              <TabsTrigger value="two">Two</TabsTrigger>
              <TabsTrigger value="three">Three</TabsTrigger>
            </TabsList>
            <TabsContent value="one">{panel("Full width")}</TabsContent>
            <TabsContent value="two">{panel("Two")}</TabsContent>
            <TabsContent value="three">{panel("Three")}</TabsContent>
          </Tabs>
        ),
        code: `<Tabs fullWidth variant="segmented">…</Tabs>`,
      },
      navigation: {
        preview: (
          <Tabs defaultValue="docs" variant="underline">
            <TabsList>
              <TabsTrigger value="docs" asChild>
                <a href="#docs">Docs</a>
              </TabsTrigger>
              <TabsTrigger value="api" asChild>
                <a href="#api">API</a>
              </TabsTrigger>
              <TabsTrigger value="guide" asChild>
                <a href="#guide">{ru ? "Гайд" : "Guide"}</a>
              </TabsTrigger>
            </TabsList>
            <TabsContent value="docs">
              {panel(ru ? "Маршруты через asChild + <a> / <Link>" : "Route via asChild + <a> / <Link>")}
            </TabsContent>
            <TabsContent value="api">{panel("API")}</TabsContent>
            <TabsContent value="guide">{panel("Guide")}</TabsContent>
          </Tabs>
        ),
        code: `<TabsTrigger value="docs" asChild>
  <Link href="/docs">Docs</Link>
</TabsTrigger>`,
      },
      animation: {
        preview: (
          <div className="flex w-full flex-col gap-5">
            {(["spring", "slide", "fade", "scale", "none"] as const).map((animation) => (
              <div key={animation} className="space-y-2">
                <div className="text-xs font-medium text-muted-foreground">{animation}</div>
                <Tabs defaultValue="one" animation={animation} variant="segmented">
                  <TabsList>
                    <TabsTrigger value="one">A</TabsTrigger>
                    <TabsTrigger value="two">B</TabsTrigger>
                    <TabsTrigger value="three">C</TabsTrigger>
                  </TabsList>
                  <TabsContent value="one">{panel(`${animation} →`)}</TabsContent>
                  <TabsContent value="two">{panel(`${animation} →`)}</TabsContent>
                  <TabsContent value="three">{panel(`${animation} →`)}</TabsContent>
                </Tabs>
              </div>
            ))}
          </div>
        ),
        code: `<Tabs animation="spring|slide|fade|scale|none">…</Tabs>`,
      },
      states: {
        preview: (
          <div className="flex w-full flex-col gap-4">
            <Tabs defaultValue="one" variant="segmented">
              <TabsList>
                <TabsTrigger value="one">Active</TabsTrigger>
                <TabsTrigger value="two" disabled>
                  Disabled
                </TabsTrigger>
                <TabsTrigger value="three" loading>
                  Loading
                </TabsTrigger>
              </TabsList>
              <TabsContent value="one">{panel("Per-tab states")}</TabsContent>
              <TabsContent value="three">{panel("Loading tab")}</TabsContent>
            </Tabs>
            <Tabs defaultValue="one" loading variant="underline">
              <TabsList>
                <TabsTrigger value="one">Root loading</TabsTrigger>
                <TabsTrigger value="two">Locked</TabsTrigger>
              </TabsList>
              <TabsContent value="one">{panel("Tabs loading")}</TabsContent>
            </Tabs>
          </div>
        ),
        code: `<TabsTrigger disabled />
<TabsTrigger loading />
<Tabs loading />`,
      },
    };
  }

  if (name === "input") {
    return {
      preview: {
        preview: (
          <div className="flex w-full max-w-sm flex-col gap-3">
            <Input before={<Search />} clearable placeholder={ru ? "Поиск" : "Search"} />
            <Input floating label="Email" defaultValue="hi@dsn.dev" />
          </div>
        ),
        code: `<Input before={<Search />} clearable placeholder="Search" />
<Input floating label="Email" defaultValue="hi@dsn.dev" />`,
      },
      basic: {
        preview: <Input className="max-w-sm" placeholder={ru ? "Введите текст" : "Type here"} />,
        code: `<Input placeholder="Type here" />`,
      },
      icons: {
        preview: (
          <div className="flex w-full max-w-sm flex-col gap-3">
            <Input before={<Search />} placeholder={ru ? "Поиск" : "Search"} />
            <Input after={<ArrowRight />} placeholder={ru ? "Далее" : "Continue"} />
            <Input before={<Search />} after={<ArrowRight />} placeholder="Query" />
          </div>
        ),
        code: `<Input before={<Search />} placeholder="Search" />
<Input after={<ArrowRight />} placeholder="Continue" />`,
      },
      floating: {
        preview: (
          <div className="flex w-full max-w-sm flex-col gap-3">
            <Input floating label="Email" before={<Search />} />
            <Input
              floating
              label="Email"
              clearable
              defaultValue="hi@dsn.dev"
              before={<Search />}
            />
          </div>
        ),
        code: `<Input floating label="Email" before={<Search />} />
<Input floating label="Email" clearable before={<Search />} defaultValue="hi@dsn.dev" />`,
      },
      clearable: {
        preview: (
          <Input
            className="max-w-sm"
            clearable
            before={<Search />}
            defaultValue={ru ? "Текст" : "Clear me"}
          />
        ),
        code: `<Input clearable before={<Search />} defaultValue="Clear me" />`,
      },
      loading: {
        preview: (
          <div className="flex w-full max-w-sm flex-col gap-3">
            <Input loading placeholder={ru ? "Загрузка…" : "Loading…"} />
            <Input loading before={<Search />} defaultValue="query" />
          </div>
        ),
        code: `<Input loading placeholder="Loading…" />
<Input loading before={<Search />} defaultValue="query" />`,
      },
      disabled: {
        preview: (
          <div className="flex w-full max-w-sm flex-col gap-3">
            <Input placeholder="you@company.com" disabled defaultValue="locked" />
            <Input type="file" disabled placeholder={ru ? "Файл недоступен" : "Locked file"} />
          </div>
        ),
        code: `<Input disabled defaultValue="locked" />
<Input type="file" disabled />`,
      },
      invalid: {
        preview: (
          <Input
            className="max-w-sm"
            aria-invalid
            clearable
            floating
            label="Email"
            before={<Search />}
            defaultValue="bad@"
          />
        ),
        code: `<Input aria-invalid floating label="Email" before={<Search />} clearable defaultValue="bad@" />`,
      },
      file: {
        preview: (
          <div className="flex w-full max-w-sm flex-col gap-3">
            <Input
              type="file"
              accept="image/*,.pdf,.zip"
              placeholder={ru ? "Выберите файл" : "Choose file"}
            />
            <Input
              type="file"
              accept="image/*"
              defaultFileName="logo.png"
              defaultPreviewSrc="/logo.png"
            />
            <Input type="file" loading placeholder={ru ? "Загрузка…" : "Uploading…"} />
          </div>
        ),
        code: `<Input type="file" placeholder="Choose file" />
<Input type="file" defaultFileName="logo.png" defaultPreviewSrc="/logo.png" />
<Input type="file" loading />`,
      },
      combobox: {
        preview: (
          <div className="flex w-full max-w-sm flex-col gap-3">
            <MultiSelect
              multiple={false}
              className="w-full"
              placeholder={ru ? "Город" : "City"}
              searchPlaceholder={ru ? "Найти город…" : "Search city…"}
              emptyText={ru ? "Ничего не найдено" : "Nothing found"}
              options={[
                { value: "msk", label: ru ? "Москва" : "Moscow" },
                { value: "spb", label: ru ? "Санкт-Петербург" : "Saint Petersburg" },
                { value: "nsk", label: ru ? "Новосибирск" : "Novosibirsk" },
                { value: "kzn", label: ru ? "Казань" : "Kazan" },
                { value: "ekb", label: ru ? "Екатеринбург" : "Yekaterinburg" },
              ]}
            />
            <Select defaultValue="apple">
              <SelectTrigger className="w-full" before={<Search />}>
                <SelectValue placeholder={ru ? "Фрукт" : "Fruit"} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="apple">{ru ? "Яблоко" : "Apple"}</SelectItem>
                <SelectItem value="orange">{ru ? "Апельсин" : "Orange"}</SelectItem>
                <SelectItem value="banana">{ru ? "Банан" : "Banana"}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        ),
        code: `<MultiSelect
  multiple={false}
  searchable
  placeholder="City"
  options={cities}
/>
<Select>
  <SelectTrigger before={<Search />}>
    <SelectValue />
  </SelectTrigger>
  <SelectContent>…</SelectContent>
</Select>`,
      },
      avatars: {
        preview: <InputAvatarSelectDemo ru={ru} />,
        code: `<MultiSelect
  multiple={false}
  searchable
  placeholder="Участник"
  searchPlaceholder="Найти…"
  options={[
    {
      value: "ada",
      label: "Ada Lovelace",
      description: "Design",
      avatarSrc: "https://i.pravatar.cc/80?img=47",
      avatarFallback: "AL",
    },
  ]}
/>`,
      },
    };
  }

  if (name === "checkbox") {
    return {
      preview: {
        preview: (
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Checkbox id="c-prev" defaultChecked />
              <Label htmlFor="c-prev">{ru ? "Подписка на новости" : "Subscribe to newsletter"}</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="c-prev-2" />
              <Label htmlFor="c-prev-2">{ru ? "Согласие с условиями" : "Accept terms"}</Label>
            </div>
          </div>
        ),
      },
      sizes: {
        preview: (
          <div className="flex flex-wrap items-center gap-6">
            {(["sm", "md", "lg"] as const).map((size) => (
              <div key={size} className="flex items-center gap-2">
                <Checkbox id={`c-size-${size}`} size={size} defaultChecked />
                <Label htmlFor={`c-size-${size}`}>{size}</Label>
              </div>
            ))}
          </div>
        ),
        code: `<Checkbox size="sm" />
<Checkbox size="md" />
<Checkbox size="lg" />`,
      },
      states: {
        preview: (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <Checkbox id="c-off" />
              <Label htmlFor="c-off">{ru ? "Выкл" : "Off"}</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="c-on" defaultChecked />
              <Label htmlFor="c-on">{ru ? "Вкл" : "On"}</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="c-ind" checked="indeterminate" />
              <Label htmlFor="c-ind">Indeterminate</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="c-dis" disabled defaultChecked />
              <Label htmlFor="c-dis" className="opacity-60">
                Disabled
              </Label>
            </div>
          </div>
        ),
        code: `<Checkbox />
<Checkbox defaultChecked />
<Checkbox checked="indeterminate" />
<Checkbox disabled defaultChecked />`,
      },
      locked: {
        preview: (
          <div className="flex w-full max-w-md flex-col gap-3">
            <div className="flex items-start gap-2.5 rounded-lg border border-border bg-[var(--docs-surface)] p-3">
              <Checkbox id="c-lock-on" locked defaultChecked className="mt-0.5" />
              <div className="min-w-0">
                <Label htmlFor="c-lock-on">{ru ? "План Pro (зафиксирован)" : "Pro plan (locked in)"}</Label>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {ru
                    ? "locked — значение видно, переключить нельзя. Не бледный как disabled."
                    : "locked — value stays visible, toggle blocked. Not faded like disabled."}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-lg border border-dashed border-border p-3">
              <Checkbox id="c-lock-off" locked className="mt-0.5" />
              <div className="min-w-0">
                <Label htmlFor="c-lock-off">{ru ? "Админ-роль (выкл, locked)" : "Admin role (off, locked)"}</Label>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {ru ? "Пунктирная рамка = locked." : "Dashed border = locked."}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 pt-1">
              <div className="flex items-center gap-2">
                <Checkbox locked defaultChecked size="lg" id="c-lock-lg" />
                <Label htmlFor="c-lock-lg">locked + lg</Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox disabled defaultChecked size="lg" id="c-dis-lg" />
                <Label htmlFor="c-dis-lg" className="opacity-60">
                  disabled + lg
                </Label>
              </div>
            </div>
          </div>
        ),
        code: `<Checkbox locked defaultChecked />
<Checkbox locked />
{/* vs */}
<Checkbox disabled defaultChecked />`,
      },
      "with-label": {
        preview: (
          <div className="flex w-full max-w-md flex-col gap-3">
            <div className="flex items-start gap-2.5">
              <Checkbox id="c-terms" className="mt-0.5" />
              <div>
                <Label htmlFor="c-terms">{ru ? "Принимаю условия" : "Accept terms"}</Label>
                <p className="text-xs text-muted-foreground">
                  {ru ? "Нужно для регистрации." : "Required to create an account."}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Checkbox id="c-mail" defaultChecked className="mt-0.5" />
              <div>
                <Label htmlFor="c-mail">{ru ? "Маркетинговые письма" : "Marketing emails"}</Label>
                <p className="text-xs text-muted-foreground">
                  {ru ? "Можно отключить в любой момент." : "You can turn this off anytime."}
                </p>
              </div>
            </div>
          </div>
        ),
        code: `<div className="flex items-start gap-2.5">
  <Checkbox id="terms" className="mt-0.5" />
  <div>
    <Label htmlFor="terms">Accept terms</Label>
    <p className="text-xs text-muted-foreground">Required…</p>
  </div>
</div>`,
      },
      group: {
        preview: <CheckboxGroupDemo ru={ru} />,
        code: `const all = items.every(Boolean)
const none = items.every((v) => !v)
<Checkbox
  checked={all ? true : none ? false : "indeterminate"}
  onCheckedChange={toggleAll}
/>`,
      },
    };
  }

  if (name === "switch") {
    return {
      preview: {
        preview: (
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <Switch id="s-prev-1" defaultChecked />
              <Label htmlFor="s-prev-1">{ru ? "Режим полёта" : "Airplane mode"}</Label>
            </div>
            <div className="flex items-center gap-3">
              <Switch id="s-prev-2" />
              <Label htmlFor="s-prev-2">{ru ? "Wi‑Fi" : "Wi‑Fi"}</Label>
            </div>
          </div>
        ),
      },
      sizes: {
        preview: (
          <div className="flex flex-wrap items-center gap-6">
            {(["sm", "md", "lg"] as const).map((size) => (
              <div key={size} className="flex items-center gap-2.5">
                <Switch id={`s-size-${size}`} size={size} defaultChecked />
                <Label htmlFor={`s-size-${size}`}>{size}</Label>
              </div>
            ))}
          </div>
        ),
        code: `<Switch size="sm" />
<Switch size="md" />
<Switch size="lg" />`,
      },
      states: {
        preview: (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3">
              <Switch id="s-off" />
              <Label htmlFor="s-off">{ru ? "Выкл" : "Off"}</Label>
            </div>
            <div className="flex items-center gap-3">
              <Switch id="s-on" defaultChecked />
              <Label htmlFor="s-on">{ru ? "Вкл" : "On"}</Label>
            </div>
            <div className="flex items-center gap-3">
              <Switch id="s-dis" disabled defaultChecked />
              <Label htmlFor="s-dis" className="opacity-60">
                Disabled
              </Label>
            </div>
            <div className="flex items-center gap-3">
              <Switch id="s-lock" locked defaultChecked />
              <Label htmlFor="s-lock">Locked</Label>
            </div>
          </div>
        ),
        code: `<Switch />
<Switch defaultChecked />
<Switch disabled defaultChecked />
<Switch locked defaultChecked />`,
      },
      locked: {
        preview: (
          <div className="flex w-full max-w-md flex-col gap-3">
            <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-[var(--docs-surface)] px-3.5 py-3">
              <div className="min-w-0">
                <Label htmlFor="s-lock-on">{ru ? "Enterprise SSO" : "Enterprise SSO"}</Label>
                <p className="text-xs text-muted-foreground">
                  {ru
                    ? "locked — штриховка на треке, значение видно."
                    : "locked — striped track, value stays visible."}
                </p>
              </div>
              <Switch id="s-lock-on" locked defaultChecked />
            </div>
            <div className="flex items-center justify-between gap-4 rounded-lg border border-dashed border-border px-3.5 py-3">
              <div className="min-w-0">
                <Label htmlFor="s-lock-off">{ru ? "Beta (выкл, locked)" : "Beta (off, locked)"}</Label>
                <p className="text-xs text-muted-foreground">
                  {ru ? "Не путать с disabled." : "Not the same as disabled."}
                </p>
              </div>
              <Switch id="s-lock-off" locked />
            </div>
            <div className="flex items-center gap-5 pt-1">
              <div className="flex items-center gap-2.5">
                <Switch locked defaultChecked size="lg" id="s-lock-lg" />
                <Label htmlFor="s-lock-lg">locked + lg</Label>
              </div>
              <div className="flex items-center gap-2.5">
                <Switch disabled defaultChecked size="lg" id="s-dis-lg" />
                <Label htmlFor="s-dis-lg" className="opacity-60">
                  disabled + lg
                </Label>
              </div>
            </div>
          </div>
        ),
        code: `<Switch locked defaultChecked />
<Switch locked />
{/* vs */}
<Switch disabled defaultChecked />`,
      },
      "with-label": {
        preview: (
          <div className="flex w-full max-w-md flex-col gap-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Label htmlFor="s-label-1">{ru ? "Тёмная тема" : "Dark theme"}</Label>
                <p className="text-xs text-muted-foreground">
                  {ru ? "Следует системной теме, если выкл." : "Follows system when off."}
                </p>
              </div>
              <Switch id="s-label-1" defaultChecked className="mt-0.5" />
            </div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <Label htmlFor="s-label-2">{ru ? "Автосохранение" : "Autosave"}</Label>
                <p className="text-xs text-muted-foreground">
                  {ru ? "Каждые 30 секунд." : "Every 30 seconds."}
                </p>
              </div>
              <Switch id="s-label-2" className="mt-0.5" />
            </div>
          </div>
        ),
        code: `<div className="flex items-start justify-between gap-4">
  <div>
    <Label htmlFor="dark">Dark theme</Label>
    <p className="text-xs text-muted-foreground">…</p>
  </div>
  <Switch id="dark" />
</div>`,
      },
      settings: {
        preview: <SwitchSettingsDemo ru={ru} />,
        code: `<div className="flex items-center justify-between">
  <div>
    <Label htmlFor="notify">Notifications</Label>
    <p className="text-xs text-muted-foreground">Push and email</p>
  </div>
  <Switch id="notify" checked={notify} onCheckedChange={setNotify} />
</div>`,
      },
    };
  }

  if (name === "dialog") {
    return {
      preview: {
        preview: (
          <Dialog>
            <DialogTrigger asChild>
              <Button>{ru ? "Открыть" : "Open"}</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{ru ? "Редактировать" : "Edit"}</DialogTitle>
                <DialogDescription>{ru ? "Обновите профиль" : "Update profile"}</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="outline" size="sm">
                  {ru ? "Отмена" : "Cancel"}
                </Button>
                <Button size="sm">{ru ? "Сохранить" : "Save"}</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        ),
      },
      sizes: {
        preview: <DialogSizesDemo ru={ru} />,
        code: `<DialogContent size="sm|md|lg|xl|full">…</DialogContent>`,
      },
      sides: {
        preview: <DialogSidesDemo ru={ru} />,
        code: `<DialogContent side="right">…</DialogContent>
<DialogContent side="left">…</DialogContent>
<DialogContent side="top">…</DialogContent>
<DialogContent side="bottom">…</DialogContent>`,
      },
      overlay: {
        preview: (
          <div className="flex flex-wrap gap-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">{ru ? "Справа + оверлей" : "Right + overlay"}</Button>
              </DialogTrigger>
              <DialogContent side="right" overlay>
                <DialogHeader>
                  <DialogTitle>{ru ? "Справа" : "Right"}</DialogTitle>
                  <DialogDescription>{ru ? "С затемнением" : "With dim overlay"}</DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">{ru ? "Full справа + оверлей" : "Full right + overlay"}</Button>
              </DialogTrigger>
              <DialogContent side="right" overlay inset={false}>
                <DialogHeader>
                  <DialogTitle>{ru ? "Full справа" : "Full right"}</DialogTitle>
                  <DialogDescription>{ru ? "Без inset, с оверлеем" : "No inset, with overlay"}</DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">{ru ? "Без оверлея" : "No overlay"}</Button>
              </DialogTrigger>
              <DialogContent side="right" overlay={false}>
                <DialogHeader>
                  <DialogTitle>{ru ? "Панель" : "Panel"}</DialogTitle>
                  <DialogDescription>{ru ? "Без затемнения" : "No dim overlay"}</DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </div>
        ),
        code: `<DialogContent side="right" overlay>…</DialogContent>
<DialogContent side="right" overlay inset={false}>…</DialogContent>
<DialogContent side="right" overlay={false}>…</DialogContent>`,
      },
      scroll: {
        preview: (
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary">{ru ? "Скролл + compact" : "Scroll + compact"}</Button>
            </DialogTrigger>
            <DialogContent compact scrollable>
              <DialogHeader>
                <DialogTitle>{ru ? "Длинный контент" : "Long content"}</DialogTitle>
              </DialogHeader>
              <div className="space-y-2 text-sm text-muted-foreground">
                {Array.from({ length: 24 }, (_, i) => (
                  <p key={i}>
                    {ru ? "Строка" : "Line"} {i + 1}
                  </p>
                ))}
              </div>
            </DialogContent>
          </Dialog>
        ),
        code: `<DialogContent compact scrollable>…</DialogContent>`,
      },
      window: {
        preview: (
          <div className="flex flex-wrap gap-2">
            <Dialog modal={false}>
              <DialogTrigger asChild>
                <Button>{ru ? "Окно" : "Window"}</Button>
              </DialogTrigger>
              <DialogContent overlay={false} draggable>
                <DialogHeader>
                  <DialogTitle>{ru ? "Перетащи" : "Drag"}</DialogTitle>
                  <DialogDescription>
                    {ru ? "Не уходит за край экрана." : "Stays inside the viewport."}
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
            <Dialog modal={false}>
              <DialogTrigger asChild>
                <Button variant="outline">{ru ? "Без закрытия" : "No dismiss"}</Button>
              </DialogTrigger>
              <DialogContent overlay={false} draggable dismissible={false}>
                <DialogHeader>
                  <DialogTitle>{ru ? "Locked" : "Locked"}</DialogTitle>
                  <DialogDescription>
                    {ru ? "dismissible={false} — нет X / Esc." : "dismissible={false} — no X / Esc."}
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button size="sm">{ru ? "Закрыть из кода" : "Close via action"}</Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        ),
        code: `<DialogContent draggable />
<DialogContent dismissible={false} draggable />`,
      },
      stack: {
        preview: <DialogStackDemo ru={ru} />,
        code: `<Dialog modal={false} open={m1} onOpenChange={setM1}>
  <DialogContent>
    <Button onClick={() => setM2(true)}>Open 2</Button>
  </DialogContent>
</Dialog>
<Dialog modal={false} open={m2} onOpenChange={setM2}>
  <DialogContent>
    <Button onClick={() => setM3(true)}>Open 3</Button>
  </DialogContent>
</Dialog>`,
      },
      native: {
        preview: <NativeDialogDemo ru={ru} />,
        code: `<NativeDialog variant="alert" title="Done" description="…" />
<NativeDialog variant="confirm" title="Delete?" … />
<NativeDialog variant="error" title="Error" … />
<NativeDialog variant="loading" title="Loading…" />`,
      },
      motion: {
        preview: (
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">{ru ? "Анимация" : "Motion"}</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{ru ? "Центр" : "Center"}</DialogTitle>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        ),
      },
    };
  }

  if (name === "dropdown-menu") {
    return getDropdownMenuSectionPreviews(ru);
  }

  if (name === "image") {
    const pool = [
      {
        src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&h=600&fit=crop",
        width: 900,
        height: 600,
        alt: "Landscape A",
      },
      {
        src: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=700&h=1000&fit=crop",
        width: 700,
        height: 1000,
        alt: "Portrait B",
      },
      {
        src: "https://images.unsplash.com/photo-1557683316-973673baf926?w=900&h=600&fit=crop",
        width: 900,
        height: 600,
        alt: "Landscape C",
      },
      {
        src: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=800&h=800&fit=crop",
        width: 800,
        height: 800,
        alt: "Square D",
      },
      {
        src: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=900&h=600&fit=crop",
        width: 900,
        height: 600,
        alt: "Landscape E",
      },
      {
        src: "https://images.unsplash.com/photo-1634017839464-5c339bbe3c68?w=700&h=1000&fit=crop",
        width: 700,
        height: 1000,
        alt: "Portrait F",
      },
    ];

    return {
      preview: {
        preview: (
          <Image className="w-full max-w-md" gap={3} radius="lg" maxHeight={360} items={pool.slice(0, 3)} />
        ),
      },
      single: {
        preview: (
          <Image className="w-full max-w-sm" gap={3} radius="xl" maxHeight={280} items={[pool[0]!]} />
        ),
        code: `<Image radius="xl" items={[{ src, width, height }]} />`,
      },
      mixed: {
        preview: (
          <Image className="w-full max-w-md" gap={3} radius="lg" maxHeight={380} items={pool.slice(0, 3)} />
        ),
        code: `<Image gap={3} items={[landscape, portrait, landscape]} />`,
      },
      overflow: {
        preview: (
          <Image className="w-full max-w-md" gap={3} radius="lg" max={4} maxHeight={360} items={pool} />
        ),
        code: `<Image max={4} items={[…6 photos]} />`,
      },
      props: {
        preview: (
          <div className="flex w-full flex-col gap-4">
            <Image className="w-full max-w-md" gap={2} radius="sm" maxHeight={240} items={pool.slice(0, 2)} />
            <Image className="w-full max-w-md" gap={4} radius={20} maxWidth={420} maxHeight={280} items={pool.slice(0, 4)} />
          </div>
        ),
        code: `<Image gap={2} radius="sm" maxHeight={240} />
<Image gap={4} radius={20} maxWidth={420} />`,
      },
      states: {
        preview: (
          <div className="grid w-full max-w-md gap-3 sm:grid-cols-2">
            <Image
              gap={3}
              radius="md"
              maxHeight={160}
              items={[
                {
                  src: "https://invalid.dsn/broken.jpg",
                  fallbackSrc: pool[2]!.src,
                  width: 800,
                  height: 600,
                  alt: "Fallback",
                },
              ]}
            />
            <Image
              gap={3}
              radius="md"
              maxHeight={160}
              items={[{ src: "https://invalid.dsn/missing.jpg", width: 800, height: 600, alt: "Broken" }]}
            />
          </div>
        ),
        code: `<Image items={[{ src, fallbackSrc }]} />`,
      },
      viewer: {
        preview: <ImageViewerDemo ru={ru} items={pool} />,
        code: `<ImageViewer open={open} onOpenChange={setOpen} items={items} index={i} />`,
      },
    };
  }

  if (name === "carousel") {
    const photos = [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=480&fit=crop",
      "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&h=480&fit=crop",
      "https://images.unsplash.com/photo-1557683316-973673baf926?w=800&h=480&fit=crop",
      "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=800&h=480&fit=crop",
    ];
    const slideBox = (label: string, className = "h-36") => (
      <div
        className={`flex ${className} items-center justify-center rounded-xl border border-border bg-muted text-sm font-medium`}
      >
        {label}
      </div>
    );
    const shell = (
      opts: ComponentProps<typeof Carousel>,
      count = 4,
      extra?: ReactNode,
    ) => (
      <Carousel className="w-full max-w-lg" arrows="hover" {...opts}>
        <CarouselContent>
          {Array.from({ length: count }, (_, i) => (
            <CarouselItem key={i}>{slideBox(`${ru ? "Слайд" : "Slide"} ${i + 1}`)}</CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
        {extra}
      </Carousel>
    );

    return {
      preview: {
        preview: shell({ loop: true }, 3, <CarouselIndicators />),
      },
      default: {
        preview: shell({ loop: true }, 3, <CarouselIndicators />),
        code: `<Carousel loop arrows="hover">
  <CarouselContent>
    <CarouselItem>…</CarouselItem>
  </CarouselContent>
  <CarouselPrevious /><CarouselNext />
  <CarouselIndicators />
</Carousel>`,
      },
      cards: {
        preview: shell(
          {
            slidesPerView: 2.2,
            slidesPerScroll: 1,
            gap: 12,
            breakpoints: { 640: { slidesPerView: 3 } },
          },
          6,
          <CarouselIndicators variant="lines" />,
        ),
        code: `<Carousel slidesPerView={2.2} breakpoints={{ 640: { slidesPerView: 3 } }} />`,
      },
      image: {
        preview: (
          <Carousel className="w-full max-w-lg" loop arrows="hover">
            <CarouselContent>
              {photos.map((src) => (
                <CarouselItem key={src}>
                  <img src={src} alt="" className="aspect-[16/10] w-full rounded-xl object-cover" />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
            <CarouselIndicators />
          </Carousel>
        ),
        code: `<Carousel loop>…images…</Carousel>`,
      },
      thumbnails: {
        preview: (
          <Carousel className="w-full max-w-lg" arrows="hover">
            <CarouselContent>
              {photos.map((src) => (
                <CarouselItem key={src}>
                  <img src={src} alt="" className="aspect-[16/10] w-full rounded-xl object-cover" />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
            <CarouselThumbnails>
              {photos.map((src) => (
                <img key={src} src={src} alt="" />
              ))}
            </CarouselThumbnails>
          </Carousel>
        ),
        code: `<CarouselThumbnails><img … /></CarouselThumbnails>`,
      },
      fullscreen: {
        preview: (
          <Carousel className="w-full" loop arrows="hover">
            <CarouselContent>
              {photos.map((src) => (
                <CarouselItem key={src}>
                  <img
                    src={src}
                    alt=""
                    className="aspect-[21/9] w-full rounded-[var(--docs-shell-radius)] object-cover"
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
            <CarouselIndicators variant="lines" />
          </Carousel>
        ),
        code: `<Carousel className="w-full" loop>…full-bleed images…</Carousel>`,
      },
      autoplay: {
        preview: shell(
          { autoplay: true, autoplayDelay: 2500, loop: true, pauseOnHover: true },
          4,
          <CarouselIndicators />,
        ),
        code: `<Carousel autoplay autoplayDelay={2500} pauseOnHover loop />`,
      },
      infinite: {
        preview: shell({ loop: true }, 5, <CarouselIndicators variant="numbers" />),
        code: `<Carousel loop />`,
      },
      center: {
        preview: shell(
          { centered: true, slidesPerView: 1.35, loop: true, animation: "scale" },
          5,
          <CarouselIndicators />,
        ),
        code: `<Carousel centered slidesPerView={1.35} animation="scale" loop />`,
      },
      vertical: {
        preview: (
          <Carousel
            className="h-52 w-full max-w-sm overflow-hidden"
            orientation="vertical"
            loop
            arrows="always"
            gap={10}
          >
            <CarouselContent>
              {Array.from({ length: 4 }, (_, i) => (
                <CarouselItem key={i} className="h-full">
                  {slideBox(`${ru ? "Слайд" : "Slide"} ${i + 1}`, "h-full min-h-0")}
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
            <CarouselIndicators />
          </Carousel>
        ),
        code: `<Carousel orientation="vertical" className="h-52 overflow-hidden">…</Carousel>`,
      },
      fade: {
        preview: shell({ animation: "fade", loop: true }, 3, <CarouselIndicators />),
        code: `<Carousel animation="fade" loop />`,
      },
      coverflow: {
        preview: shell(
          { animation: "coverflow", slidesPerView: 1.5, centered: true, loop: true },
          5,
          <CarouselIndicators />,
        ),
        code: `<Carousel animation="coverflow" centered slidesPerView={1.5} loop />`,
      },
      stack: {
        preview: shell({ animation: "stack", loop: true }, 4, <CarouselIndicators />),
        code: `<Carousel animation="stack" loop />`,
      },
      marquee: {
        preview: (
          <Carousel className="w-full" animation="marquee" arrows="never" loop autoplay gap={20} slidesPerView={3}>
            <CarouselContent>
              {["DSN", "UI", "Design", "System", "Kit", "Labs"].map((label) => (
                <CarouselItem key={label}>
                  <div className="flex h-14 items-center justify-center rounded-lg border border-border text-sm font-semibold tracking-wide text-muted-foreground">
                    {label}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        ),
        code: `<Carousel animation="marquee" arrows="never" loop autoplay />`,
      },
      progress: {
        preview: shell(
          { autoplay: true, autoplayDelay: 3200, loop: true },
          4,
          <CarouselIndicators variant="progress" />,
        ),
        code: `<Carousel autoplay><CarouselIndicators variant="progress" /></Carousel>`,
      },
      hero: {
        preview: (
          <Carousel className="w-full max-w-2xl" loop arrows="hover" autoplay autoplayDelay={4500}>
            <CarouselContent>
              {photos.slice(0, 3).map((src, i) => (
                <CarouselItem key={src}>
                  <div className="dsn-carousel-hero">
                    <img src={src} alt="" />
                    <div className="dsn-carousel-hero-copy">
                      <div className="dsn-carousel-hero-title">
                        {ru ? `Баннер ${i + 1}` : `Banner ${i + 1}`}
                      </div>
                      <p className="dsn-carousel-hero-text">
                        {ru
                          ? "Широкий hero-слайд с текстом и действием."
                          : "Wide hero slide with copy and a call to action."}
                      </p>
                      <Button size="sm" variant="secondary">
                        {ru ? "Подробнее" : "Learn more"}
                      </Button>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
            <CarouselIndicators variant="lines" />
          </Carousel>
        ),
        code: `<Carousel autoplay loop>…hero slides…</Carousel>`,
      },
    };
  }

  if (name === "tooltip") {
    const tip = (label: string, content: ReactNode) => (
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="sm">
            {label}
          </Button>
        </TooltipTrigger>
        {content}
      </Tooltip>
    );

    return {
      preview: {
        preview: tip(
          "Hover",
          <TooltipContent showArrow>{ru ? "Подсказка" : "Hint"}</TooltipContent>,
        ),
      },
      default: {
        preview: tip("Default", <TooltipContent>{ru ? "Стандартный текст" : "Default text"}</TooltipContent>),
        code: `<Tooltip>
  <TooltipTrigger asChild><Button>Hover</Button></TooltipTrigger>
  <TooltipContent>Hint</TooltipContent>
</Tooltip>`,
      },
      arrow: {
        preview: tip(
          "Arrow",
          <TooltipContent showArrow side="top">
            {ru ? "Со стрелкой" : "With arrow"}
          </TooltipContent>,
        ),
        code: `<TooltipContent showArrow side="top">…</TooltipContent>`,
      },
      rich: {
        preview: tip(
          "Rich",
          <TooltipContent
            size="lg"
            maxWidth={280}
            icon={<Info />}
            title={ru ? "Профиль" : "Profile"}
            description={ru ? "Имя, роль и контакты участника." : "Name, role and contact details."}
          />,
        ),
        code: `<TooltipContent
  icon={<Info />}
  title="Profile"
  description="Name, role and contact details."
/>`,
      },
      shortcut: {
        preview: tip(
          "Shortcut",
          <TooltipContent
            title={ru ? "Командная палитра" : "Command palette"}
            shortcut="⌘+K"
          />,
        ),
        code: `<TooltipContent title="Command palette" shortcut="⌘+K" />`,
      },
      multiline: {
        preview: tip(
          "Multiline",
          <TooltipContent maxWidth={220}>
            {ru
              ? "Длинный текст переносится на несколько строк внутри подсказки."
              : "Long copy wraps across multiple lines inside the tooltip."}
          </TooltipContent>,
        ),
        code: `<TooltipContent maxWidth={220}>Long multiline text…</TooltipContent>`,
      },
      status: {
        preview: (
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["success", CheckCircle2, ru ? "Готово" : "Saved"],
                ["warning", AlertTriangle, ru ? "Проверь" : "Check"],
                ["error", AlertCircle, ru ? "Ошибка" : "Error"],
                ["info", Info, ru ? "Инфо" : "Info"],
              ] as const
            ).map(([status, Icon, label]) => (
              <Tooltip key={status}>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="sm">
                    {status}
                  </Button>
                </TooltipTrigger>
                <TooltipContent status={status} icon={<Icon />} title={label} showArrow />
              </Tooltip>
            ))}
          </div>
        ),
        code: `<TooltipContent status="success" icon={<CheckCircle2 />} title="Saved" />`,
      },
      follow: {
        preview: (
          <Tooltip followCursor delayDuration={0}>
            <TooltipTrigger asChild>
              <Button variant="outline">{ru ? "Двигай мышь" : "Move mouse"}</Button>
            </TooltipTrigger>
            <TooltipContent variant="inverted">{ru ? "Следую за курсором" : "Following cursor"}</TooltipContent>
          </Tooltip>
        ),
        code: `<Tooltip followCursor delayDuration={0}>…</Tooltip>`,
      },
      truncated: {
        preview: (
          <div className="w-40 rounded-md border border-border px-3 py-2">
            <TruncatedTooltip content={ru ? "Полный длинный заголовок карточки" : "Full long card title that truncates"}>
              {ru ? "Полный длинный заголовок карточки" : "Full long card title that truncates"}
            </TruncatedTooltip>
          </div>
        ),
        code: `<TruncatedTooltip content="Full title">
  Full long card title that truncates
</TruncatedTooltip>`,
      },
      disabled: {
        preview: (
          <Tooltip>
            <TooltipTrigger asChild>
              <span className="inline-flex">
                <Button disabled>{ru ? "Сохранить" : "Save"}</Button>
              </span>
            </TooltipTrigger>
            <TooltipContent status="warning" showArrow>
              {ru ? "Нет прав на сохранение" : "You don’t have permission to save"}
            </TooltipContent>
          </Tooltip>
        ),
        code: `<TooltipTrigger asChild>
  <span className="inline-flex"><Button disabled>Save</Button></span>
</TooltipTrigger>`,
      },
      avatar: {
        preview: (
          <Tooltip>
            <TooltipTrigger asChild>
              <button type="button" className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <Avatar size="md" name="Ada Lovelace">
                  <AvatarImage src="https://i.pravatar.cc/80?u=ada-lovelace" alt="Ada Lovelace" />
                  <AvatarFallback name="Ada Lovelace" />
                </Avatar>
              </button>
            </TooltipTrigger>
            <TooltipContent size="lg" maxWidth={260} variant="glass">
              <div className="flex items-center gap-2.5">
                <Avatar size="sm" name="Ada Lovelace">
                  <AvatarImage src="https://i.pravatar.cc/80?u=ada-lovelace" alt="" />
                  <AvatarFallback name="Ada Lovelace" />
                </Avatar>
                <div className="min-w-0">
                  <div className="font-semibold leading-tight">Ada Lovelace</div>
                  <div className="text-[0.7rem] opacity-80">ada@dsn.dev · Design</div>
                </div>
              </div>
            </TooltipContent>
          </Tooltip>
        ),
        code: `<TooltipContent variant="glass" size="lg">
  <Avatar /> + name / meta
</TooltipContent>`,
      },
      instant: {
        preview: (
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>
              <Button variant="outline">{ru ? "Мгновенно" : "Instant"}</Button>
            </TooltipTrigger>
            <TooltipContent animation="fade">{ru ? "Без задержки" : "No delay"}</TooltipContent>
          </Tooltip>
        ),
        code: `<Tooltip delayDuration={0}>…</Tooltip>`,
      },
      variants: {
        preview: (
          <div className="flex flex-wrap gap-2">
            {(["default", "inverted", "glass", "outline"] as const).map((variant) => (
              <Tooltip key={variant}>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="sm">
                    {variant}
                  </Button>
                </TooltipTrigger>
                <TooltipContent variant={variant} size="sm" showArrow>
                  {variant}
                </TooltipContent>
              </Tooltip>
            ))}
            {(["sm", "md", "lg"] as const).map((size) => (
              <Tooltip key={size}>
                <TooltipTrigger asChild>
                  <Button variant="secondary" size="sm">
                    {size}
                  </Button>
                </TooltipTrigger>
                <TooltipContent size={size}>{size}</TooltipContent>
              </Tooltip>
            ))}
          </div>
        ),
        code: `<TooltipContent variant="glass" size="lg" />`,
      },
      placement: {
        preview: (
          <div className="flex flex-wrap gap-2">
            {(["top", "right", "bottom", "left"] as const).map((side) => (
              <Tooltip key={side}>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="sm">
                    {side}
                  </Button>
                </TooltipTrigger>
                <TooltipContent side={side} showArrow sideOffset={10}>
                  {side}
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        ),
        code: `<TooltipContent side="bottom" align="start" sideOffset={10} showArrow />`,
      },
      animation: {
        preview: (
          <div className="flex flex-wrap gap-2">
            {(["fade", "scale", "slide", "spring", "none"] as const).map((animation) => (
              <Tooltip key={animation} delayDuration={100}>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="sm">
                    {animation}
                  </Button>
                </TooltipTrigger>
                <TooltipContent animation={animation} showArrow>
                  {animation}
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        ),
        code: `<TooltipContent animation="spring" />`,
      },
    };
  }

  if (name === "card") {
    return {
      preview: {
        preview: (
          <div className="grid w-full gap-3 sm:grid-cols-2">
            <Card hoverable>
              <CardMedia className="aspect-[16/10]">
                <img
                  src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=640&h=400&fit=crop"
                  alt=""
                />
              </CardMedia>
              <CardHeader>
                <CardTitle>{ru ? "Проект Alpha" : "Project Alpha"}</CardTitle>
                <CardDescription>
                  {ru ? "Дизайн-система и токены" : "Design system & tokens"}
                </CardDescription>
                <CardAction>
                  <Badge variant="success" appearance="soft" size="sm" dot>
                    Live
                  </Badge>
                </CardAction>
              </CardHeader>
              <CardFooter>
                <Button size="sm">{ru ? "Открыть" : "Open"}</Button>
                <Button size="sm" variant="ghost">
                  {ru ? "Поделиться" : "Share"}
                </Button>
              </CardFooter>
            </Card>
            <div className="flex flex-col gap-3">
              <Card size="sm" variant="soft" hoverable>
                <CardHeader>
                  <CardTitle>{ru ? "Выручка" : "Revenue"}</CardTitle>
                  <CardDescription>{ru ? "За 30 дней" : "Last 30 days"}</CardDescription>
                  <CardAction>
                    <Badge variant="success" appearance="soft" size="sm">
                      +12%
                    </Badge>
                  </CardAction>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-semibold tracking-tight">$48.2k</p>
                </CardContent>
              </Card>
              <Card size="sm" hoverable>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Avatar className="size-7">
                      <AvatarImage src="https://randomuser.me/api/portraits/women/44.jpg" alt="" />
                      <AvatarFallback>AL</AvatarFallback>
                    </Avatar>
                    Ada Lovelace
                  </CardTitle>
                  <CardDescription>Design lead</CardDescription>
                  <CardAction>
                    <Button size="sm" variant="outline">
                      {ru ? "Написать" : "Message"}
                    </Button>
                  </CardAction>
                </CardHeader>
              </Card>
              <Card size="sm" variant="outline">
                <CardHeader>
                  <CardTitle>{ru ? "Деплой" : "Deploy"}</CardTitle>
                  <CardDescription>main · 2m ago</CardDescription>
                  <CardAction>
                    <Badge variant="info" appearance="soft" size="sm" loading>
                      CI
                    </Badge>
                  </CardAction>
                </CardHeader>
              </Card>
            </div>
          </div>
        ),
      },
      anatomy: {
        preview: (
          <Card className="w-full max-w-md">
            <CardMedia className="aspect-[2/1]">
              <img
                src="https://images.unsplash.com/photo-1557683316-973673baf926?w=640&h=320&fit=crop"
                alt=""
              />
            </CardMedia>
            <CardHeader>
              <CardTitle>CardTitle</CardTitle>
              <CardDescription>CardDescription</CardDescription>
              <CardAction>
                <Badge size="sm" variant="success" appearance="soft" dot>
                  Live
                </Badge>
              </CardAction>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">CardContent</p>
            </CardContent>
            <CardFooter>
              <Button size="sm">CardFooter</Button>
            </CardFooter>
          </Card>
        ),
        code: `<Card>
  <CardMedia>…</CardMedia>
  <CardHeader>
    <CardTitle>…</CardTitle>
    <CardDescription>…</CardDescription>
    <CardAction>…</CardAction>
  </CardHeader>
  <CardContent>…</CardContent>
  <CardFooter>…</CardFooter>
</Card>`,
      },
      sizes: {
        preview: (
          <div className="grid w-full gap-3 sm:grid-cols-3">
            {(["sm", "md", "lg"] as const).map((size) => (
              <Card key={size} size={size}>
                <CardHeader>
                  <CardTitle>size="{size}"</CardTitle>
                  <CardDescription>
                    {ru ? "Плотность отступов" : "Padding density"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {ru ? "Контент карточки" : "Card body"}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        ),
        code: `<Card size="sm">…</Card>
<Card size="md">…</Card>
<Card size="lg">…</Card>`,
      },
      variants: {
        preview: (
          <div className="grid w-full gap-3 sm:grid-cols-2">
            {(
              [
                ["default", ru ? "По умолчанию" : "Default"],
                ["outline", "Outline"],
                ["soft", "Soft"],
                ["ghost", "Ghost"],
              ] as const
            ).map(([variant, label]) => (
              <Card key={variant} variant={variant} size="sm">
                <CardHeader>
                  <CardTitle>{label}</CardTitle>
                  <CardDescription>variant="{variant}"</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {ru ? "Поверхность без лишнего воздуха" : "Surface without extra air"}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        ),
        code: `<Card variant="default">…</Card>
<Card variant="outline">…</Card>
<Card variant="soft">…</Card>
<Card variant="ghost">…</Card>`,
      },
      scroll: {
        preview: (
          <div className="flex w-full flex-col gap-4">
            <div className="space-y-1.5">
              <p className="text-xs text-muted-foreground">
                {ru
                  ? "size=\"s\" — ≈3 в ряд, пропорции ≈1:1.08. Наведи — стрелки поверх ленты."
                  : "size=\"s\" — ≈3 per row, ratio ≈1:1.08. Hover — arrows over the strip."}
              </p>
              <CardScroll
                size="s"
                padding
                prevLabel={ru ? "Назад" : "Previous"}
                nextLabel={ru ? "Вперёд" : "Next"}
              >
                {[
                  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=480&h=440&q=80",
                  "https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=480&h=440&q=80",
                  "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=480&h=440&q=80",
                  "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=480&h=440&q=80",
                  "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=480&h=440&q=80",
                  "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=480&h=440&q=80",
                ].map((src) => (
                  <Card key={src} size="sm" effect="overlay">
                    <CardMedia>
                      <AspectRatio ratio={cardScrollRatios.s}>
                        <img src={src} alt="" loading="lazy" />
                      </AspectRatio>
                      <CardOverlay>
                        <CardTitle>{ru ? "Карточка" : "Card"}</CardTitle>
                        <CardDescription>size s</CardDescription>
                      </CardOverlay>
                    </CardMedia>
                  </Card>
                ))}
              </CardScroll>
            </div>
            <div className="space-y-1.5">
              <p className="text-xs text-muted-foreground">
                {ru ? "size=\"m\" — ≈2 в ряд" : "size=\"m\" — ≈2 per row"}
              </p>
              <CardScroll size="m" padding>
                {[
                  "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=720&h=450&q=80",
                  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=720&h=450&q=80",
                  "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=720&h=450&q=80",
                ].map((src) => (
                  <Card key={src} size="sm">
                    <CardMedia>
                      <AspectRatio ratio={cardScrollRatios.m}>
                        <img src={src} alt="" />
                      </AspectRatio>
                    </CardMedia>
                    <CardHeader>
                      <CardTitle>{ru ? "Горизонтальная" : "Landscape"}</CardTitle>
                      <CardDescription>size m</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </CardScroll>
            </div>
          </div>
        ),
        code: `<CardScroll size="s" padding>
  <Card effect="overlay">
    <CardMedia>
      <AspectRatio ratio={cardScrollRatios.s}>
        <img src="…" alt="" />
      </AspectRatio>
      <CardOverlay>
        <CardTitle>…</CardTitle>
      </CardOverlay>
    </CardMedia>
  </Card>
</CardScroll>`,
      },
      overlay: {
        preview: (
          <div className="grid w-full gap-3 sm:grid-cols-2">
            {[
              {
                src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=640&h=400&fit=crop",
                title: ru ? "Неон" : "Neon",
                desc: ru ? "Наведи — текст поверх" : "Hover — text over photo",
              },
              {
                src: "https://images.unsplash.com/photo-1557683316-973673baf926?w=640&h=400&fit=crop",
                title: ru ? "Градиент" : "Gradient",
                desc: ru ? "Плавный оверлей" : "Soft overlay fade",
              },
            ].map((item) => (
              <Card key={item.title} effect="overlay" tabIndex={0}>
                <CardMedia>
                  <img src={item.src} alt="" />
                  <CardOverlay>
                    <CardTitle>{item.title}</CardTitle>
                    <CardDescription>{item.desc}</CardDescription>
                  </CardOverlay>
                </CardMedia>
              </Card>
            ))}
          </div>
        ),
        code: `<Card effect="overlay">
  <CardMedia>
    <img src="…" alt="" />
    <CardOverlay>
      <CardTitle>…</CardTitle>
      <CardDescription>…</CardDescription>
    </CardOverlay>
  </CardMedia>
</Card>`,
      },
      flip: {
        preview: (
          <div className="grid w-full gap-3 sm:grid-cols-2">
            <Card effect="flip" tabIndex={0} className="min-h-48">
              <CardFace side="front">
                <CardMedia className="min-h-48 aspect-auto h-full">
                  <img
                    src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=640&h=420&fit=crop"
                    alt=""
                  />
                </CardMedia>
              </CardFace>
              <CardFace side="back">
                <CardHeader>
                  <CardTitle>{ru ? "React гайд" : "React guide"}</CardTitle>
                  <CardDescription>
                    {ru ? "Переверни карточку" : "Flip the card"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {ru
                      ? "На обороте — описание, теги и CTA."
                      : "Back side holds description, tags and CTA."}
                  </p>
                </CardContent>
                <CardFooter>
                  <Button size="sm">{ru ? "Читать" : "Read"}</Button>
                </CardFooter>
              </CardFace>
            </Card>
            <Card effect="flip" tabIndex={0} className="min-h-48">
              <CardFace side="front">
                <CardMedia className="min-h-48 aspect-auto h-full">
                  <img
                    src="https://randomuser.me/api/portraits/women/44.jpg"
                    alt=""
                    className="object-cover"
                  />
                </CardMedia>
              </CardFace>
              <CardFace side="back">
                <CardHeader>
                  <CardTitle>Ada Lovelace</CardTitle>
                  <CardDescription>Design lead</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {ru ? "Профиль на обороте фото." : "Profile on the back of the photo."}
                  </p>
                </CardContent>
              </CardFace>
            </Card>
          </div>
        ),
        code: `<Card effect="flip">
  <CardFace side="front">
    <CardMedia><img src="…" alt="" /></CardMedia>
  </CardFace>
  <CardFace side="back">
    <CardHeader>…</CardHeader>
    <CardContent>…</CardContent>
  </CardFace>
</Card>`,
      },
      media: {
        preview: (
          <div className="grid w-full gap-3 sm:grid-cols-2">
            <Card hoverable>
              <CardMedia>
                <img
                  src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=640&h=360&fit=crop"
                  alt=""
                />
              </CardMedia>
              <CardHeader>
                <CardTitle>{ru ? "Гайд по React" : "React guide"}</CardTitle>
                <CardDescription>
                  {ru ? "12 мин чтения" : "12 min read"}
                </CardDescription>
              </CardHeader>
            </Card>
            <Card hoverable>
              <CardMedia className="aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=640&h=480&fit=crop"
                  alt=""
                />
              </CardMedia>
              <CardHeader>
                <CardTitle>{ru ? "Обложка" : "Cover"}</CardTitle>
                <CardDescription>aspect 4/3</CardDescription>
                <CardAction>
                  <Badge size="sm" appearance="soft" variant="secondary">
                    New
                  </Badge>
                </CardAction>
              </CardHeader>
              <CardFooter>
                <Button size="sm" variant="outline" after={<ExternalLink />}>
                  {ru ? "Смотреть" : "View"}
                </Button>
              </CardFooter>
            </Card>
          </div>
        ),
        code: `<Card>
  <CardMedia>
    <img src="…" alt="" />
  </CardMedia>
  <CardHeader>…</CardHeader>
</Card>`,
      },
      actions: {
        preview: (
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>{ru ? "Пригласить команду" : "Invite team"}</CardTitle>
              <CardDescription>
                {ru ? "До 10 участников на Pro" : "Up to 10 seats on Pro"}
              </CardDescription>
              <CardAction>
                <Button size="sm" variant="ghost" aria-label="More">
                  <Boxes />
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent className="space-y-2">
              <Input placeholder={ru ? "email@company.com" : "email@company.com"} />
            </CardContent>
            <CardFooter className="justify-end">
              <Button size="sm" variant="ghost">
                {ru ? "Отмена" : "Cancel"}
              </Button>
              <Button size="sm" before={<Plus />}>
                {ru ? "Пригласить" : "Invite"}
              </Button>
            </CardFooter>
          </Card>
        ),
        code: `<Card>
  <CardHeader>
    <CardTitle>…</CardTitle>
    <CardAction><Button size="sm" variant="ghost">…</Button></CardAction>
  </CardHeader>
  <CardFooter>
    <Button>Cancel</Button>
    <Button>Invite</Button>
  </CardFooter>
</Card>`,
      },
      stats: {
        preview: (
          <div className="grid w-full gap-2.5 sm:grid-cols-3">
            <Card size="sm" variant="soft" hoverable>
              <CardHeader>
                <CardDescription>{ru ? "Пользователи" : "Users"}</CardDescription>
                <CardTitle className="text-xl">12.4k</CardTitle>
                <CardAction>
                  <Badge size="sm" variant="success" appearance="soft">
                    +4%
                  </Badge>
                </CardAction>
              </CardHeader>
            </Card>
            <Card size="sm" variant="soft" hoverable>
              <CardHeader>
                <CardDescription>{ru ? "Сессии" : "Sessions"}</CardDescription>
                <CardTitle className="text-xl">89.1k</CardTitle>
                <CardAction>
                  <Badge size="sm" variant="warning" appearance="soft">
                    −1%
                  </Badge>
                </CardAction>
              </CardHeader>
            </Card>
            <Card size="sm" variant="soft" hoverable>
              <CardHeader>
                <CardDescription>{ru ? "Конверсия" : "Conversion"}</CardDescription>
                <CardTitle className="text-xl">3.8%</CardTitle>
                <CardAction>
                  <Badge size="sm" variant="success" appearance="soft">
                    +0.4
                  </Badge>
                </CardAction>
              </CardHeader>
            </Card>
          </div>
        ),
        code: `<Card size="sm" variant="soft" hoverable>
  <CardHeader>
    <CardDescription>Users</CardDescription>
    <CardTitle className="text-xl">12.4k</CardTitle>
    <CardAction><Badge>+4%</Badge></CardAction>
  </CardHeader>
</Card>`,
      },
      horizontal: {
        preview: (
          <Card className="w-full max-w-xl overflow-hidden p-0" size="sm">
            <div className="flex flex-col sm:flex-row">
              <CardMedia className="aspect-[4/3] w-full shrink-0 rounded-none sm:aspect-auto sm:w-40 sm:self-stretch">
                <img
                  src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=320&h=320&fit=crop"
                  alt=""
                  className="h-full min-h-36 object-cover"
                />
              </CardMedia>
              <div className="flex min-w-0 flex-1 flex-col">
                <CardHeader>
                  <CardTitle>{ru ? "Релиз 0.1" : "Release 0.1"}</CardTitle>
                  <CardDescription>
                    {ru ? "Компоненты, токены, CLI" : "Components, tokens, CLI"}
                  </CardDescription>
                  <CardAction>
                    <Badge size="sm" variant="info" appearance="soft">
                      beta
                    </Badge>
                  </CardAction>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {ru
                      ? "Горизонтальная раскладка: медиа слева, текст справа."
                      : "Horizontal layout: media left, copy right."}
                  </p>
                </CardContent>
                <CardFooter>
                  <Button size="sm" after={<ArrowRight />}>
                    {ru ? "Читать" : "Read"}
                  </Button>
                </CardFooter>
              </div>
            </div>
          </Card>
        ),
        code: `<Card className="overflow-hidden p-0">
  <div className="flex">
    <CardMedia className="w-40">…</CardMedia>
    <div>
      <CardHeader>…</CardHeader>
      <CardContent>…</CardContent>
    </div>
  </div>
</Card>`,
      },
      hoverable: {
        preview: (
          <div className="grid w-full gap-3 sm:grid-cols-2">
            <Card hoverable>
              <CardHeader>
                <CardTitle>{ru ? "Кликабельная" : "Clickable"}</CardTitle>
                <CardDescription>hoverable</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {ru ? "Лёгкий подъём и тень" : "Subtle lift and shadow"}
                </p>
              </CardContent>
            </Card>
            <Card hoverable variant="soft">
              <CardHeader>
                <CardTitle>soft + hoverable</CardTitle>
                <CardDescription>{ru ? "Для списков / гридов" : "For lists / grids"}</CardDescription>
              </CardHeader>
            </Card>
          </div>
        ),
        code: `<Card hoverable>…</Card>
<Card hoverable variant="soft">…</Card>`,
      },
      form: {
        preview: (
          <Card className="w-full max-w-sm">
            <CardHeader>
              <CardTitle>{ru ? "Вход" : "Sign in"}</CardTitle>
              <CardDescription>
                {ru ? "Продолжить в workspace" : "Continue to your workspace"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5">
              <Input floating label="Email" defaultValue="hi@dsn.dev" />
              <Input floating label={ru ? "Пароль" : "Password"} type="password" defaultValue="••••••••" />
            </CardContent>
            <CardFooter className="justify-between">
              <Button size="sm" variant="ghost">
                {ru ? "Забыли?" : "Forgot?"}
              </Button>
              <Button size="sm">{ru ? "Войти" : "Sign in"}</Button>
            </CardFooter>
          </Card>
        ),
        code: `<Card>
  <CardHeader>…</CardHeader>
  <CardContent className="space-y-2.5">
    <Input floating label="Email" />
  </CardContent>
  <CardFooter>…</CardFooter>
</Card>`,
      },
      list: {
        preview: (
          <div className="flex w-full max-w-md flex-col gap-2">
            {[
              {
                name: "Ada Lovelace",
                role: "Design",
                src: "https://randomuser.me/api/portraits/women/44.jpg",
                badge: "Owner",
              },
              {
                name: "Alan Turing",
                role: "Engineering",
                src: "https://randomuser.me/api/portraits/men/32.jpg",
                badge: "Admin",
              },
              {
                name: "Grace Hopper",
                role: "Platform",
                src: "https://randomuser.me/api/portraits/women/68.jpg",
                badge: "Member",
              },
            ].map((person) => (
              <Card key={person.name} size="sm" hoverable variant="outline">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2.5 font-medium">
                    <Avatar className="size-8">
                      <AvatarImage src={person.src} alt="" />
                      <AvatarFallback>{person.name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    <span className="min-w-0">
                      <span className="block truncate">{person.name}</span>
                      <span className="block text-xs font-normal text-muted-foreground">
                        {person.role}
                      </span>
                    </span>
                  </CardTitle>
                  <CardAction>
                    <Badge size="sm" variant="secondary" appearance="soft">
                      {person.badge}
                    </Badge>
                  </CardAction>
                </CardHeader>
              </Card>
            ))}
          </div>
        ),
        code: `<Card size="sm" hoverable variant="outline">
  <CardHeader>
    <CardTitle className="flex items-center gap-2">
      <Avatar>…</Avatar>
      Ada Lovelace
    </CardTitle>
    <CardAction><Badge>Owner</Badge></CardAction>
  </CardHeader>
</Card>`,
      },
    };
  }

  if (name === "avatar") {
    const people = [
      { name: "Ada Lovelace", src: "https://i.pravatar.cc/120?u=ada-lovelace" },
      { name: "Alan Turing", src: "https://i.pravatar.cc/120?u=alan-turing" },
      { name: "Grace Hopper", src: "https://i.pravatar.cc/120?u=grace-hopper" },
      { name: "Linus Torvalds", src: "https://i.pravatar.cc/120?u=linus-torvalds" },
      { name: "Katherine Johnson", src: "https://i.pravatar.cc/120?u=katherine-johnson" },
    ] as const;
    const sizes = ["xs", "sm", "md", "lg", "xl", "2xl", "3xl"] as const;

    return {
      preview: {
        preview: (
          <div className="flex flex-wrap items-end gap-4">
            <Avatar size="lg" name="Ada Lovelace" colorFromName>
              <AvatarImage src={people[0].src} alt={people[0].name} />
              <AvatarFallback name={people[0].name} />
              <AvatarStatus status="online" label={ru ? "В сети" : "Online"} />
            </Avatar>
            <Avatar size="lg" name="DSN UI" colorFromName>
              <AvatarFallback name="DSN UI" />
            </Avatar>
            <Avatar size="lg">
              <AvatarPlaceholder />
            </Avatar>
            <AvatarUpload
              size="lg"
              name={ru ? "Вы" : "You"}
              src={people[2].src}
              changeLabel={ru ? "Сменить" : "Change"}
            />
          </div>
        ),
      },
      sizes: {
        preview: (
          <div className="flex flex-wrap items-end gap-3">
            {sizes.map((size) => (
              <Avatar key={size} size={size} name="Ada Lovelace" colorFromName>
                <AvatarImage src={people[0].src} alt="" />
                <AvatarFallback name="Ada Lovelace" />
              </Avatar>
            ))}
          </div>
        ),
        code: `<Avatar size="xs|sm|md|lg|xl|2xl|3xl" … />`,
      },
      shapes: {
        preview: (
          <div className="flex flex-wrap items-center gap-4">
            {(["circle", "rounded", "square"] as const).map((shape) => (
              <Avatar key={shape} size="xl" shape={shape} name="Grace Hopper" colorFromName>
                <AvatarImage src={people[2].src} alt="" />
                <AvatarFallback name="Grace Hopper" />
              </Avatar>
            ))}
          </div>
        ),
        code: `<Avatar shape="circle|rounded|square" … />`,
      },
      image: {
        preview: (
          <div className="flex flex-wrap items-center gap-4">
            <Avatar size="xl" name={people[1].name}>
              <AvatarImage src={people[1].src} alt={people[1].name} />
              <AvatarFallback name={people[1].name} />
            </Avatar>
            <Avatar size="xl" name={people[1].name} colorFromName>
              <AvatarFallback name={people[1].name} />
            </Avatar>
          </div>
        ),
        code: `<Avatar name="Alan Turing" colorFromName>
  <AvatarImage src="…" alt="Alan Turing" />
  <AvatarFallback name="Alan Turing" />
</Avatar>`,
      },
      placeholder: {
        preview: (
          <div className="flex flex-wrap items-center gap-4">
            <Avatar size="lg">
              <AvatarPlaceholder />
            </Avatar>
            <Avatar size="xl" shape="rounded">
              <AvatarPlaceholder />
            </Avatar>
            <Avatar size="2xl" shape="square">
              <AvatarPlaceholder />
            </Avatar>
          </div>
        ),
        code: `<Avatar>
  <AvatarPlaceholder />
</Avatar>`,
      },
      color: {
        preview: (
          <div className="flex flex-wrap items-center gap-3">
            {people.map((person) => (
              <Avatar key={person.name} size="lg" name={person.name} colorFromName>
                <AvatarFallback name={person.name} />
              </Avatar>
            ))}
          </div>
        ),
        code: `<Avatar name="Ada Lovelace" colorFromName>
  <AvatarFallback name="Ada Lovelace" />
</Avatar>`,
      },
      status: {
        preview: (
          <div className="flex flex-wrap items-center gap-4">
            {(["online", "away", "busy", "offline"] as const).map((status) => (
              <Avatar key={status} size="lg" name={people[0].name}>
                <AvatarImage src={people[0].src} alt="" />
                <AvatarFallback name={people[0].name} />
                <AvatarStatus status={status} />
              </Avatar>
            ))}
          </div>
        ),
        code: `<Avatar>
  <AvatarImage … />
  <AvatarFallback … />
  <AvatarStatus status="online" />
</Avatar>`,
      },
      badge: {
        preview: (
          <div className="flex flex-wrap items-center gap-4">
            <Avatar size="xl" name={people[0].name}>
              <AvatarImage src={people[0].src} alt="" />
              <AvatarFallback name={people[0].name} />
              <AvatarBadge verified aria-label={ru ? "Верифицирован" : "Verified"} />
            </Avatar>
            <Avatar size="xl" name={people[3].name} colorFromName>
              <AvatarFallback name={people[3].name} />
              <AvatarBadge aria-label="Pro">P</AvatarBadge>
            </Avatar>
          </div>
        ),
        code: `<Avatar>
  …
  <AvatarBadge verified />
</Avatar>`,
      },
      group: {
        preview: (
          <AvatarGroup max={3} size="lg">
            {people.map((person) => (
              <Avatar key={person.name} name={person.name}>
                <AvatarImage src={person.src} alt={person.name} />
                <AvatarFallback name={person.name} />
              </Avatar>
            ))}
          </AvatarGroup>
        ),
        code: `<AvatarGroup max={3} size="lg">
  <Avatar>…</Avatar>
  <Avatar>…</Avatar>
</AvatarGroup>`,
      },
      upload: {
        preview: (
          <div className="flex flex-wrap items-center gap-6">
            <AvatarUpload
              size="2xl"
              name={ru ? "Профиль" : "Profile"}
              src={people[0].src}
              changeLabel={ru ? "Сменить аватарку" : "Change photo"}
            />
            <AvatarUpload
              size="xl"
              shape="rounded"
              name={ru ? "Без фото" : "No photo"}
              colorFromName
              changeLabel={ru ? "Загрузить" : "Upload"}
            />
          </div>
        ),
        code: `<AvatarUpload
  size="2xl"
  name="Profile"
  src="…"
  changeLabel="Сменить аватарку"
  onFileChange={(file) => …}
/>`,
      },
      "with-text": {
        preview: (
          <div className="flex flex-col gap-4">
            <AvatarWithText
              name={people[0].name}
              description={ru ? "Математик · аналитик" : "Mathematician · analyst"}
              src={people[0].src}
              size="lg"
            />
            <AvatarWithText
              name={people[2].name}
              description="grace@dsn.dev"
              size="md"
              colorFromName
            />
          </div>
        ),
        code: `<AvatarWithText
  name="Ada Lovelace"
  description="Mathematician"
  src="…"
/>`,
      },
      skeleton: {
        preview: (
          <div className="flex flex-wrap items-center gap-3">
            {sizes.slice(0, 5).map((size) => (
              <AvatarSkeleton key={size} size={size} />
            ))}
          </div>
        ),
        code: `<AvatarSkeleton size="lg" />`,
      },
      ring: {
        preview: (
          <div className="flex flex-wrap items-center gap-4">
            <AvatarRing size="xl" name={people[0].name}>
              <AvatarImage src={people[0].src} alt="" />
              <AvatarFallback name={people[0].name} />
            </AvatarRing>
            <Avatar size="xl" ring ringColor="oklch(0.7 0.15 145)" name={people[1].name}>
              <AvatarImage src={people[1].src} alt="" />
              <AvatarFallback name={people[1].name} />
            </Avatar>
          </div>
        ),
        code: `<AvatarRing size="xl">
  <AvatarImage … />
  <AvatarFallback … />
</AvatarRing>`,
      },
      interactive: {
        preview: (
          <div className="flex flex-wrap items-center gap-4">
            <AvatarInteractive size="xl" name={people[3].name}>
              <AvatarImage src={people[3].src} alt="" />
              <AvatarFallback name={people[3].name} />
            </AvatarInteractive>
            <Avatar interactive size="xl" name="DSN" colorFromName>
              <AvatarFallback name="DSN UI" />
            </Avatar>
          </div>
        ),
        code: `<AvatarInteractive size="xl">
  …
</AvatarInteractive>`,
      },
    };
  }

  if (name === "separator") {
    const above = ru ? "Выше" : "Above";
    const below = ru ? "Ниже" : "Below";
    const pair = (node: ReactNode, code: string) => ({
      preview: (
        <div className="w-full max-w-md space-y-3">
          <div className="text-sm text-muted-foreground">{above}</div>
          {node}
          <div className="text-sm text-muted-foreground">{below}</div>
        </div>
      ),
      code,
    });

    return {
      preview: {
        preview: (
          <div className="flex w-full max-w-md flex-col gap-4">
            <Separator />
            <Separator variant="dashed" />
            <Separator variant="text" label={ru ? "или" : "or"} />
            <Separator variant="badge" count={3} />
            <Separator variant="date" label={ru ? "Сегодня" : "Today"} />
          </div>
        ),
        code: `<Separator />
<Separator variant="dashed" />
<Separator variant="text" label="or" />
<Separator variant="badge" count={3} />
<Separator variant="date" label="Today" />`,
      },
      default: pair(<Separator variant="default" />, `<Separator variant="default" />`),
      vertical: {
        preview: (
          <div className="flex h-16 w-full max-w-md items-stretch gap-4 text-sm">
            <div className="flex flex-1 items-center text-muted-foreground">
              {ru ? "Слева" : "Left"}
            </div>
            <Separator variant="vertical" />
            <div className="flex flex-1 items-center text-muted-foreground">
              {ru ? "Справа" : "Right"}
            </div>
          </div>
        ),
        code: `<Separator variant="vertical" />`,
      },
      dashed: pair(<Separator variant="dashed" />, `<Separator variant="dashed" />`),
      dotted: pair(<Separator variant="dotted" />, `<Separator variant="dotted" />`),
      double: pair(<Separator variant="double" />, `<Separator variant="double" />`),
      gradient: pair(<Separator variant="gradient" />, `<Separator variant="gradient" />`),
      fade: pair(<Separator variant="fade" />, `<Separator variant="fade" />`),
      text: pair(
        <Separator variant="text" label={ru ? "или" : "or"} />,
        `<Separator variant="text" label="or" />`,
      ),
      icon: pair(
        <Separator variant="icon" icon={<Star />} label={ru ? "Избранное" : "Favorite"} />,
        `<Separator variant="icon" icon={<Star />} label="Favorite" />`,
      ),
      badge: {
        preview: (
          <div className="w-full max-w-md space-y-4">
            <Separator variant="badge" count={12} />
            <Separator variant="badge" label={ru ? "Новое" : "New"} />
          </div>
        ),
        code: `<Separator variant="badge" count={12} />
<Separator variant="badge" label="New" />`,
      },
      section: {
        preview: (
          <div className="w-full max-w-md space-y-3">
            <Separator variant="section" label={ru ? "Аккаунт" : "Account"} />
            <p className="text-sm text-muted-foreground">ada@dsn.dev</p>
            <Separator variant="section" label={ru ? "Уведомления" : "Notifications"} />
            <p className="text-sm text-muted-foreground">
              {ru ? "Письма и пуши" : "Mail and push"}
            </p>
          </div>
        ),
        code: `<Separator variant="section" label="Account" />`,
      },
      date: {
        preview: (
          <div className="flex w-full max-w-sm flex-col gap-2.5 rounded-xl bg-muted p-3">
            <div className="max-w-[75%] rounded-2xl bg-card px-3 py-2 text-sm">
              {ru ? "До завтра" : "See you tomorrow"}
            </div>
            <Separator variant="date" label={ru ? "27 ноября" : "November 27"} />
            <div className="ml-auto max-w-[75%] rounded-2xl bg-foreground px-3 py-2 text-sm text-background">
              {ru ? "Уже еду" : "On my way"}
            </div>
          </div>
        ),
        code: `<Separator variant="date" label="November 27" />`,
      },
      unread: {
        preview: (
          <div className="flex w-full max-w-sm flex-col gap-2.5 rounded-xl bg-muted p-3">
            <div className="max-w-[75%] rounded-2xl bg-card px-3 py-2 text-sm">
              {ru ? "Ты видел документ?" : "Did you see the doc?"}
            </div>
            <Separator
              variant="unread"
              label={ru ? "Непрочитанные сообщения" : "Unread messages"}
              count={2}
            />
            <div className="max-w-[75%] rounded-2xl bg-card px-3 py-2 text-sm">
              {ru ? "Да, уже смотрю" : "Yes, reading it now"}
            </div>
          </div>
        ),
        code: `<Separator variant="unread" label="Unread messages" count={2} />`,
      },
      inset: {
        preview: (
          <div className="w-full max-w-sm overflow-hidden rounded-xl border border-border bg-card">
            <div className="px-4 py-3 text-sm">Wi-Fi</div>
            <Separator variant="inset" />
            <div className="px-4 py-3 text-sm">Bluetooth</div>
            <Separator variant="inset" />
            <div className="px-4 py-3 text-sm">{ru ? "Сотовая связь" : "Cellular"}</div>
          </div>
        ),
        code: `<Separator variant="inset" />`,
      },
      glow: {
        preview: (
          <div className="w-full max-w-md rounded-xl bg-card px-4 py-6">
            <Separator variant="glow" />
          </div>
        ),
        code: `<Separator variant="glow" />`,
      },
    };
  }

  if (name === "skeleton") {
    return getSkeletonSectionPreviews(ru);
  }

  if (name === "toast") {
    return getToastSectionPreviews(ru);
  }

  if (name === "flag") {
    return {
      preview: {
        preview: (
          <div className="flex items-center gap-3">
            <Flag country="RU" />
            <Flag country="US" size={24} />
            <Flag country="GB" variant="square" />
          </div>
        ),
      },
    };
  }

  if (name === "country-select") {
    return {
      preview: {
        preview: (
          <div className="w-full max-w-md">
            <CountrySelect defaultValue="RU" locale={ru ? "ru" : "en"} />
          </div>
        ),
      },
    };
  }

  if (name === "phone-input") {
    return getPhoneInputPreviews(locale);
  }

  if (name === "table") {
    return getTableSectionPreviews(ru);
  }

  if (name === "data-table") {
    return getDataTableSectionPreviews(ru);
  }

  if (name === "data-grid") {
    return getDataGridSectionPreviews(ru);
  }

  if (name === "common") return getCommonSectionPreviews(ru);
  if (name === "label") return getLabelSectionPreviews(ru);
  if (name === "textarea") return getTextareaSectionPreviews(ru);
  if (name === "radio-group") return getRadioGroupSectionPreviews();
  if (name === "slider") return getSliderSectionPreviews(ru);
  if (name === "input-otp") return getInputOtpSectionPreviews(ru);
  if (name === "form") return getFormSectionPreviews(ru);
  if (name === "combobox") return getComboboxSectionPreviews(ru);
  if (name === "multi-select") return getMultiSelectDocsPreviews(ru);
  if (name === "calendar") return getCalendarSectionPreviews();
  if (name === "date-picker") return getDatePickerSectionPreviews(ru);
  if (name === "time-picker") return getTimePickerSectionPreviews(ru);
  if (name === "toggle") return getToggleSectionPreviews();
  if (name === "toggle-group") return getToggleGroupSectionPreviews();

  return {};
}
