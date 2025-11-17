import { Injectable } from '@angular/core';
import Swal, { SweetAlertIcon } from 'sweetalert2';

@Injectable({
  providedIn: 'root',
})
export class AlertService {
  success(message: string) {
    return this.toast(message, 'success', 'top-end');
  }

  error(message: string, title: string = 'Error') {
    return this.toast(message, 'error', 'top-end');
  }

  toast(
    message: string,
    icon: SweetAlertIcon = 'success',
    position: 'top-end'
  ) {
    const Toast = Swal.mixin({
      toast: true,
      position,
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
    });

    return Toast.fire({
      icon,
      text: message,
    });
  }
}
