import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ApiService } from './services/api';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {
  clientes: any[] = [];
  cuentas: any[] = [];
  clienteSeleccionado: any = null;
  esEdicion = false;

  form = { id: null, documentType: 'CC', documentNumber: '', fullName: '', email: '' };

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.cargarClientes();
  }

  cargarClientes() {
    this.api.getCustomers().subscribe({
      next: (data) => this.clientes = data,
      error: (e: any) => console.error('Error carga:', e) // Corrección de tipo
    });
  }

  private manejarError(err: any, contexto: string) { // Corrección de tipo
    console.error(`Error en ${contexto}:`, err);
    let mensaje = err.error?.message;
    if (!mensaje) mensaje = err.error?.error;
    if (!mensaje) mensaje = 'Error de conexión o validación.';
    alert(`❌ Error en ${contexto}:\n\n${mensaje}`);
  }

  guardar() {
    if (!this.form.fullName || !this.form.documentNumber || !this.form.email) {
      alert('⚠️ Completa todos los campos obligatorios.');
      return;
    }

    const request = this.esEdicion
      ? this.api.updateCustomer(this.form.id!, this.form)
      : this.api.createCustomer(this.form);

    request.subscribe({
      next: () => {
        alert(this.esEdicion ? '✅ Actualizado' : '✅ Creado');
        this.limpiar();
        this.cargarClientes();
      },
      error: (err: any) => this.manejarError(err, 'Guardar') // Corrección de tipo
    });
  }

  editar(c: any) {
    this.esEdicion = true;
    this.form = { ...c };
    alert(`✏️ Editando a: ${c.fullName}`);
  }

  eliminarCliente(id: number) {
    if(!confirm('¿Eliminar cliente?')) return;

    this.api.deleteCustomer(id).subscribe({
      next: (res: any) => {
        alert('🗑️ ' + res.message);
        this.cargarClientes();
        if (this.clienteSeleccionado?.id === id) {
          this.clienteSeleccionado = null;
          this.cuentas = [];
        }
      },
      error: (err: any) => this.manejarError(err, 'Eliminar Cliente') // Corrección de tipo
    });
  }

  limpiar() {
    this.esEdicion = false;
    this.form = { id: null, documentType: 'CC', documentNumber: '', fullName: '', email: '' };
  }

  verCuentas(c: any) {
    this.clienteSeleccionado = c;
    this.cuentas = [];
    this.api.getAccounts(c.id).subscribe({
      next: (resp: any) => this.cuentas = Array.isArray(resp) ? resp : (resp.data || []),
      error: (err: any) => this.manejarError(err, 'Ver Cuentas') // Corrección de tipo
    });
  }

  crearCuenta() {
    if (!this.clienteSeleccionado) return;
    this.api.createAccount({ customerId: this.clienteSeleccionado.id }).subscribe({
      next: () => {
        alert('🏦 Cuenta creada');
        this.verCuentas(this.clienteSeleccionado);
      },
      error: (err: any) => this.manejarError(err, 'Crear Cuenta') // Corrección de tipo
    });
  }

  cambiarEstado(cta: any) {
    const nuevo = cta.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    // Ahora sí encontrará este método porque actualizamos api.ts
    this.api.updateAccountStatus(cta.id, nuevo).subscribe({
      next: () => this.verCuentas(this.clienteSeleccionado),
      error: (err: any) => this.manejarError(err, 'Cambiar Estado') // Corrección de tipo
    });
  }

  eliminarCuenta(id: number) {
    if(!confirm('¿Cerrar cuenta?')) return;
    this.api.deleteAccount(id).subscribe({
      next: (res: any) => {
        alert('🗑️ ' + res.message);
        this.verCuentas(this.clienteSeleccionado);
      },
      error: (err: any) => this.manejarError(err, 'Eliminar Cuenta') // Corrección de tipo
    });
  }
}
