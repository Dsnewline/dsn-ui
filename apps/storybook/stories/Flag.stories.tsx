import type { Meta, StoryObj } from "@storybook/react";
import { Flag, FlagsProvider } from "@dsnewline/ui";

const meta: Meta<typeof Flag> = {
  title: "Components/Flag",
  component: Flag,
  decorators: [
    (Story) => (
      <FlagsProvider assetBase="/flags">
        <Story />
      </FlagsProvider>
    ),
  ],
  args: {
    country: "RU",
    size: 28,
    variant: "rectangle",
  },
};

export default meta;
type Story = StoryObj<typeof Flag>;

export const Default: Story = {};
export const Square: Story = { args: { variant: "square", country: "GB" } };
export const Unknown: Story = { args: { country: "ZZ" } };
