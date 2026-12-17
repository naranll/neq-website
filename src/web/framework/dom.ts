export class DomSet {
  private readonly nodes: Element[];

  constructor(nodes: ArrayLike<Element>) {
    this.nodes = Array.from(nodes);
  }

  on(type: string, handler: EventListener): this {
    for (const node of this.nodes) {
      node.addEventListener(type, handler);
    }
    return this;
  }

  text(value: string): this {
    for (const node of this.nodes) {
      node.textContent = value;
    }
    return this;
  }
}

export function $(selector: string, root: ParentNode = document): DomSet {
  return new DomSet(root.querySelectorAll(selector));
}
