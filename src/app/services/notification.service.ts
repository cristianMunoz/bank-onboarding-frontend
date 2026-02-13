import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  // Notificación de éxito
  success(message: string) {
    Swal.fire({
      title: '¡Logrado!',
      text: message,
      icon: 'success',
      confirmButtonColor: '#0d6efd' // Color primario de Bootstrap
    });
  }

  // Notificación de error (Sustituye al alert de la imagen image_cc5645.png)
  error(title: string, message: string) {
    Swal.fire({
      title: title,
      text: message,
      icon: 'error',
      confirmButtonColor: '#dc3545' // Color danger de Bootstrap
    });
  }
}
