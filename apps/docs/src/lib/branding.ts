export const BRAND_NAME = "Rinci UI";
export const BRAND_DOMAIN = "ui.rin.ci";
export const BRAND_SITE_URL = `https://${BRAND_DOMAIN}`;
export const BRAND_REPO_URL = "https://github.com/rinci-labs/base";
export const BRAND_LICENSE_LABEL = "MIT License";

export const BRAND_TAGLINE = "UI components for every framework";
export const BRAND_DEFAULT_DESCRIPTION =
  "Accessible, themeable UI components for React, Solid, Vue and Svelte with Tailwind CSS.";
export const BRAND_OG_DESCRIPTION =
  "Accessible, themeable components for React, Solid, Vue and Svelte.";

/** Two-tone OG headline: `LEAD` renders in the foreground colour, `TAIL` muted. */
export const BRAND_OG_HEADLINE_LEAD = "Accessible, themeable components";
export const BRAND_OG_HEADLINE_TAIL = "for every framework.";

export const BRAND_THEME_STORAGE_KEY = "rinci-theme";
export const BRAND_EVENT_THEME_MODE_CHANGED = "rinci-theme-mode-changed";

/** The RINCI icon: the "r" body plus its square dot, from rinci-labs/brand. */
export const BRAND_LOGO_VIEWBOX = "0 0 416 456";
export const BRAND_LOGO_PATH =
  "M101.393 101.393v354.424H0V101.393h.008V0h265.881v101.393z";
export const BRAND_LOGO_DOT_PATH = "M313.922 0h101.393v101.393H313.922z";
/** Signal, the single brand accent. Colours the dot. */
export const BRAND_LOGO_FILL = "#6fbf95";

export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export function resolveSiteUrl(site: URL | string | undefined): string {
  return String(site ?? BRAND_SITE_URL).replace(/\/$/, "");
}

export function formatPageTitle(title: string): string {
  if (title === BRAND_NAME || title === "Home") {
    return `${BRAND_NAME}: ${BRAND_TAGLINE}`;
  }

  return `${title} · ${BRAND_NAME}`;
}

export function getBrandLicenseText(): string {
  return `${BRAND_NAME} · ${BRAND_LICENSE_LABEL}`;
}
