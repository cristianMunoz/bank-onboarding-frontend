import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private url = 'http://localhost:8080/api'; // Tu Backend

  constructor(private http: HttpClient) { }

  // --- CLIENTES ---
  getCustomers(): Observable<any> {
    return this.http.get(`${this.url}/customers`);
  }

  createCustomer(customer: any): Observable<any> {
    return this.http.post(`${this.url}/customers`, customer);
  }

  updateCustomer(id: number, customer: any): Observable<any> {
    return this.http.put(`${this.url}/customers/${id}`, customer);
  }

  deleteCustomer(id: number): Observable<any> {
    return this.http.delete(`${this.url}/customers/${id}`);
  }

  // --- CUENTAS ---
  getAccounts(customerId: number): Observable<any> {
    return this.http.get(`${this.url}/accounts?customerId=${customerId}`);
  }

  createAccount(account: any): Observable<any> {
    return this.http.post(`${this.url}/accounts`, account);
  }

  updateAccountStatus(id: number, status: string): Observable<any> {
    return this.http.patch(`${this.url}/accounts/${id}/status?status=${status}`, {});
  }

  deleteAccount(id: number): Observable<any> {
    return this.http.delete(`${this.url}/accounts/${id}`);
  }
}
