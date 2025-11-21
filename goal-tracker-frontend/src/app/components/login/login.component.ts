import { Component, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {

  private auth = inject(AuthService);
  private router = inject(Router);

  email = signal('');
  password = signal('');

  login() {
    this.auth.login(this.email(), this.password()).subscribe({
      next: () => this.router.navigate(['/goals']),
      error: () => alert('Erro no login!')
    });
  }

  goRegister() {
    this.router.navigate(['/register']);
  }
}
