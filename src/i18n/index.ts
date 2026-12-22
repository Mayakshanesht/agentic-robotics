/**
 * The English text in the components is the key. The German entry point (main-de.tsx)
 * registers a dictionary before the app loads, and our JSX runtime looks up every
 * visible string in it. Anything without a translation stays in English.
 */
let dictionary: Record<string, string> | null = null;

export function setDictionary(entries: Record<string, string>) {
  dictionary = entries;
}

export const isGerman = () => dictionary !== null;

/** For text that does not pass through JSX, such as toasts. */
export function t(text: string): string {
  if (!dictionary) return text;
  const key = text.trim();
  if (!Object.prototype.hasOwnProperty.call(dictionary, key)) return text;
  return text.replace(key, () => dictionary![key]);
}

export const dateLocale = () => (dictionary ? "de-DE" : "en-GB");

const ATTRIBUTES = ["alt", "title", "aria-label", "placeholder"];

export function localise(type: unknown, props: Record<string, unknown>): Record<string, unknown> {
  if (!dictionary || !props) return props;
  const next = { ...props };
  const { children } = props;
  // A plain option submits its text, so keep the English value for the database.
  if (type === "option" && typeof children === "string" && props.value === undefined) next.value = children;
  if (typeof children === "string") next.children = t(children);
  else if (Array.isArray(children)) next.children = children.map((c) => (typeof c === "string" ? t(c) : c));
  for (const a of ATTRIBUTES) if (typeof props[a] === "string") next[a] = t(props[a] as string);
  if (type === "meta" && typeof props.content === "string") next.content = t(props.content);
  if (type === "a" && !props["data-language"] && typeof props.href === "string" && /^\/(?!\/|de(\/|$)|media\/)/.test(props.href)) next.href = `/de${props.href}`;
  return next;
}
