import type { Meta, StoryObj } from "@storybook/react";
import { Subagent, SubagentActions, SubagentGroup, Tool } from "@dsnewline/ui";

const meta = {
  title: "AI Elements/Subagent",
  component: Subagent,
  tags: ["autodocs"],
  args: {
    name: "Research agent",
    status: "running",
    streaming: true,
    defaultOpen: true,
    size: "md",
    variant: "default",
  },
  argTypes: {
    status: { control: "select", options: ["pending", "running", "complete", "error"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
    variant: { control: "select", options: ["default", "minimal", "card"] },
  },
} satisfies Meta<typeof Subagent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Running: Story = {
  args: {
    task: "Scan checkout API latency",
    progress: 48,
  },
  render: (args) => (
    <Subagent {...args}>
      <SubagentActions>Comparing Redis hit rate with cart validation traces.</SubagentActions>
    </Subagent>
  ),
};

export const Complete: Story = {
  args: {
    status: "complete",
    streaming: false,
    duration: "3.1s",
    task: "Summarize findings",
  },
  render: (args) => (
    <Subagent {...args}>
      <SubagentActions>Repeated Redis calls in validateCart dominate p95.</SubagentActions>
    </Subagent>
  ),
};

export const Parallel: Story = {
  render: () => (
    <SubagentGroup parallel>
      <Subagent name="Research agent" status="complete" duration="2.1s" defaultOpen>
        <SubagentActions>Indexed slow queries in checkout logs.</SubagentActions>
      </Subagent>
      <Subagent name="Test agent" status="error" duration="4.0s" defaultOpen onRetry={() => undefined}>
        <SubagentActions>p95 threshold exceeded (4.2s).</SubagentActions>
      </Subagent>
    </SubagentGroup>
  ),
};

export const NestedTool: Story = {
  args: { status: "complete", streaming: false, duration: "1.2s" },
  render: (args) => (
    <Subagent {...args}>
      <SubagentActions>
        <Tool
          name="grep validateCart"
          type="code"
          status="success"
          input="grep validateCart"
          output="checkout/api.ts:88"
          defaultOpen
        />
      </SubagentActions>
    </Subagent>
  ),
};

export const WithCancel: Story = {
  args: {
    status: "running",
    streaming: true,
    onCancel: () => undefined,
    task: "Capture flamegraph",
  },
};