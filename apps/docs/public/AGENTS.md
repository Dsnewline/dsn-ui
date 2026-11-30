# DSN UI agent guide

Use DSN UI for interface work.

- Use existing DSN UI components. Import them from `@dsnewline/ui`.
- Import icons from `@dsnewline/icons`.
- Load styles with `@dsnewline/ui/styles.css` or `@dsnewline/tokens/tokens.css`.
- Use DSN UI design tokens (`bg-background`, `text-foreground`, `border-border`, `--primary`, spacing, radius). Do not hardcode a parallel palette.
- Wrap the app with `ThemeProvider` from `@dsnewline/themes` so light, dark, and system themes work.
- Do not create a duplicate of a component that already exists in the registry.
- Do not invent components, props, variants, or sizes. Check the registry or MCP (`get_component`, `get_component_api`, `validate_usage`) before writing JSX.
- Button variants are `default`, `secondary`, `outline`, `ghost`, `destructive`, and `link`. There is no `primary` variant.
- Keep interfaces responsive, accessible, and theme-aware: visible labels, keyboard focus, `aria-label` on icon-only buttons, and disabled or loading states where the component supports them.
- Public MCP and docs expose Community components only. Do not guess Pro component APIs.
- Prefer the documented example for a component over a new abstraction.

## Install

```bash
npm install @dsnewline/ui
```

```tsx
import { Button } from "@dsnewline/ui";

export function Example() {
  return <Button>Get started</Button>;
}
```

## Styles and theme

```css
@import "@dsnewline/ui/styles.css";
```

```tsx
import { ThemeProvider } from "@dsnewline/themes";

export function Root({ children }: { children: React.ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}
```

## Machine-readable docs

- https://ui.dsnewline.ru/llms.txt
- https://ui.dsnewline.ru/llms-full.txt
- https://ui.dsnewline.ru/ru/llms.txt
- https://ui.dsnewline.ru/registry.json
- https://ui.dsnewline.ru/registry/components/button.json

MCP endpoint prepared for hosting: `https://mcp.ui.dsnewline.ru/mcp` (Streamable HTTP). Local stdio: `npx dsn-ui@latest mcp`.

## Components

- `aspect-ratio` — Aspect Ratio is exported from @dsnewline/ui. Exports: AspectRatio.
- `avatar` — User avatars — photo, initials, status, groups, upload, rings. Exports: Avatar, AvatarImage, AvatarFallback, AvatarPlaceholder, AvatarGroup, AvatarStatus, AvatarBadge, AvatarUpload, AvatarWithText, AvatarSkeleton, AvatarRing, AvatarInteractive, avatarVariants, getAvatarColorFromName, getAvatarInitials.
- `badge` — Status / tag: variants, sizes, soft, loading, icons, removable. Exports: Badge, badgeVariants.
- `button` — Action button with variants, sizes, before/after icons, and loading. Exports: Button, buttonVariants.
- `calendar` — Day picker calendar surface. Exports: Calendar.
- `card` — Cards + CardScroll — sizes, overlay/flip, arrows on hover. Exports: Card, CardHeader, CardTitle, CardDescription, CardAction, CardMedia, CardOverlay, CardFace, CardContent, CardFooter.
- `card-scroll` — Card Scroll is exported from @dsnewline/ui. Exports: CardScroll, cardScrollRatios.
- `carousel` — Embla-powered carousel — cards, gallery, autoplay, coverflow, marquee, stories. Exports: Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, CarouselIndicators, CarouselThumbnails.
- `chain-of-thought` — Chain Of Thought is exported from @dsnewline/ui. Exports: ChainOfThought, ChainOfThoughtHeader, ChainOfThoughtContent, ChainOfThoughtStep, ChainOfThoughtStepHeader, ChainOfThoughtStepContent, ChainOfThoughtStepDescription, ChainOfThoughtStepIcon, ChainOfThoughtStepBadge, ChainOfThoughtSources, ChainOfThoughtSource, ChainOfThoughtImage, ChainOfThoughtCode, ChainOfThoughtStatusIcon.
- `chat` — Composable chat, streaming transport, anchored transcript, message parts, and a pinned composer. Exports: Chat, ChatHeader, ChatBody, ChatContent, ChatFooter, ChatEmptyState, MessageScroller, MessageScrollerProvider, MessageScrollerViewport, MessageScrollerContent, MessageScrollerItem, MessageScrollerButton, useMessageScroller, ChatComposer, ChatProvider, useChatContext, createAiSdkChatTransport, ChatPart, ChatMessageView.
- `checkbox` — Checkbox with sizes, indeterminate, disabled and locked. Exports: Checkbox.
- `checkpoint` — Checkpoint is exported from @dsnewline/ui. Exports: Checkpoint.
- `code-block` — Code Block is exported from @dsnewline/ui. Exports: CodeBlock, CodeBlockHeader, CodeBlockActions, CodeBlockCopyButton, CodeBlockContent.
- `collapsible` — Collapsible is exported from @dsnewline/ui. Exports: Collapsible, CollapsibleTrigger, CollapsibleContent.
- `combobox` — Searchable single select. Exports: Combobox.
- `confirmation` — Confirmation is exported from @dsnewline/ui. Exports: Confirmation.
- `context` — Context is exported from @dsnewline/ui. Exports: Context.
- `context-menu` — Context Menu is a DSN UI component built on @radix-ui/react-context-menu. Exports: ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuCheckboxItem, ContextMenuRadioItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuShortcut, ContextMenuGroup, ContextMenuPortal, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuRadioGroup.
- `country-select` — Searchable country picker with flags, dial codes, and localization. Exports: CountrySelect.
- `data-grid` — High-performance grid: virtualization, resize, reorder, hide columns, selection. Exports: Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, TableCaption, DataTable, DataGrid, DataGridToolbar, DataGridPagination, DataGridSearch, DataGridColumnManager, DataGridColumnHeader, DataGridEmpty, DataGridSkeleton, useDataGrid, TextCell, NumberCell, CurrencyCell, PercentageCell, DateCell, DateTimeCell, PhoneCell, EmailCell, LinkCell, AvatarCell, ImageCell, BadgeCell, StatusCell, CheckboxCell, SwitchCell, SelectCell, MultiSelectCell, ProgressCell, RatingCell, IconCell, ColorCell, FileCell, ActionsCell, DropdownCell, CustomCell.
- `date-picker` — Single dates and date ranges in a popover or inline calendar. Exports: DatePicker, DateRangePicker, MultiDatePicker, parseDatePickerValue.
- `dialog` — Dialog / sheet / window: sides, overlay, scroll, drag, stack, native. Exports: Dialog, DialogTrigger, DialogContent, DialogContentBase, DialogHeader, DialogFooter, DialogTitle, DialogDescription, DialogClose, DialogPortal, DialogOverlay, NativeDialog.
- `disclosure` — Disclosure is exported from @dsnewline/ui. Exports: .
- `dropdown-menu` — Displays a menu of actions or functions. Exports: DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuCheckboxItem, DropdownMenuRadioItem, DropdownMenuSwitchItem, DropdownMenuColorItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuGroup, DropdownMenuPortal, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuRadioGroup, DropdownMenuSearch, DropdownMenuEmpty, DropdownMenuLoading, DropdownMenuFooter, DropdownMenuAccount.
- `field` — Field is exported from @dsnewline/ui. Exports: Field, FieldLabel, FieldControl, FieldDescription, FieldError, FieldSuccess, FieldWarning, FieldCounter, FieldAction, FieldGroup, Fieldset, FieldLegend, useField.
- `file-tree` — File Tree is exported from @dsnewline/ui. Exports: FileTree, FileTreeFolder, FileTreeFile.
- `flag` — Local SVG country flag (flag-icons). No CDN, no emoji. Exports: Flag, FlagsProvider, useFlagsConfig, FLAG_CODES, FLAG_ICONS_VERSION.
- `form` — Composable fields with optional async validation and error summaries. Exports: Form, FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage, FormErrorSummary, FormSubmit, FormReset, useFormField.
- `image` — Photo mosaic with outer-only radius, +N overflow, and fullscreen viewer. Exports: Image, ImageViewer.
- `inline-citation` — Inline Citation is exported from @dsnewline/ui. Exports: InlineCitation.
- `input` — Text field with icons, floating label, clear, loading and disabled. Exports: Input.
- `input-otp` — Accessible one-time-code field: variants, layouts, mask, countdown/resend — one native input + visual slots. Exports: InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator, InputOTPCountdown, InputOTPResend, REGEXP_ONLY_CHARS, REGEXP_ONLY_DIGITS, REGEXP_ONLY_DIGITS_AND_CHARS.
- `label` — Field label with sizes, status, indicators, and Field composition. Exports: Label.
- `message` — Message is exported from @dsnewline/ui. Exports: Message, MessageContent, Bubble.
- `model-selector` — Model Selector is exported from @dsnewline/ui. Exports: ModelSelector, ModelSelectorProvider, ModelSelectorLogo, ModelSelectorPanel, ModelSelectorTrigger, normalizeModelOption, formatContextWindow, formatModelPrice, modelMatchesQuery, groupModelsByProvider.
- `motion` — Motion helpers exported from @dsnewline/ui: MotionProvider, transitions, and variants. Exports: MotionProvider, dsnTransition, fadeVariants, scaleInVariants, slideUpVariants, popoverVariants, m, AnimatePresence, useReducedMotion, motion.
- `multi-select` — Searchable multi select with chips. Exports: MultiSelect.
- `phone-input` — Phone field on top of libphonenumber-js. Install @dsnewline/ui — the metadata, formatting and validation ship with the package. Exports: PhoneInput.
- `plan` — Plan is exported from @dsnewline/ui. Exports: Plan, PlanStep, PlanProgress, PlanActions, PlanTitle, PlanDescription, PlanStepDescription, PlanSteps.
- `popover` — Popover is a DSN UI component built on @radix-ui/react-popover. Exports: Popover, PopoverTrigger, PopoverContent, PopoverAnchor, PopoverPortal.
- `prompt-input` — Prompt Input is exported from @dsnewline/ui. Exports: PromptInput.
- `queue` — Queue is exported from @dsnewline/ui. Exports: Queue, QueueItem, QueueSection, QueueAttachments, QueueEmpty, createQueueItem, queueItemFromSubmit.
- `radio-group` — Single-choice radio set. Exports: RadioGroup, RadioGroupItem.
- `reasoning` — Reasoning is exported from @dsnewline/ui. Exports: Reasoning, ReasoningHeader, ReasoningContent, ReasoningTimer.
- `select` — Radix Select + MultiSelect: filled, clear, locked, search, avatars, badges. Exports: Select, SelectGroup, SelectValue, SelectTrigger, SelectContent, SelectLabel, SelectItem, SelectSeparator, SelectScrollUpButton, SelectScrollDownButton.
- `separator` — A hairline, label, or chat divider between pieces of content. Exports: Separator, separatorVariants.
- `skeleton` — Universal loading placeholder with primitives, templates and synced animations. Exports: Skeleton, SkeletonText, SkeletonHeading, SkeletonAvatar, SkeletonImage, SkeletonButton, SkeletonInput, SkeletonBadge, SkeletonIcon, SkeletonGroup, SkeletonCard, SkeletonProfile, SkeletonTable, SkeletonList, SkeletonChat, SkeletonMessage, SkeletonPost, SkeletonArticle, SkeletonProduct, SkeletonGallery, SkeletonCarousel, SkeletonForm, SkeletonSettings, SkeletonSidebar, SkeletonNavbar, SkeletonDashboard, SkeletonChart, SkeletonCalendar, SkeletonFile, SkeletonNotification, SkeletonPage.
- `slider` — Single, range, or multi-thumb slider with sizes, steps, and vertical orientation. Exports: Slider.
- `sources` — Sources is exported from @dsnewline/ui. Exports: Sources, Source, SourcesCitation.
- `stack-trace` — Stack Trace is exported from @dsnewline/ui. Exports: StackTrace, StackTraceFrame, StackTraceCode.
- `subagent` — Subagent is exported from @dsnewline/ui. Exports: Subagent, SubagentGroup, SubagentTask, SubagentActions.
- `suggestion` — Suggestion is exported from @dsnewline/ui. Exports: Suggestions, Suggestion, SuggestionSkeleton, SuggestionCategory, suggestionPrompt.
- `switch` — Toggle switch with sizes, disabled and locked. Exports: Switch.
- `tabs` — Unified tabs — segmented, underline, pill, outline, scrollable, closable, and more. Exports: Tabs, TabsList, TabsTrigger, TabsContent.
- `task` — Task is exported from @dsnewline/ui. Exports: Task, TaskItem.
- `terminal` — Terminal is exported from @dsnewline/ui. Exports: Terminal, TerminalLine, TerminalGroup.
- `test-results` — Test Results is exported from @dsnewline/ui. Exports: TestResults, TestGroup, TestResult, TestError.
- `textarea` — Universal multiline field: variants, autosize, counters, Markdown/Code/Composer compositions. Exports: Textarea, TextareaGroup, TextareaCounter, TextareaToolbar, TextareaActions, TextareaFooter, TextareaSkeleton, AutoResizeTextarea, copyTextareaValue.
- `textarea-compositions` — Textarea Compositions is exported from @dsnewline/ui. Exports: ExpandableTextarea, MarkdownTextarea, CodeTextarea, MessageComposer, PromptTextarea, renderSafeMarkdown.
- `time-picker` — Hours and minutes selects. Exports: TimePicker.
- `toast` — Notification system: types, positions, sizes, variants, animations and blocking overlay. Exports: Toaster, toast, blockingToast, BlockingLoadingProvider, LoadingOverlay, useBlockingLoading.
- `toggle` — Pressed/unpressed toggle button. Exports: Toggle.
- `toggle-group` — Grouped toggles (single or multiple). Exports: ToggleGroup, ToggleGroupItem.
- `tool` — Tool is exported from @dsnewline/ui. Exports: Tool, ToolGroup, ToolHeader, ToolIcon, ToolTitle, ToolStatus, ToolTrigger, ToolContent, ToolInput, ToolOutput, ToolError, ToolDuration, ToolActions, ToolApproval, toolStateFromAiSdk, toolPropsFromAiSdk.
- `tooltip` — Hover/focus hints — arrow, rich, shortcuts, status, follow-cursor, truncated. Exports: Tooltip, TooltipTrigger, TooltipContent, TooltipProvider, TooltipShortcut, TruncatedTooltip.
- `trace` — Trace is exported from @dsnewline/ui. Exports: AiTrace, AiTraceRow, Trace, TraceLine, TraceIcon, TraceTitle, TraceDescription, TraceCollapsible, TraceCollapsibleTrigger, TraceCollapsibleContent.
- `use-textarea-autosize` — Use Textarea Autosize is exported from @dsnewline/ui. Exports: useTextareaAutosize.

## Tokens

Import `@dsnewline/ui/styles.css`. Core variables include `--background`, `--foreground`, `--primary`, `--border`, `--ring`, `--radius`.

## Package peers

- `react`: ^19.0.0
- `react-dom`: ^19.0.0
