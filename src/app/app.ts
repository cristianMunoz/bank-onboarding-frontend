import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from './services/api'; // Importación correcta
import { NotificationService } from './services/notification.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {
  clientes: any[] = [];
  cuentas: any[] = [];
  clienteSeleccionado: any = null;
  form: any = { fullName: '', email: '', documentType: 'CC', documentNumber: '' };
  esEdicion = false;

  constructor(
    private api: ApiService,
    private notification: NotificationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.cargarClientes();
  }

  cargarClientes() {
    this.api.getAll().subscribe({
      next: (data: any) => {
        this.clientes = data;
        this.cdr.detectChanges(); // Asegura el refresco visual inmediato
      },
      error: () => this.notification.error('Error', 'No se pudieron cargar los datos.')
    });
  }

  guardar() {
    if (this.esEdicion) {
      this.api.updateC(this.clienteSeleccionado.id, this.form).subscribe({
        next: () => {
          this.cargarClientes();
          this.notification.success('Datos actualizados.');
          this.limpiar();
        },
        error: (err: any) => this.notification.error('Error', err.error.message)
      });
    } else {
      this.api.createC(this.form).subscribe({
        next: () => {
          this.cargarClientes();
          this.notification.success('Cliente vinculado exitosamente.');
          this.limpiar();
        },
        error: (err: any) => this.notification.error('Error', err.error.message)
      });
    }
  }

  editar(c: any) {
    this.esEdicion = true;
    this.clienteSeleccionado = c;
    this.form = { ...c };
    this.verCuentas(c);
  }

  eliminarCliente(id: number) {
    this.api.deleteC(id).subscribe({
      next: () => {
        this.cargarClientes();
        this.notification.success('Cliente eliminado.');
        if (this.clienteSeleccionado?.id === id) this.limpiar();
      },
      error: (err: any) => this.notification.error('No se puede eliminar', err.error.message)
    });
  }

  verCuentas(c: any) {
    this.clienteSeleccionado = c;
    this.api.getA(c.id).subscribe({
      next: (data: any) => {
        this.cuentas = Array.isArray(data) ? data : [];
        this.cdr.detectChanges();
      }
    });
  }

  crearCuenta() {
    this.api.createA({ customerId: this.clienteSeleccionado.id }).subscribe({
      next: () => {
        this.notification.success('Nueva cuenta abierta.');
        this.verCuentas(this.clienteSeleccionado);
      }
    });
  }

  cambiarEstado(cta: any) {
    const nuevoEstado = cta.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    this.api.updateStatus(cta.id, nuevoEstado).subscribe({
      next: () => {
        this.notification.success('Estado actualizado.');
        this.verCuentas(this.clienteSeleccionado);
      }
    });
  }

  eliminarCuenta(id: number) {
    this.api.deleteA(id).subscribe({
      next: () => {
        this.notification.success('Cuenta cerrada.');
        this.verCuentas(this.clienteSeleccionado);
      }
    });
  }

  limpiar() {
    this.esEdicion = false;
    this.clienteSeleccionado = null;
    this.cuentas = [];
    this.form = { fullName: '', email: '', documentType: 'CC', documentNumber: '' };
    this.cdr.detectChanges();
  }
}
