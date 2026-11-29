/**
 * Read a color token from tailwind.css at runtime, for places that need a
 * literal color string (e.g. Google Maps pin elements) instead of CSS.
 */
export const themeColor = (token: string, fallback: string): string => {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(token)
    .trim();
  return value || fallback;
};

export const pinColors = () => ({
  background: themeColor("--color-primary", "#2a7e3b"),
  borderColor: themeColor("--color-primary-hover", "#236a32"),
  glyphColor: themeColor("--color-on-primary", "#ffffff"),
});
