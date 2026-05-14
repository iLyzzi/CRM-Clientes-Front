export interface UsuarioAutenticado {
  id: string;
  nome: string;
  email: string;
  role: string;
}

export interface AuthResponse {
  token: string;
  expiraEm: string;
  usuario: UsuarioAutenticado;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  nome: string;
  email: string;
  password: string;
}
