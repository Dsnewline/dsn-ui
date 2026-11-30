import type { Meta, StoryObj } from "@storybook/react";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
  AvatarInteractive,
  AvatarPlaceholder,
  AvatarRing,
  AvatarSkeleton,
  AvatarStatus,
  AvatarUpload,
  AvatarWithText,
} from "@dsnewline/ui";
import { fn } from "storybook/test";

const meta = {
  title: "Data Display/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  args: {
    size: "md",
    shape: "circle",
    name: "Ada Lovelace",
    colorFromName: false,
    interactive: false,
  },
  argTypes: {
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl", "2xl", "3xl"],
    },
    shape: {
      control: "select",
      options: ["circle", "rounded", "square"],
    },
    ring: {
      control: "select",
      options: [false, true, "gradient"],
    },
    colorFromName: { control: "boolean" },
    interactive: { control: "boolean" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "User avatars with photo, initials, status, groups, upload overlay, rings, and more.",
      },
    },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Image: Story = {
  render: (args) => (
    <Avatar {...args}>
      <AvatarImage src="https://i.pravatar.cc/160?u=ada-lovelace" alt="Ada Lovelace" />
      <AvatarFallback name="Ada Lovelace" />
    </Avatar>
  ),
};

export const Fallback: Story = {
  args: { colorFromName: true, size: "lg" },
  render: (args) => (
    <Avatar {...args}>
      <AvatarFallback name={args.name ?? "Ada Lovelace"} />
    </Avatar>
  ),
};

export const Placeholder: Story = {
  args: { size: "lg" },
  render: (args) => (
    <Avatar {...args}>
      <AvatarPlaceholder />
    </Avatar>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 12, flexWrap: "wrap" }}>
      {(["xs", "sm", "md", "lg", "xl", "2xl", "3xl"] as const).map((size) => (
        <Avatar key={size} size={size} name="Ada Lovelace" colorFromName>
          <AvatarImage src="https://i.pravatar.cc/160?u=ada-lovelace" alt="" />
          <AvatarFallback name="Ada Lovelace" />
        </Avatar>
      ))}
    </div>
  ),
};

export const Shapes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      {(["circle", "rounded", "square"] as const).map((shape) => (
        <Avatar key={shape} size="xl" shape={shape} name="Grace Hopper">
          <AvatarImage src="https://i.pravatar.cc/160?u=grace-hopper" alt="" />
          <AvatarFallback name="Grace Hopper" />
        </Avatar>
      ))}
    </div>
  ),
};

export const Status: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16 }}>
      {(["online", "away", "busy", "offline"] as const).map((status) => (
        <Avatar key={status} size="lg" name="Ada Lovelace">
          <AvatarImage src="https://i.pravatar.cc/160?u=ada-lovelace" alt="" />
          <AvatarFallback name="Ada Lovelace" />
          <AvatarStatus status={status} />
        </Avatar>
      ))}
    </div>
  ),
};

export const Badge: Story = {
  render: () => (
    <Avatar size="xl" name="Ada Lovelace">
      <AvatarImage src="https://i.pravatar.cc/160?u=ada-lovelace" alt="" />
      <AvatarFallback name="Ada Lovelace" />
      <AvatarBadge verified aria-label="Verified" />
    </Avatar>
  ),
};

export const Group: Story = {
  render: () => (
    <AvatarGroup max={3} size="lg">
      {["ada-lovelace", "alan-turing", "grace-hopper", "linus-torvalds", "katherine"].map(
        (id) => (
          <Avatar key={id} name={id}>
            <AvatarImage src={`https://i.pravatar.cc/120?u=${id}`} alt={id} />
            <AvatarFallback>{id.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
        ),
      )}
    </AvatarGroup>
  ),
};

export const Upload: Story = {
  render: () => (
    <AvatarUpload
      size="2xl"
      name="Profile"
      src="https://i.pravatar.cc/160?u=ada-lovelace"
      changeLabel="Change photo"
      onFileChange={fn()}
    />
  ),
};

export const WithText: Story = {
  render: () => (
    <AvatarWithText
      name="Ada Lovelace"
      description="Mathematician · analyst"
      src="https://i.pravatar.cc/120?u=ada-lovelace"
      size="lg"
    />
  ),
};

export const Skeleton: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12 }}>
      {(["sm", "md", "lg", "xl"] as const).map((size) => (
        <AvatarSkeleton key={size} size={size} />
      ))}
    </div>
  ),
};

export const Ring: Story = {
  render: () => (
    <AvatarRing size="xl" name="Ada Lovelace">
      <AvatarImage src="https://i.pravatar.cc/160?u=ada-lovelace" alt="" />
      <AvatarFallback name="Ada Lovelace" />
    </AvatarRing>
  ),
};

export const Interactive: Story = {
  render: () => (
    <AvatarInteractive size="xl" name="Linus Torvalds">
      <AvatarImage src="https://i.pravatar.cc/160?u=linus-torvalds" alt="" />
      <AvatarFallback name="Linus Torvalds" />
    </AvatarInteractive>
  ),
};
