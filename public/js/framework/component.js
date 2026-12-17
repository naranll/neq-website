// Setup runs when the element joins the document
// and can return a function to dispose of listeners and effects.
export function defineComponent(name, setup) {
    class FrameworkComponent extends HTMLElement {
        root;
        cleanup = undefined;
        constructor() {
            super();
            this.root = this.attachShadow({ mode: "open" });
        }
        connectedCallback() {
            this.cleanup = setup(this.root);
        }
        disconnectedCallback() {
            const cleanup = this.cleanup;
            this.cleanup = undefined;
            try {
                cleanup?.();
            }
            finally {
                this.root.replaceChildren();
            }
        }
    }
    customElements.define(name, FrameworkComponent);
}
