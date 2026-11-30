import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Button, Image, ImageViewer } from "@dsnewline/ui";

const items = [
  {
    src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&h=600&fit=crop",
    width: 900,
    height: 600,
    alt: "Landscape A",
  },
  {
    src: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=700&h=1000&fit=crop",
    width: 700,
    height: 1000,
    alt: "Portrait B",
  },
  {
    src: "https://images.unsplash.com/photo-1557683316-973673baf926?w=900&h=600&fit=crop",
    width: 900,
    height: 600,
    alt: "Landscape C",
  },
  {
    src: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=800&h=800&fit=crop",
    width: 800,
    height: 800,
    alt: "Square D",
  },
  {
    src: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=900&h=600&fit=crop",
    width: 900,
    height: 600,
    alt: "Landscape E",
  },
];

const meta = {
  title: "Data Display/Image",
  component: Image,
  tags: ["autodocs"],
  args: {
    gap: 3,
    radius: "lg",
    maxHeight: 360,
    max: 4,
    items,
  },
} satisfies Meta<typeof Image>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Mixed: Story = {
  args: { items: items.slice(0, 3) },
};

export const Overflow: Story = {
  args: { max: 4, items },
};

export const Single: Story = {
  args: { items: [items[0]!] },
};

export const Viewer: Story = {
  render: function ViewerStory() {
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 420 }}>
        <Image
          gap={3}
          radius="lg"
          maxHeight={280}
          viewer={false}
          items={items.slice(0, 4)}
          onItemClick={(i) => {
            setIndex(i);
            setOpen(true);
          }}
        />
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            setIndex(0);
            setOpen(true);
          }}
        >
          Open ImageViewer
        </Button>
        <ImageViewer
          open={open}
          onOpenChange={setOpen}
          items={items}
          index={index}
          onIndexChange={setIndex}
        />
      </div>
    );
  },
};
