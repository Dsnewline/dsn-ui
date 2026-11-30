import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "@dsnewline/ui";

const meta = {
  title: "Forms/Input",
  component: Input,
  args: {
    placeholder: "Email",
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true, placeholder: "Disabled" } };
