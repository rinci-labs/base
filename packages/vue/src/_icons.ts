import { h, type VNode } from "vue";

function icon(paths: string[], className?: string): VNode {
  return h(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 2.5,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
      ...(className ? { class: className } : {}),
    },
    paths.map((d) => h("path", { d })),
  );
}

export function checkIcon(className?: string): VNode {
  return icon(["M20 6 9 17l-5-5"], className);
}

export function minusIcon(className?: string): VNode {
  return icon(["M5 12h14"], className);
}

export function chevronDownIcon(className?: string): VNode {
  return icon(["m6 9 6 6 6-6"], className);
}

export function closeIcon(className?: string): VNode {
  return icon(["M18 6 6 18", "m6 6 12 12"], className);
}
