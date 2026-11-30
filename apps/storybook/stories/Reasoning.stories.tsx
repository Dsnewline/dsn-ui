import type { Meta, StoryObj } from "@storybook/react";
import { Reasoning } from "@dsnewline/ui";

const meta = {
  title: "AI Elements/Reasoning",
  component: Reasoning,
  tags: ["autodocs"],
  args: {
    title: "Thinking",
    summary: "- Checking **project docs**\n- Comparing API versions",
    status: "complete",
    duration: "2.4s",
    defaultOpen: true,
    size: "md",
    variant: "default",
  },
  argTypes: {
    status: { control: "select", options: ["pending", "running", "complete", "error"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
    variant: { control: "select", options: ["default", "minimal", "card"] },
  },
} satisfies Meta<typeof Reasoning>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Complete: Story = {};

export const Running: Story = {
  args: {
    title: "Thinking",
    summary: "Scanning repository layout",
    status: "running",
    streaming: true,
    duration: undefined,
    startedAt: Date.now() - 1400,
    defaultOpen: true,
  },
};

export const Collapsed: Story = {
  args: {
    title: "Thought for 1.8s",
    summary: "Found matching examples in the docs.",
    status: "complete",
    duration: "1.8s",
    defaultOpen: false,
  },
};