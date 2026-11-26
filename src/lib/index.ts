// Public asset URL that respects the deploy base (`astro build --base /<name>/` on publication).
export const asset = (p: string): string => `${import.meta.env.BASE_URL.replace(/\/?$/, "/")}${p.replace(/^\//, "")}`;
