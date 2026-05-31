import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProgressService {
  private baseUrl = 'http://localhost:3000/api/progress';

  constructor(private http: HttpClient) {}

  saveProgress(payload: any) {
    return this.http.post(this.baseUrl, payload);
  }

  getProgress(studentId: string) {
    return this.http.get<any[]>(`${this.baseUrl}/${studentId}`);
  }
}