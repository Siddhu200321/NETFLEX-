/**
 * Auth is handled via AuthContext + localStorage.
 * This module can be extended later for real API auth.
 */

const STORAGE_KEY = 'netflex_user';

export function getStoredAuth() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function clearStoredAuth() {
  localStorage.removeItem(STORAGE_KEY);
}
