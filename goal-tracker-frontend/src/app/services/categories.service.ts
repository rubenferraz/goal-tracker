import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CATEGORIES_URL } from './api-urls';

@Injectable({ providedIn: 'root' })
export class CategoriesService {

  constructor(private http: HttpClient) {}

  // ============================================================
  // HEADERS → JWT + SessionToken (tipo encpass)
  // ============================================================
  private headers() {
    const jwt = localStorage.getItem('jwt');
    const session = localStorage.getItem('session');

    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${jwt}`,
        'X-Session-Token': session || '',
        'Content-Type': 'application/json'
      })
    };
  }

  // ============================================================
  // CATEGORIAS
  // ============================================================
  getCategories(): Observable<any[]> {
    return this.http.get<any[]>(CATEGORIES_URL, this.headers());
  }

  createCategory(name: string): Observable<any> {
    return this.http.post(CATEGORIES_URL, { name }, this.headers());
  }

  deleteCategory(id: number): Observable<any> {
    return this.http.delete(`${CATEGORIES_URL}/${id}`, this.headers());
  }
}
