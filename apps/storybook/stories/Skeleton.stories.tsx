import type { Meta, StoryObj } from "@storybook/react";
import {
  Skeleton,
  SkeletonCard,
  SkeletonChart,
  SkeletonChat,
  SkeletonDashboard,
  SkeletonGroup,
  SkeletonPage,
  SkeletonTable,
  SkeletonText,
} from "@dsnewline/ui";

const meta = {
  title: "Feedback/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Loading placeholders with pulse/shimmer/wave animations, primitives and ready-made templates.",
      },
    },
  },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    width: 180,
    height: 16,
    animation: "pulse",
  },
};

export const Animations: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(3, 1fr)" }}>
      {(["pulse", "shimmer", "wave", "fade", "breathing", "none"] as const).map((animation) => (
        <SkeletonGroup key={animation} animation={animation} gap={8}>
          <div style={{ fontSize: 12, opacity: 0.7 }}>{animation}</div>
          <Skeleton width="100%" height={12} />
          <Skeleton width="70%" height={12} />
        </SkeletonGroup>
      ))}
    </div>
  ),
};

export const Text: Story = {
  render: () => <SkeletonText lines={4} lastLineWidth="45%" animation="shimmer" />,
};

export const Card: Story = {
  render: () => <SkeletonCard />,
};

export const Table: Story = {
  render: () => <SkeletonTable rows={5} columns={4} />,
};

export const Chat: Story = {
  render: () => <SkeletonChat count={5} />,
};

export const Chart: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(3, 1fr)" }}>
      <SkeletonChart type="bar" />
      <SkeletonChart type="line" />
      <SkeletonChart type="pie" />
    </div>
  ),
};

export const Dashboard: Story = {
  render: () => <SkeletonDashboard />,
};

export const Page: Story = {
  render: () => <SkeletonPage />,
};
