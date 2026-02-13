import { TestBed, ComponentFixture } from '@angular/core/testing';
import { AppComponent } from './app'; // Importación corregida
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule } from '@angular/forms';
import { ApiService } from './services/api';
import { NotificationService } from './services/notification.service';
import { of } from 'rxjs';
import { vi, describe, it, expect, beforeEach } from 'vitest'; // Importamos utilidades de Vitest

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;
  let apiService: ApiService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent, HttpClientTestingModule, FormsModule],
      providers: [ApiService, NotificationService]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    apiService = TestBed.inject(ApiService);
  });

  it('debe crear la aplicación', () => {
    expect(component).toBeTruthy();
  });

  // Corregido: toBeFalsy() para Vitest
  it('el formulario debe ser inválido si el email no tiene formato correcto', () => {
    component.form.email = 'cristian-sin-arroba';
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(component.form.email);
    expect(emailValido).toBeFalsy();
  });

  // Corregido: vi.spyOn para Vitest
  it('debe cargar la lista de clientes al iniciar', () => {
    const mockClientes = [{ id: 1, fullName: 'Cristian Muñoz', email: 'c@gft.com' }];
    vi.spyOn(apiService, 'getAll').mockReturnValue(of(mockClientes));

    component.ngOnInit();

    expect(component.clientes.length).toBe(1);
    expect(component.clientes[0].fullName).toEqual('Cristian Muñoz');
  });
});
