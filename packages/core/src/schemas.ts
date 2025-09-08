import { z, type ZodObject, type ZodOptional, type ZodRawShape, type ZodString, type ZodType } from "zod";
import { SunbrookValidationError } from "./errors.js";

export const isoTimestampSchema: ZodString = z.string().datetime({ offset: true });

export const nonEmptyIdSchema: ZodString = z.string().trim().min(1).max(128);

export const opaqueCursorSchema: ZodString = z
  .string()
  .min(1)
  .max(512)
  .regex(/^\S+$/, "Cursor must not contain whitespace");

export type ApiErrorInnerShape = {
  code: ZodString;
  message: ZodString;
  requestId: ZodOptional<ZodString>;
};

export const apiErrorPayloadSchema: ZodObject<{ error: ZodObject<ApiErrorInnerShape> }> = z.object({
  error: z.object({
    code: z.string().min(1),
    message: z.string(),
    requestId: z.string().optional(),
  }),
});

export function strictRecordSchema<T extends ZodRawShape>(shape: T): ZodObject<T, "strict"> {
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
