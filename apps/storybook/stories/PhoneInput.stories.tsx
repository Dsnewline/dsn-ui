import type { Meta, StoryObj } from "@storybook/react";
import { FlagsProvider, PhoneInput } from "@dsnewline/ui";

const meta: Meta<typeof PhoneInput> = {
  title: "Components/PhoneInput",
  component: PhoneInput,
  decorators: [
    (Story) => (
      <FlagsProvider assetBase="/flags">
        <div className="max-w-md p-4">
          <Story />
        </div>
      </FlagsProvider>
    ),
  ],
  args: {
    defaultCountry: "RU",
    locale: "ru",
    format: "international",
  },
};

export default meta;
type Story = StoryObj<typeof PhoneInput>;

export const Default: Story = {};

export const Compact: Story = {
  args: { layout: "compact" },
};

export const Minimal: Story = {
  args: { layout: "minimal", defaultCountry: "DE" },
};

export const Separated: Story = {
  args: { layout: "separated", defaultCountry: "US", locale: "en" },
};

export const FloatingLabel: Story = {
  args: { variant: "floating", label: "Телефон" },
};

export const International: Story = {
  args: { format: "international", showDialCode: false, defaultCountry: "GB", locale: "en" },
};

export const National: Story = {
  args: { format: "national", showDialCode: false },
};

export const FixedCountry: Story = {
  args: { fixedCountry: "FR", locale: "en" },
};

export const AutoCountry: Story = {
  args: {
    autoDetectCountry: true,
    format: "international",
    showDialCode: false,
    defaultCountry: "US",
    locale: "en",
    placeholder: "Paste +7… or +1…",
  },
};

export const Validated: Story = {
  args: {
    showValidation: true,
    validationMode: "blur",
    label: "Телефон",
    helperText: "Проверяется формат, не факт существования номера.",
  },
};

export const WithExtension: Story = {
  args: { showExtension: true, defaultCountry: "US", locale: "en" },
};

export const Clearable: Story = {
  args: { clearable: true, defaultValue: "9161234567" },
};

export const Sizes: Story = {
  render: () => (
    <div className="grid gap-3">
      <PhoneInput size="xs" layout="compact" defaultCountry="RU" />
      <PhoneInput size="sm" layout="compact" defaultCountry="RU" />
      <PhoneInput size="md" layout="compact" defaultCountry="RU" />
      <PhoneInput size="lg" layout="compact" defaultCountry="RU" />
    </div>
  ),
};

export const Filled: Story = {
  args: { variant: "filled", layout: "compact" },
};
