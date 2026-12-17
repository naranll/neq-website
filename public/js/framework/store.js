import { computed, createSignal } from "./reactive.js";
// use for catalogue search
// signal per field - update per state
export function createStore(initialState) {
    const initialValues = { ...initialState };
    const signals = new Map();
    function signal(key) {
        const field = typeof key === "symbol" ? key : String(key);
        // maps values per fields
        const existing = signals.get(field);
        if (existing) {
            return existing;
        }
        const created = createSignal(initialValues[key]);
        signals.set(field, created);
        return created;
    }
    return { signal, computed };
}
