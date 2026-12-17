let activeEffect;
let batchDepth = 0;
const pendingEffects = new Set();
function clearDependencies(effect) {
    for (const subscribers of effect.dependencies) {
        subscribers.delete(effect);
    }
    effect.dependencies.clear();
}
export function createSignal(initialValue) {
    let value = initialValue;
    const subscribers = new Set();
    function read() {
        if (activeEffect && !activeEffect.disposed) {
            subscribers.add(activeEffect);
            activeEffect.dependencies.add(subscribers);
        }
        return value;
    }
    read.set = (nextValue) => {
        if (Object.is(value, nextValue)) {
            return;
        }
        value = nextValue;
        // Effects uuruu uuriiguu ustgaj or duudna
        for (const effect of [...subscribers]) {
            if (effect.running || effect.disposed) {
                continue;
            }
            if (batchDepth > 0) {
                pendingEffects.add(effect);
            }
            else {
                effect.run();
            }
        }
    };
    read.update = (transform) => {
        read.set(transform(value));
    };
    return read;
}
export function createEffect(callback) {
    const effect = {
        dependencies: new Set(),
        running: false,
        disposed: false,
        run() {
            clearDependencies(effect);
            const previousEffect = activeEffect;
            activeEffect = effect;
            effect.running = true;
            try {
                callback();
            }
            finally {
                effect.running = false;
                activeEffect = previousEffect;
            }
        },
    };
    function dispose() {
        effect.disposed = true;
        pendingEffects.delete(effect);
        clearDependencies(effect);
    }
    try {
        effect.run();
    }
    catch (error) {
        dispose();
        throw error;
    }
    return dispose;
}
// Effect duudahad signal unshih
export function computed(derive) {
    return derive;
}
export function batch(callback) {
    batchDepth += 1;
    try {
        return callback();
    }
    finally {
        try {
            if (batchDepth === 1) {
                for (const effect of pendingEffects) {
                    pendingEffects.delete(effect);
                    effect.run();
                }
            }
        }
        finally {
            if (batchDepth === 1) {
                pendingEffects.clear();
            }
            batchDepth -= 1;
        }
    }
}
