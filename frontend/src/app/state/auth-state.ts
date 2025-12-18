import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthState {

  // 🔹 private writable signals
  private readonly _user = signal<any>(null);
  private readonly _token = signal<string | null>(null);

  // 🔹 public readonly signals
  readonly user = this._user.asReadonly();
  readonly token = this._token.asReadonly();

  // 🔹 derived signals
  readonly isLoggedIn = computed(() => !!this._token());
  readonly userId = computed(() => this._user()?._id ?? null);

  constructor() {
    const u = localStorage.getItem('user');
    const t = localStorage.getItem('token');

    if (u) {
      this._user.set(JSON.parse(u));
    }
    if (t) {
      this._token.set(t);
    }
  }

  setAuth(user: any, token: string) {
    this._user.set(user);
    this._token.set(token);

    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', token);
  }

  clearUser() {
    this._user.set(null);
    this._token.set(null);

    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }
}
