type EventHandler<E> = ((event: E) => void) | undefined;

/** Compose two event handlers; original runs first unless prevented. */
export function composeEventHandlers<E>(
  original: EventHandler<E>,
  ourHandler: EventHandler<E>,
  { checkForDefaultPrevented = true } = {},
) {
  return function handleEvent(event: E) {
    original?.(event);

    if (
      checkForDefaultPrevented === false ||
      !(event as { defaultPrevented?: boolean }).defaultPrevented
    ) {
      ourHandler?.(event);
    }
  };
}
