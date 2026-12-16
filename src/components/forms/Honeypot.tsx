import { HONEYPOT_FIELD } from "@/lib/forms/state";

/**
 * Trap for bots: off-screen, hidden from assistive technology and out of the
 * tab order, so people never fill it. Not `display: none`, which many bots skip.
 */
export function Honeypot({ formId }: { formId: string }) {
  const id = `${formId}-${HONEYPOT_FIELD}`;
  return (
    <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
      <label htmlFor={id}>Não preencha este campo</label>
      <input id={id} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
    </div>
  );
}
