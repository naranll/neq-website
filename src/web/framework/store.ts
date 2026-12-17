import { computed, createSignal, type Signal } from "./reactive.js";

// use for catalogue search
// signal per field - update per state
export function createStore<State extends object>(initialState: State) {
  const initialValues = { ...initialState };
  const signals = new Map<string | symbol, unknown>();

  function signal<Key extends keyof State>(key: Key): Signal<State[Key]> {
    const field = typeof key === "symbol" ? key : String(key);

    // maps values per fields
    const existing = signals.get(field) as Signal<State[Key]> | undefined;
    if (existing) {
      return existing;
    }

    const created = createSignal(initialValues[key]);
    signals.set(field, created);
    return created;
  }

  return { signal, computed };
}
