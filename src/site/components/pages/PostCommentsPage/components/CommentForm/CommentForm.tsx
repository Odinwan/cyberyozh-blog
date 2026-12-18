"use client";

import { useId, useRef, type FormEvent } from "react";
import { Controller, useForm, type Control } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Button from "@mui/material/Button";
import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import InputLabel from "@mui/material/InputLabel";
import OutlinedInput, { type OutlinedInputProps } from "@mui/material/OutlinedInput";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import {
  COMMENT_LIMITS,
  EMPTY_COMMENT,
  commentFormSchema,
  type CommentFormValues,
  type CommentValidationKey,
} from "./lib/comment.schema";

interface CommentFormProps {
  onSubmit: (comment: CommentFormValues) => Promise<unknown>;
  errorMessage: string | null;
}

interface FieldProps extends Omit<OutlinedInputProps, "name" | "label"> {
  name: keyof CommentFormValues;
  control: Control<CommentFormValues>;
  label: string;
}

// Not TextField: it also bundles Select, Menu and Popover for its `select` mode.
function Field({ name, control, label, ...props }: FieldProps) {
  const { t } = useTranslation("comments");
  const id = useId();
  const helperTextId = `${id}-helper-text`;
  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { ref, ...field }, fieldState: { error } }) => (
        <FormControl error={!!error}>
          <InputLabel htmlFor={id}>{label}</InputLabel>
          <OutlinedInput
            {...props}
            {...field}
            id={id}
            label={label}
            inputRef={ref}
            aria-describedby={error?.message ? helperTextId : undefined}
          />
          {error?.message && (
            <FormHelperText id={helperTextId}>
              {t(error.message as CommentValidationKey, COMMENT_LIMITS)}
            </FormHelperText>
          )}
        </FormControl>
      )}
    />
  );
}

export function CommentForm({ onSubmit, errorMessage }: CommentFormProps) {
  const { t } = useTranslation("comments");
  const {
    control,
    handleSubmit,
    reset,
    getValues,
    formState: { isSubmitting },
  } = useForm<CommentFormValues>({
    resolver: zodResolver(commentFormSchema, undefined, { mode: "sync" }),
    defaultValues: EMPTY_COMMENT,
    mode: "onTouched",
  });

  // After a send the form is blank: the second click of a double click would validate it
  // and show three errors, so a blank form right after a filled one is not submitted.
  const lastHadText = useRef(false);
  const isBlank = () => Object.values(getValues()).every((value) => !value);

  // Clears at once (the comment already shows as "Sending…"): clearing on the response
  // would wipe what was typed meanwhile.
  const send = handleSubmit(async (values) => {
    reset(EMPTY_COMMENT);
    try {
      await onSubmit(values);
    } catch {
      // Give the text back, unless a new comment has been started meanwhile.
      if (isBlank()) reset(values);
    }
  });

  const submit = (event: FormEvent<HTMLFormElement>) => {
    const blank = isBlank();
    if (blank && lastHadText.current) return event.preventDefault();
    lastHadText.current = !blank;
    return send(event);
  };

  return (
    <Stack
      component="form"
      // Before hydration the browser submits natively: POST keeps the email out of the URL.
      method="post"
      onSubmit={submit}
      noValidate
      spacing={2}
      aria-labelledby="comment-form-title"
    >
      <Typography id="comment-form-title" variant="h6" component="h2">
        {t("form.title")}
      </Typography>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <Field name="name" control={control} label={t("form.name")} autoComplete="name" />
        <Field
          name="email"
          control={control}
          label={t("form.email")}
          type="email"
          autoComplete="email"
        />
      </Stack>
      <Field name="body" control={control} label={t("form.body")} multiline minRows={4} />
      {errorMessage && (
        <Alert severity="error">
          <AlertTitle>{t("form.failed")}</AlertTitle>
          {errorMessage}
        </Alert>
      )}
      <div>
        <Button type="submit" variant="contained" size="large" loading={isSubmitting}>
          {t("form.submit")}
        </Button>
      </div>
    </Stack>
  );
}
