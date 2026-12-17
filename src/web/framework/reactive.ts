export interface Signal<T> {
  (): T;
  set(value: T): void;
  update(transform: (value: T) => T): void;
}

interface Effect {
  run(): void;
  dependencies: Set<Set<Effect>>;
  running: boolean;
  disposed: boolean;
}

let activeEffect: Effect | undefined;
let batchDepth = 0;
const pendingEffects = new Set<Effect>();

function clearDependencies(effect: Effect): void {
  for (const subscribers of effect.dependencies) {
    subscribers.delete(effect);
  }
  effect.dependencies.clear();
}

export function createSignal<T>(initialValue: T): Signal<T> {
  let value = initialValue;
  const subscribers = new Set<Effect>();

  function read(): T {
    if (activeEffect && !activeEffect.disposed) {
      subscribers.add(activeEffect);
      activeEffect.dependencies.add(subscribers);
    }
    return value;
  }

  read.set = (nextValue: T): void => {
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
      } else {
        effect.run();
      }
    }
  };

  read.update = (transform: (current: T) => T): void => {
    read.set(transform(value));
  };

  return read;
}

export function createEffect(callback: () => void): () => void {
  const effect: Effect = {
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
      } finally {
        effect.running = false;
        activeEffect = previousEffect;
      }
    },
  };

  function dispose(): void {
    effect.disposed = true;
    pendingEffects.delete(effect);
    clearDependencies(effect);
  }

  try {
    effect.run();
  } catch (error) {
    dispose();
    throw error;
  }

  return dispose;
}

// Effect duudahad signal unshih
export function computed<T>(derive: () => T): () => T {
  return derive;
}

export function batch<T>(callback: () => T): T {
  batchDepth += 1;
  try {
    return callback();
  } finally {
    try {
      if (batchDepth === 1) {
        for (const effect of pendingEffects) {
          pendingEffects.delete(effect);
          effect.run();
        }
      }
    } finally {
      if (batchDepth === 1) {
        pendingEffects.clear();
      }
      batchDepth -= 1;
    }
  }
}
