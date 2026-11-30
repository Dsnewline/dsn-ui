import type { Meta, StoryObj } from "@storybook/react";
import { AlertCircle, CheckCircle2, Info } from "@dsnewline/icons";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  TruncatedTooltip,
} from "@dsnewline/ui";

const meta = {
  title: "Overlays/Tooltip",
  component: TooltipContent,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <TooltipProvider delayDuration={200}>
        <div style={{ padding: 48, display: "flex", justifyContent: "center" }}>
          <Story />
        </div>
      </TooltipProvider>
    ),
  ],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "inverted", "glass", "outline"],
    },
    size: { control: "select", options: ["sm", "md", "lg"] },
    animation: {
      control: "select",
      options: ["fade", "scale", "slide", "spring", "none"],
    },
    side: { control: "select", options: ["top", "right", "bottom", "left"] },
    align: { control: "select", options: ["start", "center", "end"] },
    showArrow: { control: "boolean" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Hover/focus tooltips with arrow, rich content, shortcuts, status, follow-cursor and truncated helpers.",
      },
    },
  },
} satisfies Meta<typeof TooltipContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Default tooltip",
    showArrow: false,
    side: "top",
  },
  render: (args) => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Hover</Button>
      </TooltipTrigger>
      <TooltipContent {...args} />
    </Tooltip>
  ),
};

export const Arrow: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Arrow</Button>
      </TooltipTrigger>
      <TooltipContent showArrow>With arrow</TooltipContent>
    </Tooltip>
  ),
};

export const Rich: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Rich</Button>
      </TooltipTrigger>
      <TooltipContent
        size="lg"
        maxWidth={280}
        icon={<Info />}
        title="Profile"
        description="Name, role and contact details."
      />
    </Tooltip>
  ),
};

export const Shortcut: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Shortcut</Button>
      </TooltipTrigger>
      <TooltipContent title="Command palette" shortcut="⌘+K" />
    </Tooltip>
  ),
};

export const Status: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8 }}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button size="sm" variant="outline">
            success
          </Button>
        </TooltipTrigger>
        <TooltipContent status="success" icon={<CheckCircle2 />} title="Saved" showArrow />
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button size="sm" variant="outline">
            error
          </Button>
        </TooltipTrigger>
        <TooltipContent status="error" icon={<AlertCircle />} title="Failed" showArrow />
      </Tooltip>
    </div>
  ),
};

export const FollowCursor: Story = {
  render: () => (
    <Tooltip followCursor delayDuration={0}>
      <TooltipTrigger asChild>
        <Button variant="outline">Move mouse</Button>
      </TooltipTrigger>
      <TooltipContent variant="inverted">Following cursor</TooltipContent>
    </Tooltip>
  ),
};

export const Truncated: Story = {
  render: () => (
    <div style={{ width: 160, border: "1px solid var(--border)", padding: 8, borderRadius: 8 }}>
      <TruncatedTooltip content="Full long card title that truncates">
        Full long card title that truncates
      </TruncatedTooltip>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <span style={{ display: "inline-flex" }}>
          <Button disabled>Save</Button>
        </span>
      </TooltipTrigger>
      <TooltipContent status="warning" showArrow>
        You don’t have permission to save
      </TooltipContent>
    </Tooltip>
  ),
};

export const AvatarTip: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <button type="button" style={{ borderRadius: 9999, border: 0, padding: 0, background: "transparent" }}>
          <Avatar size="md" name="Ada Lovelace">
            <AvatarImage src="https://i.pravatar.cc/80?u=ada-lovelace" alt="Ada Lovelace" />
            <AvatarFallback name="Ada Lovelace" />
          </Avatar>
        </button>
      </TooltipTrigger>
      <TooltipContent size="lg" variant="glass" maxWidth={260}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Avatar size="sm" name="Ada Lovelace">
            <AvatarImage src="https://i.pravatar.cc/80?u=ada-lovelace" alt="" />
            <AvatarFallback name="Ada Lovelace" />
          </Avatar>
          <div>
            <div style={{ fontWeight: 600 }}>Ada Lovelace</div>
            <div style={{ fontSize: 11, opacity: 0.8 }}>ada@dsn.dev · Design</div>
          </div>
        </div>
      </TooltipContent>
    </Tooltip>
  ),
};

export const Instant: Story = {
  render: () => (
    <Tooltip delayDuration={0}>
      <TooltipTrigger asChild>
        <Button variant="outline">Instant</Button>
      </TooltipTrigger>
      <TooltipContent animation="fade">No delay</TooltipContent>
    </Tooltip>
  ),
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {(["default", "inverted", "glass", "outline"] as const).map((variant) => (
        <Tooltip key={variant}>
          <TooltipTrigger asChild>
            <Button size="sm" variant="outline">
              {variant}
            </Button>
          </TooltipTrigger>
          <TooltipContent variant={variant} showArrow>
            {variant}
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  ),
};
