function pathSegments(path) {
    const pathname = path.split("?", 1)[0] ?? "";
    return pathname
        .replace(/^\/+|\/+$/g, "")
        .split("/")
        .filter(Boolean);
}
export function createRouter(routes) {
    const patterns = Object.entries(routes).map(([path, tag]) => {
        const segments = pathSegments(path);
        const parameterCount = segments.filter((segment) => segment.startsWith(":")).length;
        return { tag, segments, parameterCount };
    });
    // dafault path priority
    patterns.sort((first, second) => first.parameterCount - second.parameterCount);
    function resolve(path) {
        let segments;
        try {
            segments = pathSegments(path).map((segment) => decodeURIComponent(segment));
        }
        catch {
            return null;
        }
        for (const pattern of patterns) {
            if (pattern.segments.length !== segments.length) {
                continue;
            }
            const values = [];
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
    function mount(view, notFoundTag) {
        function render() {
            const match = resolve(window.location.hash.slice(1) || "/");
            if (match) {
                const page = view.ownerDocument.createElement(match.tag);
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
