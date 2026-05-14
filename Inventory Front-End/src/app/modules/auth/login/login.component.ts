import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  errorMessage: string = '';
  loading: boolean = false;

  form: FormGroup = new FormGroup({
    correo: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  });

  constructor(private auth: AuthService, private router: Router) { }

  // Getters para acceder fácil a los campos en el HTML
  get correo() { return this.form.get('correo'); }
  get password() { return this.form.get('password'); }

  logging() {
    // Si el formulario no es válido no continúa
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const loginRequest = {
      correo: this.correo?.value,
      password: this.password?.value
    }

    this.auth.login(loginRequest).subscribe({
      error: (err) => {
        this.loading = false;
        this.errorMessage = 'Credenciales incorrectas';
      },
      next: (value) => {
        if (value.rol.toUpperCase() === 'ADMINISTRADOR') {
          this.router.navigate(['/inventario']);
        } else {
          this.router.navigate(['/salidas']);
        }
      }
    })
  }
}