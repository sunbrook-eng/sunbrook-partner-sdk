import { z, type ZodRawShape, type ZodType } from "zod";
import { SunbrookValidationError } from "./errors.js";

export const isoTimestampSchema = z.string().datetime({ offset: true });

export const nonEmptyIdSchema = z.string().trim().min(1).max(128);

export const opaqueCursorSchema = z
  .string()
  .min(1)
  .max(512)
  .regex(/^\S+$/, "Cursor must not contain whitespace");

export const apiErrorPayloadSchema = z
  .object({
    error: z
      .object({
        code: z.string().min(1),
        message: z.string(),
        requestId: z.string().optional(),
      })
      .strict(),
  })
  .strict();

export function strictRecordSchema<T extends ZodRawShape>(shape: T) {
  return z.object(shape).strict();
}

export function parseWithSchema<T>(schema: ZodType<T>, input: unknown, requestId?: string): T {
  const result = schema.safeParse(input);
  if (!result.success) {
    throw new SunbrookValidationError(
      `Response validation failed: ${result.error.message}`,
      result.error.issues,
      { requestId, cause: result.error },
    );
  }
  return result.data;
}
