"use client";

import { useState, type ReactNode } from "react";
import {
  Bold,
  Italic,
  Mail,
  Underline,
} from "@dsnewline/icons";
import {
  Button,
  Calendar,
  Checkbox,
  Combobox,
  DatePicker,
  DateRangePicker,
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
  Form,
  FormControl,
  FormDescription,
  FormErrorSummary,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormReset,
  FormSubmit,
  Input,
  InputOTP,
  InputOTPCountdown,
  InputOTPGroup,
  InputOTPResend,
  InputOTPSeparator,
  InputOTPSlot,
  Label,
  MultiSelect,
  MultiDatePicker,
  RadioGroup,
  RadioGroupItem,
  Slider,
  Switch,
  Textarea,
  AutoResizeTextarea,
  ExpandableTextarea,
  MarkdownTextarea,
  CodeTextarea,
  MessageComposer,
  PromptTextarea,
  TimePicker,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
} from "@dsnewline/ui";
import type { SectionPreview } from "@/components/component-section-previews";

const fruitOptions = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "orange", label: "Orange" },
  { value: "grape", label: "Grape" },
];

function CommonShowcase({ ru }: { ru: boolean }) {
  const [slider, setSlider] = useState([40]);
  const [range, setRange] = useState([20, 70]);

  return (
    <div className="grid w-full gap-4">
      <div className="grid gap-2">
        <Label htmlFor="common-name">{ru ? "Имя" : "Name"}</Label>
        <Input id="common-name" placeholder="Ada" />
      </div>
      <Textarea label={ru ? "Описание" : "Description"} placeholder="…" />
      <RadioGroup defaultValue="pro" className="gap-3">
        <div className="flex items-center gap-2">
          <RadioGroupItem value="free" id="plan-free" />
          <Label htmlFor="plan-free">Free</Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem value="pro" id="plan-pro" />
          <Label htmlFor="plan-pro">Pro</Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem value="team" id="plan-team" size="lg" />
          <Label htmlFor="plan-team">Team</Label>
        </div>
      </RadioGroup>
      <div className="grid gap-3">
        <Slider value={slider} onValueChange={setSlider} />
        <Slider value={range} onValueChange={setRange} size="lg" />
      </div>
      <Combobox options={fruitOptions} placeholder={ru ? "Фрукт" : "Fruit"} />
      <MultiSelect options={fruitOptions} placeholder={ru ? "Выбор" : "Pick"} />
      <div className="flex flex-wrap gap-3">
        <Calendar />
        <DatePicker />
        <TimePicker />
      </div>
      <ToggleGroup type="multiple" defaultValue={["bold"]}>
        <ToggleGroupItem value="bold" aria-label="Bold">
          <Bold />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Italic">
          <Italic />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="Underline">
          <Underline />
        </ToggleGroupItem>
      </ToggleGroup>
      <Toggle aria-label="Bold">
        <Bold />
      </Toggle>
      <Form>
        <FormField name="bio">
          <FormItem>
            <FormLabel>{ru ? "О себе" : "Bio"}</FormLabel>
            <FormControl>
              <Input placeholder="…" />
            </FormControl>
            <FormDescription>{ru ? "Коротко" : "Keep it short"}</FormDescription>
            <FormMessage />
          </FormItem>
        </FormField>
      </Form>
    </div>
  );
}

export function getCommonSectionPreviews(ru: boolean): Record<string, SectionPreview> {
  return {
    preview: {
      preview: <CommonShowcase ru={ru} />,
    },
  };
}

export function getLabelSectionPreviews(ru: boolean): Record<string, SectionPreview> {
  const sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
  const weights = ["normal", "medium", "semibold", "bold"] as const;
  const variants = ["default", "muted", "subtle", "strong", "uppercase"] as const;
  const statuses = ["success", "warning", "error", "info"] as const;

  return {
    preview: {
      preview: (
        <div className="grid w-full max-w-sm gap-2">
          <Label htmlFor="lbl" required locale={ru ? "ru" : "en"}>
            {ru ? "Имя" : "Name"}
          </Label>
          <Input id="lbl" placeholder="Ada" />
        </div>
      ),
    },
    sizes: {
      preview: (
        <div className="grid gap-2">
          {sizes.map((size) => (
            <Label key={size} size={size}>
              {size} — {ru ? "Подпись поля" : "Field label"}
            </Label>
          ))}
        </div>
      ),
    },
    weights: {
      preview: (
        <div className="grid gap-2">
          {weights.map((weight) => (
            <Label key={weight} weight={weight}>
              {weight}
            </Label>
          ))}
        </div>
      ),
    },
    variants: {
      preview: (
        <div className="grid gap-2">
          {variants.map((variant) => (
            <Label key={variant} variant={variant}>
              {variant}
            </Label>
          ))}
        </div>
      ),
    },
    status: {
      preview: (
        <div className="grid gap-2">
          {statuses.map((status) => (
            <Label key={status} status={status}>
              {status}
            </Label>
          ))}
        </div>
      ),
    },
    required: {
      preview: (
        <div className="grid w-full max-w-sm gap-3">
          <Label htmlFor="lbl-req" required locale={ru ? "ru" : "en"}>
            {ru ? "Имя" : "Name"}
          </Label>
          <Input id="lbl-req" required />
          <Label htmlFor="lbl-opt" optional locale={ru ? "ru" : "en"}>
            {ru ? "Никнейм" : "Nickname"}
          </Label>
          <Input id="lbl-opt" />
          <Label htmlFor="lbl-req-start" required indicatorPosition="start">
            {ru ? "Код" : "Code"}
          </Label>
          <Input id="lbl-req-start" />
        </div>
      ),
      code: `<Label htmlFor="name" required locale="ru">Имя</Label>
<Label htmlFor="nick" optional locale="ru">Никнейм</Label>`,
    },
    composition: {
      preview: (
        <div className="grid w-full max-w-md gap-4">
          <Label
            htmlFor="lbl-comp"
            icon={<Mail />}
            tooltip={ru ? "Рабочая почта" : "Work email"}
            badge="New"
            action={
              <Button size="sm" variant="link">
                {ru ? "Изменить" : "Edit"}
              </Button>
            }
            counter="0/64"
            description={ru ? "Не передаём третьим лицам." : "Never shared with third parties."}
            locale={ru ? "ru" : "en"}
          >
            {ru ? "Эл. почта" : "Email"}
          </Label>
          <Input id="lbl-comp" type="email" />
        </div>
      ),
    },
    layout: {
      preview: (
        <div className="grid w-full gap-4">
          <Label orientation="horizontal" justify="between" fullWidth>
            {ru ? "Горизонтально" : "Horizontal"}
          </Label>
          <Label truncate className="max-w-[140px]">
            {ru
              ? "Очень длинная подпись поля которая обрежется"
              : "A very long field label that should truncate"}
          </Label>
          <Label maxLines={2} className="max-w-[180px]">
            {ru
              ? "Многострочная подпись поля с ограничением в две строки для длинного текста."
              : "Multiline field label clamped to two lines for longer helper copy."}
          </Label>
          <Label visuallyHidden htmlFor="lbl-sr">
            {ru ? "Поиск" : "Search"}
          </Label>
          <Input id="lbl-sr" placeholder={ru ? "Поиск…" : "Search…"} />
        </div>
      ),
    },
    "with-controls": {
      preview: (
        <div className="grid w-full max-w-sm gap-4">
          <div className="grid gap-2">
            <Label htmlFor="lbl-email">{ru ? "Эл. почта" : "Email"}</Label>
            <Input id="lbl-email" type="email" placeholder="ada@lovelace.dev" />
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="lbl-terms" />
            <Label htmlFor="lbl-terms">{ru ? "Принимаю условия" : "Accept terms"}</Label>
          </div>
          <div className="flex items-center justify-between gap-4 rounded-[var(--radius)] border border-border px-3 py-2">
            <Label htmlFor="lbl-notify">{ru ? "Уведомления" : "Notifications"}</Label>
            <Switch id="lbl-notify" defaultChecked />
          </div>
          <RadioGroup defaultValue="pro" className="gap-3">
            <div className="flex items-center gap-2">
              <RadioGroupItem value="free" id="lbl-free" />
              <Label htmlFor="lbl-free">Free</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="pro" id="lbl-pro" />
              <Label htmlFor="lbl-pro">Pro</Label>
            </div>
          </RadioGroup>
        </div>
      ),
    },
    field: {
      preview: (
        <Field required invalid locale={ru ? "ru" : "en"} className="w-full max-w-sm">
          <FieldLabel>{ru ? "Эл. почта" : "Email"}</FieldLabel>
          <FieldControl>
            <Input type="email" placeholder="ada@lovelace.dev" />
          </FieldControl>
          <FieldDescription>
            {ru ? "Используйте рабочий адрес." : "Use your work address."}
          </FieldDescription>
          <FieldError>{ru ? "Обязательное поле" : "This field is required"}</FieldError>
        </Field>
      ),
      code: `<Field required invalid>
  <FieldLabel>Email</FieldLabel>
  <FieldControl><Input type="email" /></FieldControl>
  <FieldDescription>Use your work address.</FieldDescription>
  <FieldError>This field is required</FieldError>
</Field>`,
    },
    floating: {
      preview: (
        <Field floating className="w-full max-w-sm">
          <FieldLabel>{ru ? "Имя" : "Name"}</FieldLabel>
          <FieldControl>
            <Input placeholder=" " />
          </FieldControl>
        </Field>
      ),
      code: `<Field floating>
  <FieldLabel>Name</FieldLabel>
  <FieldControl><Input placeholder=" " /></FieldControl>
</Field>`,
    },
    disabled: {
      preview: (
        <div className="flex items-center gap-2">
          <Checkbox id="lbl-dis" disabled className="peer" />
          <Label htmlFor="lbl-dis" disabled>
            {ru ? "Недоступно" : "Unavailable"}
          </Label>
        </div>
      ),
    },
  };
}

export function getTextareaSectionPreviews(ru: boolean): Record<string, SectionPreview> {
  return {
    preview: {
      preview: (
        <Textarea
          label={ru ? "Описание" : "Description"}
          placeholder="…"
          description={ru ? "Универсальное многострочное поле." : "Universal multiline field."}
          showCharacterCount
          maxLength={120}
        />
      ),
    },
    sizes: {
      preview: (
        <div className="grid w-full gap-3">
          {(["xs", "sm", "md", "lg", "xl", "2xl"] as const).map((size) => (
            <Textarea key={size} size={size} label={size} rows={2} />
          ))}
        </div>
      ),
    },
    variants: {
      preview: (
        <div className="grid w-full gap-3">
          {(["default", "outline", "filled", "ghost", "underline", "minimal"] as const).map((variant) => (
            <Textarea key={variant} variant={variant} label={variant} defaultValue={variant} />
          ))}
        </div>
      ),
    },
    floating: {
      preview: <Textarea floating label={ru ? "Заметка" : "Note"} />,
      code: `<Textarea floating label="Note" />`,
    },
    autosize: {
      preview: <AutoResizeTextarea label={ru ? "Авто-высота" : "Autosize"} minRows={2} maxRows={6} />,
      code: `<AutoResizeTextarea minRows={2} maxRows={6} />`,
    },
    counters: {
      preview: (
        <Textarea
          label={ru ? "Лимит" : "Limited"}
          maxLength={40}
          showCharacterCount
          showWordCount
          limitMode="soft"
          defaultValue={ru ? "Мягкий лимит позволяет печатать дальше." : "Soft limit still allows typing."}
        />
      ),
    },
    states: {
      preview: (
        <div className="grid w-full gap-3">
          <Textarea label="Error" error errorMessage={ru ? "Обязательно" : "Required"} />
          <Textarea label="Warning" warning={ru ? "Проверьте тон" : "Check tone"} status="warning" />
          <Textarea label="Success" success={ru ? "Готово" : "Looks good"} status="success" />
          <Textarea label="Disabled" disabled defaultValue="…" />
          <Textarea label="Readonly" readOnly defaultValue="Locked" />
          <Textarea label="Loading" loading defaultValue="…" />
        </div>
      ),
    },
    compositions: {
      preview: (
        <div className="grid w-full gap-4">
          <ExpandableTextarea label={ru ? "Развернуть" : "Expandable"} defaultValue="…" />
          <MarkdownTextarea label="Markdown" defaultValue={"**Bold** and *italic*"} />
          <CodeTextarea language="ts" defaultValue={"const x = 1;\n"} />
          <MessageComposer label={ru ? "Сообщение" : "Message"} placeholder="…" />
          <PromptTextarea
            label="Prompt"
            modelSlot={<span className="text-xs text-muted-foreground">gpt-demo</span>}
            getTokenCount={(v) => Math.ceil(v.length / 4)}
          />
        </div>
      ),
    },
  };
}

export function getRadioGroupSectionPreviews(): Record<string, SectionPreview> {
  return {
    preview: {
      preview: (
        <RadioGroup defaultValue="a" className="gap-3">
          <div className="flex items-center gap-2">
            <RadioGroupItem value="a" id="ra" />
            <Label htmlFor="ra">Option A</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="b" id="rb" />
            <Label htmlFor="rb">Option B</Label>
          </div>
        </RadioGroup>
      ),
    },
  };
}

function SliderRow({
  label,
  valueText,
  children,
}: {
  label: string;
  valueText?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid w-full gap-2">
      <div className="flex items-center justify-between gap-3 text-sm">
        <Label className="m-0">{label}</Label>
        {valueText ? <span className="text-muted-foreground tabular-nums">{valueText}</span> : null}
      </div>
      {children}
    </div>
  );
}

function SliderGallery({ ru }: { ru: boolean }) {
  const [volume, setVolume] = useState([48]);
  const [price, setPrice] = useState([1200, 4800]);
  const [brightness, setBrightness] = useState([70]);
  const [tempo, setTempo] = useState([120]);
  const [opacity, setOpacity] = useState([0.65]);
  const [vertical, setVertical] = useState([40]);

  return (
    <div className="grid w-full gap-6">
      <SliderRow label={ru ? "Громкость" : "Volume"} valueText={`${volume[0]}%`}>
        <Slider value={volume} onValueChange={setVolume} max={100} step={1} aria-label={ru ? "Громкость" : "Volume"} />
      </SliderRow>
      <SliderRow
        label={ru ? "Цена" : "Price"}
        valueText={`$${price[0]?.toLocaleString()} – $${price[1]?.toLocaleString()}`}
      >
        <Slider
          value={price}
          onValueChange={setPrice}
          min={0}
          max={10000}
          step={100}
          minStepsBetweenThumbs={1}
          size="lg"
          aria-label={ru ? "Диапазон цены" : "Price range"}
        />
      </SliderRow>
      <SliderRow label={ru ? "Яркость" : "Brightness"} valueText={`${brightness[0]}%`}>
        <Slider
          value={brightness}
          onValueChange={setBrightness}
          size="sm"
          aria-label={ru ? "Яркость" : "Brightness"}
        />
      </SliderRow>
      <SliderRow label={ru ? "Темп" : "Tempo"} valueText={`${tempo[0]} BPM`}>
        <Slider
          value={tempo}
          onValueChange={setTempo}
          min={40}
          max={240}
          step={5}
          aria-label={ru ? "Темп" : "Tempo"}
        />
      </SliderRow>
      <SliderRow label="Opacity" valueText={`${Math.round((opacity[0] ?? 0) * 100)}%`}>
        <Slider
          value={opacity}
          onValueChange={setOpacity}
          min={0}
          max={1}
          step={0.01}
          aria-label="Opacity"
        />
      </SliderRow>
      <div className="flex items-end gap-8">
        <SliderRow label={ru ? "Вертикальный" : "Vertical"} valueText={`${vertical[0]}`}>
          <div className="flex h-40 items-center justify-center px-2">
            <Slider
              orientation="vertical"
              value={vertical}
              onValueChange={setVertical}
              className="h-full"
              aria-label={ru ? "Вертикальный" : "Vertical"}
            />
          </div>
        </SliderRow>
        <div className="grid flex-1 gap-4">
          <SliderRow label={ru ? "Выкл." : "Disabled"}>
            <Slider defaultValue={[55]} disabled aria-label="Disabled" />
          </SliderRow>
          <SliderRow label={ru ? "Инвертированный" : "Inverted"}>
            <Slider defaultValue={[30]} inverted aria-label="Inverted" />
          </SliderRow>
        </div>
      </div>
    </div>
  );
}

export function getSliderSectionPreviews(ru: boolean): Record<string, SectionPreview> {
  return {
    preview: {
      preview: <SliderGallery ru={ru} />,
    },
    sizes: {
      preview: (
        <div className="grid w-full gap-5">
          <SliderRow label="sm">
            <Slider defaultValue={[25]} size="sm" aria-label="sm" />
          </SliderRow>
          <SliderRow label="md">
            <Slider defaultValue={[50]} size="md" aria-label="md" />
          </SliderRow>
          <SliderRow label="lg">
            <Slider defaultValue={[75]} size="lg" aria-label="lg" />
          </SliderRow>
        </div>
      ),
      code: `<Slider size="sm" defaultValue={[25]} />
<Slider size="md" defaultValue={[50]} />
<Slider size="lg" defaultValue={[75]} />`,
    },
    range: {
      preview: (
        <div className="grid w-full gap-5">
          <SliderRow label={ru ? "Один бегунок" : "Single"}>
            <Slider defaultValue={[40]} aria-label="Single" />
          </SliderRow>
          <SliderRow label={ru ? "Диапазон" : "Range"}>
            <Slider defaultValue={[20, 70]} aria-label="Range" />
          </SliderRow>
          <SliderRow label={ru ? "Три точки" : "Three thumbs"}>
            <Slider defaultValue={[15, 45, 80]} minStepsBetweenThumbs={2} aria-label="Multi" />
          </SliderRow>
        </div>
      ),
      code: `<Slider defaultValue={[40]} />
<Slider defaultValue={[20, 70]} />
<Slider defaultValue={[15, 45, 80]} minStepsBetweenThumbs={2} />`,
    },
    steps: {
      preview: (
        <div className="grid w-full gap-5">
          <SliderRow label={ru ? "Шаг 1" : "Step 1"}>
            <Slider defaultValue={[33]} step={1} max={100} aria-label="Step 1" />
          </SliderRow>
          <SliderRow label={ru ? "Шаг 10" : "Step 10"}>
            <Slider defaultValue={[40]} step={10} max={100} aria-label="Step 10" />
          </SliderRow>
          <SliderRow label={ru ? "Дробный шаг" : "Fractional"}>
            <Slider defaultValue={[0.4]} min={0} max={1} step={0.05} aria-label="Fractional" />
          </SliderRow>
          <SliderRow label="min / max (20–80)">
            <Slider defaultValue={[50]} min={20} max={80} aria-label="Bounded" />
          </SliderRow>
        </div>
      ),
      code: `<Slider step={10} defaultValue={[40]} />
<Slider min={0} max={1} step={0.05} defaultValue={[0.4]} />`,
    },
    orientation: {
      preview: (
        <div className="flex h-48 items-stretch justify-around gap-10 px-4">
          <Slider orientation="vertical" defaultValue={[30]} className="h-full" aria-label="V1" />
          <Slider orientation="vertical" defaultValue={[20, 70]} size="lg" className="h-full" aria-label="V2" />
          <Slider orientation="vertical" defaultValue={[55]} size="sm" inverted className="h-full" aria-label="V3" />
        </div>
      ),
      code: `<Slider orientation="vertical" defaultValue={[30]} className="h-40" />`,
    },
    states: {
      preview: (
        <div className="grid w-full gap-5">
          <SliderRow label={ru ? "Обычный" : "Default"}>
            <Slider defaultValue={[45]} aria-label="Default" />
          </SliderRow>
          <SliderRow label="Disabled">
            <Slider defaultValue={[45]} disabled aria-label="Disabled" />
          </SliderRow>
          <SliderRow label="Inverted">
            <Slider defaultValue={[45]} inverted aria-label="Inverted" />
          </SliderRow>
        </div>
      ),
    },
    examples: {
      preview: <SliderGallery ru={ru} />,
      code: `const [price, setPrice] = useState([1200, 4800]);

<Slider
  value={price}
  onValueChange={setPrice}
  min={0}
  max={10000}
  step={100}
  size="lg"
/>`,
    },
  };
}

function OtpCompleteDemo({ ru }: { ru: boolean }) {
  const [value, setValue] = useState("");
  const [done, setDone] = useState("");
  return (
    <div className="grid w-full gap-3">
      <InputOTP
        length={6}
        groups={[3, 3]}
        pattern="numeric"
        value={value}
        onChange={setValue}
        onComplete={setDone}
        autoSubmit={false}
        label={ru ? "Код" : "Code"}
        description={
          done
            ? ru
              ? `Автозаполнение завершено: ${done}`
              : `Completed: ${done}`
            : ru
              ? "onComplete сработает после 6 цифр"
              : "onComplete fires after 6 digits"
        }
      />
      <div className="flex flex-wrap items-center gap-3">
        <InputOTPCountdown seconds={30} />
        <InputOTPResend
          locale={ru ? "ru" : "en"}
          cooldown={30}
          onResend={async () => {
            setValue("");
            setDone("");
          }}
        />
      </div>
    </div>
  );
}

export function getInputOtpSectionPreviews(ru: boolean): Record<string, SectionPreview> {
  return {
    preview: {
      preview: (
        <InputOTP
          length={6}
          groups={[3, 3]}
          pattern="numeric"
          label={ru ? "Код из SMS" : "SMS code"}
          description={ru ? "Единое поле + визуальные слоты" : "One native field + visual slots"}
        />
      ),
      code: `<InputOTP length={6} groups={[3, 3]} pattern="numeric" label="SMS code" />`,
    },
    variants: {
      preview: (
        <div className="grid w-full gap-4">
          {(["default", "outline", "filled", "underline", "ghost"] as const).map((variant) => (
            <InputOTP key={variant} length={4} variant={variant} label={variant} pattern="numeric" />
          ))}
        </div>
      ),
    },
    lengths: {
      preview: (
        <div className="grid w-full gap-4">
          <InputOTP length={4} label="4" pattern="numeric" />
          <InputOTP length={6} groups={[3, 3]} label="6" pattern="numeric" />
          <InputOTP length={8} groups={[4, 4]} label="8" pattern="numeric" />
        </div>
      ),
    },
    patterns: {
      preview: (
        <div className="grid w-full gap-4">
          <InputOTP length={6} pattern="numeric" label="Numeric" />
          <InputOTP length={4} pattern="alphabetic" label="Alphabetic" />
          <InputOTP length={6} pattern="alphanumeric" label="Alphanumeric" />
          <InputOTP length={5} pattern="^[A-F0-9]+$" label="Custom hex" />
        </div>
      ),
    },
    layouts: {
      preview: (
        <div className="grid w-full gap-4">
          <InputOTP length={6} layout="segmented" label="Segmented" />
          <InputOTP length={6} groups={[3, 3]} layout="grouped" label="Grouped" />
          <InputOTP length={6} layout="connected" label="Connected" />
          <InputOTP length={6} layout="separated" label="Separated" />
        </div>
      ),
    },
    sizes: {
      preview: (
        <div className="grid w-full gap-4">
          {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
            <InputOTP key={size} length={4} size={size} label={size} />
          ))}
        </div>
      ),
    },
    states: {
      preview: (
        <div className="grid w-full gap-4">
          <InputOTP length={4} status="error" errorMessage={ru ? "Неверный код" : "Invalid code"} label="Error" />
          <InputOTP length={4} status="success" label="Success" defaultValue="1234" />
          <InputOTP length={4} status="warning" label="Warning" />
          <InputOTP length={4} loading label="Loading" />
          <InputOTP length={4} disabled label="Disabled" defaultValue="12" />
          <InputOTP length={4} readOnly label="Readonly" defaultValue="9988" />
          <InputOTP length={4} mask label="Masked" defaultValue="5678" />
        </div>
      ),
    },
    composition: {
      preview: (
        <InputOTP maxLength={6} size="lg" variant="outline">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      ),
      code: `<InputOTP maxLength={6}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    …
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>…</InputOTPGroup>
</InputOTP>`,
    },
    resend: {
      preview: <OtpCompleteDemo ru={ru} />,
      code: `<InputOTP length={6} onComplete={…} />
<InputOTPCountdown seconds={30} />
<InputOTPResend cooldown={30} onResend={…} />`,
    },
  };
}

function BookingFormDemo({ ru }: { ru: boolean }) {
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState("09:30");
  const [duration, setDuration] = useState("30");
  const [dateError, setDateError] = useState(false);
  const [reservation, setReservation] = useState("");
  const locale = ru ? "ru-RU" : "en-GB";

  function updateDate(next: Date | undefined) {
    setDate(next);
    setDateError(false);
    setReservation("");
  }

  return (
    <Form
      className="w-full max-w-md"
      onSubmit={(event) => {
        event.preventDefault();
        if (!date) {
          setDateError(true);
          return;
        }
        setReservation(new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(date));
      }}
    >
      <FormField name="date" error={dateError ? (ru ? "Выберите дату" : "Choose a date") : undefined}>
        <FormItem>
          <FormLabel>{ru ? "Дата встречи" : "Meeting date"}</FormLabel>
          <FormControl>
            <DatePicker
              value={date ?? null}
              onChange={updateDate}
              formatString="dd.MM.yyyy"
              placeholder={ru ? "Выберите дату" : "Pick a date"}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>
      <details>
        <summary className="cursor-pointer text-sm text-muted-foreground">
          {ru ? "Календарь" : "Calendar"}
        </summary>
        <Calendar mode="single" selected={date} onSelect={updateDate} />
      </details>
      <fieldset className="grid gap-2">
        <legend className="text-sm font-medium">{ru ? "Время начала" : "Start time"}</legend>
        <TimePicker
          value={time}
          onValueChange={(next) => {
            setTime(next);
            setReservation("");
          }}
          minuteStep={15}
          hoursLabel={ru ? "Часы" : "Hours"}
          minutesLabel={ru ? "Минуты" : "Minutes"}
        />
      </fieldset>
      <fieldset className="grid gap-2">
        <legend className="text-sm font-medium">{ru ? "Длительность" : "Duration"}</legend>
        <ToggleGroup
          type="single"
          value={duration}
          allowEmpty={false}
          onValueChange={(next) => {
            setDuration(next);
            setReservation("");
          }}
          aria-label={ru ? "Длительность" : "Duration"}
        >
          {["30", "60", "90"].map((minutes) => (
            <ToggleGroupItem key={minutes} value={minutes}>
              {minutes} {ru ? "мин" : "min"}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </fieldset>
      <Button type="submit">{ru ? "Забронировать" : "Book meeting"}</Button>
      <output className="text-sm" aria-live="polite">
        {reservation && `${reservation}, ${time} · ${duration} ${ru ? "мин" : "min"}`}
      </output>
    </Form>
  );
}

function FormValidationDemo({ ru }: { ru: boolean }) {
  const [saved, setSaved] = useState<string>();
  return (
    <Form
      noValidate
      className="w-full max-w-md"
      validate={(data) => String(data.get("title") ?? "").trim()
        ? {}
        : { title: ru ? "Введите название" : "Enter a title" }}
      onValidSubmit={(data) => setSaved(String(data.get("title")).trim())}
      onReset={() => setSaved(undefined)}
    >
      <FormErrorSummary />
      <FormField name="title">
        <FormItem>
          <FormLabel>{ru ? "Название встречи" : "Meeting title"}</FormLabel>
          <FormControl><Input name="title" required /></FormControl>
          <FormMessage />
        </FormItem>
      </FormField>
      <div className="flex gap-2">
        <FormSubmit>{ru ? "Сохранить" : "Save"}</FormSubmit>
        <FormReset>{ru ? "Сбросить" : "Reset"}</FormReset>
      </div>
      {saved ? <output>{ru ? "Сохранено" : "Saved"} · {saved}</output> : null}
    </Form>
  );
}

export function getFormSectionPreviews(ru: boolean): Record<string, SectionPreview> {
  return {
    preview: {
      preview: (
        <Form className="w-full max-w-sm">
          <FormField name="name">
            <FormItem>
              <FormLabel>{ru ? "Имя" : "Name"}</FormLabel>
              <FormControl>
                <Input placeholder="Ada" />
              </FormControl>
              <FormDescription>{ru ? "Как к вам обращаться" : "How we should address you"}</FormDescription>
              <FormMessage />
            </FormItem>
          </FormField>
        </Form>
      ),
    },
    booking: { preview: <BookingFormDemo ru={ru} /> },
    validation: {
      preview: <FormValidationDemo ru={ru} />,
      code: `<Form
  noValidate
  validate={(data) => String(data.get("title") ?? "").trim()
    ? {}
    : { title: "Enter a title" }}
  onValidSubmit={(data) => console.log(data.get("title"))}
>
  <FormErrorSummary />
  <FormField name="title">
    <FormItem>
      <FormLabel>Meeting title</FormLabel>
      <FormControl><Input name="title" required /></FormControl>
      <FormMessage />
    </FormItem>
  </FormField>
  <FormSubmit>Save</FormSubmit>
  <FormReset>Reset</FormReset>
</Form>`,
    },
  };
}

export function getComboboxSectionPreviews(ru: boolean): Record<string, SectionPreview> {
  return {
    preview: {
      preview: <Combobox options={fruitOptions} placeholder={ru ? "Фрукт" : "Fruit"} />,
    },
  };
}

export function getMultiSelectDocsPreviews(ru: boolean): Record<string, SectionPreview> {
  return {
    preview: {
      preview: <MultiSelect options={fruitOptions} placeholder={ru ? "Выбор" : "Pick"} />,
    },
  };
}

export function getCalendarSectionPreviews(): Record<string, SectionPreview> {
  return {
    preview: {
      preview: <Calendar />,
    },
  };
}

function MultipleDatesDemo({ ru }: { ru?: boolean }) {
  const [dates, setDates] = useState<Date[]>([]);
  const formatter = new Intl.DateTimeFormat(ru ? "ru-RU" : "en-GB", { dateStyle: "medium" });
  return (
    <div className="grid w-full max-w-sm min-w-0 justify-items-start gap-2">
      <MultiDatePicker
        dimBackground
        value={dates}
        onChange={setDates}
        placeholder={ru ? "Выбрать даты" : "Pick dates"}
        dateInputLabel={ru ? "Дата для добавления" : "Date to add"}
        addLabel={ru ? "Добавить" : "Add"}
        doneLabel={ru ? "Готово" : "Done"}
        invalidDateLabel={ru ? "Введите доступную дату." : "Enter an available date."}
      />
      <output className="text-sm break-words text-muted-foreground">
        {dates.map((date) => formatter.format(date)).join(" · ")}
      </output>
    </div>
  );
}

export function getDatePickerSectionPreviews(ru?: boolean): Record<string, SectionPreview> {
  return {
    preview: {
      preview: <DatePicker />,
    },
    button: {
      preview: <DatePicker trigger="button" placeholder={ru ? "Выберите дату" : "Pick a date"} />,
      code: '<DatePicker trigger="button" />',
    },
    editable: {
      preview: <DatePicker editable formatString="dd.MM.yyyy" placeholder="DD.MM.YYYY" />,
      code: '<DatePicker editable formatString="dd.MM.yyyy" placeholder="DD.MM.YYYY" />',
    },
    inline: {
      preview: <DatePicker presentation="inline" editable formatString="dd.MM.yyyy" placeholder="DD.MM.YYYY" />,
      code: '<DatePicker presentation="inline" editable formatString="dd.MM.yyyy" placeholder="DD.MM.YYYY" />',
    },
    multiple: {
      preview: <MultipleDatesDemo ru={ru} />,
      code: `import { MultiDatePicker } from "@dsnewline/ui";

export function Example() {
  return <MultiDatePicker dimBackground formatString="dd.MM.yyyy" />;
}`,
    },
    range: {
      preview: (
        <DateRangePicker
          placeholder={ru ? "Выберите период" : "Pick a date range"}
          formatString="dd.MM.yyyy"
          calendarProps={{ min: 1, max: 7 }}
        />
      ),
      code: `import { DateRangePicker } from "@dsnewline/ui";

export function Example() {
  return <DateRangePicker calendarProps={{ min: 1, max: 7 }} />;
}`,
    },
  };
}

export function getTimePickerSectionPreviews(ru: boolean): Record<string, SectionPreview> {
  const labels = ru
    ? { hoursLabel: "Часы", minutesLabel: "Минуты", secondsLabel: "Секунды", periodLabel: "До или после полудня" }
    : {};
  return {
    preview: {
      preview: <TimePicker defaultValue="09:30" minuteStep={5} {...labels} />,
    },
    "twelve-hour": {
      preview: <TimePicker defaultValue="21:30" use24Hour={false} {...labels} />,
      code: '<TimePicker defaultValue="21:30" use24Hour={false} />',
    },
    seconds: {
      preview: <TimePicker defaultValue="09:30:15" showSeconds secondStep={5} {...labels} />,
      code: '<TimePicker defaultValue="09:30:15" showSeconds secondStep={5} />',
    },
  };
}

export function getToggleSectionPreviews(): Record<string, SectionPreview> {
  return {
    preview: {
      preview: (
        <Toggle aria-label="Bold">
          <Bold />
        </Toggle>
      ),
    },
  };
}

export function getToggleGroupSectionPreviews(): Record<string, SectionPreview> {
  return {
    preview: {
      preview: (
        <ToggleGroup type="multiple" defaultValue={["bold"]}>
          <ToggleGroupItem value="bold" aria-label="Bold">
            <Bold />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Italic">
            <Italic />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Underline">
            <Underline />
          </ToggleGroupItem>
        </ToggleGroup>
      ),
    },
  };
}
