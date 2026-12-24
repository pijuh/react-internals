// A pretend server: each call resolves after `ms` milliseconds.
const cache = new Map();

export function fetchOnce(key, ms, value) {
  if (!cache.has(key)) {
    cache.set(key, new Promise((resolve) => setTimeout(() => resolve(value), ms)));
  }
  return cache.get(key);
}
