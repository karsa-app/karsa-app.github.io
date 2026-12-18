/*
 * Before any styles paint (loaded by index.html, blocking, first in <head>): the theme,
 * this Karsa's tint and the sidebar's mode, as this browser saved them, set on <html> so
 * the first paint matches. A file, not inline: Karsa's page runs only its own files
 * (its content policy's `script-src 'self'`). Keep in step with the STORAGE_KEY constants
 * in ThemeToggle.tsx + SidebarToggle.tsx.
 */
(function () {
  try {
    var t = localStorage.getItem("karsa-theme");
    if (t !== "light" && t !== "dark") {
      t = (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
    }
    document.documentElement.setAttribute("data-theme", t);
    // Standard's ground until the shell sets the exact color (lib/tint.ts).
    if (t === "light") document.querySelector('meta[name="theme-color"]').setAttribute("content", "#F5EFE2");
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();
(function () {
  // This Karsa's tint, as this browser last saw it (spec_01M7618GYVS3); the
  // server's answer corrects it once the app loads (lib/tint.ts).
  try {
    var k = localStorage.getItem("karsa-tint");
    if (k === "red" || k === "green" || k === "blue" || k === "violet") document.documentElement.setAttribute("data-tint", k);
  } catch (e) {}
})();
(function () {
  try {
    // No choice saved yet: open on a desktop, closed on a phone (where
    // "shown" is an overlay covering the page you just opened).
    var wide = window.matchMedia("(min-width: 768px)").matches;
    var v = localStorage.getItem("karsa-sidebar-mode");
    if (v !== "hidden" && v !== "shown") v = wide ? "shown" : "hidden";
    document.documentElement.setAttribute("data-sidebar-mode", v);
  } catch (e) {
    document.documentElement.setAttribute("data-sidebar-mode", "shown");
  }
})();
