import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GOALS_URL } from './api-urls';

@Injectable({ providedIn: 'root' })
export class GoalsService {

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
  // CRUD de Goals
  // ============================================================
  getGoals(): Observable<any> {
    return this.http.get(GOALS_URL, this.headers());
  }

  createGoal(goal: any): Observable<any> {
    return this.http.post(GOALS_URL, goal, this.headers());
  }

  updateGoal(id: number, goal: any): Observable<any> {
    return this.http.put(`${GOALS_URL}/${id}`, goal, this.headers());
  }

  updateProgress(id: number, progress: number): Observable<any> {
    return this.http.put(`${GOALS_URL}/${id}/progress`, progress, this.headers());
  }

  deleteGoal(id: number): Observable<any> {
    return this.http.delete(`${GOALS_URL}/${id}`, this.headers());
  }
}
