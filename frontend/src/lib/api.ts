const API_BASE = '/api';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

function getToken(): string | null {
  return localStorage.getItem('token');
}

function getAuthHeaders(): HeadersInit {
  const token = getToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };
  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

export async function login(email: string, password: string): Promise<LoginResponse> {
  const res = await fetch(`${API_BASE}/login`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || 'Login failed');
  }
  return res.json();
}

export async function register(payload: RegisterPayload): Promise<LoginResponse> {
  const res = await fetch(`${API_BASE}/register`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    const message =
      (data.errors && Object.values<string[]>(data.errors)[0]?.[0]) ||
      data.message ||
      'Registration failed';
    throw new Error(message);
  }
  return res.json();
}

export async function logout(): Promise<void> {
  const token = getToken();
  if (token) {
    await fetch(`${API_BASE}/logout`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
  }
}

export async function getCurrentUser(): Promise<User | null> {
  const token = getToken();
  if (!token) return null;
  const res = await fetch(`${API_BASE}/user`, { headers: getAuthHeaders() });
  if (!res.ok) return null;
  return res.json();
}

export function setToken(token: string): void {
  localStorage.setItem('token', token);
}

export function clearToken(): void {
  localStorage.removeItem('token');
}

// Appels d'offres
export interface AppelOffre {
  id: number;
  reference: string;
  titre: string;
  date_publication: string;
  estimation: string | null;
  created_at: string;
  updated_at: string;
  societes?: Societe[];
}

export interface AppelOffreForm {
  reference: string;
  titre: string;
  date_publication: string;
  estimation?: number | string;
}

export interface Societe {
  id: number;
  appel_offre_id: number;
  nom: string;
  montant_offre: string | null;
  created_at: string;
  updated_at: string;
}

export interface SocieteForm {
  nom: string;
  montant_offre?: number | string;
}

export async function fetchAppelsOffres(): Promise<AppelOffre[]> {
  const res = await fetch(`${API_BASE}/appels-offres`, { headers: getAuthHeaders() });
  if (!res.ok) throw new Error('Erreur chargement appels d\'offres');
  return res.json();
}

export async function fetchAppelOffre(id: number): Promise<AppelOffre> {
  const res = await fetch(`${API_BASE}/appels-offres/${id}`, { headers: getAuthHeaders() });
  if (!res.ok) throw new Error('Appel d\'offre introuvable');
  return res.json();
}

export async function createAppelOffre(data: AppelOffreForm): Promise<AppelOffre> {
  const res = await fetch(`${API_BASE}/appels-offres`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Erreur création');
  }
  return res.json();
}

export async function updateAppelOffre(id: number, data: Partial<AppelOffreForm>): Promise<AppelOffre> {
  const res = await fetch(`${API_BASE}/appels-offres/${id}`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Erreur mise à jour');
  }
  return res.json();
}

export async function deleteAppelOffre(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/appels-offres/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error('Erreur suppression');
}

export async function createSociete(appelOffreId: number, data: SocieteForm): Promise<Societe> {
  const res = await fetch(`${API_BASE}/appels-offres/${appelOffreId}/societes`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Erreur création société');
  }
  return res.json();
}

export async function updateSociete(id: number, data: Partial<SocieteForm>): Promise<Societe> {
  const res = await fetch(`${API_BASE}/societes/${id}`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Erreur mise à jour société');
  }
  return res.json();
}

export async function deleteSociete(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/societes/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error('Erreur suppression société');
}
