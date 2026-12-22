import { Fragment, jsx as baseJsx, jsxs as baseJsxs } from "react/jsx-runtime";
import { localise } from "./index";

type Jsx = typeof baseJsx;

export { Fragment };
export const jsx: Jsx = (type, props, key) => baseJsx(type, localise(type, props as Record<string, unknown>), key);
export const jsxs: Jsx = (type, props, key) => baseJsxs(type, localise(type, props as Record<string, unknown>), key);
