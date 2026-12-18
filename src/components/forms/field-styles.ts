/** Shared classes of form controls. */

export const labelClass = "block text-sm font-semibold text-fg";

export function controlClass(invalid: boolean): string {
  return [
    "mt-2 block w-full rounded-xl border bg-card px-4 py-3 text-fg placeholder:text-fg-muted/70",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tone-focus)]",
    invalid ? "border-danger" : "border-line",
  ].join(" ");
}

export const errorClass = "mt-2 text-sm text-danger";
export const hintClass = "mt-1 text-sm text-fg-muted";

export function fieldIds(formId: string, name: string) {
  const id = `${formId}-${name}`;
  return { id, errorId: `${id}-erro`, hintId: `${id}-dica` };
}

/** aria-describedby with only the ids that are rendered. */
export function describedBy(...ids: Array<string | false | undefined>): string | undefined {
  const value = ids.filter(Boolean).join(" ");
  return value ? value : undefined;
}
