"use client";

import { useTranslation } from "react-i18next";
import { ApiError, type ApiErrorCode } from "./ApiError";

export function apiErrorCode(error: unknown): ApiErrorCode {
  return error instanceof ApiError ? error.code : "INTERNAL_ERROR";
}

export function useApiErrorMessage(error: unknown): string | null {
  const { t } = useTranslation("errors");
  return error ? t(apiErrorCode(error)) : null;
}
