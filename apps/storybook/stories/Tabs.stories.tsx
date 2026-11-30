import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Bell, Home, Plus, Settings, User } from "@dsnewline/icons";
import {
  Button,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@dsnewline/ui";
import { fn } from "storybook/test";

const meta = {
  title: "Navigation/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  args: {
    defaultValue: "one",
    variant: "segmented",
    size: "md",
    animation: "spring",
    orientation: "horizontal",
    fullWidth: false,
    loading: false,
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["segmented", "underline", "pill", "outline"],
    },
    size: { control: "select", options: ["xs", "sm", "md", "lg"] },
    animation: {
      control: "select",
      options: ["spring", "slide", "fade", "scale", "none"],
    },
    orientation: { control: "select", options: ["horizontal", "vertical"] },
    fullWidth: { control: "boolean" },
    loading: { control: "boolean" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Unified Tabs API with segmented / underline / pill / outline visuals, scrollable, closable, and directional content motion.",
      },
    },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

function DemoPanels() {
  return (
    <>
      <TabsContent value="one">Account settings</TabsContent>
      <TabsContent value="two">Password settings</TabsContent>
      <TabsContent value="three">Team members</TabsContent>
    </>
  );
}

export const Segmented: Story = {
  args: { variant: "segmented" },
  render: (args) => (
    <Tabs {...args}>
      <TabsList>
        <TabsTrigger value="one">Account</TabsTrigger>
        <TabsTrigger value="two">Password</TabsTrigger>
        <TabsTrigger value="three">Team</TabsTrigger>
      </TabsList>
      <DemoPanels />
    </Tabs>
  ),
};

export const Underline: Story = {
  args: { variant: "underline" },
  render: (args) => (
    <Tabs {...args}>
      <TabsList>
        <TabsTrigger value="one">Overview</TabsTrigger>
        <TabsTrigger value="two">Activity</TabsTrigger>
        <TabsTrigger value="three">Settings</TabsTrigger>
      </TabsList>
      <DemoPanels />
    </Tabs>
  ),
};

export const Pill: Story = {
  args: { variant: "pill" },
  render: (args) => (
    <Tabs {...args}>
      <TabsList>
        <TabsTrigger value="one">Day</TabsTrigger>
        <TabsTrigger value="two">Week</TabsTrigger>
        <TabsTrigger value="three">Month</TabsTrigger>
      </TabsList>
      <DemoPanels />
    </Tabs>
  ),
};

export const Outline: Story = {
  args: { variant: "outline" },
  render: (args) => (
    <Tabs {...args}>
      <TabsList>
        <TabsTrigger value="one">Design</TabsTrigger>
        <TabsTrigger value="two">Code</TabsTrigger>
        <TabsTrigger value="three">Docs</TabsTrigger>
      </TabsList>
      <DemoPanels />
    </Tabs>
  ),
};

export const Vertical: Story = {
  args: { orientation: "vertical", variant: "underline" },
  render: (args) => (
    <Tabs {...args} className="min-h-40">
      <TabsList>
        <TabsTrigger value="one">General</TabsTrigger>
        <TabsTrigger value="two">Security</TabsTrigger>
        <TabsTrigger value="three">Billing</TabsTrigger>
      </TabsList>
      <DemoPanels />
    </Tabs>
  ),
};

export const Icons: Story = {
  render: (args) => (
    <Tabs {...args} defaultValue="home">
      <TabsList>
        <TabsTrigger value="home" icon={<Home />} aria-label="Home" />
        <TabsTrigger value="user" icon={<User />} aria-label="Profile" />
        <TabsTrigger value="bell" icon={<Bell />} aria-label="Alerts" />
        <TabsTrigger value="settings" icon={<Settings />} aria-label="Settings" />
      </TabsList>
      <TabsContent value="home">Home</TabsContent>
      <TabsContent value="user">Profile</TabsContent>
      <TabsContent value="bell">Alerts</TabsContent>
      <TabsContent value="settings">Settings</TabsContent>
    </Tabs>
  ),
};

export const Badges: Story = {
  args: { variant: "underline", defaultValue: "inbox" },
  render: (args) => (
    <Tabs {...args}>
      <TabsList>
        <TabsTrigger value="inbox" badge={12}>
          Inbox
        </TabsTrigger>
        <TabsTrigger value="mentions" badge={3}>
          Mentions
        </TabsTrigger>
        <TabsTrigger value="done" badge={0}>
          Done
        </TabsTrigger>
      </TabsList>
      <TabsContent value="inbox">Inbox</TabsContent>
      <TabsContent value="mentions">Mentions</TabsContent>
      <TabsContent value="done">Done</TabsContent>
    </Tabs>
  ),
};

export const Scrollable: Story = {
  args: { variant: "underline", defaultValue: "t1" },
  render: (args) => (
    <div style={{ maxWidth: 320 }}>
      <Tabs {...args}>
        <TabsList scrollable>
          {Array.from({ length: 10 }, (_, i) => (
            <TabsTrigger key={i} value={`t${i + 1}`}>
              Tab {i + 1}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="t1">Hover for arrows</TabsContent>
      </Tabs>
    </div>
  ),
};

export const Closable: Story = {
  render: function ClosableStory() {
    const [tabs, setTabs] = useState([
      { value: "main", label: "Main" },
      { value: "docs", label: "Docs" },
      { value: "api", label: "API" },
    ]);
    const [active, setActive] = useState("main");
    return (
      <Tabs value={active} onValueChange={setActive} variant="underline">
        <TabsList>
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              closable
              onClose={() => {
                setTabs((prev) => {
                  const next = prev.filter((t) => t.value !== tab.value);
                  if (active === tab.value) setActive(next[0]?.value ?? "");
                  return next;
                });
              }}
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value}>
            {tab.label}
          </TabsContent>
        ))}
      </Tabs>
    );
  },
};

export const Dynamic: Story = {
  render: function DynamicStory() {
    const [tabs, setTabs] = useState([
      { value: "a", label: "Tab A" },
      { value: "b", label: "Tab B" },
      { value: "c", label: "Tab C" },
    ]);
    const [active, setActive] = useState("a");
    const [seq, setSeq] = useState(4);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <Button
          size="sm"
          before={<Plus />}
          onClick={() => {
            const value = `t${seq}`;
            setTabs((prev) => [...prev, { value, label: `Tab ${seq}` }]);
            setSeq((n) => n + 1);
            setActive(value);
          }}
        >
          Add tab
        </Button>
        <Tabs
          value={active}
          onValueChange={setActive}
          onReorder={(order) => {
            setTabs((prev) =>
              order
                .map((value) => prev.find((t) => t.value === value))
                .filter(Boolean) as typeof prev,
            );
            fn()(order);
          }}
        >
          <TabsList scrollable>
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                closable
                draggableTab
                onClose={() => {
                  setTabs((prev) => {
                    const next = prev.filter((t) => t.value !== tab.value);
                    if (active === tab.value) setActive(next[0]?.value ?? "");
                    return next;
                  });
                }}
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {tabs.map((tab) => (
            <TabsContent key={tab.value} value={tab.value}>
              {tab.label} — drag to reorder
            </TabsContent>
          ))}
        </Tabs>
      </div>
    );
  },
};

export const FullWidth: Story = {
  args: { fullWidth: true },
  render: (args) => (
    <Tabs {...args}>
      <TabsList>
        <TabsTrigger value="one">One</TabsTrigger>
        <TabsTrigger value="two">Two</TabsTrigger>
        <TabsTrigger value="three">Three</TabsTrigger>
      </TabsList>
      <DemoPanels />
    </Tabs>
  ),
};

export const Navigation: Story = {
  args: { variant: "underline", defaultValue: "docs" },
  render: (args) => (
    <Tabs {...args}>
      <TabsList>
        <TabsTrigger value="docs" asChild>
          <a href="#docs">Docs</a>
        </TabsTrigger>
        <TabsTrigger value="api" asChild>
          <a href="#api">API</a>
        </TabsTrigger>
        <TabsTrigger value="guide" asChild>
          <a href="#guide">Guide</a>
        </TabsTrigger>
      </TabsList>
      <TabsContent value="docs">asChild + anchor / Link</TabsContent>
      <TabsContent value="api">API</TabsContent>
      <TabsContent value="guide">Guide</TabsContent>
    </Tabs>
  ),
};

export const Animations: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {(["spring", "slide", "fade", "scale", "none"] as const).map((animation) => (
        <Tabs key={animation} defaultValue="one" animation={animation}>
          <div style={{ fontSize: 12, marginBottom: 8, opacity: 0.7 }}>{animation}</div>
          <TabsList>
            <TabsTrigger value="one">A</TabsTrigger>
            <TabsTrigger value="two">B</TabsTrigger>
            <TabsTrigger value="three">C</TabsTrigger>
          </TabsList>
          <DemoPanels />
        </Tabs>
      ))}
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <Tabs defaultValue="one">
      <TabsList>
        <TabsTrigger value="one">Active</TabsTrigger>
        <TabsTrigger value="two" disabled>
          Disabled
        </TabsTrigger>
        <TabsTrigger value="three" loading>
          Loading
        </TabsTrigger>
      </TabsList>
      <DemoPanels />
    </Tabs>
  ),
};
