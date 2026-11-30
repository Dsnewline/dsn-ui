import type { Meta, StoryObj } from "@storybook/react";
import { CountrySelect, FlagsProvider } from "@dsnewline/ui";

const meta: Meta<typeof CountrySelect> = {
  title: "Components/CountrySelect",
  component: CountrySelect,
  decorators: [
    (Story) => (
      <FlagsProvider assetBase="/flags">
        <div className="max-w-sm p-4">
          <Story />
        </div>
      </FlagsProvider>
    ),
  ],
  args: {
    defaultValue: "RU",
    locale: "ru",
    priorityCountries: ["RU", "BY", "KZ"],
  },
};

export default meta;
type Story = StoryObj<typeof CountrySelect>;

export const Default: Story = {};
export const English: Story = { args: { locale: "en", defaultValue: "US" } };
