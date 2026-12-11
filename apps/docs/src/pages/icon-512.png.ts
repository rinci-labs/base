import type { APIRoute } from "astro";
import { renderAppIcon } from "../lib/icon";
import { ogResponse } from "../lib/og";

export const prerender = true;

export const GET: APIRoute = () => ogResponse(renderAppIcon(512));
