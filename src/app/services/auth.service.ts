import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private key = 'miapp_demo_user';
  private usersKey = 'miapp_users_v1';

  login(email: string, password: string) {
    // verify against stored users
    const usersRaw = localStorage.getItem(this.usersKey);
    if (!usersRaw) return false;
    try {
      const users = JSON.parse(usersRaw) as Array<any>;
      const found = users.find(u => u.email === email && u.password === password);
      if (found) {
        localStorage.setItem(this.key, JSON.stringify({ email: found.email, name: found.name }));
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }

  register(name: string, email: string, password: string) {
    const usersRaw = localStorage.getItem(this.usersKey);
    let users: Array<any> = [];
    if (usersRaw) {
      try { users = JSON.parse(usersRaw); } catch { users = []; }
    }
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'El email ya está registrado' };
    }
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem(this.usersKey, JSON.stringify(users));
    // set session
    localStorage.setItem(this.key, JSON.stringify({ email, name }));
    return { success: true, user: { email, name } };
  }

  logout() {
    localStorage.removeItem(this.key);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.key);
  }

  getUser() {
    const raw = localStorage.getItem(this.key);
    return raw ? JSON.parse(raw) : null;
  }
}
