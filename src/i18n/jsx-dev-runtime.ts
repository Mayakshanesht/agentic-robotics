import * as dev from "react/jsx-dev-runtime";
import { localise } from "./index";

type JsxDev = (type: unknown, props: Record<string, unknown>, ...rest: unknown[]) => unknown;
const base = (dev as unknown as { jsxDEV: JsxDev }).jsxDEV;

export const Fragment = (dev as unknown as { Fragment: unknown }).Fragment;
export const jsxDEV: JsxDev = (type, props, ...rest) => base(type, localise(type, props), ...rest);
