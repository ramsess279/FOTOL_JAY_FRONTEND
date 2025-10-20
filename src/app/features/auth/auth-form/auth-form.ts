import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/auth';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-auth-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './auth-form.html',
  styleUrl: './auth-form.css'
})
export class AuthForm implements OnInit {
  isLogin = true;
  email = '';
  password = '';
  username = '';
  isLoading = false;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // Check route data to determine mode
    const mode = this.route.snapshot.data['mode'];
    this.isLogin = mode !== 'register';
  }

  toggleMode() {
    this.isLogin = !this.isLogin;
    this.errorMessage = '';
  }

  goBack() {
    this.router.navigate(['/']);
  }

  async onSubmit() {
    if (!this.email || !this.password) {
      this.errorMessage = 'Veuillez remplir tous les champs requis.';
      return;
    }

    if (!this.isLogin && !this.username) {
      this.errorMessage = 'Le nom d\'utilisateur est requis pour l\'inscription.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    try {
      if (this.isLogin) {
        await this.authService.login(this.email, this.password);
      } else {
        await this.authService.register(this.email, this.password, this.username);
      }

      // Redirect based on role with small delay to ensure user data is loaded
      setTimeout(() => {
        const user = this.authService.currentUser;
        console.log('Current user:', user); // Debug log
        if (user?.role === 'ADMIN') {
          console.log('Redirecting to admin dashboard');
          this.router.navigate(['/admin']);
        } else if (user?.role === 'VENDEUR') {
          console.log('Redirecting to seller dashboard');
          this.router.navigate(['/seller-dashboard']);
        } else if (user?.role === 'MODERATEUR') {
          console.log('Redirecting to moderation');
          this.router.navigate(['/products']);
        } else {
          console.log('Redirecting to products');
          this.router.navigate(['/products']);
        }
      }, 100);
    } catch (error: any) {
      this.errorMessage = error.message || 'Une erreur est survenue.';
    } finally {
      this.isLoading = false;
    }
  }
}
