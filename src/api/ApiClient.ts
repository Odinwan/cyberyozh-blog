import type { z } from "zod/mini";
import { publicEnv } from "@/core/config/env";
import { ApiError } from "@/core/errors/ApiError";

type NextFetchOptions = NonNullable<RequestInit["next"]>;

export interface ApiClientContext {
  baseUrl?: string;
  next?: NextFetchOptions;
  timeoutMs?: number;
}

const DEFAULT_TIMEOUT_MS = 10_000;

export class ApiClient {
  private readonly baseUrl: string;
  private readonly next?: NextFetchOptions;
  private readonly timeoutMs: number;

  constructor(ctx: ApiClientContext = {}) {
    this.baseUrl = ctx.baseUrl ?? publicEnv.NEXT_PUBLIC_API_URL;
    this.next = ctx.next;
    this.timeoutMs = ctx.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  }

  // Without a deadline a hung API keeps "Sending…" and a server render waiting forever.
  // A race, not an abort signal: on the server a signal opts the fetch out of Next's dedupe.
  private async request<S extends z.ZodMiniType>(
    method: "GET" | "POST",
    path: string,
    schema: S,
    body: unknown,
    signal?: AbortSignal,
  ): Promise<{ data: z.infer<S>; headers: Headers }> {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const deadline = new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new ApiError("TIMEOUT", 0)), this.timeoutMs);
    });
    try {
      return await Promise.race([this.send(method, path, schema, body, signal), deadline]);
    } finally {
      clearTimeout(timer);
    }
  }

  private async send<S extends z.ZodMiniType>(
    method: "GET" | "POST",
    path: string,
    schema: S,
    body: unknown,
    signal?: AbortSignal,
  ): Promise<{ data: z.infer<S>; headers: Headers }> {
    let response: Response;
    try {
      response = await fetch(`${this.baseUrl}${path}`, {
        method,
        headers: {
          Accept: "application/json",
          ...(body === undefined ? {} : { "Content-Type": "application/json; charset=UTF-8" }),
        },
        body: body === undefined ? undefined : JSON.stringify(body),
        signal,
        ...(this.next ? { next: this.next } : {}),
      });
    } catch (cause) {
      // An aborted request is not a failure: let React Query see the AbortError.
      if (signal?.aborted) throw cause;
      throw new ApiError("NETWORK_ERROR", 0, { cause });
    }

    if (!response.ok) throw ApiError.fromStatus(response.status);

    const parsed = schema.safeParse(await response.json().catch(() => undefined));
    if (!parsed.success)
      throw new ApiError("INVALID_RESPONSE", response.status, { cause: parsed.error });

    return { data: parsed.data, headers: response.headers };
  }

  async get<S extends z.ZodMiniType>(path: string, schema: S, signal?: AbortSignal) {
    return (await this.request("GET", path, schema, undefined, signal)).data;
  }

  async getPage<S extends z.ZodMiniType>(path: string, schema: S, signal?: AbortSignal) {
    const { data, headers } = await this.request("GET", path, schema, undefined, signal);
    const total = Number(headers.get("x-total-count"));
    return { data, total: Number.isFinite(total) ? total : null };
  }

  async post<S extends z.ZodMiniType>(
    path: string,
    body: unknown,
    schema: S,
    signal?: AbortSignal,
  ) {
    return (await this.request("POST", path, schema, body, signal)).data;
  }
}
