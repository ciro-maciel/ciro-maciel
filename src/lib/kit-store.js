// What a reader types in a kit (the fields, the ticks, the system typed once),
// kept in this browser's localStorage under the kit's prefix.
//
// Several parts of one page read the same key: the system typed once at the
// top is read by every prompt below it. Each part keeps its own React state,
// so a write tells every part reading that key, and the prompts change as the
// reader types instead of on the next load. Storage may be blocked (private
// window); the page then works without it, and the parts still hear each other.

const listeners = new Map()

export function makeStore(prefix) {
    const full = key => `${prefix}:${key}`
    return {
        prefix,
        get(key, fallback) {
            try {
                const value = localStorage.getItem(full(key))
                return value == null ? fallback : JSON.parse(value)
            } catch {
                return fallback
            }
        },
        set(key, value) {
            try {
                localStorage.setItem(full(key), JSON.stringify(value))
            } catch {
                // Private window or blocked storage: the page works without it.
            }
            for (const listener of [...(listeners.get(full(key)) ?? [])]) listener(value)
        },
        // Calls `listener` with every value written to `key`; returns the unsubscribe.
        subscribe(key, listener) {
            const name = full(key)
            if (!listeners.has(name)) listeners.set(name, new Set())
            const set = listeners.get(name)
            set.add(listener)
            return () => {
                set.delete(listener)
                if (!set.size) listeners.delete(name)
            }
        },
    }
}
