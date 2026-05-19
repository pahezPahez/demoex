import { API_URL } from './config.js';

export async function request(url, method = 'GET', body) {
  const response = await fetch(API_URL + url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Ошибка запроса');
  }

  return data;
}
