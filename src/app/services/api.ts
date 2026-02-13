import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private url = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  // Métodos para Clientes
  getAll(): Observable<any> {
    return this.http.get(`${this.url}/customers`);
  }

  createC(data: any): Observable<any> {
    return this.http.post(`${this.url}/customers`, data);
  }

  updateC(id: number, data: any): Observable<any> {
    return this.http.put(`${this.url}/customers/${id}`, data);
  }

  deleteC(id: number): Observable<any> {
    return this.http.delete(`${this.url}/customers/${id}`);
  }

  // Métodos para Cuentas
  getA(customerId: number): Observable<any> {
    return this.http.get(`${this.url}/accounts?customerId=${customerId}`);
  }

  createA(data: any): Observable<any> {
    return this.http.post(`${this.url}/accounts`, data);
  }

  updateStatus(id: number, status: string): Observable<any> {
    return this.http.patch(`${this.url}/accounts/${id}/status?status=${status}`, {});
  }

  deleteA(id: number): Observable<any> {
    return this.http.delete(`${this.url}/accounts/${id}`);
  }
}
