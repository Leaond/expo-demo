import urlcat from "urlcat";

/** 支持的请求方法 */
export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

/**
 * 查询参数
 * path 中的 :param 会被同名属性替换，其余属性拼成 query string，null / undefined 会被忽略
 */
export type QueryParams = Record<
  string,
  string | number | boolean | null | undefined
>;

export interface RequestOptions {
  /** 查询参数 */
  params?: QueryParams;
  /** 额外的请求头，会覆盖默认请求头 */
  headers?: Record<string, string>;
  /** 用于取消请求 */
  signal?: AbortSignal;
}

export interface RequestConfig extends RequestOptions {
  method?: HttpMethod;
  /** 请求体，会被 JSON.stringify 后发送 */
  body?: unknown;
}

/** 服务端返回非 2xx 时抛出的错误 */
export class ApiError extends Error {
  readonly status: number;
  readonly errors?: unknown;

  constructor(message: string, status: number, errors?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

function resolveBaseUrl(): string {
  const baseUrl = process.env.EXPO_PUBLIC_API_URL?.trim();

  if (!baseUrl) {
    throw new Error(
      "缺少 EXPO_PUBLIC_API_URL 环境变量，请在项目根目录的 .env 中配置",
    );
  }

  return baseUrl;
}

function buildUrl(path: string, params?: QueryParams): string {
  const baseUrl = resolveBaseUrl();

  return params ? urlcat(baseUrl, path, params) : urlcat(baseUrl, path);
}

/** 读取响应体：兼容 204 / 空响应体 / 非 JSON 响应 */
async function parseBody(response: Response): Promise<unknown> {
  if (response.status === 204) {
    return undefined;
  }

  const text = await response.text();

  if (!text) {
    return undefined;
  }

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function toApiError(status: number, data: unknown): ApiError {
  const payload =
    typeof data === "object" && data !== null
      ? (data as Record<string, unknown>)
      : undefined;

  const message =
    typeof payload?.message === "string"
      ? payload.message
      : `请求失败：HTTP ${status}`;

  return new ApiError(message, status, payload?.errors);
}

/**
 * 发起请求
 *
 * @example
 * const { data } = await request<CourseList>("/courses/:id", { params: { id: 1 } })
 */
export async function request<T = unknown>(
  path: string,
  config: RequestConfig = {},
): Promise<T> {
  const { method = "GET", params, body, headers, signal } = config;
  const hasBody = body !== undefined;

  const response = await fetch(buildUrl(path, params), {
    method,
    headers: {
      Accept: "application/json",
      ...(hasBody ? { "Content-Type": "application/json" } : null),
      ...headers,
    },
    ...(hasBody && { body: JSON.stringify(body) }),
    ...(signal && { signal }),
  });

  const data = await parseBody(response);

  if (!response.ok) {
    throw toApiError(response.status, data);
  }

  return data as T;
}

/** GET 请求 */
export const get = <T = unknown>(
  path: string,
  params?: QueryParams,
  options?: Omit<RequestOptions, "params">,
): Promise<T> => request<T>(path, { ...options, method: "GET", params });

/** POST 请求 */
export const post = <T = unknown>(
  path: string,
  body?: unknown,
  options?: RequestOptions,
): Promise<T> => request<T>(path, { ...options, method: "POST", body });

/** PUT 请求 */
export const put = <T = unknown>(
  path: string,
  body?: unknown,
  options?: RequestOptions,
): Promise<T> => request<T>(path, { ...options, method: "PUT", body });

/** PATCH 请求 */
export const patch = <T = unknown>(
  path: string,
  body?: unknown,
  options?: RequestOptions,
): Promise<T> => request<T>(path, { ...options, method: "PATCH", body });

/** DELETE 请求（delete 是保留字，故命名为 del） */
export const del = <T = unknown>(
  path: string,
  params?: QueryParams,
  options?: Omit<RequestOptions, "params">,
): Promise<T> => request<T>(path, { ...options, method: "DELETE", params });

export default request;
