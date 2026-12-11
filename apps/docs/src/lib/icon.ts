import { Resvg } from "@resvg/resvg-js";
import {
  BRAND_LOGO_DOT_PATH,
  BRAND_LOGO_FILL,
  BRAND_LOGO_PATH,
} from "./branding";

const INK = "#0a0b0a";
const PAPER = "#f4f5f3";

/**
 * The RINCI mark on an ink square, for app and touch icons. Platforms that
 * crop to a circle or rounded square keep the mark, so it sits inside the
 * central 60% of the canvas.
 */
export function appIconSvg(): string {
  // The mark's viewBox is 416 x 456; scale it to 60% of a 512 canvas.
  const scale = (512 * 0.6) / 456;
  const x = (512 - 416 * scale) / 2;
  const y = (512 - 456 * scale) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="${INK}"/>
  <g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${scale.toFixed(4)})">
    <path fill="${PAPER}" d="${BRAND_LOGO_PATH}"/>
    <path fill="${BRAND_LOGO_FILL}" d="${BRAND_LOGO_DOT_PATH}"/>
  </g>
</svg>`;
}

export function renderAppIcon(size: number): Uint8Array {
  return new Resvg(appIconSvg(), {
    fitTo: { mode: "width", value: size },
  })
    .render()
    .asPng();
}
