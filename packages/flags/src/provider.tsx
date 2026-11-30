"use client";

import * as React from "react";

type FlagsContextValue = {
  /** Base URL where 4x3/ and 1x1/ SVG folders are served (e.g. `/flags`). */
  assetBase: string;
};

const FlagsContext = React.createContext<FlagsContextValue>({
  assetBase: "/flags",
});

export function FlagsProvider({
  assetBase = "/flags",
  children,
}: {
  assetBase?: string;
  children: React.ReactNode;
}) {
  const value = React.useMemo(() => ({ assetBase: assetBase.replace(/\/$/, "") }), [assetBase]);
  return <FlagsContext.Provider value={value}>{children}</FlagsContext.Provider>;
}

export function useFlagsConfig() {
  return React.useContext(FlagsContext);
}
