import type { Meta, StoryObj } from "@storybook/react";
import {
  Carousel,
  CarouselContent,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselThumbnails,
} from "@dsnewline/ui";

const meta = {
  title: "Data Display/Carousel",
  component: Carousel,
  tags: ["autodocs"],
  args: {
    loop: true,
    arrows: "hover",
    slidesPerView: 1,
    gap: 12,
  },
  argTypes: {
    orientation: { control: "select", options: ["horizontal", "vertical"] },
    animation: {
      control: "select",
      options: ["slide", "fade", "scale", "spring", "coverflow", "stack", "marquee", "none"],
    },
    arrows: { control: "select", options: ["always", "hover", "never"] },
  },
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

const Slide = ({ label }: { label: string }) => (
  <div
    style={{
      height: 140,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: 12,
      border: "1px solid var(--border)",
      background: "var(--muted)",
      fontSize: 14,
      fontWeight: 600,
    }}
  >
    {label}
  </div>
);

export const Default: Story = {
  render: (args) => (
    <Carousel {...args} style={{ maxWidth: 480 }}>
      <CarouselContent>
        {["One", "Two", "Three"].map((label) => (
          <CarouselItem key={label}>
            <Slide label={label} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselIndicators />
    </Carousel>
  ),
};

export const Cards: Story = {
  args: { slidesPerView: 2.2, loop: false },
  render: (args) => (
    <Carousel {...args} style={{ maxWidth: 560 }}>
      <CarouselContent>
        {Array.from({ length: 6 }, (_, i) => (
          <CarouselItem key={i}>
            <Slide label={`Card ${i + 1}`} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselIndicators variant="lines" />
    </Carousel>
  ),
};

export const Autoplay: Story = {
  args: { autoplay: true, autoplayDelay: 2500, loop: true },
  render: (args) => (
    <Carousel {...args} style={{ maxWidth: 480 }}>
      <CarouselContent>
        {["A", "B", "C", "D"].map((label) => (
          <CarouselItem key={label}>
            <Slide label={label} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselIndicators variant="progress" />
    </Carousel>
  ),
};

export const Thumbnails: Story = {
  render: (args) => (
    <Carousel {...args} style={{ maxWidth: 480 }}>
      <CarouselContent>
        {[1, 2, 3, 4].map((n) => (
          <CarouselItem key={n}>
            <img
              src={`https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=640&h=360&fit=crop&q=${n}`}
              alt=""
              style={{ width: "100%", aspectRatio: "16/10", objectFit: "cover", borderRadius: 12 }}
            />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselThumbnails>
        {[1, 2, 3, 4].map((n) => (
          <img
            key={n}
            src={`https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=160&h=100&fit=crop&q=${n}`}
            alt=""
          />
        ))}
      </CarouselThumbnails>
    </Carousel>
  ),
};

export const Coverflow: Story = {
  args: { animation: "coverflow", centered: true, slidesPerView: 1.5, loop: true },
  render: (args) => (
    <Carousel {...args} style={{ maxWidth: 560 }}>
      <CarouselContent>
        {Array.from({ length: 5 }, (_, i) => (
          <CarouselItem key={i}>
            <Slide label={`Slide ${i + 1}`} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselIndicators />
    </Carousel>
  ),
};

export const Marquee: Story = {
  args: { animation: "marquee", arrows: "never", loop: true, autoplay: true, slidesPerView: 3 },
  render: (args) => (
    <Carousel {...args}>
      <CarouselContent>
        {["DSN", "UI", "Design", "System", "Kit"].map((label) => (
          <CarouselItem key={label}>
            <Slide label={label} />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  ),
};
