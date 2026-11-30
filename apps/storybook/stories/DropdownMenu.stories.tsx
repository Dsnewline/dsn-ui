import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import {
  Bell,
  Copy,
  CreditCard,
  LogOut,
  Moon,
  Settings,
  Trash2,
  User,
  UserPlus,
} from "@dsnewline/icons";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
  DropdownMenu,
  DropdownMenuAccount,
  DropdownMenuCheckboxItem,
  DropdownMenuColorItem,
  DropdownMenuContent,
  DropdownMenuEmpty,
  DropdownMenuFooter,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSearch,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuSwitchItem,
  DropdownMenuTrigger,
} from "@dsnewline/ui";

const meta = {
  title: "Overlays/DropdownMenu",
  component: DropdownMenuContent,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ padding: 48, display: "flex", justifyContent: "center" }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          "Action menus with icons, search, multi-select, nested subs, switches, colors, account header and context menu.",
      },
    },
  },
} satisfies Meta<typeof DropdownMenuContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>Profile</DropdownMenuItem>
        <DropdownMenuItem>Settings</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Sign out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const IconsAndShortcuts: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Icons</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem icon={<User />} shortcut="⇧⌘P">
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem icon={<Settings />} shortcut="⌘,">
          Settings
        </DropdownMenuItem>
        <DropdownMenuItem icon={<Bell />}>Notifications</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem icon={<LogOut />}>Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const CheckboxAndRadio: Story = {
  render: function Render() {
    const [bookmarks, setBookmarks] = useState(true);
    const [position, setPosition] = useState("bottom");
    return (
      <div style={{ display: "flex", gap: 12 }}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Checkbox</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuCheckboxItem checked={bookmarks} onCheckedChange={setBookmarks}>
              Bookmarks
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem checked>URLs</DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Radio</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
              <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  },
};

export const MultiSelectFooter: Story = {
  render: function Render() {
    const [selected, setSelected] = useState<string[]>(["Design"]);
    const options = ["Design", "Engineering", "Marketing"];
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Teams · {selected.length}</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="min-w-[14rem]">
          {options.map((option) => (
            <DropdownMenuCheckboxItem
              key={option}
              checked={selected.includes(option)}
              onSelect={(event) => event.preventDefault()}
              onCheckedChange={(checked) =>
                setSelected((prev) =>
                  checked ? [...prev, option] : prev.filter((item) => item !== option),
                )
              }
            >
              {option}
            </DropdownMenuCheckboxItem>
          ))}
          <DropdownMenuFooter
            count={selected.length}
            onReset={() => setSelected([])}
            onApply={() => undefined}
          />
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
};

export const Searchable: Story = {
  render: function Render() {
    const items = ["Profile", "Settings", "Billing", "Team", "Support"];
    const [query, setQuery] = useState("");
    const filtered = items.filter((item) => item.toLowerCase().includes(query.toLowerCase()));
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Search</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="min-w-[14rem]">
          <DropdownMenuSearch value={query} onValueChange={setQuery} />
          {filtered.length ? (
            filtered.map((item) => <DropdownMenuItem key={item}>{item}</DropdownMenuItem>)
          ) : (
            <DropdownMenuEmpty />
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
};

export const Nested: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Nested</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>New file</DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Move to</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Documents</DropdownMenuItem>
            <DropdownMenuItem>Archive</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem destructive icon={<Trash2 />}>
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const Account: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="gap-2 px-2">
          <Avatar size="sm" name="Ada Lovelace" colorFromName>
            <AvatarImage src="https://i.pravatar.cc/80?u=ada" alt="" />
            <AvatarFallback name="Ada Lovelace" />
          </Avatar>
          Ada
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[16rem]">
        <DropdownMenuAccount
          name="Ada Lovelace"
          email="ada@example.com"
          src="https://i.pravatar.cc/80?u=ada"
        />
        <DropdownMenuSeparator />
        <DropdownMenuItem icon={<User />}>Profile</DropdownMenuItem>
        <DropdownMenuItem icon={<CreditCard />}>Billing</DropdownMenuItem>
        <DropdownMenuItem icon={<LogOut />}>Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const SwitchAndColor: Story = {
  render: function Render() {
    const [dark, setDark] = useState(true);
    const [color, setColor] = useState("#3b82f6");
    return (
      <div style={{ display: "flex", gap: 12 }}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Switch</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="min-w-[14rem]">
            <DropdownMenuSwitchItem
              icon={<Moon />}
              checked={dark}
              onCheckedChange={setDark}
            >
              Dark mode
            </DropdownMenuSwitchItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Color</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {["#3b82f6", "#10b981", "#f59e0b", "#f43f5e"].map((value) => (
              <DropdownMenuColorItem
                key={value}
                color={value}
                selected={color === value}
                onSelect={() => setColor(value)}
              >
                {value}
              </DropdownMenuColorItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  },
};

export const Context: Story = {
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <div
          style={{
            width: 240,
            height: 120,
            display: "grid",
            placeItems: "center",
            border: "1px dashed var(--border)",
            borderRadius: 12,
            color: "var(--muted-foreground)",
            fontSize: 14,
          }}
        >
          Right click here
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem icon={<Copy />}>Copy</ContextMenuItem>
        <ContextMenuItem icon={<UserPlus />}>Invite</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem icon={<Trash2 />} destructive>
          Delete
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
};

export const MobileSheet: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Mobile sheet</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent mobileSheet>
        <DropdownMenuLabel>Sheet under ~640px</DropdownMenuLabel>
        <DropdownMenuItem icon={<User />}>Profile</DropdownMenuItem>
        <DropdownMenuItem icon={<Settings />}>Settings</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};
