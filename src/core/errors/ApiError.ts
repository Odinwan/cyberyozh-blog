// `message` is a key of the `errors` namespace, never shown to the user as is.

export type ApiErrorCode =
  | "NOT_FOUND"
  | "NETWORK_ERROR"
  | "TIMEOUT"
  | "SERVER_ERROR"
  | "INVALID_RESPONSE"
  | "REQUEST_FAILED"
  | "INTERNAL_ERROR";

export class ApiError extends Error {
  override readonly name = "ApiError";

  constructor(
    readonly code: ApiErrorCode,
    readonly httpCode: number,
    options?: ErrorOptions,
  ) {
    super(code, options);
  }

  static fromStatus(status: number): ApiError {
    if (status === 404) return new ApiError("NOT_FOUND", status);
    if (status >= 500) return new ApiError("SERVER_ERROR", status);
    return new ApiError("REQUEST_FAILED", status);
  }
}

export const isNotFound = (error: unknown): boolean =>
  error instanceof ApiError && error.code === "NOT_FOUND";
