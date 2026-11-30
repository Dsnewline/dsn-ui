export type PropRow = {
  name: string;
  type: string;
  default?: string;
  description: string | { en: string; ru: string };
};

export type ComponentMeta = {
  name: string;
  description: { en: string; ru: string };
  install: string;
  importCode: string;
  props: PropRow[];
};

export const componentMeta: Record<string, ComponentMeta> = {
  chat: {
    name: "Chat",
    description: {
      en: "Composable chat, streaming transport, anchored transcript, message parts, and a pinned composer.",
      ru: "Композиционный чат с потоковым транспортом, привязкой прокрутки к сообщениям, частями ответа и закреплённым полем ввода.",
    },
    install: "npm install @dsnewline/ui",
    importCode: `import {
  Chat, ChatContent, ChatFooter, ChatComposer, ChatMessageView, ChatProvider,
  MessageScroller, MessageScrollerItem, useChatContext, type ChatTransport,
} from "@dsnewline/ui";

export function Example({ transport }: { transport: ChatTransport }) {
  return <ChatProvider transport={transport}><Conversation /></ChatProvider>;
}

function Conversation() {
  const { messages, send, status, stop } = useChatContext();
  return (
    <Chat style={{ height: 480 }}>
      <ChatContent>
        <MessageScroller>
          {messages.map((message) => (
            <MessageScrollerItem key={message.id} id={message.id} role={message.role}>
              <ChatMessageView message={message} />
            </MessageScrollerItem>
          ))}
        </MessageScroller>
      </ChatContent>
      <ChatFooter>
        <ChatComposer onSubmit={send} status={status} onStop={stop} />
      </ChatFooter>
    </Chat>
  );
}`,
    props: [
      { name: "transport", type: "ChatTransport", description: {
        en: "ChatProvider transport returns an async stream of text deltas or typed message parts and receives an AbortSignal.",
        ru: "Транспорт ChatProvider возвращает асинхронный поток фрагментов текста или типизированных частей сообщения и получает AbortSignal.",
      } },
      { name: "messages", type: "readonly ChatMessage[]", description: {
        en: "Controlled transcript for ChatProvider.",
        ru: "Управляемая история сообщений ChatProvider.",
      } },
      { name: "defaultMessages", type: "readonly ChatMessage[]", description: {
        en: "Initial transcript when ChatProvider manages its own state.",
        ru: "Начальная история, когда ChatProvider сам управляет состоянием.",
      } },
      { name: "onMessagesChange", type: "(messages: ChatMessage[]) => void", description: {
        en: "Receives transcript updates, including streamed content.",
        ru: "Получает обновления истории, включая потоковые данные.",
      } },
      { name: "anchorOffset", type: "number", default: "16", description: {
        en: "Distance in pixels from a new user message to the top of MessageScrollerViewport.",
        ru: "Расстояние в пикселях от нового сообщения пользователя до верхнего края MessageScrollerViewport.",
      } },
      { name: "id", type: "string", description: {
        en: "Stable message ID for MessageScrollerItem.",
        ru: "Стабильный идентификатор сообщения для MessageScrollerItem.",
      } },
      { name: "role", type: "MessageRole", description: {
        en: "MessageScrollerItem role. New user messages become scroll anchors.",
        ru: "Роль MessageScrollerItem. Новое сообщение пользователя становится точкой прокрутки.",
      } },
      { name: "scrollToLatestLabel", type: "string", default: '"Jump to latest message"', description: {
        en: "Accessible label for the MessageScroller jump button.",
        ru: "Доступное имя кнопки перехода к последнему сообщению.",
      } },
      { name: "webSearch", type: "boolean", default: "false", description: {
        en: "Controlled value for the ChatComposer web-search toggle.",
        ru: "Управляемое значение переключателя веб-поиска ChatComposer.",
      } },
      { name: "deepResearch", type: "boolean", default: "false", description: {
        en: "Controlled value for the ChatComposer deep-research toggle.",
        ru: "Управляемое значение переключателя глубокого исследования ChatComposer.",
      } },
    ],
  },
  button: {
    name: "Button",
    description: {
      en: "Action button with variants, sizes, before/after icons, and loading.",
      ru: "Кнопка с вариантами, размерами, before/after иконками и loading.",
    },
    install: "npx dsn-ui@latest add button",
    importCode: `import { Button } from "@dsnewline/ui";
import { Plus } from "@dsnewline/icons";

export function Example() {
  return <Button before={<Plus />}>Add</Button>;
}`,
    props: [
      {
        name: "variant",
        type: '"default" | "secondary" | "outline" | "ghost" | "destructive" | "link"',
        default: '"default"',
        description: { en: "Style", ru: "Стиль" },
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg" | "icon" | "icon-sm" | "icon-lg"',
        default: '"md"',
        description: { en: "Size", ru: "Размер" },
      },
      {
        name: "before",
        type: "ReactNode",
        description: { en: "Leading icon", ru: "Иконка слева" },
      },
      {
        name: "after",
        type: "ReactNode",
        description: { en: "Trailing icon / badge", ru: "Иконка / badge справа" },
      },
      {
        name: "loading",
        type: "boolean",
        default: "false",
        description: { en: "Spinner replaces icon", ru: "Спиннер вместо иконки" },
      },
      {
        name: "asChild",
        type: "boolean",
        default: "false",
        description: { en: "Render as child (Slot)", ru: "Рендер как child (Slot)" },
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: { en: "Disable click", ru: "Блокирует клик" },
      },
      {
        name: "type",
        type: '"button" | "submit" | "reset"',
        default: '"button"',
        description: { en: "Native button type", ru: "Нативный type" },
      },
      {
        name: "className",
        type: "string",
        description: { en: "Extra classes", ru: "Доп. классы" },
      },
      {
        name: "onClick",
        type: "(e) => void",
        description: { en: "Click handler", ru: "Клик" },
      },
      {
        name: "children",
        type: "ReactNode",
        description: { en: "Label", ru: "Текст" },
      },
      {
        name: "...motion",
        type: "HTMLMotionProps",
        description: { en: "Motion props (hover/tap built-in)", ru: "Motion-пропсы (hover/tap встроены)" },
      },
    ],
  },
  input: {
    name: "Input",
    description: {
      en: "Text field with icons, floating label, clear, loading and disabled.",
      ru: "Поле с иконками, floating label, clear, loading и disabled.",
    },
    install: "npx dsn-ui@latest add input",
    importCode: `import { Input } from "@dsnewline/ui";
import { Search } from "@dsnewline/icons";

export function Example() {
  return <Input before={<Search />} clearable placeholder="Search" />;
}`,
    props: [
      {
        name: "before",
        type: "ReactNode",
        description: { en: "Leading icon", ru: "Иконка слева" },
      },
      {
        name: "after",
        type: "ReactNode",
        description: { en: "Trailing icon", ru: "Иконка справа" },
      },
      {
        name: "label",
        type: "string",
        description: { en: "Label text", ru: "Текст лейбла" },
      },
      {
        name: "floating",
        type: "boolean",
        default: "false",
        description: { en: "Floating label mode", ru: "Floating label" },
      },
      {
        name: "clearable",
        type: "boolean",
        default: "false",
        description: { en: "Show clear (X)", ru: "Крестик очистки" },
      },
      {
        name: "onClear",
        type: "() => void",
        description: { en: "Clear callback", ru: "Колбэк очистки" },
      },
      {
        name: "loading",
        type: "boolean",
        default: "false",
        description: { en: "Spinner + disable", ru: "Спиннер + блок" },
      },
      {
        name: "defaultFileName",
        type: "string",
        description: { en: "Initial file label", ru: "Начальное имя файла" },
      },
      {
        name: "defaultPreviewSrc",
        type: "string",
        description: { en: "Initial image thumb", ru: "Начальное превью фото" },
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        default: '"md"',
        description: { en: "Field size", ru: "Размер" },
      },
      {
        name: "type",
        type: "string",
        default: '"text"',
        description: { en: "Native input type", ru: "Тип input" },
      },
      {
        name: "placeholder",
        type: "string",
        description: { en: "Placeholder", ru: "Плейсхолдер" },
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: { en: "Disable input", ru: "Блокирует поле" },
      },
      {
        name: "aria-invalid",
        type: "boolean",
        description: { en: "Invalid state", ru: "Ошибка" },
      },
      {
        name: "value / defaultValue",
        type: "string",
        description: { en: "Controlled / uncontrolled", ru: "Контроль / без" },
      },
      {
        name: "onChange",
        type: "(e) => void",
        description: { en: "Change handler", ru: "Обработчик" },
      },
      {
        name: "className",
        type: "string",
        description: { en: "Extra classes", ru: "Доп. классы" },
      },
    ],
  },
  dialog: {
    name: "Dialog",
    description: {
      en: "Dialog / sheet / window: sides, overlay, scroll, drag, stack, native.",
      ru: "Диалог / sheet / окно: стороны, оверлей, скролл, drag, стек, native.",
    },
    install: "npx dsn-ui@latest add dialog",
    importCode: `import { Button, Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@dsnewline/ui";

export function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open</Button>
      </DialogTrigger>
      <DialogContent side="right">
        <DialogHeader>
          <DialogTitle>Panel</DialogTitle>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}`,
    props: [
      {
        name: "modal",
        type: "boolean",
        default: "true",
        description: { en: "false = stack windows", ru: "false = стек окон" },
      },
      {
        name: "side",
        type: '"center" | "left" | "right" | "top" | "bottom"',
        default: '"center"',
        description: { en: "Placement + animation", ru: "Позиция + анимация" },
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg" | "xl" | "full"',
        default: '"md"',
        description: { en: "Width for center dialogs", ru: "Ширина для center" },
      },
      {
        name: "overlay",
        type: "boolean",
        description: { en: "Dim overlay (default: center only)", ru: "Оверлей (по умолч. у center)" },
      },
      {
        name: "inset",
        type: "boolean",
        default: "true",
        description: { en: "Edge padding for sides", ru: "Отступы у боковых" },
      },
      {
        name: "compact",
        type: "boolean",
        default: "false",
        description: { en: "Less padding", ru: "Меньше отступы" },
      },
      {
        name: "scrollable",
        type: "boolean",
        default: "false",
        description: { en: "Inner scroll", ru: "Внутренний скролл" },
      },
      {
        name: "draggable",
        type: "boolean",
        default: "false",
        description: { en: "Drag window", ru: "Перетаскивание" },
      },
      {
        name: "showClose",
        type: "boolean",
        default: "true",
        description: { en: "Close button", ru: "Кнопка закрытия" },
      },
      {
        name: "dismissible",
        type: "boolean",
        default: "true",
        description: {
          en: "false = no X / Esc / outside click",
          ru: "false = нет X / Esc / клика снаружи",
        },
      },
      {
        name: "variant (NativeDialog)",
        type: '"default" | "alert" | "confirm" | "error" | "loading"',
        default: '"default"',
        description: {
          en: "Preset: alert / confirm / error / preloader",
          ru: "Пресет: alert / confirm / error / preloader",
        },
      },
    ],
  },
  checkbox: {
    name: "Checkbox",
    description: {
      en: "Checkbox with sizes, indeterminate, disabled and locked.",
      ru: "Чекбокс: размеры, indeterminate, disabled и locked.",
    },
    install: "npx dsn-ui@latest add checkbox",
    importCode: `import { Checkbox, Label } from "@dsnewline/ui";

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" />
      <Label htmlFor="terms">Accept terms</Label>
    </div>
  );
}`,
    props: [
      {
        name: "checked",
        type: "boolean | 'indeterminate'",
        description: { en: "Controlled state", ru: "Контроль" },
      },
      {
        name: "defaultChecked",
        type: "boolean",
        description: { en: "Initial state", ru: "Начальное" },
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        default: '"md"',
        description: { en: "Control size", ru: "Размер" },
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: { en: "Faded, non-interactive", ru: "Бледный, без клика" },
      },
      {
        name: "locked",
        type: "boolean",
        default: "false",
        description: {
          en: "Value visible, toggle blocked (dashed)",
          ru: "Значение видно, переключение заблокировано (пунктир)",
        },
      },
      {
        name: "onCheckedChange",
        type: "(checked) => void",
        description: { en: "Change handler", ru: "Обработчик" },
      },
      {
        name: "id",
        type: "string",
        description: { en: "For Label htmlFor", ru: "Для Label htmlFor" },
      },
    ],
  },
  switch: {
    name: "Switch",
    description: {
      en: "Toggle switch with sizes, disabled and locked.",
      ru: "Переключатель: размеры, disabled и locked.",
    },
    install: "npx dsn-ui@latest add switch",
    importCode: `import { Switch, Label } from "@dsnewline/ui";

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <Switch id="airplane" />
      <Label htmlFor="airplane">Airplane mode</Label>
    </div>
  );
}`,
    props: [
      {
        name: "checked",
        type: "boolean",
        description: { en: "Controlled state", ru: "Контроль" },
      },
      {
        name: "defaultChecked",
        type: "boolean",
        description: { en: "Initial state", ru: "Начальное" },
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        default: '"md"',
        description: { en: "Control size", ru: "Размер" },
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: { en: "Faded, non-interactive", ru: "Бледный, без клика" },
      },
      {
        name: "locked",
        type: "boolean",
        default: "false",
        description: {
          en: "Value visible, toggle blocked (striped)",
          ru: "Значение видно, переключение заблокировано (штриховка)",
        },
      },
      {
        name: "onCheckedChange",
        type: "(checked: boolean) => void",
        description: { en: "Change handler", ru: "Обработчик" },
      },
      {
        name: "id",
        type: "string",
        description: { en: "For Label htmlFor", ru: "Для Label htmlFor" },
      },
    ],
  },
  badge: {
    name: "Badge",
    description: {
      en: "Status / tag: variants, sizes, soft, loading, icons, removable.",
      ru: "Статус / тег: variants, sizes, soft, loading, иконки, removable.",
    },
    install: "npx dsn-ui@latest add badge",
    importCode: `import { Badge } from "@dsnewline/ui";

export function Example() {
  return (
    <>
      <Badge variant="success">Online</Badge>
      <Badge loading appearance="soft">Syncing</Badge>
    </>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"default" | "secondary" | "outline" | "success" | "warning" | "destructive" | "info"',
        default: '"default"',
        description: { en: "Color style", ru: "Цвет" },
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        default: '"md"',
        description: { en: "Size", ru: "Размер" },
      },
      {
        name: "appearance",
        type: '"solid" | "soft"',
        default: '"solid"',
        description: { en: "Filled or tinted", ru: "Заливка или tint" },
      },
      {
        name: "loading",
        type: "boolean",
        default: "false",
        description: { en: "Spinner instead of before", ru: "Спиннер вместо before" },
      },
      {
        name: "dot",
        type: "boolean",
        default: "false",
        description: { en: "Status dot", ru: "Точка статуса" },
      },
      {
        name: "before",
        type: "ReactNode",
        description: { en: "Leading icon", ru: "Иконка слева" },
      },
      {
        name: "after",
        type: "ReactNode",
        description: { en: "Trailing icon", ru: "Иконка справа" },
      },
      {
        name: "onRemove",
        type: "() => void",
        description: { en: "Shows remove (X) control", ru: "Крестик удаления" },
      },
      {
        name: "removeLabel",
        type: "string",
        default: '"Remove"',
        description: { en: "aria-label for remove", ru: "aria-label удаления" },
      },
      {
        name: "children",
        type: "ReactNode",
        description: { en: "Label", ru: "Текст" },
      },
    ],
  },
  select: {
    name: "Select",
    description: {
      en: "Radix Select + MultiSelect: filled, clear, locked, search, avatars, badges.",
      ru: "Radix Select + MultiSelect: фон, clear, locked, поиск, аватары, бейджи.",
    },
    install: "npx dsn-ui@latest add select",
    importCode: `import { MultiSelect, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@dsnewline/ui";

export function Example() {
  return (
    <>
      <Select defaultValue="apple">
        <SelectTrigger filled className="w-56">
          <SelectValue placeholder="Fruit" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
        </SelectContent>
      </Select>
      <MultiSelect
        multiple
        searchable
        options={[{ value: "a", label: "Ada", avatarFallback: "A" }]}
      />
    </>
  );
}`,
    props: [
      {
        name: "SelectTrigger.filled",
        type: "boolean",
        default: "false",
        description: { en: "Muted background", ru: "Фон на триггере" },
      },
      {
        name: "SelectTrigger.clearable",
        type: "boolean",
        default: "false",
        description: { en: "Show clear (X)", ru: "Крестик сброса" },
      },
      {
        name: "SelectTrigger.locked",
        type: "boolean",
        default: "false",
        description: { en: "Block open, keep look", ru: "Не открывается, вид сохраняется" },
      },
      {
        name: "SelectTrigger.before",
        type: "ReactNode",
        description: { en: "Leading icon / avatar", ru: "Иконка / аватар слева" },
      },
      {
        name: "SelectTrigger.size",
        type: '"sm" | "md" | "lg"',
        default: '"md"',
        description: { en: "Trigger size", ru: "Размер триггера" },
      },
      {
        name: "MultiSelect.multiple",
        type: "boolean",
        default: "true",
        description: { en: "Multi with badges", ru: "Мульти с бейджами" },
      },
      {
        name: "MultiSelect.searchable",
        type: "boolean",
        default: "true",
        description: { en: "Search field in panel", ru: "Поиск в панели" },
      },
      {
        name: "MultiSelect.emptyText",
        type: "string",
        description: { en: "No results label", ru: "Текст «ничего не найдено»" },
      },
      {
        name: "MultiSelect.options",
        type: "MultiSelectOption[]",
        description: { en: "label, avatar, icon, description", ru: "label, avatar, icon, description" },
      },
    ],
  },
  card: {
    name: "Card",
    description: {
      en: "Cards + CardScroll — sizes, overlay/flip, arrows on hover.",
      ru: "Card + CardScroll — размеры, overlay/flip, стрелки на hover.",
    },
    install: "npx dsn-ui@latest add card",
    importCode: `import {
  Card,
  CardScroll,
  AspectRatio,
  cardScrollRatios,
  CardMedia,
  CardOverlay,
  CardFace,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@dsnewline/ui";

export function Example() {
  return (
    <CardScroll size="s">
      <Card effect="overlay">
        <CardMedia>
          <AspectRatio ratio={cardScrollRatios.s}>
            <img src="…" alt="" />
          </AspectRatio>
          <CardOverlay>
            <CardTitle>Alpha</CardTitle>
            <CardDescription>Hover me</CardDescription>
          </CardOverlay>
        </CardMedia>
      </Card>
    </CardScroll>
  );
}`,
    props: [
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        default: '"md"',
        description: { en: "Card padding density", ru: "Плотность отступов Card" },
      },
      {
        name: "variant",
        type: '"default" | "outline" | "soft" | "ghost"',
        default: '"default"',
        description: { en: "Surface style", ru: "Стиль поверхности" },
      },
      {
        name: "effect",
        type: '"overlay" | "flip"',
        description: {
          en: "Hover overlay or 3D flip",
          ru: "Оверлей или 3D-переворот на hover",
        },
      },
      {
        name: "hoverable",
        type: "boolean",
        default: "false",
        description: { en: "Hover lift", ru: "Подъём на hover" },
      },
      {
        name: "CardScroll.size",
        type: '"s" | "m" | "l" | false',
        default: '"s"',
        description: {
          en: "s≈3/row, m≈2/row, l≈1/row",
          ru: "s≈3 в ряд, m≈2, l≈1",
        },
      },
      {
        name: "CardScroll.showArrows",
        type: 'boolean | "always"',
        default: "true",
        description: {
          en: "Arrows over content on hover",
          ru: "Стрелки поверх контента на hover",
        },
      },
      {
        name: "CardScroll.padding",
        type: "boolean",
        default: "false",
        description: { en: "Edge padding", ru: "Отступы по краям" },
      },
      {
        name: "CardScroll.listAs",
        type: '"ul" | "ol" | "div"',
        default: '"ul"',
        description: { en: "Track element", ru: "Тег трека" },
      },
      {
        name: "CardMedia / Overlay / Face",
        type: "slots",
        description: { en: "Media + hover layers", ru: "Медиа и hover-слои" },
      },
    ],
  },
  avatar: {
    name: "Avatar",
    description: {
      en: "User avatars — photo, initials, status, groups, upload, rings.",
      ru: "Аватары — фото, инициалы, статус, группы, загрузка, кольца.",
    },
    install: "npx dsn-ui@latest add avatar",
    importCode: `import {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarPlaceholder,
  AvatarStatus,
  AvatarBadge,
  AvatarGroup,
  AvatarUpload,
  AvatarWithText,
  AvatarSkeleton,
  AvatarRing,
  AvatarInteractive,
} from "@dsnewline/ui";

export function Example() {
  return (
    <Avatar size="lg" name="Ada Lovelace" colorFromName>
      <AvatarImage src="https://i.pravatar.cc/80?u=ada" alt="Ada Lovelace" />
      <AvatarFallback name="Ada Lovelace" />
      <AvatarStatus status="online" />
    </Avatar>
  );
}`,
    props: [
      {
        name: "size",
        type: '"xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl"',
        default: '"md"',
        description: { en: "Avatar size", ru: "Размер" },
      },
      {
        name: "shape",
        type: '"circle" | "rounded" | "square"',
        default: '"circle"',
        description: { en: "Corner shape", ru: "Форма углов" },
      },
      {
        name: "name",
        type: "string",
        description: {
          en: "Seed for initials / colorFromName",
          ru: "Имя для инициалов и цвета",
        },
      },
      {
        name: "colorFromName",
        type: "boolean",
        default: "false",
        description: {
          en: "Auto soft background from name",
          ru: "Автоцвет фона по имени",
        },
      },
      {
        name: "ring",
        type: 'boolean | "gradient"',
        default: "false",
        description: { en: "Story-style ring", ru: "Кольцо как у историй" },
      },
      {
        name: "ringColor",
        type: "string",
        description: { en: "Custom solid ring color", ru: "Цвет сплошного кольца" },
      },
      {
        name: "interactive",
        type: "boolean",
        default: "false",
        description: { en: "Hover / press scale", ru: "Масштаб при hover / press" },
      },
      {
        name: "AvatarImage.src",
        type: "string",
        description: { en: "Photo URL", ru: "URL фото" },
      },
      {
        name: "AvatarFallback.name",
        type: "string",
        description: {
          en: "Auto initials when children omitted",
          ru: "Автоинициалы без children",
        },
      },
      {
        name: "AvatarStatus.status",
        type: '"online" | "offline" | "away" | "busy"',
        default: '"online"',
        description: { en: "Presence indicator", ru: "Индикатор присутствия" },
      },
      {
        name: "AvatarBadge.verified",
        type: "boolean",
        description: { en: "Built-in verified mark", ru: "Встроенный значок верификации" },
      },
      {
        name: "AvatarGroup.max",
        type: "number",
        default: "4",
        description: { en: "Visible avatars before +N", ru: "Сколько видно до +N" },
      },
      {
        name: "AvatarUpload.onFileChange",
        type: "(file: File | null) => void",
        description: {
          en: "Fired on pick / remove",
          ru: "Выбор или удаление файла",
        },
      },
      {
        name: "AvatarWithText.description",
        type: "ReactNode",
        description: { en: "Secondary line", ru: "Вторая строка" },
      },
    ],
  },
  tabs: {
    name: "Tabs",
    description: {
      en: "Unified tabs — segmented, underline, pill, outline, scrollable, closable, and more.",
      ru: "Единые вкладки — segmented, underline, pill, outline, scrollable, closable и др.",
    },
    install: "npx dsn-ui@latest add tabs",
    importCode: `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@dsnewline/ui";

export function Example() {
  return (
    <Tabs defaultValue="one" variant="segmented" animation="spring">
      <TabsList>
        <TabsTrigger value="one">Account</TabsTrigger>
        <TabsTrigger value="two">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="one">Account settings</TabsContent>
      <TabsContent value="two">Password settings</TabsContent>
    </Tabs>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"segmented" | "underline" | "pill" | "outline"',
        default: '"segmented"',
        description: { en: "Visual style", ru: "Визуальный стиль" },
      },
      {
        name: "size",
        type: '"xs" | "sm" | "md" | "lg"',
        default: '"md"',
        description: { en: "Control size", ru: "Размер" },
      },
      {
        name: "animation",
        type: '"spring" | "slide" | "fade" | "scale" | "none"',
        default: '"spring"',
        description: {
          en: "Indicator + panel motion",
          ru: "Анимация индикатора и панели",
        },
      },
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        description: { en: "Layout direction", ru: "Ориентация" },
      },
      {
        name: "fullWidth",
        type: "boolean",
        default: "false",
        description: { en: "Stretch triggers evenly", ru: "Растянуть вкладки" },
      },
      {
        name: "loading",
        type: "boolean",
        default: "false",
        description: { en: "Disable all + spinner on active", ru: "Блок + спиннер" },
      },
      {
        name: "value / defaultValue",
        type: "string",
        description: { en: "Controlled / initial tab", ru: "Контроль / начальная" },
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        description: { en: "Selection change", ru: "Смена вкладки" },
      },
      {
        name: "onReorder",
        type: "(order: string[]) => void",
        description: { en: "After drag reorder", ru: "После перетаскивания" },
      },
      {
        name: "TabsList.scrollable",
        type: "boolean",
        default: "false",
        description: { en: "Overflow + hover arrows", ru: "Скролл + стрелки" },
      },
      {
        name: "TabsTrigger.icon",
        type: "ReactNode",
        description: { en: "Leading / icon-only", ru: "Иконка / только иконка" },
      },
      {
        name: "TabsTrigger.badge",
        type: "ReactNode",
        description: { en: "Count / notification", ru: "Счётчик / уведомление" },
      },
      {
        name: "TabsTrigger.closable",
        type: "boolean",
        description: { en: "Show close button", ru: "Кнопка закрытия" },
      },
      {
        name: "TabsTrigger.draggableTab",
        type: "boolean",
        description: { en: "Enable drag reorder", ru: "Перетаскивание" },
      },
      {
        name: "TabsTrigger.asChild",
        type: "boolean",
        description: {
          en: "Compose with Link / <a> for routing",
          ru: "С Link / <a> для маршрутов",
        },
      },
      {
        name: "TabsTrigger.disabled / loading",
        type: "boolean",
        description: { en: "Per-tab states", ru: "Состояния вкладки" },
      },
    ],
  },
  tooltip: {
    name: "Tooltip",
    description: {
      en: "Hover/focus hints — arrow, rich, shortcuts, status, follow-cursor, truncated.",
      ru: "Подсказки — стрелка, rich, шорткаты, статус, follow-cursor, truncated.",
    },
    install: "npx dsn-ui@latest add tooltip",
    importCode: `import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@dsnewline/ui";

export function Example() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Hover</Button>
      </TooltipTrigger>
      <TooltipContent showArrow side="top">
        Hint
      </TooltipContent>
    </Tooltip>
  );
}`,
    props: [
      {
        name: "delayDuration",
        type: "number",
        default: "Provider 200",
        description: { en: "Open delay (ms)", ru: "Задержка появления (мс)" },
      },
      {
        name: "closeDelay",
        type: "number",
        default: "0",
        description: { en: "Close delay (ms)", ru: "Задержка закрытия (мс)" },
      },
      {
        name: "followCursor",
        type: "boolean",
        default: "false",
        description: { en: "Follow pointer", ru: "Следовать за курсором" },
      },
      {
        name: "side",
        type: '"top" | "right" | "bottom" | "left"',
        default: '"top"',
        description: { en: "Preferred side", ru: "Сторона" },
      },
      {
        name: "align",
        type: '"start" | "center" | "end"',
        default: '"center"',
        description: { en: "Alignment", ru: "Выравнивание" },
      },
      {
        name: "sideOffset",
        type: "number",
        default: "8",
        description: { en: "Distance from trigger", ru: "Отступ от элемента" },
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        default: '"md"',
        description: { en: "Content size", ru: "Размер" },
      },
      {
        name: "variant",
        type: '"default" | "inverted" | "glass" | "outline"',
        default: '"default"',
        description: { en: "Visual style", ru: "Визуальный стиль" },
      },
      {
        name: "animation",
        type: '"fade" | "scale" | "slide" | "spring" | "none"',
        default: '"scale"',
        description: { en: "Enter animation", ru: "Анимация появления" },
      },
      {
        name: "showArrow",
        type: "boolean",
        default: "false",
        description: { en: "Show arrow", ru: "Стрелочка" },
      },
      {
        name: "maxWidth",
        type: "number | string",
        default: "240",
        description: { en: "Max width", ru: "Макс. ширина" },
      },
      {
        name: "status",
        type: '"success" | "warning" | "error" | "info"',
        description: { en: "Status accent", ru: "Статусный акцент" },
      },
      {
        name: "title / description / icon / shortcut",
        type: "ReactNode",
        description: { en: "Rich content slots", ru: "Слоты rich-контента" },
      },
      {
        name: "TruncatedTooltip",
        type: "component",
        description: {
          en: "Opens only when text overflows",
          ru: "Только при обрезанном тексте",
        },
      },
    ],
  },
  carousel: {
    name: "Carousel",
    description: {
      en: "Embla-powered carousel — cards, gallery, autoplay, coverflow, marquee, stories.",
      ru: "Карусель на Embla — карточки, галерея, autoplay, coverflow, marquee, stories.",
    },
    install: "npx dsn-ui@latest add carousel",
    importCode: `import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  CarouselIndicators,
} from "@dsnewline/ui";

export function Example() {
  return (
    <Carousel loop arrows="hover">
      <CarouselContent>
        <CarouselItem>One</CarouselItem>
        <CarouselItem>Two</CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselIndicators />
    </Carousel>
  );
}`,
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        description: { en: "Scroll axis", ru: "Ось прокрутки" },
      },
      {
        name: "animation",
        type: '"slide" | "fade" | "scale" | "spring" | "coverflow" | "stack" | "marquee" | "none"',
        default: '"slide"',
        description: { en: "Motion style", ru: "Стиль анимации" },
      },
      {
        name: "arrows",
        type: '"always" | "hover" | "never"',
        default: '"hover"',
        description: { en: "Arrow visibility", ru: "Видимость стрелок" },
      },
      {
        name: "slidesPerView / slidesPerScroll",
        type: "number",
        default: "1",
        description: { en: "Visible / scrolled slides", ru: "Видимые / шаг" },
      },
      {
        name: "gap",
        type: "number",
        default: "12",
        description: { en: "Gap between slides (px)", ru: "Отступ между слайдами" },
      },
      {
        name: "loop",
        type: "boolean",
        default: "false",
        description: { en: "Infinite loop", ru: "Бесконечный цикл" },
      },
      {
        name: "autoplay / autoplayDelay",
        type: "boolean / number",
        default: "false / 4000",
        description: { en: "Auto advance", ru: "Автопереключение" },
      },
      {
        name: "pauseOnHover / pauseOnFocus",
        type: "boolean",
        default: "true",
        description: { en: "Pause autoplay", ru: "Пауза autoplay" },
      },
      {
        name: "draggable / swipe",
        type: "boolean",
        default: "true",
        description: { en: "Pointer / touch drag", ru: "Drag / swipe" },
      },
      {
        name: "centered",
        type: "boolean",
        default: "false",
        description: { en: "Center active slide", ru: "Центрировать активный" },
      },
      {
        name: "breakpoints",
        type: "Record<number, Breakpoint>",
        description: { en: "Responsive overrides", ru: "Адаптивные настройки" },
      },
      {
        name: "CarouselIndicators.variant",
        type: '"dots" | "lines" | "numbers" | "progress"',
        default: '"dots"',
        description: { en: "Indicator style", ru: "Стиль индикаторов" },
      },
      {
        name: "CarouselThumbnails",
        type: "component",
        description: { en: "Thumbnail strip", ru: "Миниатюры" },
      },
    ],
  },
  image: {
    name: "Image",
    description: {
      en: "Photo mosaic with outer-only radius, +N overflow, and fullscreen viewer.",
      ru: "Фото-мозаика с внешним radius, +N и полноэкранным просмотрщиком.",
    },
    install: "npx dsn-ui@latest add image",
    importCode: `import { Image } from "@dsnewline/ui";

export function Example() {
  return (
    <Image
      gap={3}
      radius="lg"
      maxHeight={420}
      items={[
        { src: "https://…/a.jpg", width: 1200, height: 800, alt: "A" },
        { src: "https://…/b.jpg", width: 800, height: 1200, alt: "B" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "ImageSource[]",
        description: { en: "Photos (src, alt, width/height)", ru: "Фото (src, alt, width/height)" },
      },
      {
        name: "max",
        type: "number",
        default: "4",
        description: { en: "Visible tiles before +N", ru: "Сколько видно до +N" },
      },
      {
        name: "gap",
        type: "number",
        default: "3",
        description: { en: "Gap between tiles (px)", ru: "Отступ между фото (px)" },
      },
      {
        name: "radius",
        type: 'number | "none" | "sm" | "md" | "lg" | "xl"',
        default: '"md"',
        description: { en: "Outer corners only", ru: "Только внешние углы" },
      },
      {
        name: "maxHeight / maxWidth",
        type: "number | string",
        default: "420 / 100%",
        description: { en: "Composition bounds", ru: "Границы композиции" },
      },
      {
        name: "layout",
        type: '"auto" | "row" | "column" | "grid"',
        default: '"auto"',
        description: { en: "Layout strategy", ru: "Стратегия раскладки" },
      },
      {
        name: "lazy / viewer",
        type: "boolean",
        default: "true / true",
        description: { en: "Lazy load + fullscreen viewer", ru: "Lazy + fullscreen viewer" },
      },
      {
        name: "ImageViewer",
        type: "component",
        description: {
          en: "Swipe, zoom, keyboard navigation",
          ru: "Свайп, зум, клавиатура",
        },
      },
    ],
  },
  "dropdown-menu": {
    name: "Dropdown Menu",
    description: {
      en: "Displays a menu of actions or functions.",
      ru: "Меню действий или функций.",
    },
    install: "npx dsn-ui@latest add dropdown-menu",
    importCode: `import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@dsnewline/ui";

export function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem icon={<User />}>Profile</DropdownMenuItem>
        <DropdownMenuItem shortcut="⌘K">Search</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}`,
    props: [
      {
        name: "open",
        type: "boolean",
        description: { en: "Controlled open", ru: "Контроль open" },
      },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        description: { en: "Open change", ru: "Смена open" },
      },
      {
        name: "DropdownMenuContent.scrollable",
        type: "boolean | number",
        default: "true",
        description: {
          en: "Max height / enable scroll",
          ru: "Макс. высота / прокрутка",
        },
      },
      {
        name: "DropdownMenuContent.mobileSheet",
        type: "boolean",
        default: "false",
        description: {
          en: "Bottom sheet under ~640px",
          ru: "Bottom sheet на узких экранах",
        },
      },
      {
        name: "DropdownMenuItem.icon",
        type: "ReactNode",
        description: { en: "Leading icon", ru: "Иконка слева" },
      },
      {
        name: "DropdownMenuItem.shortcut",
        type: "ReactNode",
        description: { en: "Trailing shortcut", ru: "Шорткат справа" },
      },
      {
        name: "DropdownMenuItem.description",
        type: "ReactNode",
        description: { en: "Secondary text", ru: "Вторичный текст" },
      },
      {
        name: "DropdownMenuItem.destructive",
        type: "boolean",
        description: { en: "Danger styling", ru: "Опасный стиль" },
      },
      {
        name: "DropdownMenuItem.avatarSrc / avatarFallback",
        type: "string",
        description: { en: "Avatar item", ru: "Пункт с аватаром" },
      },
      {
        name: "DropdownMenuSwitchItem.checked",
        type: "boolean",
        description: { en: "Switch state", ru: "Состояние switch" },
      },
      {
        name: "DropdownMenuColorItem.color",
        type: "string",
        description: { en: "Swatch color", ru: "Цвет swatch" },
      },
      {
        name: "DropdownMenuSearch.value / onValueChange",
        type: "string / (v) => void",
        description: { en: "Search field", ru: "Поле поиска" },
      },
      {
        name: "DropdownMenuFooter.onApply / onReset / count",
        type: "() => void / number",
        description: { en: "Action footer", ru: "Футер действий" },
      },
      {
        name: "DropdownMenuAccount.name / email / src",
        type: "string",
        description: { en: "Account header", ru: "Шапка аккаунта" },
      },
      {
        name: "ContextMenu*",
        type: "Radix Context Menu",
        description: {
          en: "Same item styles via ContextMenu exports",
          ru: "Те же стили через ContextMenu*",
        },
      },
    ],
  },
  separator: {
    name: "Separator",
    description: {
      en: "A hairline, label, or chat divider between pieces of content.",
      ru: "Линия, подпись или разделитель в чате между частями контента.",
    },
    install: "npx dsn-ui@latest add separator",
    importCode: `import { Separator } from "@dsnewline/ui";
import { Star } from "@dsnewline/icons";

export function Example() {
  return (
    <div className="space-y-4">
      <Separator />
      <Separator variant="text" label="or" />
      <Separator variant="icon" icon={<Star />} label="Favorite" />
      <Separator variant="date" label="Today" />
    </div>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"default" | "vertical" | "dashed" | "dotted" | "double" | "gradient" | "fade" | "text" | "icon" | "badge" | "section" | "date" | "unread" | "inset" | "glow"',
        default: '"default"',
        description: { en: "Visual style", ru: "Визуальный стиль" },
      },
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        description: {
          en: "Axis. Line styles such as dashed and glow follow it. variant=\"vertical\" forces a solid vertical rule.",
          ru: "Ось. Стили линии, например dashed и glow, следуют ей. variant=\"vertical\" — сплошная вертикальная линия.",
        },
      },
      {
        name: "label",
        type: "ReactNode",
        description: {
          en: "Content for text, badge, section, date, and unread. A string is the accessible name. On the default variant it is shown as text.",
          ru: "Содержимое для text, badge, section, date и unread. Строка становится доступным именем. На default показывается как текст.",
        },
      },
      {
        name: "icon",
        type: "ReactNode",
        description: {
          en: "Icon for the icon variant. On default, switches the separator to icon.",
          ru: "Иконка для варианта icon. На default переключает разделитель в icon.",
        },
      },
      {
        name: "count",
        type: "number",
        description: {
          en: "Counter for badge and unread.",
          ru: "Счётчик для badge и unread.",
        },
      },
      {
        name: "decorative",
        type: "boolean",
        default: "true for lines",
        description: {
          en: "Hide from assistive tech. Labelled variants default to false.",
          ru: "Скрыть от вспомогательных технологий. Варианты с подписью по умолчанию false.",
        },
      },
      {
        name: "className",
        type: "string",
        description: { en: "Extra classes", ru: "Доп. классы" },
      },
    ],
  },
  skeleton: {
    name: "Skeleton",
    description: {
      en: "Universal loading placeholder with primitives, templates and synced animations.",
      ru: "Универсальный плейсхолдер загрузки: примитивы, шаблоны и синхронные анимации.",
    },
    install: "npx dsn-ui@latest add skeleton",
    importCode: `import { SkeletonCard, SkeletonGroup, SkeletonText } from "@dsnewline/ui";

export function Example() {
  return (
    <SkeletonGroup animation="wave">
      <SkeletonCard />
      <SkeletonText lines={3} />
    </SkeletonGroup>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"rectangle" | "rounded" | "circle" | "text"',
        default: '"rounded"',
        description: { en: "Shape", ru: "Форма" },
      },
      {
        name: "size",
        type: '"xs" | "sm" | "md" | "lg" | "xl" | "2xl"',
        default: '"md"',
        description: { en: "Preset size", ru: "Пресет размера" },
      },
      {
        name: "animation",
        type: '"pulse" | "shimmer" | "wave" | "fade" | "breathing" | "none"',
        default: '"pulse"',
        description: { en: "CSS animation", ru: "CSS-анимация" },
      },
      {
        name: "width / height / minWidth / maxWidth",
        type: "number | string",
        description: { en: "Box size", ru: "Размеры блока" },
      },
      {
        name: "radius / aspectRatio",
        type: "number | string",
        description: { en: "Radius and ratio", ru: "Радиус и пропорции" },
      },
      {
        name: "duration / delay / intensity",
        type: "number | string / number",
        description: { en: "Motion tuning", ru: "Настройка анимации" },
      },
      {
        name: "SkeletonText.lines / lineHeight / lastLineWidth",
        type: "number / size / size",
        description: { en: "Text lines", ru: "Строки текста" },
      },
      {
        name: "count / rows / columns / gap",
        type: "number",
        description: { en: "Template density", ru: "Плотность шаблонов" },
      },
      {
        name: "loading / children",
        type: "boolean / ReactNode",
        description: {
          en: "Show children when loaded",
          ru: "Показать children после загрузки",
        },
      },
      {
        name: "SkeletonGroup.animation",
        type: "SkeletonAnimation",
        default: '"wave"',
        description: {
          en: "Synced animation for children",
          ru: "Синхронная анимация детей",
        },
      },
    ],
  },
  toast: {
    name: "Toast",
    description: {
      en: "Notification system: types, positions, sizes, variants, animations and blocking overlay.",
      ru: "Система уведомлений: типы, позиции, размеры, варианты, анимации и блокирующий оверлей.",
    },
    install: "npx dsn-ui@latest add toast",
    importCode: `import { Button, toast, blockingToast } from "@dsnewline/ui";

export function Example() {
  return (
    <>
      <Button onClick={() => toast.success("Saved")}>Toast</Button>
      <Button onClick={() => blockingToast.open({ title: "Syncing…" })}>Block</Button>
    </>
  );
}`,
    props: [
      {
        name: "toast.*",
        type: "success | error | warning | info | loading | promise | …",
        description: { en: "Typed helpers", ru: "Типизированные хелперы" },
      },
      {
        name: "position",
        type: "9 positions incl. center-*",
        description: { en: "Per-toast or Toaster default", ru: "На toast или глобально" },
      },
      {
        name: "size",
        type: '"xs" | "sm" | "md" | "lg" | "xl" | "full"',
        default: '"md"',
        description: { en: "Density", ru: "Плотность" },
      },
      {
        name: "variant",
        type: "default | solid | soft | outline | glass | … | ios",
        default: '"default"',
        description: { en: "Look", ru: "Внешний вид" },
      },
      {
        name: "animation / enterAnimation",
        type: "fade | slide | scale | pop | spring | …",
        default: '"slide"',
        description: { en: "Motion", ru: "Анимация" },
      },
      {
        name: "Toaster.offset / gap / zIndex / safeArea",
        type: "number | boolean",
        description: { en: "Global layout", ru: "Глобальная раскладка" },
      },
      {
        name: "blockingToast.open / update / success / error",
        type: "imperative API",
        description: { en: "Blocking overlay", ru: "Блокирующий оверлей" },
      },
    ],
  },
  flag: {
    name: "Flag",
    description: {
      en: "Local SVG country flag (flag-icons). No CDN, no emoji.",
      ru: "Локальный SVG-флаг страны (flag-icons). Без CDN и emoji.",
    },
    install: "npm install @dsnewline/ui",
    importCode: `import { Flag } from "@dsnewline/ui";

export function Example() {
  return (
    <>
      <Flag country="RU" />
      <Flag country="US" size={24} />
      <Flag country="GB" variant="square" />
    </>
  );
}`,
    props: [
      {
        name: "country",
        type: "string",
        description: { en: "ISO alpha-2", ru: "ISO alpha-2" },
      },
      {
        name: "size",
        type: "number",
        default: "20",
        description: { en: "Width px", ru: "Ширина px" },
      },
      {
        name: "variant",
        type: '"rectangle" | "square"',
        default: '"rectangle"',
        description: { en: "4:3 or 1:1", ru: "4:3 или 1:1" },
      },
      {
        name: "rounded",
        type: "boolean | number | string",
        default: "true",
        description: { en: "Radius", ru: "Скругление" },
      },
      {
        name: "title",
        type: "string",
        description: { en: "a11y label", ru: "a11y имя" },
      },
      {
        name: "assetBase",
        type: "string",
        description: { en: "SVG base path", ru: "Базовый путь SVG" },
      },
    ],
  },
  "country-select": {
    name: "CountrySelect",
    description: {
      en: "Searchable country picker with flags, dial codes, and localization.",
      ru: "Поиск страны с флагами, телефонными кодами и локализацией.",
    },
    install: "npm install @dsnewline/ui",
    importCode: `import { CountrySelect } from "@dsnewline/ui";

export function Example() {
  return (
    <CountrySelect
      defaultValue="RU"
      locale="ru"
      searchable
      showFlag
      showDialCode
      priorityCountries={["RU", "BY", "KZ"]}
    />
  );
}`,
    props: [
      {
        name: "value / defaultValue",
        type: "string",
        description: { en: "ISO country", ru: "ISO страны" },
      },
      {
        name: "locale",
        type: "string",
        default: '"en"',
        description: { en: "DisplayNames locale", ru: "Локаль имён" },
      },
      {
        name: "searchable",
        type: "boolean",
        default: "true",
        description: { en: "Enable search", ru: "Поиск" },
      },
      {
        name: "showFlag",
        type: "boolean",
        default: "true",
        description: { en: "Show flag", ru: "Флаг" },
      },
      {
        name: "showDialCode",
        type: "boolean",
        default: "true",
        description: { en: "Show dial code", ru: "Тел. код" },
      },
      {
        name: "priorityCountries",
        type: "string[]",
        description: { en: "Pinned list", ru: "Закреплённые" },
      },
      {
        name: "excludeCountries",
        type: "string[]",
        description: { en: "Hidden list", ru: "Скрытые" },
      },
      {
        name: "onValueChange",
        type: "(country) => void",
        description: { en: "Selection callback", ru: "Колбэк выбора" },
      },
    ],
  },
  "phone-input": {
    name: "PhoneInput",
    description: {
      en: "Phone field on top of libphonenumber-js. Install @dsnewline/ui — the metadata, formatting and validation ship with the package.",
      ru: "Поле телефона поверх libphonenumber-js. Достаточно @dsnewline/ui: метаданные, формат и проверка идут вместе с пакетом.",
    },
    install: "npm install @dsnewline/ui",
    importCode: `import { PhoneInput } from "@dsnewline/ui";

export function Example() {
  return (
    <PhoneInput
      defaultCountry="RU"
      locale="ru"
      label="Телефон"
      onValueChange={(value) => console.log(value.e164, value.isValid)}
    />
  );
}`,
    props: [
      { name: "layout", type: '"default" | "compact" | "minimal" | "separated"', default: '"default"', description: { en: "How the country and number are arranged", ru: "Как расположены страна и номер" } },
      { name: "variant", type: '"default" | "outline" | "filled" | "ghost" | "floating"', default: '"default"', description: { en: "Visual style. floating uses label", ru: "Стиль. floating использует label" } },
      { name: "size", type: '"xs" | "sm" | "md" | "lg"', default: '"md"', description: { en: "Control height", ru: "Высота" } },
      { name: "format", type: '"international" | "national"', default: '"international"', description: { en: "Number format. Wins over international", ru: "Формат номера. Важнее international" } },
      { name: "international", type: "boolean", default: "true", description: { en: "Legacy alias: false selects national", ru: "Совместимость: false — национальный формат" } },
      { name: "placeholderMode", type: '"example" | "custom" | "none"', description: { en: "example from metadata, custom, or empty. Defaults to custom when placeholder is set", ru: "Пример из метаданных, свой текст или пусто" } },
      { name: "placeholderFormat", type: '"international" | "national"', description: { en: "Which example to show. Calling code is omitted if it is already visible", ru: "Какой пример показать. Код не дублируется, если он уже виден" } },
      { name: "placeholder", type: "string", description: { en: "Used when placeholderMode is custom", ru: "Текст при placeholderMode=custom" } },
      { name: "showFlag", type: "boolean", default: "true", description: { en: "Local SVG flag via CountrySelect", ru: "Локальный SVG-флаг через CountrySelect" } },
      { name: "showCountryName", type: "boolean", description: { en: "Country name. On for default and separated", ru: "Название страны. Включено для default и separated" } },
      { name: "showDialCode", type: "boolean", description: { en: "Calling code. Off for minimal. Hidden from the field when shown here", ru: "Телефонный код. Выключен у minimal. Не повторяется в поле" } },
      { name: "defaultCountry", type: "string", default: '"US"', description: { en: "Initial ISO country", ru: "Начальная страна ISO" } },
      { name: "country", type: "string", description: { en: "Controlled ISO country", ru: "Управляемая страна ISO" } },
      { name: "fixedCountry", type: "boolean | string", description: { en: "Lock the selector. A string locks that country", ru: "Запретить смену. Строка фиксирует страну" } },
      { name: "autoDetectCountry", type: "boolean", default: "false", description: { en: "Detect while typing. Shared codes such as +7 and +1 do not force a country", ru: "Определять при вводе. Общие коды вроде +7 и +1 страну не навязывают" } },
      { name: "allowedCountries", type: "string[]", description: { en: "ISO allow-list", ru: "Разрешённые ISO" } },
      { name: "excludedCountries", type: "string[]", description: { en: "ISO block-list. excludeCountries is an alias", ru: "Скрытые ISO. excludeCountries — то же самое" } },
      { name: "priorityCountries", type: "string[]", description: { en: "Pinned at the top of CountrySelect", ru: "Закреплены сверху CountrySelect" } },
      { name: "value / defaultValue", type: "string", description: { en: "Field text or E.164. Formatted for display", ru: "Текст поля или E.164. Показывается отформатированным" } },
      { name: "showExtension", type: "boolean", default: "false", description: { en: "Extension field. Returned separately from E.164", ru: "Поле добавочного. В ответе отдельно от E.164" } },
      { name: "extension / defaultExtension", type: "string", description: { en: "Extension digits", ru: "Цифры добавочного" } },
      { name: "clearable", type: "boolean", default: "false", description: { en: "Clear button. Country stays", ru: "Кнопка очистки. Страна остаётся" } },
      { name: "searchable", type: "boolean", default: "true", description: { en: "Search inside CountrySelect", ru: "Поиск в CountrySelect" } },
      { name: "showValidation", type: "boolean", default: "false", description: { en: "Show format validity. Not proof the number exists", ru: "Показать корректность формата. Не доказательство, что номер существует" } },
      { name: "validationMode", type: '"blur" | "change" | "submit"', default: '"blur"', description: { en: "When a finished number may show an error. Incomplete numbers stay quiet while typing", ru: "Когда показывать ошибку. Незавершённый номер молчит во время ввода" } },
      { name: "label", type: "string", description: { en: "Field label. Floats when variant is floating", ru: "Подпись. Плавает при variant=floating" } },
      { name: "helperText", type: "string", description: { en: "Hint under the field", ru: "Подсказка под полем" } },
      { name: "error", type: "boolean", description: { en: "Force the error style", ru: "Принудительная ошибка" } },
      { name: "success", type: "boolean", description: { en: "Force the success style", ru: "Принудительный успех" } },
      { name: "disabled / readOnly / required", type: "boolean", default: "false", description: { en: "Field state", ru: "Состояние поля" } },
      { name: "locale", type: "string", default: '"en"', description: { en: "Country names and messages", ru: "Названия стран и сообщения" } },
      { name: "onValueChange", type: "(value: PhoneInputValue) => void", description: { en: "display, e164, country, dialCode, extension, national, international, isValid, isPossible, status", ru: "display, e164, country, dialCode, extension, national, international, isValid, isPossible, status" } },
      { name: "onCountryChange", type: "(country) => void", description: { en: "CountrySelect value. Same callback as before", ru: "Значение CountrySelect. Прежний колбэк" } },
      { name: "onValidationChange", type: "(state) => void", description: { en: "isValid, isPossible, e164, country, extension, status", ru: "isValid, isPossible, e164, country, extension, status" } },
    ],
  },
  table: {
    name: "Table",
    description: {
      en: "Semantic HTML table primitives with density, variants and sticky header.",
      ru: "Семантические HTML-примитивы таблицы: плотность, варианты и sticky header.",
    },
    install: "npx dsn-ui@latest add table",
    importCode: `import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@dsnewline/ui";

export function Example() {
  return (
    <Table hoverable>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Role</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Ada</TableCell>
          <TableCell>Engineer</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}`,
    props: [
      { name: "variant", type: "default | bordered | borderless | striped | minimal | elevated", default: '"default"', description: { en: "Look", ru: "Внешний вид" } },
      { name: "density", type: "compact | comfortable | spacious", default: '"comfortable"', description: { en: "Row density", ru: "Плотность строк" } },
      { name: "size", type: "xs | sm | md | lg | xl", default: '"md"', description: { en: "Font size", ru: "Размер шрифта" } },
      { name: "hoverable / stickyHeader", type: "boolean", description: { en: "Row hover / sticky head", ru: "Hover строк / sticky шапка" } },
    ],
  },
  "data-table": {
    name: "Data Table",
    description: {
      en: "Ready table with search, sorting, pagination and column visibility.",
      ru: "Готовая таблица с поиском, сортировкой, пагинацией и скрытием столбцов.",
    },
    install: "npx dsn-ui@latest add data-table",
    importCode: `import { DataTable, type ColumnDef } from "@dsnewline/ui";

type User = { id: string; name: string; email: string };

const columns: ColumnDef<User>[] = [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "email", header: "Email" },
];

export function Example({ data }: { data: User[] }) {
  return <DataTable data={data} columns={columns} selectable hideableColumns />;
}`,
    props: [
      { name: "searchable", type: "boolean", default: "true", description: { en: "Global search", ru: "Глобальный поиск" } },
      { name: "selectable", type: "boolean", default: "false", description: { en: "Row checkboxes", ru: "Чекбоксы строк" } },
      { name: "hideableColumns", type: "boolean", default: "true", description: { en: "Column manager", ru: "Менеджер столбцов" } },
      { name: "pageSize", type: "number", default: "10", description: { en: "Rows per page", ru: "Строк на странице" } },
    ],
  },
  "data-grid": {
    name: "Data Grid",
    description: {
      en: "High-performance grid: virtualization, resize, reorder, hide columns, selection.",
      ru: "Высокопроизводительный грид: виртуализация, resize, reorder, скрытие столбцов, selection.",
    },
    install: "npx dsn-ui@latest add data-grid",
    importCode: `import { DataGrid, AvatarCell, StatusCell } from "@dsnewline/ui";

export function Example({ data, columns }) {
  return (
    <DataGrid
      data={data}
      columns={columns}
      virtualized
      selectable
      hideableColumns
      reorderableColumns
      height={480}
    />
  );
}`,
    props: [
      { name: "virtualized", type: "boolean", default: "true", description: { en: "Row virtualization", ru: "Виртуализация строк" } },
      { name: "hideableColumns", type: "boolean", default: "true", description: { en: "Show/hide columns", ru: "Показ/скрытие столбцов" } },
      { name: "reorderableColumns", type: "boolean", default: "true", description: { en: "Drag column order", ru: "Порядок столбцов drag" } },
      { name: "selectable", type: "boolean", default: "true", description: { en: "Row selection", ru: "Выбор строк" } },
      { name: "height / overscan", type: "number", description: { en: "Viewport + virtual overscan", ru: "Viewport и overscan" } },
    ],
  },
  common: {
    name: "Common",
    description: {
      en: "Shared form primitives: labels, fields, pickers, and toggles.",
      ru: "Общие примитивы форм: лейблы, поля, пикеры и тогглы.",
    },
    install: "npm install @dsnewline/ui",
    importCode: `import {
  Label, Textarea, RadioGroup, Slider, InputOTP,
  Form, Combobox, MultiSelect, Calendar, DatePicker,
  TimePicker, Toggle, ToggleGroup,
} from "@dsnewline/ui";`,
    props: [],
  },
  label: {
    name: "Label",
    description: {
      en: "Field label with sizes, status, indicators, and Field composition.",
      ru: "Подпись поля: размеры, статусы, индикаторы и композиция Field.",
    },
    install: "npx dsn-ui@latest add label",
    importCode: `import { Label, Input, Field, FieldLabel, FieldControl } from "@dsnewline/ui";

export function Example() {
  return (
    <Field required>
      <FieldLabel>Email</FieldLabel>
      <FieldControl>
        <Input type="email" />
      </FieldControl>
    </Field>
  );
}`,
    props: [
      { name: "htmlFor", type: "string", description: { en: "Control id", ru: "id контрола" } },
      { name: "size", type: "xs | sm | md | lg | xl | 2xl", default: '"md"', description: { en: "Type size", ru: "Размер текста" } },
      { name: "weight", type: "normal | medium | semibold | bold", default: '"medium"', description: { en: "Font weight", ru: "Насыщенность" } },
      { name: "variant", type: "default | muted | subtle | strong | uppercase", default: '"default"', description: { en: "Visual tone", ru: "Визуальный тон" } },
      { name: "status", type: "default | success | warning | error | info", default: '"default"', description: { en: "Status color", ru: "Цвет статуса" } },
      { name: "required / optional", type: "boolean", description: { en: "Required / optional indicators", ru: "Индикаторы обязательности" } },
      { name: "locale", type: '"en" | "ru"', description: { en: "Indicator localization", ru: "Локализация индикаторов" } },
      { name: "icon / endIcon / tooltip / badge / action / counter", type: "ReactNode", description: { en: "Composition slots (interactive outside <label>)", ru: "Слоты (интерактив вне <label>)" } },
      { name: "orientation", type: "vertical | horizontal | inline", default: '"vertical"', description: { en: "Layout", ru: "Раскладка" } },
      { name: "truncate / maxLines / visuallyHidden", type: "boolean / number", description: { en: "Overflow and SR-only", ru: "Обрезка и SR-only" } },
    ],
  },
  textarea: {
    name: "Textarea",
    description: {
      en: "Universal multiline field: variants, autosize, counters, Markdown/Code/Composer compositions.",
      ru: "Универсальное многострочное поле: варианты, autosize, счётчики, Markdown/Code/Composer.",
    },
    install: "npx dsn-ui@latest add textarea",
    importCode: `import {
  Textarea,
  AutoResizeTextarea,
  MarkdownTextarea,
  MessageComposer,
  PromptTextarea,
} from "@dsnewline/ui";

export function Example() {
  return (
    <Textarea
      label="Bio"
      autoResize
      showCharacterCount
      maxLength={240}
      placeholder="Tell us…"
    />
  );
}`,
    props: [
      { name: "size", type: "xs | sm | md | lg | xl | 2xl", default: '"md"', description: { en: "Typography / padding / min-height", ru: "Типографика / отступы / min-height" } },
      { name: "variant", type: "default | outline | filled | ghost | underline | minimal | floating", default: '"default"', description: { en: "Surface style", ru: "Оформление" } },
      { name: "status", type: "default | success | warning | error | info", default: '"default"', description: { en: "Visual status", ru: "Визуальный статус" } },
      { name: "label / floating", type: "ReactNode / boolean", description: { en: "Label and floating mode", ru: "Лейбл и floating" } },
      { name: "description / helperText / error / errorMessage / warning / success", type: "ReactNode", description: { en: "Field copy and messages", ru: "Описание и сообщения" } },
      { name: "autoResize / minRows / maxRows / animateResize", type: "boolean / number", description: { en: "Autosize (forces resize=none)", ru: "Авто-высота (resize=none)" } },
      { name: "resize / showResizeHandle", type: "none | vertical | horizontal | both / boolean", default: '"vertical"', description: { en: "Manual resize; disabled while autoResize", ru: "Ручной ресайз; выкл при autoResize" } },
      { name: "maxLength / maxWords / maxLines / limitMode / countMode", type: "number / hard|soft / utf16|codepoints|grapheme", description: { en: "Limits and Unicode counting", ru: "Лимиты и Unicode-подсчёт" } },
      { name: "showCharacterCount / showWordCount / showLineCount / counterFormatter", type: "boolean / fn", description: { en: "Counters", ru: "Счётчики" } },
      { name: "clearable / loading / required / optional / expandable", type: "boolean", description: { en: "Common field affordances", ru: "Обычные affordances поля" } },
      { name: "startContent / endContent / prefix / suffix / header / footer / toolbar / actions", type: "ReactNode", description: { en: "Slots", ru: "Слоты" } },
      { name: "onValueChange / onSubmit / onClear / onResize / onLimitReached", type: "fn", description: { en: "Callbacks", ru: "Колбэки" } },
      { name: "value / defaultValue / onChange / className / style / ref", type: "native", description: { en: "Controlled / uncontrolled + HTML attrs", ru: "Controlled / uncontrolled + HTML-атрибуты" } },
    ],
  },
  "radio-group": {
    name: "Radio Group",
    description: { en: "Single-choice radio set.", ru: "Группа одиночного выбора." },
    install: "npx dsn-ui@latest add radio-group",
    importCode: `import { Label, RadioGroup, RadioGroupItem } from "@dsnewline/ui";

export function Example() {
  return (
    <RadioGroup defaultValue="a">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="a" id="a" />
        <Label htmlFor="a">A</Label>
      </div>
    </RadioGroup>
  );
}`,
    props: [
      { name: "RadioGroupItem.size", type: "sm | md | lg", default: '"md"', description: { en: "Item size", ru: "Размер" } },
    ],
  },
  slider: {
    name: "Slider",
    description: {
      en: "Single, range, or multi-thumb slider with sizes, steps, and vertical orientation.",
      ru: "Один бегунок, диапазон или несколько — размеры, шаг и вертикаль.",
    },
    install: "npx dsn-ui@latest add slider",
    importCode: `import { Slider } from "@dsnewline/ui";

export function Example() {
  return <Slider defaultValue={[40]} max={100} step={1} />;
}`,
    props: [
      { name: "size", type: "sm | md | lg", default: '"md"', description: { en: "Thumb/track size", ru: "Размер бегунка и трека" } },
      { name: "value / defaultValue", type: "number[]", description: { en: "1+ thumbs (range when length ≥ 2)", ru: "1+ бегунков (range при length ≥ 2)" } },
      { name: "min / max / step", type: "number", default: "0 / 100 / 1", description: { en: "Bounds and increment", ru: "Границы и шаг" } },
      { name: "minStepsBetweenThumbs", type: "number", description: { en: "Gap between thumbs in steps", ru: "Мин. зазор между бегунками в шагах" } },
      { name: "orientation", type: "horizontal | vertical", default: '"horizontal"', description: { en: "Axis", ru: "Ось" } },
      { name: "inverted / disabled", type: "boolean", description: { en: "Invert fill / disable", ru: "Инверсия / disabled" } },
      { name: "onValueChange / onValueCommit", type: "(value: number[]) => void", description: { en: "Live and commit callbacks", ru: "Живой и commit-колбэки" } },
    ],
  },
  "input-otp": {
    name: "Input OTP",
    description: {
      en: "Accessible one-time-code field: variants, layouts, mask, countdown/resend — one native input + visual slots.",
      ru: "Доступное OTP-поле: варианты, раскладки, mask, countdown/resend — одно нативное поле и визуальные слоты.",
    },
    install: "npx dsn-ui@latest add input-otp",
    importCode: `import { InputOTP, InputOTPCountdown, InputOTPResend } from "@dsnewline/ui";

export function Example() {
  return (
    <>
      <InputOTP length={6} groups={[3, 3]} pattern="numeric" label="Code" onComplete={console.log} />
      <InputOTPCountdown seconds={60} />
      <InputOTPResend cooldown={60} onResend={async () => {}} />
    </>
  );
}`,
    props: [
      { name: "length / maxLength", type: "number", default: "6", description: { en: "Slot count (aliases)", ru: "Число слотов (алиасы)" } },
      { name: "value / defaultValue / onChange / onComplete", type: "string / fn", description: { en: "Controlled API; onComplete when filled", ru: "Controlled API; onComplete при заполнении" } },
      { name: "size", type: "xs | sm | md | lg | xl", default: '"md"', description: { en: "Slot size", ru: "Размер слота" } },
      { name: "variant", type: "default | outline | filled | underline | ghost", default: '"default"', description: { en: "Surface", ru: "Оформление" } },
      { name: "status / invalid / errorMessage", type: "default|success|warning|error|info / boolean / node", description: { en: "Validation visuals", ru: "Визуал валидации" } },
      { name: "layout", type: "segmented | grouped | connected | separated", default: '"segmented"', description: { en: "Slot arrangement", ru: "Раскладка слотов" } },
      { name: "pattern", type: "numeric | alphabetic | alphanumeric | string | RegExp", description: { en: "Allowed characters", ru: "Допустимые символы" } },
      { name: "groups / separator", type: "number[] / ReactNode", description: { en: "Grouped slots with separator", ru: "Группы слотов с разделителем" } },
      { name: "mask / maskChar", type: "boolean / string", default: 'false / "•"', description: { en: "Password-style masking", ru: "Маскирование как пароль" } },
      { name: "autoFocus / autoSubmit / selectOnFocus / allowPaste / pasteTransformer", type: "boolean / fn", description: { en: "Focus, paste, form submit helpers", ru: "Фокус, вставка, submit формы" } },
      { name: "clearOnError / clearOnComplete / loading / disabled / readOnly / required", type: "boolean", description: { en: "State helpers", ru: "Состояния" } },
      { name: "label / description / helperText", type: "ReactNode", description: { en: "Field copy", ru: "Подписи поля" } },
      { name: "gap / spacing / radius / slotClassName / renderSlot", type: "number|string / fn", description: { en: "Visual tuning", ru: "Визуальная настройка" } },
      { name: "inputMode / autoComplete", type: "string", default: 'numeric* / "one-time-code"', description: { en: "Mobile keyboard + SMS autofill", ru: "Моб. клавиатура + SMS autofill" } },
    ],
  },
  form: {
    name: "Form",
    description: { en: "Composable fields with optional async validation and error summaries.", ru: "Композиция полей с асинхронной валидацией и сводкой ошибок." },
    install: "npx dsn-ui@latest add form",
    importCode: `import { Form, FormField, FormItem, FormLabel, FormControl, Input } from "@dsnewline/ui";`,
    props: [
      { name: "FormField.error", type: "string", description: { en: "Field error text", ru: "Текст ошибки" } },
      { name: "Form.errors", type: "FormErrors", description: { en: "External errors keyed by field name", ru: "Внешние ошибки по именам полей" } },
      { name: "Form.validate", type: "(data: FormData) => FormErrors | Promise<FormErrors>", description: { en: "Runs when the form is submitted", ru: "Проверяет значения при отправке" } },
      { name: "Form.onValidSubmit", type: "(data: FormData) => void | Promise<void>", description: { en: "Receives form data after successful validation", ru: "Получает данные после успешной проверки" } },
      { name: "Form.onSubmissionError", type: "(error: unknown) => void", description: { en: "Handles exceptions from validation or submission", ru: "Обрабатывает исключения при проверке и отправке" } },
      { name: "Form.focusFirstError", type: "boolean", default: "true", description: { en: "Focuses the first invalid named control", ru: "Переводит фокус на первое поле с ошибкой" } },
    ],
  },
  combobox: {
    name: "Combobox",
    description: { en: "Searchable single select.", ru: "Поиск + одиночный выбор." },
    install: "npx dsn-ui@latest add combobox",
    importCode: `import { Combobox } from "@dsnewline/ui";

export function Example() {
  return <Combobox options={[{ value: "a", label: "Ada" }]} />;
}`,
    props: [
      { name: "options", type: "ComboboxOption[]", description: { en: "Items", ru: "Элементы" } },
      { name: "value / onValueChange", type: "string", description: { en: "Controlled value", ru: "Controlled значение" } },
    ],
  },
  "multi-select": {
    name: "MultiSelect",
    description: { en: "Searchable multi select with chips.", ru: "Мультивыбор с поиском и чипами." },
    install: "npx dsn-ui@latest add multi-select",
    importCode: `import { MultiSelect } from "@dsnewline/ui";

export function Example() {
  return <MultiSelect options={[{ value: "a", label: "Ada" }]} />;
}`,
    props: [
      { name: "multiple", type: "boolean", default: "true", description: { en: "Multi mode", ru: "Мультирежим" } },
      { name: "searchable / clearable", type: "boolean", default: "true", description: { en: "Search & clear", ru: "Поиск и очистка" } },
    ],
  },
  calendar: {
    name: "Calendar",
    description: { en: "Day picker calendar surface.", ru: "Календарь выбора даты." },
    install: "npx dsn-ui@latest add calendar",
    importCode: `import { Calendar } from "@dsnewline/ui";

export function Example() {
  return <Calendar mode="single" />;
}`,
    props: [
      { name: "mode", type: "single | multiple | range", description: { en: "Selection mode", ru: "Режим выбора" } },
    ],
  },
  "date-picker": {
    name: "Date Picker",
    description: { en: "Single dates and date ranges in a popover or inline calendar.", ru: "Выбор даты и диапазона в popover или календаре на странице." },
    install: "npx dsn-ui@latest add date-picker",
    importCode: `import { DatePicker } from "@dsnewline/ui";

export function Example() {
  return <DatePicker />;
}`,
    props: [
      { name: "trigger", type: "input | button", default: '"input"', description: { en: "Trigger look", ru: "Внешний вид триггера" } },
      { name: "presentation", type: "popover | inline", default: '"popover"', description: { en: "Display the calendar in a popover or directly in the layout.", ru: "Показывать календарь в popover или прямо на странице." } },
      { name: "formatString", type: "string", default: '"PPP"', description: { en: "date-fns format", ru: "Формат date-fns" } },
      { name: "value / onChange", type: "Date | null / (date?: Date) => void", description: { en: "Controlled date. Pass null for a controlled empty value.", ru: "Управляемая дата. Передайте null для пустого значения." } },
      { name: "editable", type: "boolean", default: "false", description: { en: "Allow typed dates to be applied on blur or Enter.", ru: "Применять дату из поля при потере фокуса или нажатии Enter." } },
      { name: "readOnly", type: "boolean", default: "false", description: { en: "Prevent typing and calendar selection.", ru: "Запретить ввод и выбор даты." } },
      { name: "minDate / maxDate", type: "Date", description: { en: "Inclusive date limits for input and calendar selection.", ru: "Допустимые границы даты для ввода и выбора в календаре." } },
      { name: "calendarProps", type: "Pick<CalendarProps, …>", description: { en: "Pass calendar options. Locale and time zone also apply to manual input.", ru: "Передать настройки календаря. Локаль и часовой пояс также применяются к ручному вводу." } },
      { name: "DateRangePicker.value / onChange", type: "DatePickerRange | null / (range?: DatePickerRange) => void", description: { en: "A range with from and to dates. Intermediate selection can have an undefined to date.", ru: "Диапазон из дат from и to. До завершения выбора поле to может быть undefined." } },
      { name: "DateRangePicker.calendarProps.min / max", type: "number", description: { en: "Minimum and maximum nights between range endpoints.", ru: "Минимальное и максимальное число ночей между границами диапазона." } },
      { name: "DateRangePicker.closeOnSelect", type: "boolean", default: "true", description: { en: "Close the popover when both ends of the range are selected.", ru: "Закрыть popover после выбора обеих границ диапазона." } },
      { name: "MultiDatePicker.value / onChange", type: "Date[] / (dates: Date[]) => void", description: { en: "Selected independent dates.", ru: "Выбранные отдельные даты." } },
      { name: "MultiDatePicker.dimBackground", type: "boolean", default: "false", description: { en: "Dim the background while the calendar is open.", ru: "Затемнить фон при открытом календаре." } },
      { name: "MultiDatePicker.editable", type: "boolean", default: "true", description: { en: "Enter successive dates inside the calendar.", ru: "Вводить даты по одной прямо внутри календаря." } },
    ],
  },
  "time-picker": {
    name: "Time Picker",
    description: { en: "Hours and minutes selects.", ru: "Выбор часов и минут." },
    install: "npx dsn-ui@latest add time-picker",
    importCode: `import { TimePicker } from "@dsnewline/ui";

export function Example() {
  return <TimePicker defaultValue="09:30" minuteStep={5} />;
}`,
    props: [
      { name: "minuteStep", type: "number", default: "1", description: { en: "Minute step", ru: "Шаг минут" } },
      { name: "hourStep / secondStep", type: "number", default: "1", description: { en: "Steps for the hour and second columns.", ru: "Шаг для столбцов часов и секунд." } },
      { name: "showSeconds", type: "boolean", default: "false", description: { en: "Show seconds and return HH:mm:ss values.", ru: "Показывать секунды и возвращать значения HH:mm:ss." } },
      { name: "use24Hour", type: "boolean", default: "true", description: { en: "Display 24-hour time or separate AM and PM controls. Values use HH:mm in both modes.", ru: "Показывает 24-часовое время или отдельный выбор AM/PM. Значения сохраняются в формате HH:mm в обоих режимах." } },
      { name: "hoursLabel / minutesLabel / secondsLabel / periodLabel", type: "string", description: { en: "Accessible labels for the time controls.", ru: "Доступные названия для элементов выбора времени." } },
    ],
  },
  toggle: {
    name: "Toggle",
    description: { en: "Pressed/unpressed toggle button.", ru: "Кнопка-переключатель." },
    install: "npx dsn-ui@latest add toggle",
    importCode: `import { Toggle } from "@dsnewline/ui";

export function Example() {
  return <Toggle aria-label="Bold">B</Toggle>;
}`,
    props: [
      { name: "variant", type: "default | outline", default: '"default"', description: { en: "Look", ru: "Вид" } },
      { name: "size", type: "sm | md | lg", default: '"md"', description: { en: "Size", ru: "Размер" } },
      { name: "loading / fullWidth", type: "boolean", description: { en: "Show the pending state or fill available width.", ru: "Показать состояние загрузки или занять доступную ширину." } },
      { name: "startContent / endContent", type: "ReactNode", description: { en: "Content before or after the label.", ru: "Содержимое до или после подписи." } },
    ],
  },
  "toggle-group": {
    name: "Toggle Group",
    description: { en: "Grouped toggles (single or multiple).", ru: "Группа тогглов (single/multiple)." },
    install: "npx dsn-ui@latest add toggle-group",
    importCode: `import { ToggleGroup, ToggleGroupItem } from "@dsnewline/ui";

export function Example() {
  return (
    <ToggleGroup type="multiple">
      <ToggleGroupItem value="a">A</ToggleGroupItem>
      <ToggleGroupItem value="b">B</ToggleGroupItem>
    </ToggleGroup>
  );
}`,
    props: [
      { name: "type", type: "single | multiple", description: { en: "Selection model", ru: "Модель выбора" } },
      { name: "variant / size", type: "outline | default / sm|md|lg", description: { en: "Shared look", ru: "Общий вид" } },
      { name: "allowEmpty", type: "boolean", default: "true", description: { en: "Permit clearing the last selection.", ru: "Разрешить снять последний выбранный элемент." } },
      { name: "minSelected / maxSelected", type: "number", description: { en: "Bound the number of selected items in multiple mode.", ru: "Ограничить число выбранных элементов в режиме multiple." } },
    ],
  },
};
