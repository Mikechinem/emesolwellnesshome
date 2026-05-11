export function createEventId(prefix = "event") {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2)}`;
}
