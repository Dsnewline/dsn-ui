"use client";

import {
  forwardRef,
  useEffect,
  useMemo,
  useState,
  type ComponentProps,
} from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
  DropdownMenu,
  DropdownMenuAccount,
  DropdownMenuCheckboxItem,
  DropdownMenuColorItem,
  DropdownMenuContent,
  DropdownMenuEmpty,
  DropdownMenuFooter,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuLoading,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSearch,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuSwitchItem,
  DropdownMenuTrigger,
} from "@dsnewline/ui";
import {
  Bell,
  Copy,
  CreditCard,
  Download,
  File,
  Folder,
  Keyboard,
  LogOut,
  Mail,
  Moon,
  Palette,
  Pencil,
  Search,
  Settings,
  Share2,
  Shield,
  Star,
  Trash2,
  User,
  UserPlus,
} from "@dsnewline/icons";
import type { SectionPreview } from "@/components/component-section-previews";

const MenuButton = forwardRef<HTMLButtonElement, ComponentProps<typeof Button>>(
  function MenuButton({ children, ...props }, ref) {
    return (
      <Button ref={ref} variant="outline" size="sm" {...props}>
        {children}
      </Button>
    );
  },
);

function DefaultDemo({ ru }: { ru: boolean }) {
  return (
    <DropdownMenu defaultOpen modal={false}>
      <DropdownMenuTrigger asChild>
        <MenuButton>{ru ? "Действия" : "Actions"}</MenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent disablePortal className="is-inline-preview">
        <DropdownMenuItem>{ru ? "Профиль" : "Profile"}</DropdownMenuItem>
        <DropdownMenuItem>{ru ? "Настройки" : "Settings"}</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>{ru ? "Выйти" : "Sign out"}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function IconDemo({ ru }: { ru: boolean }) {
  return (
    <DropdownMenu defaultOpen modal={false}>
      <DropdownMenuTrigger asChild>
        <MenuButton>{ru ? "С иконками" : "With icons"}</MenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent disablePortal className="is-inline-preview">
        <DropdownMenuItem icon={<User />}>{ru ? "Профиль" : "Profile"}</DropdownMenuItem>
        <DropdownMenuItem icon={<Settings />}>{ru ? "Настройки" : "Settings"}</DropdownMenuItem>
        <DropdownMenuItem icon={<Bell />}>{ru ? "Уведомления" : "Notifications"}</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem icon={<LogOut />}>{ru ? "Выйти" : "Log out"}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function CheckboxDemo({ ru }: { ru: boolean }) {
  const [bookmarks, setBookmarks] = useState(true);
  const [urls, setUrls] = useState(false);
  const [personas, setPersonas] = useState(false);

  return (
    <DropdownMenu defaultOpen modal={false}>
      <DropdownMenuTrigger asChild>
        <MenuButton>{ru ? "Чекбоксы" : "Checkboxes"}</MenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent disablePortal className="is-inline-preview">
        <DropdownMenuLabel>{ru ? "Панели" : "Panels"}</DropdownMenuLabel>
        <DropdownMenuCheckboxItem checked={bookmarks} onCheckedChange={setBookmarks}>
          {ru ? "Закладки" : "Bookmarks"}
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked={urls} onCheckedChange={setUrls}>
          {ru ? "URL" : "URLs"}
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked={personas} onCheckedChange={setPersonas}>
          {ru ? "Персоны" : "Personas"}
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function RadioDemo({ ru }: { ru: boolean }) {
  const [position, setPosition] = useState("bottom");

  return (
    <DropdownMenu defaultOpen modal={false}>
      <DropdownMenuTrigger asChild>
        <MenuButton>{ru ? "Радио" : "Radio"}</MenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent disablePortal className="is-inline-preview">
        <DropdownMenuLabel>{ru ? "Позиция панели" : "Panel position"}</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">{ru ? "Сверху" : "Top"}</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">{ru ? "Снизу" : "Bottom"}</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">{ru ? "Справа" : "Right"}</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function MultiSelectDemo({ ru }: { ru: boolean }) {
  const options = ru
    ? ["Дизайн", "Разработка", "Маркетинг", "Поддержка"]
    : ["Design", "Engineering", "Marketing", "Support"];
  const [selected, setSelected] = useState<string[]>([options[0]!]);

  const toggle = (value: string) => {
    setSelected((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value],
    );
  };

  return (
    <DropdownMenu defaultOpen modal={false}>
      <DropdownMenuTrigger asChild>
        <MenuButton>
          {ru ? "Команды" : "Teams"}
          {selected.length ? ` · ${selected.length}` : ""}
        </MenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent disablePortal className="is-inline-preview min-w-[14rem]">
        <DropdownMenuLabel>{ru ? "Выберите команды" : "Select teams"}</DropdownMenuLabel>
        {options.map((option) => (
          <DropdownMenuCheckboxItem
            key={option}
            checked={selected.includes(option)}
            onCheckedChange={() => toggle(option)}
            onSelect={(event) => event.preventDefault()}
          >
            {option}
          </DropdownMenuCheckboxItem>
        ))}
        <DropdownMenuFooter
          count={selected.length}
          onReset={() => setSelected([])}
          resetLabel={ru ? "Сбросить" : "Reset"}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function SearchableDemo({ ru }: { ru: boolean }) {
  const items = [
    { label: ru ? "Профиль" : "Profile", icon: <User /> },
    { label: ru ? "Настройки" : "Settings", icon: <Settings /> },
    { label: ru ? "Поделиться" : "Share", icon: <Share2 /> },
    { label: ru ? "Скачать" : "Download", icon: <Download /> },
    { label: ru ? "Корзина" : "Trash", icon: <Trash2 /> },
  ];
  const [query, setQuery] = useState("");
  const filtered = items.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <DropdownMenu defaultOpen modal={false}>
      <DropdownMenuTrigger asChild>
        <MenuButton>{ru ? "С поиском" : "Searchable"}</MenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent disablePortal className="is-inline-preview min-w-[15rem]">
        <DropdownMenuSearch
          value={query}
          onValueChange={setQuery}
          placeholder={ru ? "Поиск…" : "Search…"}
        />
        {filtered.length ? (
          filtered.map((item) => (
            <DropdownMenuItem key={item.label} icon={item.icon}>
              {item.label}
            </DropdownMenuItem>
          ))
        ) : (
          <DropdownMenuEmpty>{ru ? "Ничего не найдено" : "Nothing found"}</DropdownMenuEmpty>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function NestedDemo({ ru }: { ru: boolean }) {
  return (
    <DropdownMenu defaultOpen modal={false}>
      <DropdownMenuTrigger asChild>
        <MenuButton>{ru ? "Вложенное" : "Nested"}</MenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent disablePortal className="is-inline-preview">
        <DropdownMenuItem icon={<File />}>{ru ? "Новый файл" : "New file"}</DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger icon={<Folder />}>
            {ru ? "Переместить в" : "Move to"}
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>{ru ? "Документы" : "Documents"}</DropdownMenuItem>
            <DropdownMenuItem>{ru ? "Архив" : "Archive"}</DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>{ru ? "Ещё" : "More"}</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>{ru ? "Команда A" : "Team A"}</DropdownMenuItem>
                <DropdownMenuItem>{ru ? "Команда B" : "Team B"}</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem icon={<Trash2 />} destructive>
          {ru ? "Удалить" : "Delete"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function ContextDemo({ ru }: { ru: boolean }) {
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <div className="flex h-28 w-full max-w-xs items-center justify-center rounded-lg border border-dashed border-border bg-muted/30 px-4 text-center text-sm text-muted-foreground">
          {ru ? "ПКМ или долгое нажатие" : "Right-click or long-press"}
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem icon={<Copy />}>{ru ? "Копировать" : "Copy"}</ContextMenuItem>
        <ContextMenuItem icon={<Pencil />}>{ru ? "Переименовать" : "Rename"}</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem icon={<Trash2 />} destructive>
          {ru ? "Удалить" : "Delete"}
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

function ShortcutDemo({ ru }: { ru: boolean }) {
  return (
    <DropdownMenu defaultOpen modal={false}>
      <DropdownMenuTrigger asChild>
        <MenuButton>{ru ? "Шорткаты" : "Shortcuts"}</MenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent disablePortal className="is-inline-preview min-w-[14rem]">
        <DropdownMenuItem icon={<Search />} shortcut="⌘K">
          {ru ? "Поиск" : "Search"}
        </DropdownMenuItem>
        <DropdownMenuItem icon={<Copy />} shortcut="⌘C">
          {ru ? "Копировать" : "Copy"}
        </DropdownMenuItem>
        <DropdownMenuItem icon={<Pencil />} shortcut="⌘E">
          {ru ? "Редактировать" : "Edit"}
        </DropdownMenuItem>
        <DropdownMenuItem icon={<Keyboard />} shortcut="⌘/">
          {ru ? "Хоткеи" : "Keyboard"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function AvatarDemo({ ru }: { ru: boolean }) {
  const people = [
    { name: "Ada Lovelace", src: "https://i.pravatar.cc/80?u=ada" },
    { name: "Grace Hopper", src: "https://i.pravatar.cc/80?u=grace" },
    { name: "Alan Turing", src: "https://i.pravatar.cc/80?u=alan" },
  ];

  return (
    <DropdownMenu defaultOpen modal={false}>
      <DropdownMenuTrigger asChild>
        <MenuButton>{ru ? "Участники" : "People"}</MenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent disablePortal className="is-inline-preview min-w-[14rem]">
        {people.map((person) => (
          <DropdownMenuItem
            key={person.name}
            avatarSrc={person.src}
            avatarFallback={person.name.slice(0, 2)}
          >
            {person.name}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem icon={<UserPlus />}>
          {ru ? "Пригласить" : "Invite"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function AccountDemo({ ru }: { ru: boolean }) {
  return (
    <DropdownMenu defaultOpen modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-2 px-2">
          <Avatar size="sm" name="Ada Lovelace" colorFromName>
            <AvatarImage src="https://i.pravatar.cc/80?u=ada-lovelace" alt="" />
            <AvatarFallback name="Ada Lovelace" />
          </Avatar>
          Ada
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent disablePortal className="is-inline-preview min-w-[16rem]" align="end">
        <DropdownMenuAccount
          name="Ada Lovelace"
          email="ada@example.com"
          src="https://i.pravatar.cc/80?u=ada-lovelace"
        />
        <DropdownMenuSeparator />
        <DropdownMenuItem icon={<User />}>{ru ? "Профиль" : "Profile"}</DropdownMenuItem>
        <DropdownMenuItem icon={<CreditCard />}>{ru ? "Биллинг" : "Billing"}</DropdownMenuItem>
        <DropdownMenuItem icon={<Settings />}>{ru ? "Настройки" : "Settings"}</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem icon={<LogOut />}>{ru ? "Выйти" : "Log out"}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function DescriptionDemo({ ru }: { ru: boolean }) {
  return (
    <DropdownMenu defaultOpen modal={false}>
      <DropdownMenuTrigger asChild>
        <MenuButton>{ru ? "Описания" : "Descriptions"}</MenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent disablePortal className="is-inline-preview min-w-[16rem]">
        <DropdownMenuItem
          icon={<Shield />}
          description={ru ? "2FA и сессии" : "2FA and sessions"}
        >
          {ru ? "Безопасность" : "Security"}
        </DropdownMenuItem>
        <DropdownMenuItem
          icon={<Mail />}
          description={ru ? "Дайджесты и алерты" : "Digests and alerts"}
        >
          {ru ? "Почта" : "Email"}
        </DropdownMenuItem>
        <DropdownMenuItem
          icon={<Star />}
          description={ru ? "Приоритетные проекты" : "Priority projects"}
        >
          {ru ? "Избранное" : "Favorites"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function SwitchDemo({ ru }: { ru: boolean }) {
  const [dark, setDark] = useState(true);
  const [alerts, setAlerts] = useState(false);

  return (
    <DropdownMenu defaultOpen modal={false}>
      <DropdownMenuTrigger asChild>
        <MenuButton>{ru ? "Переключатели" : "Switches"}</MenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent disablePortal className="is-inline-preview min-w-[15rem]">
        <DropdownMenuSwitchItem
          icon={<Moon />}
          checked={dark}
          onCheckedChange={setDark}
          description={ru ? "Системная тема" : "System theme"}
        >
          {ru ? "Тёмная тема" : "Dark mode"}
        </DropdownMenuSwitchItem>
        <DropdownMenuSwitchItem
          icon={<Bell />}
          checked={alerts}
          onCheckedChange={setAlerts}
          description={ru ? "Push и email" : "Push and email"}
        >
          {ru ? "Уведомления" : "Alerts"}
        </DropdownMenuSwitchItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function ScrollableDemo({ ru }: { ru: boolean }) {
  const items = Array.from({ length: 24 }, (_, index) =>
    ru ? `Пункт ${index + 1}` : `Item ${index + 1}`,
  );

  return (
    <DropdownMenu defaultOpen modal={false}>
      <DropdownMenuTrigger asChild>
        <MenuButton>{ru ? "Прокрутка" : "Scrollable"}</MenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent disablePortal className="is-inline-preview min-w-[12rem]" scrollable={220}>
        {items.map((item) => (
          <DropdownMenuItem key={item}>{item}</DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function GroupedDemo({ ru }: { ru: boolean }) {
  return (
    <DropdownMenu defaultOpen modal={false}>
      <DropdownMenuTrigger asChild>
        <MenuButton>{ru ? "Группы" : "Grouped"}</MenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent disablePortal className="is-inline-preview min-w-[14rem]">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{ru ? "Аккаунт" : "Account"}</DropdownMenuLabel>
          <DropdownMenuItem icon={<User />}>{ru ? "Профиль" : "Profile"}</DropdownMenuItem>
          <DropdownMenuItem icon={<CreditCard />}>{ru ? "Биллинг" : "Billing"}</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>{ru ? "Команда" : "Team"}</DropdownMenuLabel>
          <DropdownMenuItem icon={<UserPlus />}>{ru ? "Пригласить" : "Invite"}</DropdownMenuItem>
          <DropdownMenuItem icon={<Settings />}>{ru ? "Права" : "Permissions"}</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function ColorDemo({ ru }: { ru: boolean }) {
  const colors = [
    { name: ru ? "Синий" : "Blue", value: "#3b82f6" },
    { name: ru ? "Изумруд" : "Emerald", value: "#10b981" },
    { name: ru ? "Янтарь" : "Amber", value: "#f59e0b" },
    { name: ru ? "Розовый" : "Rose", value: "#f43f5e" },
    { name: ru ? "Фиолет" : "Violet", value: "#8b5cf6" },
  ];
  const [color, setColor] = useState(colors[0]!.value);

  return (
    <DropdownMenu defaultOpen modal={false}>
      <DropdownMenuTrigger asChild>
        <MenuButton>
          <span className="mr-2 inline-block size-3 rounded-full" style={{ background: color }} />
          {ru ? "Цвет" : "Color"}
        </MenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent disablePortal className="is-inline-preview">
        <DropdownMenuLabel>{ru ? "Акцент" : "Accent"}</DropdownMenuLabel>
        {colors.map((item) => (
          <DropdownMenuColorItem
            key={item.value}
            color={item.value}
            selected={color === item.value}
            onSelect={() => setColor(item.value)}
          >
            {item.name}
          </DropdownMenuColorItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function DestructiveDemo({ ru }: { ru: boolean }) {
  return (
    <DropdownMenu defaultOpen modal={false}>
      <DropdownMenuTrigger asChild>
        <MenuButton>{ru ? "Опасные" : "Destructive"}</MenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent disablePortal className="is-inline-preview">
        <DropdownMenuItem icon={<Share2 />}>{ru ? "Поделиться" : "Share"}</DropdownMenuItem>
        <DropdownMenuItem icon={<Download />}>{ru ? "Экспорт" : "Export"}</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem icon={<Trash2 />} destructive>
          {ru ? "Удалить проект" : "Delete project"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function AsyncDemo({ ru }: { ru: boolean }) {
  const pool = [
    "Ada Lovelace",
    "Grace Hopper",
    "Alan Turing",
    "Katherine Johnson",
    "Margaret Hamilton",
  ];
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(pool);

  useEffect(() => {
    setLoading(true);
    const timer = window.setTimeout(() => {
      const next = pool.filter((name) =>
        name.toLowerCase().includes(query.trim().toLowerCase()),
      );
      setResults(next);
      setLoading(false);
    }, 450);
    return () => window.clearTimeout(timer);
  }, [query]);

  return (
    <DropdownMenu defaultOpen modal={false}>
      <DropdownMenuTrigger asChild>
        <MenuButton>{ru ? "Async" : "Async"}</MenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent disablePortal className="is-inline-preview min-w-[15rem]" scrollable={220}>
        <DropdownMenuSearch
          value={query}
          onValueChange={setQuery}
          placeholder={ru ? "Найти пользователя…" : "Find user…"}
        />
        {loading ? (
          <DropdownMenuLoading>{ru ? "Загрузка…" : "Loading…"}</DropdownMenuLoading>
        ) : results.length ? (
          results.map((name) => (
            <DropdownMenuItem key={name} avatarFallback={name.slice(0, 2)}>
              {name}
            </DropdownMenuItem>
          ))
        ) : (
          <DropdownMenuEmpty>{ru ? "Никого нет" : "No users"}</DropdownMenuEmpty>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function MobileDemo({ ru }: { ru: boolean }) {
  return (
    <DropdownMenu defaultOpen modal={false}>
      <DropdownMenuTrigger asChild>
        <MenuButton>{ru ? "Mobile sheet" : "Mobile sheet"}</MenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent disablePortal className="is-inline-preview min-w-[14rem]" mobileSheet>
        <DropdownMenuLabel>{ru ? "На узком экране — sheet" : "Sheet under ~640px"}</DropdownMenuLabel>
        <DropdownMenuItem icon={<User />}>{ru ? "Профиль" : "Profile"}</DropdownMenuItem>
        <DropdownMenuItem icon={<Settings />}>{ru ? "Настройки" : "Settings"}</DropdownMenuItem>
        <DropdownMenuItem icon={<Palette />}>{ru ? "Тема" : "Theme"}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function ActionDemo({ ru }: { ru: boolean }) {
  const options = ru ? ["Черновик", "На ревью", "Готово"] : ["Draft", "In review", "Done"];
  const [draft, setDraft] = useState<string[]>([options[0]!]);
  const [applied, setApplied] = useState<string[]>([options[0]!]);

  const toggle = (value: string) => {
    setDraft((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value],
    );
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <DropdownMenu defaultOpen modal={false}>
        <DropdownMenuTrigger asChild>
          <MenuButton>
            {ru ? "Фильтр" : "Filter"} · {applied.length}
          </MenuButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent disablePortal className="is-inline-preview min-w-[14rem]">
          {options.map((option) => (
            <DropdownMenuCheckboxItem
              key={option}
              checked={draft.includes(option)}
              onCheckedChange={() => toggle(option)}
              onSelect={(event) => event.preventDefault()}
            >
              {option}
            </DropdownMenuCheckboxItem>
          ))}
          <DropdownMenuFooter
            count={draft.length}
            onReset={() => setDraft([])}
            onApply={() => setApplied(draft)}
            resetLabel={ru ? "Сбросить" : "Reset"}
            applyLabel={ru ? "Применить" : "Apply"}
          />
        </DropdownMenuContent>
      </DropdownMenu>
      <p className="text-xs text-muted-foreground">
        {ru ? "Применено" : "Applied"}: {applied.join(", ") || "—"}
      </p>
    </div>
  );
}

function CommandDemo({ ru }: { ru: boolean }) {
  const commands = useMemo(
    () => [
      { label: ru ? "Открыть файл" : "Open file", shortcut: "⌘O", icon: <File /> },
      { label: ru ? "Новый проект" : "New project", shortcut: "⌘N", icon: <Folder /> },
      { label: ru ? "Поиск" : "Search", shortcut: "⌘K", icon: <Search /> },
      { label: ru ? "Настройки" : "Settings", shortcut: "⌘,", icon: <Settings /> },
      { label: ru ? "Пригласить" : "Invite teammate", shortcut: "⌘I", icon: <UserPlus /> },
      { label: ru ? "Выйти" : "Log out", shortcut: "⇧⌘Q", icon: <LogOut /> },
    ],
    [ru],
  );
  const [query, setQuery] = useState("");
  const filtered = commands.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <DropdownMenu defaultOpen modal={false}>
      <DropdownMenuTrigger asChild>
        <MenuButton>{ru ? "Команды" : "Commands"}</MenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent disablePortal className="is-inline-preview min-w-[17rem]" scrollable={240}>
        <DropdownMenuSearch
          value={query}
          onValueChange={setQuery}
          placeholder={ru ? "Введите команду…" : "Type a command…"}
        />
        {filtered.length ? (
          filtered.map((item) => (
            <DropdownMenuItem key={item.label} icon={item.icon} shortcut={item.shortcut}>
              {item.label}
            </DropdownMenuItem>
          ))
        ) : (
          <DropdownMenuEmpty>{ru ? "Команда не найдена" : "No command"}</DropdownMenuEmpty>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function getDropdownMenuSectionPreviews(ru: boolean): Record<string, SectionPreview> {
  return {
    preview: {
      preview: <DefaultDemo ru={ru} />,
    },
    motion: {
      preview: (
        <DropdownMenu defaultOpen modal={false}>
          <DropdownMenuTrigger asChild>
            <MenuButton>{ru ? "Меню" : "Menu"}</MenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent disablePortal className="is-inline-preview">
            <DropdownMenuItem>One</DropdownMenuItem>
            <DropdownMenuItem>Two</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
    default: {
      preview: <DefaultDemo ru={ru} />,
      code: `<DropdownMenu defaultOpen modal={false}>
  <DropdownMenuTrigger asChild><Button>Actions</Button></DropdownMenuTrigger>
  <DropdownMenuContent disablePortal className="is-inline-preview">
    <DropdownMenuItem>Profile</DropdownMenuItem>
    <DropdownMenuItem>Settings</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
    },
    icon: {
      preview: <IconDemo ru={ru} />,
      code: `<DropdownMenuItem icon={<User />}>Profile</DropdownMenuItem>`,
    },
    checkbox: {
      preview: <CheckboxDemo ru={ru} />,
      code: `<DropdownMenuCheckboxItem checked={on} onCheckedChange={setOn}>
  Bookmarks
</DropdownMenuCheckboxItem>`,
    },
    radio: {
      preview: <RadioDemo ru={ru} />,
      code: `<DropdownMenuRadioGroup value={value} onValueChange={setValue}>
  <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
</DropdownMenuRadioGroup>`,
    },
    multiselect: {
      preview: <MultiSelectDemo ru={ru} />,
      code: `<DropdownMenuCheckboxItem onSelect={(e) => e.preventDefault()} … />
<DropdownMenuFooter count={n} onReset={…} />`,
    },
    searchable: {
      preview: <SearchableDemo ru={ru} />,
      code: `<DropdownMenuSearch value={q} onValueChange={setQ} />
{items.map(…)}`,
    },
    nested: {
      preview: <NestedDemo ru={ru} />,
      code: `<DropdownMenuSub>
  <DropdownMenuSubTrigger>Move to</DropdownMenuSubTrigger>
  <DropdownMenuSubContent>…</DropdownMenuSubContent>
</DropdownMenuSub>`,
    },
    context: {
      preview: <ContextDemo ru={ru} />,
      code: `<ContextMenu>
  <ContextMenuTrigger>…</ContextMenuTrigger>
  <ContextMenuContent>…</ContextMenuContent>
</ContextMenu>`,
    },
    shortcut: {
      preview: <ShortcutDemo ru={ru} />,
      code: `<DropdownMenuItem shortcut="⌘K">Search</DropdownMenuItem>`,
    },
    avatar: {
      preview: <AvatarDemo ru={ru} />,
      code: `<DropdownMenuItem avatarSrc="…" avatarFallback="AL">Ada</DropdownMenuItem>`,
    },
    account: {
      preview: <AccountDemo ru={ru} />,
      code: `<DropdownMenuAccount name="Ada" email="ada@…" src="…" />`,
    },
    description: {
      preview: <DescriptionDemo ru={ru} />,
      code: `<DropdownMenuItem description="2FA and sessions">Security</DropdownMenuItem>`,
    },
    switch: {
      preview: <SwitchDemo ru={ru} />,
      code: `<DropdownMenuSwitchItem checked={on} onCheckedChange={setOn}>
  Dark mode
</DropdownMenuSwitchItem>`,
    },
    scrollable: {
      preview: <ScrollableDemo ru={ru} />,
      code: `<DropdownMenuContent disablePortal className="is-inline-preview" scrollable={220}>…</DropdownMenuContent>`,
    },
    grouped: {
      preview: <GroupedDemo ru={ru} />,
      code: `<DropdownMenuGroup>
  <DropdownMenuLabel>Account</DropdownMenuLabel>
  …
</DropdownMenuGroup>`,
    },
    color: {
      preview: <ColorDemo ru={ru} />,
      code: `<DropdownMenuColorItem color="#3b82f6" selected>Blue</DropdownMenuColorItem>`,
    },
    destructive: {
      preview: <DestructiveDemo ru={ru} />,
      code: `<DropdownMenuItem destructive icon={<Trash2 />}>Delete</DropdownMenuItem>`,
    },
    async: {
      preview: <AsyncDemo ru={ru} />,
      code: `<DropdownMenuSearch … />
{loading ? <DropdownMenuLoading /> : items}`,
    },
    mobile: {
      preview: <MobileDemo ru={ru} />,
      code: `<DropdownMenuContent disablePortal className="is-inline-preview" mobileSheet>…</DropdownMenuContent>`,
    },
    action: {
      preview: <ActionDemo ru={ru} />,
      code: `<DropdownMenuFooter onApply={…} onReset={…} applyLabel="Apply" />`,
    },
    command: {
      preview: <CommandDemo ru={ru} />,
      code: `<DropdownMenuSearch placeholder="Type a command…" />
<DropdownMenuItem shortcut="⌘K">Search</DropdownMenuItem>`,
    },
  };
}
