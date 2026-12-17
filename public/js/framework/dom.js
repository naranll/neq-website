export class DomSet {
    nodes;
    constructor(nodes) {
        this.nodes = Array.from(nodes);
    }
    on(type, handler) {
        for (const node of this.nodes) {
            node.addEventListener(type, handler);
        }
        return this;
    }
    text(value) {
        for (const node of this.nodes) {
            node.textContent = value;
        }
        return this;
    }
}
export function $(selector, root = document) {
    return new DomSet(root.querySelectorAll(selector));
}
