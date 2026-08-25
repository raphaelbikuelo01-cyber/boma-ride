import { API_CONFIG } from '../../config/api';

type ApiOptions = RequestInit & {
  timeout?: number;
};

export async function apiRequest<T>(
  path: string,
  options: ApiOptions = {}
): Promise<T> {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, options.timeout ?? API_CONFIG.timeout);

  try {
    const response = await fetch(
      `${API_CONFIG.baseUrl}${path}`,
      {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...(options.headers || {}),
        },
        signal: controller.signal,
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data?.message || `Erreur API (${response.status})`
      );
    }

    return data as T;
  } finally {
    clearTimeout(timeout);
  }
}
