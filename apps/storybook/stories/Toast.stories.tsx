import type { Meta, StoryObj } from "@storybook/react";
import { BlockingLoadingProvider, Button, Toaster, blockingToast, toast } from "@dsnewline/ui";

const meta = {
  title: "Feedback/Toast",
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <BlockingLoadingProvider>
        <div style={{ padding: 24 }}>
          <Story />
          <Toaster />
        </div>
      </BlockingLoadingProvider>
    ),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Types: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <Button onClick={() => toast("Default")}>Default</Button>
      <Button onClick={() => toast.success("Success")}>Success</Button>
      <Button onClick={() => toast.error("Error")}>Error</Button>
      <Button onClick={() => toast.warning("Warning")}>Warning</Button>
      <Button onClick={() => toast.info("Info")}>Info</Button>
    </div>
  ),
};

export const Layouts: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <Button onClick={() => toast.center("Saved")}>Center</Button>
      <Button onClick={() => toast.hud("Done")}>HUD</Button>
      <Button onClick={() => toast.island("Island")}>Island</Button>
      <Button onClick={() => toast.banner("Banner")}>Banner</Button>
    </div>
  ),
};

export const Blocking: Story = {
  render: () => (
    <Button
      onClick={() => {
        blockingToast.open({ title: "Working…", mode: "spinner" });
        window.setTimeout(() => blockingToast.success("Done"), 1400);
      }}
    >
      Blocking
    </Button>
  ),
};
