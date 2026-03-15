export class TokenStorage {
  static get accessToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  static set accessToken(token: string | null) {
    if (!token) localStorage.removeItem('accessToken');
    else localStorage.setItem('accessToken', token);
  }

  static get refreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  }

  static set refreshToken(token: string | null) {
    if (!token) localStorage.removeItem('refreshToken');
    else localStorage.setItem('refreshToken', token);
  }

  static clear() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }
}
