import { defineConfig, fontProviders } from "astro/config";

const FONT_FILES = "./node_modules/@fontsource";

/** The fonts come from npm packages, so the build and the page make no font requests to other sites. */
function selfHosted(name, cssVariable, file, fallbacks) {
  return {
    provider: fontProviders.local(),
    name,
    cssVariable,
    fallbacks,
    options: { variants: [{ weight: 400, style: "normal", src: [`${FONT_FILES}/${file}`] }] },
  };
}

export default defineConfig({
  site: "https://ltree.darko.io",
  build: { inlineStylesheets: "always" },
  fonts: [
    selfHosted("Righteous", "--font-display", "righteous/files/righteous-latin-400-normal.woff2", ["sans-serif"]),
    selfHosted("Newsreader", "--font-body", "newsreader/files/newsreader-latin-400-normal.woff2", ["serif"]),
    selfHosted("JetBrains Mono", "--font-code", "jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2", [
      "monospace",
    ]),
  ],
});
