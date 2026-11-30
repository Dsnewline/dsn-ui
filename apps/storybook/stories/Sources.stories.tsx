import type { Meta, StoryObj } from "@storybook/react";
import { Source, Sources, SourcesCitation } from "@dsnewline/ui";

const sources = [
  {
    href: "https://nextjs.org/docs/app/api-reference/components/image",
    title: "Image component",
    description: "Remote patterns and sizes in the App Router.",
  },
  {
    href: "https://vercel.com/docs/image-optimization",
    title: "Image Optimization",
    description: "Edge resizing and caching behavior.",
  },
  {
    href: "https://web.dev/articles/lcp",
    title: "Largest Contentful Paint",
    description: "Why hero images dominate perceived load time.",
  },
  {
    href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img",
    title: "HTML img element",
    description: "Native loading and decoding attributes.",
  },
  {
    href: "https://www.w3.org/TR/WCAG22/#non-text-content",
    title: "WCAG non-text content",
    description: "Alt text for informative images.",
  },
] as const;

const meta = {
  title: "AI Elements/Sources",
  component: Sources,
  tags: ["autodocs"],
  args: {
    title: "4 sources",
    defaultOpen: true,
    size: "md",
    variant: "default",
    limit: 4,
  },
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    variant: { control: "select", options: ["default", "minimal", "card"] },
  },
} satisfies Meta<typeof Sources>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Group: Story = {
  render: (args) => (
    <Sources {...args} sources={sources.slice(0, 4)}>
      {null}
    </Sources>
  ),
};

export const Children: Story = {
  render: (args) => (
    <Sources {...args} title="2 sources">
      <Source href={sources[0].href} title={sources[0].title} description="nextjs.org" />
      <Source href={sources[1].href} title={sources[1].title} description="vercel.com" />
    </Sources>
  ),
};

export const Overflow: Story = {
  args: { title: "5 sources", limit: 4 },
  render: (args) => <Sources {...args} sources={[...sources]} />,
};

export const InlineCitation: Story = {
  render: () => (
    <p className="text-sm text-foreground">
      Image optimization dominates build time
      <SourcesCitation index={1} href={sources[0].href} title={sources[0].title} description={sources[0].description} />
      and hurts LCP
      <SourcesCitation index={2} href={sources[2].href} title={sources[2].title} description={sources[2].description} />.
    </p>
  ),
};

export const Compact: Story = {
  args: { size: "sm", variant: "minimal" },
  render: (args) => <Sources {...args} sources={sources.slice(0, 4)} />,
};
