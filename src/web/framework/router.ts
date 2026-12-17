export type RouteParams = Record<string, string>;

export interface RouteMatch {
  tag: string;
  params: RouteParams;
}

type RoutePage = HTMLElement & { routeParams: RouteParams };

function pathSegments(path: string): string[] {
  const pathname = path.split("?", 1)[0] ?? "";
  return pathname
    .replace(/^\/+|\/+$/g, "")
    .split("/")
    .filter(Boolean);
}

export function createRouter(routes: Readonly<Record<string, string>>) {
  const patterns = Object.entries(routes).map(([path, tag]) => {
    const segments = pathSegments(path);
    const parameterCount = segments.filter((segment) =>
      segment.startsWith(":"),
    ).length;
    return { tag, segments, parameterCount };
  });

  // dafault path priority
  patterns.sort(
    (first, second) => first.parameterCount - second.parameterCount,
  );

  function resolve(path: string): RouteMatch | null {
    let segments: string[];
    try {
      segments = pathSegments(path).map((segment) =>
        decodeURIComponent(segment),
      );
    } catch {
      return null;
    }

    for (const pattern of patterns) {
      if (pattern.segments.length !== segments.length) {
        continue;
      }

      const values: [string, string][] = [];
      const matches = pattern.segments.every((segment, index) => {
        const value = segments[index];
        if (value === undefined) {
          return false;
        }
        if (segment.startsWith(":")) {
          values.push([segment.slice(1), value]);
          return true;
        }
        return segment === value;
      });

      if (matches) {
        return { tag: pattern.tag, params: Object.fromEntries(values) };
      }
    }
    return null;
  }

  function mount(view: HTMLElement, notFoundTag?: string): () => void {
    function render(): void {
      const match = resolve(window.location.hash.slice(1) || "/");
      if (match) {
        const page = view.ownerDocument.createElement(match.tag) as RoutePage;
        page.routeParams = match.params;
        view.replaceChildren(page);
        return;
      }

      const fallback = view.ownerDocument.createElement(notFoundTag ?? "p");
      if (!notFoundTag) {
        fallback.textContent = "Хуудас олдсонгүй.";
      }
      view.replaceChildren(fallback);
    }

    render();
    window.addEventListener("hashchange", render);
    return () => window.removeEventListener("hashchange", render);
  }

  return { resolve, mount };
}
