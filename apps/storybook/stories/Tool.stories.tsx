import type { Meta, StoryObj } from "@storybook/react";
import { Tool, ToolGroup } from "@dsnewline/ui";

const meta = {
  title: "AI Elements/Tool",
  component: Tool,
  tags: ["autodocs"],
  args: {
    name: "node --version",
    type: "terminal",
    status: "success",
    input: "node --version",
    output: "v22.14.0",
    defaultOpen: true,
    size: "md",
    variant: "default",
  },
  argTypes: {
    type: {
      control: "select",
      options: ["terminal", "web-search", "file", "api", "database", "code", "image", "mcp", "browser", "custom"],
    },
    status: {
      control: "select",
      options: ["pending", "running", "streaming", "success", "error", "cancelled", "retrying", "approval-required", "approved", "rejected"],
    },
    size: { control: "select", options: ["sm", "md", "lg"] },
    variant: { control: "select", options: ["default", "minimal", "timeline", "card"] },
  },
} satisfies Meta<typeof Tool>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Terminal: Story = {};

export const Error: Story = {
  args: {
    name: "pnpm --version",
    input: "pnpm --version",
    output: undefined,
    error: "command not found: pnpm",
    status: "error",
  },
};

export const Running: Story = {
  args: { status: "running", output: undefined },
};

export const Approval: Story = {
  args: { name: "npm publish", input: "npm publish", output: undefined, status: "approval-required" },
};

export const Multiple: Story = {
  render: () => (
    <ToolGroup>
      <Tool id="node" type="terminal" name="node --version" status="success" input="node --version" output="v22.14.0" defaultOpen />
      <Tool id="npm" type="terminal" name="npm --version" status="success" input="npm --version" output="10.9.2" />
      <Tool id="pnpm" type="terminal" name="pnpm --version" status="error" input="pnpm --version" error="command not found: pnpm" />
    </ToolGroup>
  ),
};

export const Parallel: Story = {
  render: () => (
    <ToolGroup parallel>
      <Tool id="node" type="terminal" name="node --version" status="running" input="node --version" defaultOpen />
      <Tool id="npm" type="terminal" name="npm --version" status="running" input="npm --version" defaultOpen />
    </ToolGroup>
  ),
};
