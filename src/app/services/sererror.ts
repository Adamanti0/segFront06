import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class Sererror {

  constructor(private toasts: ToastrService) {}

  msgError(e: HttpErrorResponse) {
    if (e.error.msg)
      this.toasts.error(`Error: ${e.error.message}`, 'Error');
    else
      this.toasts.error(`Ocurrio un error`, 'Error');
  }
}
