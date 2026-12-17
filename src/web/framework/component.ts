export type ComponentSetup = (root: ShadowRoot) => void | (() => void);

// Setup runs when the element joins the document
// and can return a function to dispose of listeners and effects.

export function defineComponent(name: string, setup: ComponentSetup): void {
  class FrameworkComponent extends HTMLElement {
    private readonly root: ShadowRoot;
    private cleanup: (() => void) | void = undefined;

    constructor() {
      super();
      this.root = this.attachShadow({ mode: "open" });
    }

    connectedCallback(): void {
      this.cleanup = setup(this.root);
    }

    disconnectedCallback(): void {
      const cleanup = this.cleanup;
      this.cleanup = undefined;

      try {
        cleanup?.();
      } finally {
        this.root.replaceChildren();
      }
    }
  }

  customElements.define(name, FrameworkComponent);
}
