import { createContext, type RefObject } from "react";

/** Connects locally created user IDs to a transcript within the same ChatProvider. */
export const ChatLocalSendContext = createContext<RefObject<string | null> | null>(null);
