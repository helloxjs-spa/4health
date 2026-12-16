/** Shared classes of form controls. */

export const labelClass = "block text-sm font-semibold text-white";

export function controlClass(invalid: boolean): string {
  return [
    "mt-2 block w-full rounded-md border bg-navy-950 px-3 py-2.5 text-white placeholder:text-mist/70",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow",
    invalid ? "border-danger" : "border-navy-700",
  ].join(" ");
}

export const errorClass = "mt-2 text-sm text-danger";
export const hintClass = "mt-1 text-sm text-mist";

export function fieldIds(formId: string, name: string) {
  const id = `${formId}-${name}`;
  return { id, errorId: `${id}-erro`, hintId: `${id}-dica` };
}

/** aria-describedby with only the ids that are rendered. */
export function describedBy(...ids: Array<string | false | undefined>): string | undefined {
  const value = ids.filter(Boolean).join(" ");
  return value ? value : undefined;
}
