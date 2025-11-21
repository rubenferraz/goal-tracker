import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, switchMap, of } from 'rxjs';
import { AUTH_URL } from './api-urls';
import { JSEncrypt } from 'jsencrypt';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private publicKey: string | null = null;

  constructor(private http: HttpClient) {}

  // ============================
  // REGISTO
  // ============================
  register(username: string, email: string, password: string): Observable<any> {
    return this.http.post(`${AUTH_URL}/register`, {
      username,
      email,
      password
    });
  }

  // ============================
  // OBTÉM A PUBLIC KEY UMA VEZ
  // ============================
  private loadPublicKey(): Observable<string> {
    if (this.publicKey) return of(this.publicKey);

    return this.http.get<{ key: string }>(`${AUTH_URL}/public-key`).pipe(
      tap(res => this.publicKey = res.key),
      switchMap(res => of(res.key))
    );
  }

  // ============================
  // LOGIN COM RSA
  // ============================
  login(email: string, password: string): Observable<any> {
    return this.loadPublicKey().pipe(
      switchMap(key => {
        const enc = new JSEncrypt();
        enc.setPublicKey(key);

        const encrypted = enc.encrypt(password);
        if (!encrypted) {
          throw new Error('Falha ao encriptar a password.');
        }

        return this.http.post(`${AUTH_URL}/login`, {
          email,
          password: encrypted
        }).pipe(
          tap((res: any) => {
            localStorage.setItem('jwt', res.token);
            localStorage.setItem('session', res.session);
            localStorage.setItem('username', res.username);
            localStorage.setItem('userId', res.userId);
          })
        );
      })
    );
  }

  // ============================
  // LOGOUT
  // ============================
  logout() {
    localStorage.removeItem('jwt');
    localStorage.removeItem('session');
    localStorage.removeItem('username');
    localStorage.removeItem('userId');
  }

  // ============================
  // CHECK LOGIN
  // ============================
  isLogged(): boolean {
    return !!localStorage.getItem('jwt') && !!localStorage.getItem('session');
  }
}
