export type RegistryItemType = "registry:ui" | "registry:block" | "registry:hook" | "registry:lib";

export type RegistryItem = {
  name: string;
  type: RegistryItemType;
  title: string;
  description: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files: Array<{
    path: string;
    type: RegistryItemType;
    target?: string;
  }>;
  categories?: string[];
};

export type Registry = {
  name: string;
  homepage: string;
  items: RegistryItem[];
};

export function getRegistryItem(registry: Registry, name: string): RegistryItem | undefined {
  return registry.items.find((item) => item.name === name);
}

export function listRegistryItems(registry: Registry, type?: RegistryItemType): RegistryItem[] {
  if (!type) return registry.items;
  return registry.items.filter((item) => item.type === type);
}
