
// ISTO FOI ADAPTADO PARA USAR SERVIÇOS INDIVIDUAIS PARA UMA MELGHOR ORGANIZAÇÃO DO CÓDIGO


import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {

  private apiAuth = 'http://localhost:5097/api/auth';
  private apiGoals = 'http://localhost:5097/api/goals';

  constructor(private http: HttpClient) {}

  //  gera o header com token
  private getAuthHeader() {
  const token = localStorage.getItem('token');
  return {
    headers: new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    })
  };
}


  //  REGISTO
  register(username: string, email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiAuth}/register`, {
      username,
      email,
      password
    });
  }

  //  LOGIN
  login(email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiAuth}/login`, {
      email,
      password
    });
  }

  //  LISTAR METAS
  getGoals(): Observable<any> {
    return this.http.get(this.apiGoals, this.getAuthHeader());
  }

  //  CRIAR META
  createGoal(goal: any) {
  return this.http.post(
    'http://localhost:5097/api/goals',
    goal,
    this.getAuthHeader()
  );
}


  //  APAGAR META
  deleteGoal(id: number): Observable<any> {
    return this.http.delete(`${this.apiGoals}/${id}`, this.getAuthHeader());
  }

  updateGoal(id: number, data: any) {
  return this.http.put(
    `http://localhost:5097/api/goals/${id}`,
    data,
    this.getAuthHeader()
  );
}


//  ATUALIZAR PROGRESSO DA META
updateProgress(id: number, progress: number): Observable<any> {
  return this.http.put(
    `${this.apiGoals}/${id}/progress`,
    progress,                         // envia apenas o número
    this.getAuthHeader()
  );
}

// ---------------------- CATEGORIAS ----------------------

getCategories(): Observable<any[]> {
  return this.http.get<any[]>('http://localhost:5097/api/categories', this.getAuthHeader());
}


createCategory(name: string) {
  return this.http.post(
    'http://localhost:5097/api/categories',
    { name }, // <-- apenas isto
    this.getAuthHeader()
  );
}

deleteCategory(id: number) {
  return this.http.delete(
    `http://localhost:5097/api/categories/${id}`,
    this.getAuthHeader()
  );
}




}
