import { environment } from '../../environments/environment';

export const API_BASE = environment.apiBase;
export const AUTH_URL = `${API_BASE}/auth`;
export const GOALS_URL = `${API_BASE}/goals`;
export const CATEGORIES_URL = `${API_BASE}/categories`;
export const HISTORY_URL = `${API_BASE}/history`;