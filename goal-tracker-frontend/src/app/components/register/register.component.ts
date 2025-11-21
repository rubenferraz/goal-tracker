import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  username = '';
  email = '';
  password = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  register() {
    this.auth.register(this.username, this.email, this.password).subscribe({
      next: () => {
        alert('Utilizador registado com sucesso!');
        this.router.navigate(['/login']);
      },
      error: () => alert('Erro no registo!')
    });
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
