import type { Meta, StoryObj } from "@storybook/react";
import { TestGroup, TestResult, TestResults } from "@dsnewline/ui";

const meta = {
  title: "AI Elements/Test Results",
  component: TestResults,
  tags: ["autodocs"],
  args: {
    title: "4 tests, 1 failed",
    status: "failed",
    duration: "1.2s",
    defaultOpen: true,
    size: "md",
    variant: "default",
  },
  argTypes: {
    status: { control: "select", options: ["pending", "running", "passed", "failed", "skipped"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
    variant: { control: "select", options: ["default", "minimal", "timeline", "card"] },
  },
} satisfies Meta<typeof TestResults>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Failed: Story = {
  render: (args) => (
    <TestResults {...args}>
      <TestGroup name="checkout" status="failed">
        <TestResult name="button renders" status="passed" duration="12ms" />
        <TestResult
          name="cache key"
          status="failed"
          duration="40ms"
          error={'expected undefined to be "checkout"'}
          stack={"components/cache.test.tsx:18"}
        />
        <TestResult name="theme slate" status="skipped" />
      </TestGroup>
    </TestResults>
  ),
};

export const Running: Story = {
  args: { title: "Running tests", status: "running", duration: undefined },
  render: (args) => (
    <TestResults {...args}>
      <TestResult name="button renders" status="running" />
      <TestResult name="cache key" status="pending" />
    </TestResults>
  ),
};
