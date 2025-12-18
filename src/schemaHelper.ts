import { z } from "astro:content";

export function transformOptionalNumber(val: string, ctx: z.RefinementCtx) {
  if (val === "") {
    return undefined;
  }
  try {
    const id = Number.parseInt(val);
    if (!Number.isNaN(id)) {
      return id;
    }
  } catch {}
  ctx.addIssue({
    code: z.ZodIssueCode.custom,
    message: "Not a number",
  });

  return z.NEVER;
}
