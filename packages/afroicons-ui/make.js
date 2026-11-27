// afroicons-ui v0.11.0 — généré, ne pas modifier à la main.
import { createElement, forwardRef } from "react";

const el = ([t, p, c], k) => createElement(t, { key: k, ...p }, ...(c ? c.map(el) : []));
export const make = (name, nodes) => {
  const C = forwardRef(function Afroicon({ color = "currentColor", size = 24, strokeWidth = 1.75, absoluteStrokeWidth, className = "", children, ...rest }, ref) {
    return createElement("svg", {
      ref, xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none",
      stroke: color, strokeWidth: absoluteStrokeWidth ? (Number(strokeWidth) * 24) / Number(size) : strokeWidth,
      strokeLinecap: "round", strokeLinejoin: "round",
      className: ["lucide", "lucide-" + name, "afroicon", className].filter(Boolean).join(" "), ...rest,
    }, ...nodes.map(el), ...(Array.isArray(children) ? children : [children]));
  });
  C.displayName = name;
  return C;
};
