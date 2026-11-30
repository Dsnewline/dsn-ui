import type { Meta, StoryObj } from "@storybook/react";
import { StackTrace, StackTraceFrame } from "@dsnewline/ui";

const ACTIVE_SOURCE = `  40 | export function optimizeImages() {
  41 |   const key = readCacheKey()
  42 |   if (!key) throw new TypeError("cache key is undefined")
  43 |   return key
}`;

const meta = {
  title: "AI Elements/Stack Trace",
  component: StackTrace,
  tags: ["autodocs"],
  args: {
    title: "TypeError",
    message: "cache key is undefined",
    file: "scripts/build.ts",
    line: 11,
    column: 4,
    defaultOpen: true,
    size: "md",
    variant: "default",
  },
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    variant: { control: "select", options: ["default", "minimal", "card"] },
  },
} satisfies Meta<typeof StackTrace>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <StackTrace {...args}>
      <StackTraceFrame
        name="optimizeImages"
        file="scripts/optimize-images.ts"
        line={42}
        column={7}
        active
        source={ACTIVE_SOURCE}
      />
      <StackTraceFrame name="(anonymous)" file="node:internal/modules" line={1203} system />
      <StackTraceFrame name="(anonymous)" file="node:internal/process" line={520} system />
      <StackTraceFrame name="build" file="scripts/build.ts" line={11} column={4} />
    </StackTrace>
  ),
};

export const Compact: Story = {
  args: { size: "sm", variant: "minimal" },
  render: (args) => (
    <StackTrace {...args}>
      <StackTraceFrame name="optimizeImages" file="scripts/optimize-images.ts" line={42} active source={ACTIVE_SOURCE} />
      <StackTraceFrame name="build" file="scripts/build.ts" line={11} />
    </StackTrace>
  ),
};