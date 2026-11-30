import type { ComponentDocExtras } from "./doc-helpers";
import { d } from "./doc-helpers";

const a11yFocus = d("Keyboard focus via --ring", "Фокус клавиатуры через --ring");
const a11yDisabled = d("disabled lowers opacity and blocks pointer", "disabled снижает opacity и блокирует клик");
const a11yRadix = d("Radix handles focus trap / escape", "Radix: focus trap и Escape");

export const componentDocExtras: Record<string, ComponentDocExtras> = {
  button: {
    sections: [
      { id: "playground", title: d("Playground", "Песочница") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "variants",
        title: d("Variants", "Режимы отображения"),
        description: d("Controlled by variant.", "Режим задаётся через variant."),
        items: [
          { code: "default", text: d("Primary action", "Основное действие") },
          { code: "secondary", text: d("Secondary next to primary", "Вторичное рядом с primary") },
          { code: "outline", text: d("Bordered, lighter", "Обводка, лёгкий акцент") },
          { code: "ghost", text: d("No fill", "Без фона") },
          { code: "destructive", text: d("Critical action", "Критическое действие") },
          { code: "link", text: d("Looks like a link", "Как ссылка") },
        ],
      },
      {
        id: "sizes",
        title: d("Sizes", "Размеры"),
        description: d(
          "Use size. Icon-only: icon / icon-sm / icon-lg.",
          "Через size. Только иконка: icon / icon-sm / icon-lg.",
        ),
      },
      {
        id: "icons",
        title: d("Icons before / after", "Иконки before / after"),
        description: d(
          "before / after for icons. No children → icon-only (needs aria-label).",
          "before / after — обычно иконки. Без children — только иконка (нужен aria-label).",
        ),
      },
      {
        id: "states",
        title: d("States", "Состояния"),
        description: d(
          "loading swaps icon for spinner and disables. disabled only blocks.",
          "loading — спиннер вместо иконки и блок. disabled только блокирует.",
        ),
      },
      {
        id: "motion",
        title: d("Motion", "Анимация"),
        description: d(
          "Built-in Motion hover lift and tap scale. Off when disabled/loading/link.",
          "Встроенный Motion: подъём на hover и scale на tap. Выкл. для disabled/loading/link.",
        ),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    motion: [
      d("hover → translateY(-1px)", "hover → translateY(-1px)"),
      d("tap → scale(0.97)", "tap → scale(0.97)"),
      d("transition: dsnTransition.fast", "transition: dsnTransition.fast"),
      d("loading spinner uses animate-spin", "спиннер loading — animate-spin"),
    ],
    a11y: [
      a11yFocus,
      d("loading → aria-busy + disabled", "loading → aria-busy + disabled"),
      d("Icon-only needs aria-label", "Только иконка — нужен aria-label"),
    ],
  },
  badge: {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "variants",
        title: d("Variants", "Режимы"),
        description: d("Status colors via variant.", "Цвет статуса через variant."),
      },
      {
        id: "sizes",
        title: d("Sizes", "Размеры"),
        description: d("size: sm | md | lg.", "size: sm | md | lg."),
      },
      {
        id: "appearance",
        title: d("Appearance", "Плотность"),
        description: d(
          "appearance: solid | soft — filled vs tinted.",
          "appearance: solid | soft — заливка или лёгкий tint.",
        ),
      },
      {
        id: "loading",
        title: d("Loading", "Загрузка"),
        description: d(
          "loading shows a spinner (status / sync badges).",
          "loading — спиннер (статус / sync).",
        ),
      },
      {
        id: "icons",
        title: d("Icons & dot", "Иконки и точка"),
        description: d(
          "before / after icons, or dot for live status.",
          "before / after — иконки; dot — живой статус.",
        ),
      },
      {
        id: "removable",
        title: d("Removable", "С удалением"),
        description: d(
          "onRemove renders a close control.",
          "onRemove — крестик для удаления тега.",
        ),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [
      d("Decorative by default — pair with text context", "Декоративный — рядом должен быть текст"),
      d("Remove button needs removeLabel / aria-label", "Кнопка удаления — removeLabel / aria-label"),
      d("loading → consider aria-busy on parent", "loading → aria-busy на родителе"),
    ],
  },
  select: {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "anatomy",
        title: d("Anatomy", "Состав"),
        description: d(
          "Select + Trigger + Value + Content + Item.",
          "Select + Trigger + Value + Content + Item.",
        ),
      },
      {
        id: "filled",
        title: d("Filled", "С фоном"),
        description: d(
          "filled — muted surface on the trigger.",
          "filled — фон на триггере.",
        ),
      },
      {
        id: "clearable",
        title: d("Clear", "Сброс"),
        description: d(
          "clearable + onClear — крестик в триггере.",
          "clearable + onClear — крестик в триггере.",
        ),
      },
      {
        id: "locked",
        title: d("Locked / disabled", "Блокировка"),
        description: d(
          "locked keeps value visible; disabled fades.",
          "locked сохраняет значение; disabled бледнеет.",
        ),
      },
      {
        id: "with-icon",
        title: d("Icon & avatar", "Иконка и аватар"),
        description: d(
          "before on trigger; before on items / MultiSelect avatars.",
          "before на триггере; before у пунктов / аватары в MultiSelect.",
        ),
      },
      {
        id: "multi",
        title: d("MultiSelect", "Мультиселект"),
        description: d(
          "Badges, search, empty state, clear, avatars.",
          "Бейджи, поиск, «ничего не найдено», clear, аватары.",
        ),
      },
      {
        id: "search",
        title: d("Search", "Поиск"),
        description: d(
          "Searchable MultiSelect — emptyText when no matches.",
          "MultiSelect с поиском — emptyText, если пусто.",
        ),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    motion: [d("Content uses pop-in / pop-out", "Контент — pop-in / pop-out")],
    a11y: [
      a11yRadix,
      a11yDisabled,
      d("Keyboard: arrows + Enter / Space", "Клавиатура: стрелки + Enter / Space"),
      d("Clear control has aria-label", "Clear с aria-label"),
      d("MultiSelect empty state announced in list", "Пустой поиск — текст в списке"),
    ],
  },
  tabs: {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "segmented",
        title: d("Segmented", "Segmented"),
        description: d("iOS sliding pill.", "iOS-таблетка."),
      },
      {
        id: "underline",
        title: d("Underline", "Underline"),
        description: d("Animated bottom bar.", "Анимированная нижняя полоска."),
      },
      {
        id: "pill",
        title: d("Pill", "Pill"),
        description: d("Separate rounded tabs.", "Отдельные скруглённые вкладки."),
      },
      {
        id: "outline",
        title: d("Outline", "Outline"),
        description: d("Bordered active state.", "Активная с обводкой."),
      },
      {
        id: "sizes",
        title: d("Sizes", "Размеры"),
        description: d("xs → lg", "xs → lg"),
      },
      {
        id: "vertical",
        title: d("Vertical", "Вертикальные"),
        description: d("Side list + panel.", "Список сбоку + панель."),
      },
      {
        id: "icons",
        title: d("Icon tabs", "Иконки"),
        description: d("Icon-only triggers.", "Только иконки."),
      },
      {
        id: "badges",
        title: d("Badge tabs", "Счётчики"),
        description: d("Counts and notifications.", "Счётчики и уведомления."),
      },
      {
        id: "scrollable",
        title: d("Scrollable", "Прокрутка"),
        description: d("Overflow with hover arrows.", "Скролл и стрелки при hover."),
      },
      {
        id: "closable",
        title: d("Closable", "Закрываемые"),
        description: d("Browser / IDE style close.", "Закрытие как в браузере / IDE."),
      },
      {
        id: "dynamic",
        title: d("Dynamic", "Динамические"),
        description: d("Create, close, drag reorder.", "Создание, закрытие, drag."),
      },
      {
        id: "full-width",
        title: d("Full width", "На всю ширину"),
        description: d("Evenly stretched triggers.", "Равномерное распределение."),
      },
      {
        id: "navigation",
        title: d("Navigation", "Навигация"),
        description: d("asChild + Link / anchor routing.", "asChild + Link / якорные ссылки."),
      },
      {
        id: "animation",
        title: d("Animation", "Анимация"),
        description: d(
          "spring / slide / fade / scale / none — panel follows direction.",
          "spring / slide / fade / scale / none — панель учитывает направление.",
        ),
      },
      {
        id: "states",
        title: d("States", "Состояния"),
        description: d("disabled and loading.", "disabled и loading."),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    motion: [
      d("Segmented pill uses layoutId + spring", "Segmented — layoutId + spring"),
      d("Panel motion respects switch direction", "Панель учитывает направление"),
      d("prefers-reduced-motion disables motion", "prefers-reduced-motion отключает анимацию"),
    ],
    a11y: [
      a11yRadix,
      d("Arrow keys move between triggers", "Стрелки между вкладками"),
      d("Icon-only tabs need aria-label", "Вкладки только с иконкой — aria-label"),
      d("Close controls are separate buttons", "Закрытие — отдельная кнопка"),
    ],
  },
  input: {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      { id: "usage", title: d("Usage", "Использование") },
      {
        id: "basic",
        title: d("Basic", "Базовый"),
        description: d("Simple text field.", "Обычное текстовое поле."),
      },
      {
        id: "icons",
        title: d("Icons", "Иконки"),
        description: d("before / after for leading and trailing icons.", "before / after — иконки слева и справа."),
      },
      {
        id: "floating",
        title: d("Floating label", "Floating label"),
        description: d(
          "label + floating; works with before icon too.",
          "label + floating; можно вместе с before-иконкой.",
        ),
      },
      {
        id: "clearable",
        title: d("Clearable", "С крестиком"),
        description: d(
          "clearable shows X when there is a value.",
          "clearable показывает крестик, когда есть значение.",
        ),
      },
      {
        id: "loading",
        title: d("Loading", "Загрузка"),
        description: d(
          "loading shows a spinner and disables the field.",
          "loading — спиннер и поле заблокировано.",
        ),
      },
      {
        id: "disabled",
        title: d("Disabled", "Disabled"),
        description: d("Use disabled to block editing.", "disabled блокирует ввод."),
      },
      {
        id: "invalid",
        title: d("Invalid", "Ошибка"),
        description: d(
          "aria-invalid — red border only, no helper text.",
          "aria-invalid — только красная обводка, без текста.",
        ),
      },
      {
        id: "file",
        title: d("File", "Файл"),
        description: d(
          "Custom file field: Upload → image thumb / File icon. loading locks it.",
          "Свой file: Upload → превью фото / иконка файла. loading блокирует.",
        ),
      },
      {
        id: "combobox",
        title: d("With select", "С селектом"),
        description: d(
          "Searchable dropdown — Input-like field that opens a select list.",
          "Выпадающий список — поле как Input, открывает select.",
        ),
      },
      {
        id: "avatars",
        title: d("Select with avatars", "Селект с аватарами"),
        description: d(
          "People picker — search inside the dropdown + avatars.",
          "Выбор людей — поиск внутри селекта + аватары.",
        ),
      },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    motion: [
      d("Floating label moves on focus / value", "Floating label двигается на focus / value"),
      d("Clear button appears when value exists", "Крестик появляется при наличии значения"),
      d("Loading spinner uses animate-spin", "Спиннер loading — animate-spin"),
    ],
    a11y: [
      a11yFocus,
      a11yDisabled,
      d("Clear has aria-label", "Clear с aria-label"),
      d("Floating label uses htmlFor", "Floating label связан через htmlFor"),
    ],
  },
  checkbox: {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "sizes",
        title: d("Sizes", "Размеры"),
        description: d("size: sm | md | lg.", "size: sm | md | lg."),
      },
      {
        id: "states",
        title: d("States", "Состояния"),
        description: d(
          "checked, indeterminate, disabled, locked.",
          "checked, indeterminate, disabled, locked.",
        ),
      },
      {
        id: "locked",
        title: d("Locked", "Заблокированный"),
        description: d(
          "locked keeps the value visible but blocks toggle — not the same as disabled.",
          "locked сохраняет значение, но нельзя переключить — не то же самое, что disabled.",
        ),
      },
      {
        id: "with-label",
        title: d("With label", "С подписью"),
        description: d(
          "Pair with Label; optional helper text.",
          "Вместе с Label; можно добавить пояснение.",
        ),
      },
      {
        id: "group",
        title: d("Group", "Группа"),
        description: d(
          "List of options; parent can be indeterminate.",
          "Список опций; родитель может быть indeterminate.",
        ),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [
      a11yFocus,
      a11yRadix,
      a11yDisabled,
      d("Supports indeterminate", "Поддерживает indeterminate"),
      d("locked sets aria-disabled without fading like disabled", "locked: aria-disabled без сильного fade"),
    ],
  },
  switch: {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "sizes",
        title: d("Sizes", "Размеры"),
        description: d("size: sm | md | lg.", "size: sm | md | lg."),
      },
      {
        id: "states",
        title: d("States", "Состояния"),
        description: d(
          "on / off, disabled, locked.",
          "вкл / выкл, disabled, locked.",
        ),
      },
      {
        id: "locked",
        title: d("Locked", "Заблокированный"),
        description: d(
          "locked keeps the value but blocks toggle — striped track, not faded.",
          "locked сохраняет значение, но нельзя переключить — штриховка, не fade.",
        ),
      },
      {
        id: "with-label",
        title: d("With label", "С подписью"),
        description: d(
          "Pair with Label and optional helper text.",
          "Вместе с Label и пояснением.",
        ),
      },
      {
        id: "settings",
        title: d("Settings list", "Список настроек"),
        description: d(
          "Typical settings row layout.",
          "Типичный ряд настроек.",
        ),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [
      a11yFocus,
      a11yRadix,
      a11yDisabled,
      d("locked sets aria-disabled without fading like disabled", "locked: aria-disabled без сильного fade"),
    ],
  },
  dialog: {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "sizes",
        title: d("Sizes", "Размеры"),
        description: d(
          "size: sm | md | lg | xl | full.",
          "size: sm | md | lg | xl | full.",
        ),
      },
      {
        id: "sides",
        title: d("Sides", "Стороны"),
        description: d(
          "side: center | left | right | top | bottom. Side panels have edge inset.",
          "side: center | left | right | top | bottom. У боковых — отступы от края.",
        ),
      },
      {
        id: "overlay",
        title: d("Overlay", "Оверлей"),
        description: d(
          "Right / full right with overlay, or overlay={false}.",
          "Справа / full справа с оверлеем, или overlay={false}.",
        ),
      },
      {
        id: "scroll",
        title: d("Scroll + compact", "Скролл + compact"),
        description: d(
          "scrollable body, compact padding.",
          "Внутренний скролл и меньшие отступы.",
        ),
      },
      {
        id: "window",
        title: d("Window", "Окно"),
        description: d(
          "draggable — drag within viewport. dismissible={false} locks close.",
          "draggable — перетаскивание в пределах экрана. dismissible={false} запрещает закрытие.",
        ),
      },
      {
        id: "stack",
        title: d("Stack", "Стек"),
        description: d(
          "modal={false}: sides stack, or open modal from modal — previous stay open.",
          "modal={false}: стек сторон, или модалка из модалки — предыдущие не закрываются.",
        ),
      },
      {
        id: "native",
        title: d("Native", "Нативный"),
        description: d(
          "variant: alert | confirm | error | loading.",
          "variant: alert | confirm | error | loading.",
        ),
      },
      {
        id: "motion",
        title: d("Motion", "Анимация"),
        description: d(
          "Center: scale. Sides: slide. Overlay: fade.",
          "Центр: scale. Стороны: slide. Оверлей: fade.",
        ),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    motion: [
      d("center: scale", "center: scale"),
      d("left/right/top/bottom: slide", "left/right/top/bottom: slide"),
      d("overlay: fade", "оверлей: fade"),
    ],
    a11y: [a11yRadix, d("Title required for screen readers", "DialogTitle обязателен")],
  },
  "dropdown-menu": {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "motion",
        title: d("Motion", "Анимация"),
        description: d("Menu pop-in / pop-out.", "Меню pop-in / pop-out."),
      },
      {
        id: "default",
        title: d("Default Dropdown", "Default Dropdown"),
        description: d("Standard action menu.", "Стандартное меню действий."),
      },
      {
        id: "icon",
        title: d("Icon Dropdown", "Icon Dropdown"),
        description: d("Items with Lucide icons.", "Пункты с иконками Lucide."),
      },
      {
        id: "checkbox",
        title: d("Checkbox Dropdown", "Checkbox Dropdown"),
        description: d("Multi-select with checkboxes.", "Множественный выбор с чекбоксами."),
      },
      {
        id: "radio",
        title: d("Radio Dropdown", "Radio Dropdown"),
        description: d("Single selection.", "Одиночный выбор."),
      },
      {
        id: "multiselect",
        title: d("MultiSelect Dropdown", "MultiSelect Dropdown"),
        description: d(
          "Multi-select with counter and reset.",
          "Множественный выбор со счётчиком и сбросом.",
        ),
      },
      {
        id: "searchable",
        title: d("Searchable Dropdown", "Searchable Dropdown"),
        description: d("Menu with search.", "Меню с поиском."),
      },
      {
        id: "nested",
        title: d("Nested Dropdown", "Nested Dropdown"),
        description: d("Multi-level nested menus.", "Многоуровневые вложенные меню."),
      },
      {
        id: "context",
        title: d("Context Menu", "Context Menu"),
        description: d(
          "Right-click or long-press menu.",
          "Контекстное меню по правой кнопке или долгому нажатию.",
        ),
      },
      {
        id: "shortcut",
        title: d("Shortcut Dropdown", "Shortcut Dropdown"),
        description: d("Items with keyboard shortcuts.", "Пункты с горячими клавишами."),
      },
      {
        id: "avatar",
        title: d("Avatar Dropdown", "Avatar Dropdown"),
        description: d("Items with user avatars.", "Пункты с аватарами пользователей."),
      },
      {
        id: "account",
        title: d("Account Dropdown", "Account Dropdown"),
        description: d("Profile menu with account info.", "Меню профиля с информацией об аккаунте."),
      },
      {
        id: "description",
        title: d("Description Dropdown", "Description Dropdown"),
        description: d("Title + description items.", "Пункты с заголовком и описанием."),
      },
      {
        id: "switch",
        title: d("Switch Dropdown", "Switch Dropdown"),
        description: d("Settings toggle items.", "Пункты-переключатели настроек."),
      },
      {
        id: "scrollable",
        title: d("Scrollable Dropdown", "Scrollable Dropdown"),
        description: d("Long menu with scroll.", "Длинное меню с прокруткой."),
      },
      {
        id: "grouped",
        title: d("Grouped Dropdown", "Grouped Dropdown"),
        description: d("Groups with labels and separators.", "Группы с заголовками и разделителями."),
      },
      {
        id: "color",
        title: d("Color Dropdown", "Color Dropdown"),
        description: d("Color picker items.", "Выбор цвета."),
      },
      {
        id: "destructive",
        title: d("Destructive Dropdown", "Destructive Dropdown"),
        description: d("Dangerous red actions.", "Опасные действия красного цвета."),
      },
      {
        id: "async",
        title: d("Async Dropdown", "Async Dropdown"),
        description: d("Async loading with search.", "Асинхронная загрузка элементов с поиском."),
      },
      {
        id: "mobile",
        title: d("Mobile Dropdown", "Mobile Dropdown"),
        description: d(
          "BottomSheet adaptation on mobile.",
          "Адаптация в BottomSheet на мобильных устройствах.",
        ),
      },
      {
        id: "action",
        title: d("Action Dropdown", "Action Dropdown"),
        description: d(
          "Footer with Apply and Reset.",
          "Нижняя панель с кнопками «Применить» и «Сбросить».",
        ),
      },
      {
        id: "command",
        title: d("Command Dropdown", "Command Dropdown"),
        description: d("Search and pick commands.", "Поиск и выбор команд."),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    motion: [d("Content: dsn-pop-in/out", "Контент: dsn-pop-in/out")],
    a11y: [
      a11yRadix,
      d(
        "Typeahead / arrow keys / Esc via Radix",
        "Typeahead / стрелки / Esc через Radix",
      ),
      d(
        "Search input stops menu key navigation bubbling",
        "Поиск останавливает всплытие клавиш меню",
      ),
    ],
  },
  image: {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "single",
        title: d("Single", "Одно фото"),
        description: d("One image, outer radius only.", "Одно фото, только внешний радиус."),
      },
      {
        id: "mixed",
        title: d("Mixed rows", "Смешанные ряды"),
        description: d("Landscape + portrait mosaic.", "Альбомные и портретные в одной сетке."),
      },
      {
        id: "overflow",
        title: d("+N overflow", "+N"),
        description: d("Hidden count on the last tile.", "Счётчик скрытых на последней плитке."),
      },
      {
        id: "props",
        title: d("radius / gap / bounds", "radius / gap / границы"),
        description: d("Tune outer radius, gap, max size.", "Внешний radius, gap, maxHeight/Width."),
      },
      {
        id: "states",
        title: d("Skeleton & fallback", "Skeleton и fallback"),
        description: d("Loading shimmer and broken-image state.", "Шиммер загрузки и битое фото."),
      },
      {
        id: "viewer",
        title: d("ImageViewer", "ImageViewer"),
        description: d("Fullscreen swipe + zoom.", "Полный экран: свайп и зум."),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [
      d("Tiles are buttons with alt / aria-label", "Плитки — кнопки с alt / aria-label"),
      d("Viewer is a modal dialog with Esc / arrows", "Viewer — modal с Esc и стрелками"),
      d("Respects prefers-reduced-motion", "Учитывает prefers-reduced-motion"),
    ],
  },
  carousel: {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "default",
        title: d("Default", "Default"),
        description: d("Standard carousel with arrows.", "Стандартная карусель со стрелками."),
      },
      {
        id: "cards",
        title: d("Card", "Карточки"),
        description: d("Several cards in view.", "Несколько карточек одновременно."),
      },
      {
        id: "image",
        title: d("Image", "Изображения"),
        description: d("Photo gallery.", "Галерея фотографий."),
      },
      {
        id: "thumbnails",
        title: d("Thumbnails", "Миниатюры"),
        description: d("Switch via thumbnails.", "Переключение через миниатюры."),
      },
      {
        id: "fullscreen",
        title: d("Fullscreen", "Fullscreen"),
        description: d("Edge-to-edge gallery surface.", "Галерея на всю ширину."),
      },
      {
        id: "autoplay",
        title: d("Autoplay", "Autoplay"),
        description: d("Auto advance with pause on hover.", "Автопереключение с паузой."),
      },
      {
        id: "infinite",
        title: d("Infinite", "Infinite"),
        description: d("Looping scroll.", "Бесконечный цикл."),
      },
      {
        id: "center",
        title: d("Center mode", "Center mode"),
        description: d("Active slide centered.", "Активный слайд по центру."),
      },
      {
        id: "vertical",
        title: d("Vertical", "Вертикальная"),
        description: d("Vertical orientation.", "Вертикальная прокрутка."),
      },
      {
        id: "fade",
        title: d("Fade", "Fade"),
        description: d("Cross-fade slides.", "Смена через прозрачность."),
      },
      {
        id: "coverflow",
        title: d("Coverflow", "Coverflow"),
        description: d("3D-ish neighbor tilt.", "Объёмный поворот соседей."),
      },
      {
        id: "stack",
        title: d("Stack", "Stack"),
        description: d("Stacked cards.", "Карточки стопкой."),
      },
      {
        id: "marquee",
        title: d("Marquee", "Marquee"),
        description: d("Continuous logo strip.", "Непрерывная лента."),
      },
      {
        id: "progress",
        title: d("Progress / Stories", "Progress / Stories"),
        description: d("Timed progress indicators.", "Индикатор времени."),
      },
      {
        id: "hero",
        title: d("Hero", "Hero"),
        description: d("Wide banners with CTA.", "Баннеры с текстом и кнопками."),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [
      d("region + slide roles / keyboard arrows", "region + роли слайдов / стрелки клавиатуры"),
      d("Autoplay pauses on hover/focus and can be stopped", "Autoplay паузится и останавливается"),
      d("prefers-reduced-motion softens transitions", "prefers-reduced-motion смягчает анимации"),
    ],
  },
  tooltip: {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "default",
        title: d("Default", "Default"),
        description: d("Standard text hint.", "Стандартная текстовая подсказка."),
      },
      {
        id: "arrow",
        title: d("Arrow", "Со стрелкой"),
        description: d("Arrow pointing to the trigger.", "Стрелочка к элементу."),
      },
      {
        id: "rich",
        title: d("Rich", "Rich"),
        description: d("Title, description and icon.", "Заголовок, описание и иконка."),
      },
      {
        id: "shortcut",
        title: d("Shortcut", "Шорткат"),
        description: d("IDE-style hotkeys.", "Горячие клавиши как в IDE."),
      },
      {
        id: "multiline",
        title: d("Multiline", "Многострочный"),
        description: d("Wrapped long copy.", "Многострочный текст."),
      },
      {
        id: "status",
        title: d("Status", "Статус"),
        description: d("success / warning / error / info", "success / warning / error / info"),
      },
      {
        id: "follow",
        title: d("Follow cursor", "За курсором"),
        description: d("Tracks the pointer.", "Следует за указателем."),
      },
      {
        id: "truncated",
        title: d("Truncated", "Обрезанный"),
        description: d("Only when text overflows.", "Только если текст обрезан."),
      },
      {
        id: "disabled",
        title: d("Disabled", "Disabled"),
        description: d("Explains why the control is unavailable.", "Почему элемент недоступен."),
      },
      {
        id: "avatar",
        title: d("Avatar", "Аватар"),
        description: d("Photo, name and meta.", "Фото, имя и информация."),
      },
      {
        id: "instant",
        title: d("Instant", "Мгновенный"),
        description: d("No open delay.", "Без задержки появления."),
      },
      {
        id: "variants",
        title: d("Variants & sizes", "Варианты и размеры"),
        description: d("default / inverted / glass / outline · sm–lg", "default / inverted / glass / outline · sm–lg"),
      },
      {
        id: "placement",
        title: d("Placement", "Позиция"),
        description: d("side + align + sideOffset", "side + align + sideOffset"),
      },
      {
        id: "animation",
        title: d("Animation", "Анимация"),
        description: d("fade / scale / slide / spring / none", "fade / scale / slide / spring / none"),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    motion: [
      d("animation prop on TooltipContent", "animation на TooltipContent"),
      d("prefers-reduced-motion disables motion", "prefers-reduced-motion отключает анимацию"),
    ],
    a11y: [
      a11yRadix,
      d("Works on focus and hover", "Работает на focus и hover"),
      d("Wrap disabled controls in a focusable span", "Disabled — оберни в focusable span"),
    ],
  },
  card: {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "anatomy",
        title: d("Anatomy", "Состав"),
        description: d(
          "Card + Media / Overlay / Face / Header / Action / Content / Footer.",
          "Card + Media / Overlay / Face / Header / Action / Content / Footer.",
        ),
      },
      {
        id: "sizes",
        title: d("Sizes", "Размеры"),
        description: d(
          "Card size: sm | md | lg — compact padding.",
          "Размер Card: sm | md | lg — компактные отступы.",
        ),
      },
      {
        id: "variants",
        title: d("Variants", "Варианты"),
        description: d(
          "variant: default | outline | soft | ghost.",
          "variant: default | outline | soft | ghost.",
        ),
      },
      {
        id: "scroll",
        title: d("CardScroll", "CardScroll"),
        description: d(
          "size s/m/l sets width grid; arrows fade over content on hover.",
          "size s/m/l задаёт сетку; стрелки плавно появляются поверх контента.",
        ),
      },
      {
        id: "overlay",
        title: d("Overlay", "Оверлей"),
        description: d(
          "effect=\"overlay\" — text over photo on hover.",
          "effect=\"overlay\" — текст поверх фото при наведении.",
        ),
      },
      {
        id: "flip",
        title: d("Flip", "Переворот"),
        description: d(
          "effect=\"flip\" — photo flips to description.",
          "effect=\"flip\" — фото переворачивается к описанию.",
        ),
      },
      {
        id: "media",
        title: d("Media", "Медиа"),
        description: d(
          "CardMedia — full-bleed image / video strip.",
          "CardMedia — картинка / видео на всю ширину.",
        ),
      },
      {
        id: "actions",
        title: d("Actions", "Действия"),
        description: d(
          "CardAction in header + CardFooter buttons.",
          "CardAction в шапке + кнопки в CardFooter.",
        ),
      },
      {
        id: "stats",
        title: d("Stats", "Метрики"),
        description: d("Compact metric tiles.", "Компактные карточки метрик."),
      },
      {
        id: "horizontal",
        title: d("Horizontal", "Горизонтальная"),
        description: d(
          "Side media + copy layout.",
          "Медиа сбоку + текст.",
        ),
      },
      {
        id: "hoverable",
        title: d("Hoverable", "С ховером"),
        description: d(
          "hoverable lifts the card on pointer.",
          "hoverable — лёгкий подъём при наведении.",
        ),
      },
      {
        id: "form",
        title: d("Form card", "Карточка формы"),
        description: d(
          "Settings / login style surface.",
          "Поверхность для настроек / логина.",
        ),
      },
      {
        id: "list",
        title: d("List & people", "Список и люди"),
        description: d(
          "Rows with avatars, badges, meta.",
          "Ряды с аватарами, badge и мета.",
        ),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [
      d("Semantic headings in CardTitle", "Семантика заголовков в CardTitle"),
      d(
        "CardScroll uses <ul> by default; change via listAs",
        "CardScroll по умолчанию <ul>; меняется через listAs",
      ),
      d(
        "hoverable / flip / overlay — keyboard via focus-within",
        "hoverable / flip / overlay — клавиатура через focus-within",
      ),
    ],
  },
  avatar: {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "sizes",
        title: d("Sizes", "Размеры"),
        description: d("xs → 3xl", "xs → 3xl"),
      },
      {
        id: "shapes",
        title: d("Shapes", "Формы"),
        description: d("circle, rounded, square", "circle, rounded, square"),
      },
      {
        id: "image",
        title: d("Image & fallback", "Фото и fallback"),
        description: d(
          "AvatarImage + initials when the photo is missing.",
          "AvatarImage + инициалы, если фото нет.",
        ),
      },
      {
        id: "placeholder",
        title: d("Placeholder", "Плейсхолдер"),
        description: d("Default user icon.", "Стандартная иконка пользователя."),
      },
      {
        id: "color",
        title: d("Color from name", "Цвет по имени"),
        description: d(
          "Soft palette hashed from the user name.",
          "Мягкая палитра из хеша имени.",
        ),
      },
      {
        id: "status",
        title: d("Status", "Статус"),
        description: d("online / offline / away / busy", "online / offline / away / busy"),
      },
      {
        id: "badge",
        title: d("Badge", "Значок"),
        description: d("Verified mark or custom icon.", "Верификация или своя иконка."),
      },
      {
        id: "group",
        title: d("Group", "Группа"),
        description: d("Overlapping stack with +N.", "Пересекающийся стек с +N."),
      },
      {
        id: "upload",
        title: d("Upload", "Загрузка"),
        description: d(
          "Hover overlay to change or remove the photo.",
          "Оверлей при наведении — сменить или удалить фото.",
        ),
      },
      {
        id: "with-text",
        title: d("With text", "С текстом"),
        description: d("Name + description row.", "Имя + описание в ряд."),
      },
      {
        id: "skeleton",
        title: d("Skeleton", "Скелетон"),
        description: d("Loading placeholder.", "Плейсхолдер загрузки."),
      },
      {
        id: "ring",
        title: d("Ring", "Кольцо"),
        description: d("Story-style solid or gradient ring.", "Кольцо как у историй."),
      },
      {
        id: "interactive",
        title: d("Interactive", "Интерактивный"),
        description: d("Hover / press scale.", "Масштаб при hover / press."),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [
      d("AvatarImage needs a meaningful alt (or empty if decorative)", "У AvatarImage — осмысленный alt (или пустой, если декоративный)"),
      d("AvatarStatus exposes role=status + aria-label", "AvatarStatus: role=status и aria-label"),
      d("AvatarUpload overlay is a focusable button with labels", "Оверлей AvatarUpload — фокусируемая кнопка с подписью"),
      d("Respects prefers-reduced-motion", "Учитывает prefers-reduced-motion"),
    ],
  },
  separator: {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "default",
        title: d("Default", "Default"),
        description: d("A standard full-width hairline.", "Обычная линия на всю ширину."),
      },
      {
        id: "vertical",
        title: d("Vertical", "Vertical"),
        description: d(
          "Solid vertical rule. Other line styles accept orientation=\"vertical\".",
          "Сплошная вертикальная линия. Остальные стили линии принимают orientation=\"vertical\".",
        ),
      },
      {
        id: "dashed",
        title: d("Dashed", "Dashed"),
        description: d("Repeating dashes.", "Пунктир."),
      },
      {
        id: "dotted",
        title: d("Dotted", "Dotted"),
        description: d("Repeating dots.", "Точки."),
      },
      {
        id: "double",
        title: d("Double", "Double"),
        description: d("Two parallel hairlines.", "Две параллельные линии."),
      },
      {
        id: "gradient",
        title: d("Gradient", "Gradient"),
        description: d(
          "The stroke shifts from the border color to the foreground.",
          "Линия переходит от цвета границы к цвету текста.",
        ),
      },
      {
        id: "fade",
        title: d("Fade", "Fade"),
        description: d("The line dissolves at both ends.", "Линия растворяется по краям."),
      },
      {
        id: "text",
        title: d("Text", "Text"),
        description: d("A centered label between two rules.", "Подпись по центру между линиями."),
      },
      {
        id: "icon",
        title: d("Icon", "Icon"),
        description: d("A centered icon between two rules.", "Иконка по центру между линиями."),
      },
      {
        id: "badge",
        title: d("Badge", "Badge"),
        description: d("A counter or status chip.", "Счётчик или значок."),
      },
      {
        id: "section",
        title: d("Section", "Section"),
        description: d(
          "A section title with a trailing rule.",
          "Заголовок секции и линия справа.",
        ),
      },
      {
        id: "date",
        title: d("Date", "Date"),
        description: d(
          "A chat date chip, like Telegram.",
          "Плашка даты в чате, как в Telegram.",
        ),
      },
      {
        id: "unread",
        title: d("Unread", "Unread"),
        description: d(
          "Divider for unread messages, with an optional count.",
          "Разделитель непрочитанных сообщений, со счётчиком.",
        ),
      },
      {
        id: "inset",
        title: d("Inset", "Inset"),
        description: d(
          "The line is inset from the edges, like an iOS list.",
          "Линия с отступами от краёв, как в списке iOS.",
        ),
      },
      {
        id: "glow",
        title: d("Glow", "Glow"),
        description: d("A soft luminous hairline.", "Линия с мягким свечением."),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [
      d(
        "Line variants are decorative by default (role=none)",
        "Линейные варианты по умолчанию декоративные (role=none)",
      ),
      d(
        "Text, badge, section, date, and unread expose role=separator. A string label is the accessible name",
        "Text, badge, section, date и unread получают role=separator. Строковый label — доступное имя",
      ),
      d(
        "Icon is decorative unless label is a string",
        "Icon декоративный, пока label не строка",
      ),
      d(
        "orientation=vertical sets aria-orientation when the separator is not decorative",
        "orientation=vertical задаёт aria-orientation, если разделитель не декоративный",
      ),
    ],
  },
  skeleton: {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "primitives",
        title: d("Primitives", "Примитивы"),
        description: d(
          "Avatar, icon, badge, button, input, image and text.",
          "Аватар, иконка, бейдж, кнопка, инпут, изображение и текст.",
        ),
      },
      {
        id: "text",
        title: d("Text & heading", "Текст и заголовок"),
        description: d("SkeletonText / SkeletonHeading.", "SkeletonText / SkeletonHeading."),
      },
      {
        id: "animations",
        title: d("Animations", "Анимации"),
        description: d(
          "pulse, shimmer, wave, fade, breathing, none.",
          "pulse, shimmer, wave, fade, breathing, none.",
        ),
      },
      {
        id: "group",
        title: d("SkeletonGroup", "SkeletonGroup"),
        description: d(
          "Synced placeholders via CSS stagger.",
          "Синхронизированные плейсхолдеры через CSS stagger.",
        ),
      },
      {
        id: "card",
        title: d("SkeletonCard", "SkeletonCard"),
        description: d("Content card template.", "Шаблон карточки контента."),
      },
      {
        id: "profile",
        title: d("SkeletonProfile", "SkeletonProfile"),
        description: d("User profile layout.", "Профиль пользователя."),
      },
      {
        id: "table",
        title: d("SkeletonTable", "SkeletonTable"),
        description: d("Configurable rows and columns.", "Настраиваемые строки и столбцы."),
      },
      {
        id: "list",
        title: d("SkeletonList", "SkeletonList"),
        description: d("List of items.", "Список элементов."),
      },
      {
        id: "chat",
        title: d("SkeletonChat", "SkeletonChat"),
        description: d("Conversation list like Telegram.", "Список переписок, как в Telegram."),
      },
      {
        id: "message",
        title: d("SkeletonMessage", "SkeletonMessage"),
        description: d("Incoming and outgoing bubbles.", "Входящие и исходящие сообщения."),
      },
      {
        id: "post",
        title: d("SkeletonPost", "SkeletonPost"),
        description: d("Social post.", "Публикация социальной сети."),
      },
      {
        id: "article",
        title: d("SkeletonArticle", "SkeletonArticle"),
        description: d("Long-form article.", "Статья."),
      },
      {
        id: "product",
        title: d("SkeletonProduct", "SkeletonProduct"),
        description: d("Product card.", "Карточка товара."),
      },
      {
        id: "gallery",
        title: d("SkeletonGallery", "SkeletonGallery"),
        description: d("Image gallery grid.", "Галерея изображений."),
      },
      {
        id: "carousel",
        title: d("SkeletonCarousel", "SkeletonCarousel"),
        description: d("Card carousel strip.", "Карусель карточек."),
      },
      {
        id: "form",
        title: d("SkeletonForm", "SkeletonForm"),
        description: d("Form fields.", "Форма с полями."),
      },
      {
        id: "settings",
        title: d("SkeletonSettings", "SkeletonSettings"),
        description: d("Settings page rows.", "Страница настроек."),
      },
      {
        id: "sidebar",
        title: d("SkeletonSidebar", "SkeletonSidebar"),
        description: d("Side navigation.", "Боковое меню."),
      },
      {
        id: "navbar",
        title: d("SkeletonNavbar", "SkeletonNavbar"),
        description: d("Top navigation.", "Верхняя навигация."),
      },
      {
        id: "dashboard",
        title: d("SkeletonDashboard", "SkeletonDashboard"),
        description: d("Analytics cabinet.", "Аналитический кабинет."),
      },
      {
        id: "chart",
        title: d("SkeletonChart", "SkeletonChart"),
        description: d("Bar, line or pie chart.", "Столбчатый, линейный или круговой график."),
      },
      {
        id: "calendar",
        title: d("SkeletonCalendar", "SkeletonCalendar"),
        description: d("Month grid.", "Календарь."),
      },
      {
        id: "file",
        title: d("SkeletonFile", "SkeletonFile"),
        description: d("File card.", "Карточка файла."),
      },
      {
        id: "notification",
        title: d("SkeletonNotification", "SkeletonNotification"),
        description: d("Notification list.", "Список уведомлений."),
      },
      {
        id: "page",
        title: d("SkeletonPage", "SkeletonPage"),
        description: d("Full loading page.", "Полноценная загрузочная страница."),
      },
      {
        id: "loading",
        title: d("loading / children", "loading / children"),
        description: d(
          "Swap to real content when ready.",
          "Показ реального контента после загрузки.",
        ),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [
      d("Decorative placeholders use aria-hidden", "Плейсхолдеры с aria-hidden"),
      d("Respects prefers-reduced-motion", "Учитывает prefers-reduced-motion"),
      d(
        "Pair with live region / status text when announcing load state",
        "Для статуса загрузки добавляйте live region рядом",
      ),
    ],
  },
  toast: {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "types",
        title: d("Types", "Типы"),
        description: d(
          "Default / success / error / warning / info / loading.",
          "Default / success / error / warning / info / loading.",
        ),
      },
      {
        id: "promise",
        title: d("Promise Toast", "Promise Toast"),
        description: d("Auto loading → success / error.", "Авто loading → success / error."),
      },
      {
        id: "progress",
        title: d("Progress Toast", "Progress Toast"),
        description: d("Operation progress bar.", "Прогресс операции."),
      },
      {
        id: "actions",
        title: d("Action / Undo / Confirm", "Action / Undo / Confirm"),
        description: d("Interactive toasts.", "Интерактивные уведомления."),
      },
      {
        id: "rich",
        title: d("Rich / Avatar / Message", "Rich / Avatar / Message"),
        description: d("Title, description, avatar, message.", "Заголовок, описание, аватар, сообщение."),
      },
      {
        id: "media",
        title: d("Image / File / Upload / Download", "Image / File / Upload / Download"),
        description: d("Media and transfer toasts.", "Медиа и передача файлов."),
      },
      {
        id: "system",
        title: d("Network / Update / System / Countdown / Grouped", "Network / Update / System / Countdown / Grouped"),
        description: d("System-level notifications.", "Системные уведомления."),
      },
      {
        id: "layouts",
        title: d("Banner / Center / HUD / Floating / Island", "Banner / Center / HUD / Floating / Island"),
        description: d("Layout presets including iOS-style.", "Пресеты раскладки, включая iOS."),
      },
      {
        id: "positions",
        title: d("Positions", "Позиции"),
        description: d("Nine positions incl. center layer.", "Девять позиций, включая center layer."),
      },
      {
        id: "sizes",
        title: d("Sizes", "Размеры"),
        description: d("xs → full", "xs → full"),
      },
      {
        id: "variants",
        title: d("Variants", "Варианты"),
        description: d("default, solid, glass, ios…", "default, solid, glass, ios…"),
      },
      {
        id: "animations",
        title: d("Animations", "Анимации"),
        description: d("fade, slide, spring, bounce…", "fade, slide, spring, bounce…"),
      },
      {
        id: "persistent",
        title: d("Persistent / Silent / Custom", "Persistent / Silent / Custom"),
        description: d("Stay open, quiet, or custom node.", "Без авто-закрытия, тихие, кастом."),
      },
      {
        id: "blocking",
        title: d("Blocking Loading", "Blocking Loading"),
        description: d(
          "Full-UI lock overlay with progress.",
          "Блокирующий оверлей с прогрессом.",
        ),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [
      d("Live region via Sonner + custom layer", "Live region через Sonner и custom layer"),
      d("Blocking overlay restores focus on close", "Blocking восстанавливает фокус"),
      d("Regular toasts never trap focus", "Обычные toast не перехватывают фокус"),
    ],
  },
  flag: {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [d("Pass title for accessible name", "Передавайте title для имени")],
  },
  "country-select": {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [a11yRadix, d("Searchable listbox pattern", "Паттерн searchable listbox")],
  },
  "phone-input": {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "playground", title: d("Playground", "Песочница") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "default",
        title: d("Default", "Default"),
        description: d(
          "Flag, country name, calling code and the number. The placeholder comes from libphonenumber-js examples.",
          "Флаг, страна, телефонный код и номер. Placeholder берётся из примеров libphonenumber-js.",
        ),
      },
      {
        id: "compact",
        title: d("Compact", "Compact"),
        description: d("Flag, calling code and the number.", "Флаг, код и номер."),
      },
      {
        id: "minimal",
        title: d("Minimal", "Minimal"),
        description: d(
          "Flag inside the field, without a second border.",
          "Флаг внутри поля, без второй рамки.",
        ),
      },
      {
        id: "separated",
        title: d("Separated", "Separated"),
        description: d(
          "CountrySelect and the number field are separate controls.",
          "CountrySelect и поле номера — отдельные контролы.",
        ),
      },
      {
        id: "floating",
        title: d("Floating label", "Плавающий заголовок"),
        description: d("variant=\"floating\" with a label.", "variant=\"floating\" и label."),
      },
      {
        id: "international",
        title: d("International", "Международный"),
        description: d(
          "The field shows + and the calling code.",
          "В поле видны + и телефонный код.",
        ),
      },
      {
        id: "national",
        title: d("National", "Национальный"),
        description: d(
          "Local format of the selected country.",
          "Локальный формат выбранной страны.",
        ),
      },
      {
        id: "fixed",
        title: d("Fixed country", "Фиксированная страна"),
        description: d("fixedCountry locks the selector.", "fixedCountry блокирует выбор страны."),
      },
      {
        id: "auto",
        title: d("Auto country", "Автоопределение"),
        description: d(
          "The country changes only when the international number matches exactly one country. +7 and +1 stay put until then.",
          "Страна меняется, только если международный номер однозначно относится к одной стране. +7 и +1 не переключают страну, пока номер неоднозначен.",
        ),
      },
      {
        id: "validated",
        title: d("Validated", "Проверка формата"),
        description: d(
          "Errors wait until the number is complete, or until blur/submit. A valid format does not mean the number exists.",
          "Ошибка не появляется на незавершённом номере. Корректный формат не значит, что номер существует.",
        ),
      },
      {
        id: "extension",
        title: d("Extension", "Добавочный"),
        description: d("A separate extension field. E.164 stays without it.", "Отдельное поле добавочного. E.164 его не включает."),
      },
      {
        id: "clearable",
        title: d("Clearable", "Очистка"),
        description: d("Clears the number and keeps the country.", "Очищает номер и оставляет страну."),
      },
      {
        id: "placeholders",
        title: d("Dynamic placeholder", "Динамический placeholder"),
        description: d(
          "Switching the country updates the example, calling code and formatting rules.",
          "Смена страны обновляет пример, код и правила форматирования.",
        ),
      },
      {
        id: "sizes",
        title: d("Sizes", "Размеры"),
        description: d("xs, sm, md, lg.", "xs, sm, md, lg."),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [
      a11yFocus,
      d("type=tel and inputMode=tel open a phone keypad", "type=tel и inputMode=tel открывают телефонную клавиатуру"),
      d("autoComplete=tel / tel-national / tel-extension", "autoComplete=tel / tel-national / tel-extension"),
      d("Country button is a listbox trigger; the number field is labelled", "Кнопка страны — listbox, поле номера подписано"),
      d("aria-invalid is set only when validation is allowed to show", "aria-invalid ставится только когда ошибку уже можно показать"),
    ],
  },
  table: {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "variants",
        title: d("Variants", "Варианты"),
        description: d("bordered / striped / compact / hoverable", "bordered / striped / compact / hoverable"),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [
      d("Native table / thead / tbody semantics", "Семантика table / thead / tbody"),
      d("Respects prefers-reduced-motion", "Учитывает prefers-reduced-motion"),
    ],
  },
  "data-table": {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "search",
        title: d("Search & filter", "Поиск и фильтр"),
        description: d("Global search over visible columns.", "Глобальный поиск по столбцам."),
      },
      {
        id: "columns",
        title: d("Hide columns", "Скрытие столбцов"),
        description: d("Column manager toggles visibility.", "Менеджер столбцов включает/скрывает."),
      },
      {
        id: "selection",
        title: d("Selection", "Выбор"),
        description: d("Multi-select rows with checkboxes.", "Множественный выбор строк."),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [
      d("Checkbox labels for row selection", "Подписи чекбоксов выбора строк"),
      d("Sort controls are buttons in headers", "Сортировка — кнопки в заголовках"),
    ],
  },
  "data-grid": {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "virtualized",
        title: d("Virtualized", "Виртуализация"),
        description: d("TanStack Virtual row windowing.", "Оконная виртуализация строк."),
      },
      {
        id: "columns",
        title: d("Columns", "Столбцы"),
        description: d("Resize, reorder, hide, pin-ready meta.", "Resize, reorder, hide, pin meta."),
      },
      {
        id: "cells",
        title: d("Cell renderers", "Рендереры ячеек"),
        description: d("Avatar, status, currency, progress…", "Avatar, status, currency, progress…"),
      },
      {
        id: "selection",
        title: d("Selection", "Выбор"),
        description: d("Persistent row selection API.", "API выбора строк."),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [
      d("Keyboard sortable headers + resize handles", "Клавиатура: сортировка и resize"),
      d("Virtual rows keep stable row ids", "Виртуальные строки со стабильными id"),
    ],
  },
  common: {
    sections: [
      { id: "preview", title: d("All common", "Все общие") },
      { id: "install", title: d("Installation", "Установка") },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [d("Each control keeps native/Radix semantics", "У каждого контрола своя семантика")],
  },
  "input-otp": {
    sections: [
      { id: "playground", title: d("Playground", "Песочница") },
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "variants",
        title: d("Variants", "Варианты"),
        description: d("default, outline, filled, underline, ghost.", "default, outline, filled, underline, ghost."),
      },
      {
        id: "lengths",
        title: d("Lengths", "Длина"),
        description: d("4 / 6 / 8 or any length via length/maxLength.", "4 / 6 / 8 или любая длина через length/maxLength."),
      },
      {
        id: "patterns",
        title: d("Patterns", "Паттерны"),
        description: d("numeric, alphabetic, alphanumeric, or custom RegExp/string.", "numeric, alphabetic, alphanumeric или свой RegExp/string."),
      },
      {
        id: "layouts",
        title: d("Layouts", "Раскладки"),
        description: d("segmented, grouped, connected, separated.", "segmented, grouped, connected, separated."),
      },
      {
        id: "sizes",
        title: d("Sizes", "Размеры"),
        description: d("xs → xl.", "xs → xl."),
      },
      {
        id: "states",
        title: d("States", "Состояния"),
        description: d("error, success, warning, loading, disabled, readonly, masked.", "error, success, warning, loading, disabled, readonly, masked."),
      },
      {
        id: "composition",
        title: d("Composition", "Композиция"),
        description: d(
          "InputOTPGroup / InputOTPSlot / InputOTPSeparator still work.",
          "InputOTPGroup / InputOTPSlot / InputOTPSeparator по-прежнему работают.",
        ),
      },
      {
        id: "resend",
        title: d("Countdown & resend", "Таймер и повтор"),
        description: d(
          "UI-only helpers — no SMS sending inside the component.",
          "Только UI — отправка SMS не встроена в компонент.",
        ),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [
      d("Single native input with visual slots (not N separate inputs)", "Одно нативное поле и визуальные слоты (не N отдельных input)"),
      d('autoComplete="one-time-code" for SMS autofill', 'autoComplete="one-time-code" для SMS autofill'),
      d("Arrow / Backspace / Delete / paste of full codes", "Стрелки / Backspace / Delete / вставка полного кода"),
      d("aria-invalid + describedby for description/errors", "aria-invalid и describedby для описания/ошибок"),
      a11yFocus,
      a11yDisabled,
    ],
  },
  slider: {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "sizes",
        title: d("Sizes", "Размеры"),
        description: d("sm, md, lg — track and thumb scale together.", "sm, md, lg — трек и бегунок масштабируются вместе."),
      },
      {
        id: "range",
        title: d("Single & range", "Один и диапазон"),
        description: d(
          "Pass one or more values. Use minStepsBetweenThumbs for multi-thumb gaps.",
          "Передайте одно или несколько значений. minStepsBetweenThumbs — зазор между бегунками.",
        ),
      },
      {
        id: "steps",
        title: d("Steps & bounds", "Шаг и границы"),
        description: d("min, max, step — including fractional steps.", "min, max, step — в том числе дробный шаг."),
      },
      {
        id: "orientation",
        title: d("Orientation", "Ориентация"),
        description: d("Horizontal by default; vertical needs an explicit height.", "По умолчанию горизонтальный; вертикальному нужна высота."),
      },
      {
        id: "states",
        title: d("States", "Состояния"),
        description: d("disabled and inverted.", "disabled и inverted."),
      },
      {
        id: "examples",
        title: d("Examples", "Примеры"),
        description: d(
          "Volume, price range, tempo, opacity, vertical — same Slider API.",
          "Громкость, цена, темп, opacity, вертикаль — тот же API Slider.",
        ),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [
      d("Radix Slider: keyboard arrows, Home/End, PageUp/PageDown", "Radix Slider: стрелки, Home/End, PageUp/PageDown"),
      d("Set aria-label (or Label) when no visible name", "Задайте aria-label (или Label), если нет видимого имени"),
      a11yFocus,
      a11yDisabled,
    ],
  },
  textarea: {
    sections: [
      { id: "playground", title: d("Playground", "Песочница") },
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "sizes",
        title: d("Sizes", "Размеры"),
        description: d("xs → 2xl via design tokens.", "xs → 2xl через дизайн-токены."),
      },
      {
        id: "variants",
        title: d("Variants", "Варианты"),
        description: d(
          "default, outline, filled, ghost, underline, minimal, floating.",
          "default, outline, filled, ghost, underline, minimal, floating.",
        ),
      },
      { id: "floating", title: d("Floating label", "Floating label") },
      {
        id: "autosize",
        title: d("Auto resize", "Авто-высота"),
        description: d(
          "autoResize + minRows/maxRows; scrolls after max height. Incompatible with manual resize.",
          "autoResize + minRows/maxRows; после max — скролл. Несовместимо с ручным resize.",
        ),
      },
      {
        id: "counters",
        title: d("Counters & limits", "Счётчики и лимиты"),
        description: d(
          "hard/soft limits, grapheme-aware counting, near/over styles.",
          "hard/soft лимиты, grapheme-подсчёт, near/over стили.",
        ),
      },
      {
        id: "states",
        title: d("States", "Состояния"),
        description: d("error, warning, success, disabled, readonly, loading.", "error, warning, success, disabled, readonly, loading."),
      },
      {
        id: "compositions",
        title: d("Compositions", "Композиции"),
        description: d(
          "Expandable, Markdown, Code, MessageComposer, PromptTextarea — optional layers on Textarea.",
          "Expandable, Markdown, Code, MessageComposer, PromptTextarea — опциональные слои над Textarea.",
        ),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [
      d("Native <textarea> with Label htmlFor ↔ id", "Нативный <textarea> и Label htmlFor ↔ id"),
      d("aria-describedby for description, messages, counters", "aria-describedby для описания, сообщений и счётчиков"),
      d("aria-invalid on error / soft over-limit", "aria-invalid при ошибке / soft over-limit"),
      d("IME composition does not hard-limit mid-composition", "IME composition не режется hard-лимитом"),
      d("MessageComposer ignores Enter submit during composition", "MessageComposer не шлёт Enter во время composition"),
      a11yFocus,
    ],
  },
  form: {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      { id: "booking", title: d("Meeting booking", "Бронирование встречи") },
      { id: "validation", title: d("Submit validation", "Валидация при отправке") },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
    ],
    a11y: [
      d(
        "Associate labels and validation errors with the corresponding controls.",
        "Связывайте подписи и сообщения об ошибках с соответствующими полями.",
      ),
    ],
  },
  "date-picker": {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      { id: "button", title: d("Button trigger", "Кнопка-триггер") },
      { id: "editable", title: d("Manual entry", "Ручной ввод") },
      { id: "inline", title: d("Inline calendar", "Календарь на странице") },
      {
        id: "multiple",
        title: d("Multiple dates", "Несколько дат"),
        description: d("Click dates or type them one by one in the open calendar. Keep adding dates until you select Done.", "Выбирайте даты в календаре или вводите их по одной. Подтвердите выбор кнопкой «Готово»."),
      },
      {
        id: "range",
        title: d("Date range", "Диапазон дат"),
        description: d(
          "Select two dates up to seven nights apart. With a controlled value, store both the partial and completed ranges from onChange.",
          "Выберите две даты с интервалом до семи ночей. При управляемом значении сохраняйте из onChange как начальную дату, так и завершённый диапазон.",
        ),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [d("Popover dialog semantics", "Семантика popover")],
  },
  "time-picker": {
    sections: [
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      { id: "twelve-hour", title: d("12-hour format", "12-часовой формат") },
      { id: "seconds", title: d("Seconds", "Секунды") },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [
      d(
        "Each time segment has its own accessible label and supports Select keyboard navigation.",
        "У каждого сегмента есть доступное название и поддержка клавиатурной навигации Select.",
      ),
    ],
  },
  label: {
    sections: [
      { id: "playground", title: d("Playground", "Песочница") },
      { id: "preview", title: d("Preview", "Превью") },
      { id: "install", title: d("Installation", "Установка") },
      {
        id: "sizes",
        title: d("Sizes", "Размеры"),
        description: d("size: xs → 2xl (token-mapped).", "size: xs → 2xl (через токены)."),
      },
      {
        id: "weights",
        title: d("Weight", "Насыщенность"),
        description: d("normal, medium, semibold, bold.", "normal, medium, semibold, bold."),
      },
      {
        id: "variants",
        title: d("Variants", "Варианты"),
        description: d("default, muted, subtle, strong, uppercase.", "default, muted, subtle, strong, uppercase."),
      },
      {
        id: "status",
        title: d("Status", "Статус"),
        description: d("success, warning, error, info.", "success, warning, error, info."),
      },
      {
        id: "required",
        title: d("Required / Optional", "Обязательное / необязательное"),
        description: d(
          "required, optional, locale (en/ru), indicatorPosition.",
          "required, optional, locale (en/ru), indicatorPosition.",
        ),
      },
      {
        id: "composition",
        title: d("Composition", "Композиция"),
        description: d(
          "icon, tooltip, badge, action, counter, description — interactive bits stay outside <label>.",
          "icon, tooltip, badge, action, counter, description — интерактив вне <label>.",
        ),
      },
      {
        id: "layout",
        title: d("Layout", "Раскладка"),
        description: d("orientation, align, justify, truncate.", "orientation, align, justify, truncate."),
      },
      {
        id: "with-controls",
        title: d("With controls", "С контролами"),
        description: d("Input, Checkbox, Switch, Radio Group.", "Input, Checkbox, Switch, Radio Group."),
      },
      {
        id: "field",
        title: d("Field system", "Система Field"),
        description: d(
          "Field, FieldLabel, FieldControl, descriptions and messages with automatic ARIA wiring.",
          "Field, FieldLabel, FieldControl, описания и сообщения с авто-ARIA.",
        ),
      },
      {
        id: "floating",
        title: d("Floating", "Floating"),
        description: d(
          "Field floating labels via focus / value / autofill — not fragile DOM hacks.",
          "Floating через focus / value / autofill — без хрупких DOM-хаков.",
        ),
      },
      {
        id: "disabled",
        title: d("Disabled", "Disabled"),
        description: d("disabled label and peer-disabled pairing.", "disabled и peer-disabled."),
      },
      { id: "usage", title: d("Usage", "Использование") },
      { id: "api", title: d("API", "API") },
      { id: "a11y", title: d("Accessibility", "Доступность") },
    ],
    a11y: [
      d("Native / Radix label with htmlFor ↔ id", "Нативный / Radix label: htmlFor ↔ id"),
      d("Field wires aria-describedby, aria-invalid, aria-required", "Field связывает aria-describedby, aria-invalid, aria-required"),
      d("Required asterisk is visual only — set required on the control / Field", "Звёздочка визуальна — required на контроле / Field"),
      d("Tooltip / action stay outside <label>", "Tooltip / action вне <label>"),
      d("visuallyHidden for SR-only names", "visuallyHidden для SR-only"),
      a11yFocus,
    ],
  },
};

export function getComponentToc(name: string, locale: "en" | "ru" | string) {
  const extras = componentDocExtras[name];
  const ru = locale === "ru";
  if (!extras) {
    return [
      { id: "preview", title: ru ? "Превью" : "Preview" },
      { id: "install", title: ru ? "Установка" : "Installation" },
      { id: "usage", title: ru ? "Использование" : "Usage" },
      { id: "api", title: "API" },
      { id: "a11y", title: ru ? "Доступность" : "Accessibility" },
    ];
  }
  return extras.sections.map((s) => ({
    id: s.id,
    title: locale === "ru" ? (s.title.ru ?? s.title.en) : s.title.en,
  }));
}
