import { z } from "zod/mini";
import type { en } from "@/core/i18n/locales/en";

export const COMMENT_LIMITS = {
  nameMin: 2,
  nameMax: 80,
  emailMax: 254,
  bodyMin: 5,
  bodyMax: 1000,
} as const;

export type CommentValidationKey = `validation.${keyof (typeof en)["comments"]["validation"]}`;

const message = (key: CommentValidationKey) => key;

// trim() keeps zero-width characters, so a name of three U+200B looked empty but passed.
const EDGE_BLANKS =
  /^[\s\u00AD\u200B-\u200F\u2060-\u2064]+|[\s\u00AD\u200B-\u200F\u2060-\u2064]+$/g;
const trimBlanks = z.overwrite((value: string) => value.replace(EDGE_BLANKS, ""));

// Messages are i18n keys: the form translates them, so they follow the page's language.
export const commentFormSchema = z.object({
  name: z
    .string()
    .check(
      trimBlanks,
      z.minLength(COMMENT_LIMITS.nameMin, message("validation.nameTooShort")),
      z.maxLength(COMMENT_LIMITS.nameMax, message("validation.nameTooLong")),
    ),
  email: z
    .email(message("validation.emailInvalid"))
    .check(z.maxLength(COMMENT_LIMITS.emailMax, message("validation.emailTooLong"))),
  body: z
    .string()
    .check(
      trimBlanks,
      z.minLength(COMMENT_LIMITS.bodyMin, message("validation.bodyTooShort")),
      z.maxLength(COMMENT_LIMITS.bodyMax, message("validation.bodyTooLong")),
    ),
});

export type CommentFormValues = z.infer<typeof commentFormSchema>;

export const EMPTY_COMMENT: CommentFormValues = { name: "", email: "", body: "" };
