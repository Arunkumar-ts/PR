export function createPaginationEventHandler(
  parentEventHandler?: (event: React.SyntheticEvent) => void,
  eventHandler?: (event: React.SyntheticEvent) => void
) {
  return (event: React.SyntheticEvent) => {
    parentEventHandler?.(event);
    eventHandler?.(event);
  };
}
