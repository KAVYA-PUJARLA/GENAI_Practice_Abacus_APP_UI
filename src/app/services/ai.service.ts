import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AiService {
  private baseUrl = 'http://localhost:3000/api/ai';

  constructor(private http: HttpClient) {}

  explainMistake(payload: any) {
    return this.http.post<{ message: string }>(`${this.baseUrl}/explain-mistake`, payload);
  }

  generateTasks(payload: any) {
    return this.http.post<any[]>(`${this.baseUrl}/generate-tasks`, payload);
  }
}