"use client";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  AvatarStatus,
  AvatarUpload,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  Label,
  Separator,
  SkeletonCard,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Carousel,
  CarouselContent,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  Image,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  toast,
  Flag,
  CountrySelect,
  PhoneInput,
  MultiSelect,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@dsnewline/ui";
import { ArrowRight, Download, Globe, Plus, Search } from "@dsnewline/icons";

export function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button>Default</Button>
      <Button variant="secondary" before={<Plus />}>
        Add
      </Button>
      <Button variant="outline" after={<ArrowRight />}>
        Next
      </Button>
      <Button loading>Loading</Button>
    </div>
  );
}

export function InputDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Input before={<Search />} clearable placeholder="Search" />
      <Input floating label="Email" />
      <Input loading defaultValue="Saving…" />
    </div>
  );
}

export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Make changes to your profile here.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 py-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" defaultValue="DSNewLine" />
        </div>
        <DialogFooter>
          <Button>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function CheckboxDemo() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Checkbox id="newsletter" defaultChecked />
        <Label htmlFor="newsletter">Subscribe</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="terms-demo" />
        <Label htmlFor="terms-demo">Accept terms</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="locked-demo" locked defaultChecked />
        <Label htmlFor="locked-demo">Locked plan</Label>
      </div>
    </div>
  );
}

export function SwitchDemo() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <Switch id="airplane" defaultChecked />
        <Label htmlFor="airplane">Airplane mode</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="wifi-demo" />
        <Label htmlFor="wifi-demo">Wi‑Fi</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="locked-sw" locked defaultChecked />
        <Label htmlFor="locked-sw">Locked policy</Label>
      </div>
    </div>
  );
}

export function BadgeDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>Default</Badge>
      <Badge variant="success" dot>
        Online
      </Badge>
      <Badge variant="info" loading appearance="soft">
        Syncing
      </Badge>
      <Badge variant="warning" appearance="soft">
        Warning
      </Badge>
      <Badge variant="destructive">Error</Badge>
    </div>
  );
}

export function SelectDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Select defaultValue="apple">
        <SelectTrigger before={<Globe />} className="w-full">
          <SelectValue placeholder="Fruit" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="orange">Orange</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
        </SelectContent>
      </Select>
      <MultiSelect
        multiple
        defaultValue={["ada"]}
        placeholder="Team"
        emptyText="Nothing found"
        options={[
          {
            value: "ada",
            label: "Ada",
            avatarSrc: "https://i.pravatar.cc/80?u=ada-lovelace",
            avatarFallback: "A",
          },
          {
            value: "alan",
            label: "Alan",
            avatarSrc: "https://i.pravatar.cc/80?u=alan-turing",
            avatarFallback: "A",
          },
        ]}
      />
    </div>
  );
}

export function CardDemo() {
  return (
    <div className="grid w-full max-w-lg gap-3 sm:grid-cols-2">
      <Card hoverable>
        <CardHeader>
          <CardTitle>Project Alpha</CardTitle>
          <CardDescription>Design system</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Grouped content and actions</p>
        </CardContent>
      </Card>
      <Card size="sm" variant="soft" hoverable>
        <CardHeader>
          <CardDescription>Revenue</CardDescription>
          <CardTitle className="text-xl">$48.2k</CardTitle>
        </CardHeader>
      </Card>
    </div>
  );
}

export function AvatarDemo() {
  return (
    <div className="flex flex-wrap items-end gap-4">
      <Avatar size="lg" name="Ada Lovelace" colorFromName>
        <AvatarImage src="https://i.pravatar.cc/120?u=ada-lovelace" alt="Ada Lovelace" />
        <AvatarFallback name="Ada Lovelace" />
        <AvatarStatus status="online" />
      </Avatar>
      <AvatarUpload
        size="lg"
        name="You"
        src="https://i.pravatar.cc/120?u=grace-hopper"
        changeLabel="Change"
      />
    </div>
  );
}

export function TabsDemo() {
  return (
    <Tabs defaultValue="one" variant="segmented" animation="spring">
      <TabsList>
        <TabsTrigger value="one">Account</TabsTrigger>
        <TabsTrigger value="two" badge={2}>
          Password
        </TabsTrigger>
        <TabsTrigger value="three">Team</TabsTrigger>
      </TabsList>
      <TabsContent value="one">Account settings</TabsContent>
      <TabsContent value="two">Password settings</TabsContent>
      <TabsContent value="three">Team members</TabsContent>
    </Tabs>
  );
}

export function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Hover</Button>
      </TooltipTrigger>
      <TooltipContent showArrow shortcut="⌘+K">
        Tooltip content
      </TooltipContent>
    </Tooltip>
  );
}

export function CarouselDemo() {
  return (
    <Carousel className="w-full max-w-md" loop arrows="hover">
      <CarouselContent>
        {["One", "Two", "Three"].map((label) => (
          <CarouselItem key={label}>
            <div className="flex h-36 items-center justify-center rounded-xl border border-border bg-muted text-sm font-medium">
              {label}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselIndicators />
    </Carousel>
  );
}

export function ImageDemo() {
  return (
    <Image
      className="w-full max-w-md"
      gap={3}
      radius="lg"
      maxHeight={320}
      items={[
        {
          src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop",
          width: 800,
          height: 600,
          alt: "Abstract 1",
        },
        {
          src: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=600&h=900&fit=crop",
          width: 600,
          height: 900,
          alt: "Abstract 2",
        },
        {
          src: "https://images.unsplash.com/photo-1557683316-973673baf926?w=800&h=600&fit=crop",
          width: 800,
          height: 600,
          alt: "Abstract 3",
        },
      ]}
    />
  );
}

export function DropdownMenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Profile</DropdownMenuItem>
        <DropdownMenuItem>Billing</DropdownMenuItem>
        <DropdownMenuItem>Sign out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function SeparatorDemo() {
  return (
    <div className="w-full max-w-sm space-y-3">
      <div className="text-sm text-muted-foreground">Above</div>
      <Separator />
      <Separator variant="dashed" />
      <Separator variant="text" label="or" />
      <div className="text-sm text-muted-foreground">Below</div>
    </div>
  );
}

export function SkeletonDemo() {
  return <SkeletonCard className="w-full max-w-sm" />;
}

export function ToastDemo() {
  return (
    <Button
      onClick={() =>
        toast("Event created", {
          description: "Sunday, December 03, 2026 at 9:00 AM",
        })
      }
    >
      Show toast
    </Button>
  );
}

export function FlagDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Flag country="RU" size={28} />
      <Flag country="US" size={28} />
      <Flag country="GB" size={28} variant="square" />
      <Flag country="DE" size={28} />
      <Flag country="JP" size={28} />
    </div>
  );
}

export function CountrySelectDemo() {
  return (
    <div className="w-full max-w-sm">
      <CountrySelect defaultValue="RU" locale="ru" priorityCountries={["RU", "BY", "KZ"]} />
    </div>
  );
}

export function PhoneInputDemo() {
  return (
    <div className="w-full max-w-md">
      <PhoneInput defaultCountry="RU" locale="ru" international />
    </div>
  );
}

export const componentDemos: Record<string, React.ComponentType> = {
  button: ButtonDemo,
  input: InputDemo,
  dialog: DialogDemo,
  checkbox: CheckboxDemo,
  switch: SwitchDemo,
  badge: BadgeDemo,
  select: SelectDemo,
  card: CardDemo,
  avatar: AvatarDemo,
  tabs: TabsDemo,
  tooltip: TooltipDemo,
  carousel: CarouselDemo,
  image: ImageDemo,
  "dropdown-menu": DropdownMenuDemo,
  separator: SeparatorDemo,
  skeleton: SkeletonDemo,
  toast: ToastDemo,
  flag: FlagDemo,
  "country-select": CountrySelectDemo,
  "phone-input": PhoneInputDemo,
};

