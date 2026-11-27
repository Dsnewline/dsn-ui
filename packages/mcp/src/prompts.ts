import type { ComponentRegistry } from "./registry-types.js";
import { DSN_UI_RULES } from "./instructions.js";

export type PromptMessage = {
  role: "user";
  content: { type: "text"; text: string };
};

function exportsOf(registry: ComponentRegistry): Set<string> {
  return new Set(registry.components.flatMap((component) => component.exports));
}

function useThese(registry: ComponentRegistry, names: string[]): string[] {
  const available = exportsOf(registry);
  return names.filter((name) => available.has(name));
}

function header(locale: "en" | "ru" | undefined, details?: string): string {
  const language = locale === "ru" ? "Answer the user in Russian." : "Answer the user in English unless they wrote in another language.";
  const extra = details?.trim() ? `\nAdditional requirements:\n${details.trim()}` : "";
  return `${DSN_UI_RULES}\n\n${language}${extra}\n`;
}

function componentList(registry: ComponentRegistry): string {
  return registry.components
    .map((component) => `- ${component.name} (${component.availability}): ${component.exports.join(", ")}`)
    .join("\n");
}

export function buildPrompt(
  registry: ComponentRegistry,
  name: string,
  args: { locale?: "en" | "ru"; details?: string },
): { description: string; messages: PromptMessage[] } | undefined {
  const text = (body: string) => ({
    messages: [{ role: "user" as const, content: { type: "text" as const, text: body } }],
  });
  const available = exportsOf(registry);
  const head = header(args.locale, args.details);

  switch (name) {
    case "create-form": {
      const used = useThese(registry, ["Card", "CardHeader", "CardTitle", "CardContent", "CardFooter", "Label", "Input", "Checkbox", "Switch", "Button"]);
      return {
        description: "Create an accessible form with existing DSN UI fields and buttons.",
        ...text(`${head}
Build a form using only these DSN UI exports: ${used.join(", ")}.
Associate every field with a Label. Show disabled and loading on the submit Button only if those props exist.
Do not add a form library component that is not in the registry.

Registry:
${componentList(registry)}`),
      };
    }
    case "create-dashboard": {
      const used = useThese(registry, ["Card", "CardHeader", "CardTitle", "CardDescription", "CardContent", "Tabs", "TabsList", "TabsTrigger", "TabsContent", "Badge", "Skeleton", "Avatar", "Separator"]);
      return {
        description: "Create a dashboard layout from existing DSN UI components.",
        ...text(`${head}
Build a responsive dashboard using: ${used.join(", ")}.
Use semantic tokens for surfaces. Provide a loading state with Skeleton.
Do not invent a Chart or Stat component.

Registry:
${componentList(registry)}`),
      };
    }
    case "create-auth-page": {
      const used = useThese(registry, ["Card", "CardHeader", "CardTitle", "CardDescription", "CardContent", "CardFooter", "Label", "Input", "Button", "Separator"]);
      return {
        description: "Create a sign-in screen with DSN UI.",
        ...text(`${head}
Build a sign-in screen using: ${used.join(", ")}.
Include email and password fields with labels, a submit Button, and visible focus styles.
Do not invent an AuthForm component.

Registry:
${componentList(registry)}`),
      };
    }
    case "create-settings-page": {
      const used = useThese(registry, ["Card", "CardHeader", "CardTitle", "CardContent", "Label", "Input", "Switch", "Checkbox", "Button", "Separator", "Tabs", "TabsList", "TabsTrigger", "TabsContent"]);
      return {
        description: "Create a settings page with DSN UI controls.",
        ...text(`${head}
Build a settings page using: ${used.join(", ")}.
Group related settings. Use Switch for boolean preferences and Input for text.
Keep light and dark theme support through tokens.

Registry:
${componentList(registry)}`),
      };
    }
    case "create-chat-interface": {
      const used = useThese(registry, ["Avatar", "AvatarFallback", "Badge", "Button", "Card", "CardContent", "Input", "Separator"]);
      const scroll = available.has("ScrollArea")
        ? "Use ScrollArea for the message list."
        : "DSN UI has no ScrollArea component. Use a div with overflow-y-auto and design tokens for the message list.";
      return {
        description: "Create a chat layout with existing DSN UI components.",
        ...text(`${head}
Build a chat layout using: ${used.join(", ")}.
${scroll}
Each message can show Avatar and text. The composer is an Input plus a Button.
Do not invent Message, ChatList, or Bubble components.

Registry:
${componentList(registry)}`),
      };
    }
    case "create-data-table": {
      const used = useThese(registry, ["Badge", "Button", "Checkbox", "DropdownMenu", "DropdownMenuTrigger", "DropdownMenuContent", "DropdownMenuItem", "Skeleton", "Input"]);
      const table = available.has("DataTable") || available.has("Table");
      return {
        description: "Create a data table using real DSN UI components.",
        ...text(`${head}
${table ? "A table component exists in the registry. Use get_component_api before writing it." : "DSN UI has no DataTable or Table component. Compose a native <table> and style it with design tokens."}
Use these existing components around the table: ${used.join(", ")}.
Include a row selection Checkbox only if Checkbox is in the list, a Badge for status, and Skeleton while loading.
Do not invent column helper APIs.

Registry:
${componentList(registry)}`),
      };
    }
    case "create-admin-panel": {
      const used = useThese(registry, ["Button", "Input", "Card", "Tabs", "Badge", "Avatar", "DropdownMenu", "DropdownMenuTrigger", "DropdownMenuContent", "DropdownMenuItem", "Separator", "Dialog", "DialogContent", "DialogHeader", "DialogTitle", "DialogTrigger", "Skeleton"]);
      return {
        description: "Create an admin panel shell with DSN UI.",
        ...text(`${head}
Build an admin shell using: ${used.join(", ")}.
Include a sidebar or top bar made from tokens and existing components, a content area, and one Dialog for a create action.
Do not invent Sidebar, Navbar, or DataGrid components.

Registry:
${componentList(registry)}`),
      };
    }
    case "migrate-to-dsn-ui":
      return {
        description: "Migrate an existing interface to DSN UI without inventing APIs.",
        ...text(`${head}
Migrate the current UI to DSN UI.
Replace custom buttons, inputs, dialogs, and menus with registry components.
Call get_migration_guide before changing version-specific APIs.
Keep behavior, then validate imports with validate_usage.

Registry:
${componentList(registry)}`),
      };
    case "review-ui":
      return {
        description: "Review UI code against the DSN UI registry and tokens.",
        ...text(`${head}
Review the UI code.
Flag duplicate components, imports that are not from @dsnewline/ui, unknown props, hardcoded colors, missing labels, and theme bugs.
Cite the registry component name for each finding. Do not propose components that are absent from the registry.

Registry:
${componentList(registry)}`),
      };
    case "improve-accessibility":
      return {
        description: "Improve accessibility using documented DSN UI rules.",
        ...text(`${head}
Improve accessibility.
Use get_component_api accessibility notes for each component you touch.
Icon-only Button needs aria-label. Keep keyboard focus visible through the ring token.
Do not remove Radix semantics or add fake ARIA that the component already implements.

Registry:
${componentList(registry)}`),
      };
    default:
      return undefined;
  }
}
