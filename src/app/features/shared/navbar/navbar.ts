import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService, User } from '../../../core/auth';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit {
  isAuthenticated = false;
  currentUser: User | null = null;
  isDarkMode = true;

  constructor(private authService: AuthService) {
    // Récupérer le thème sauvegardé
    this.isDarkMode = localStorage.getItem('theme') !== 'light';
    this.applyTheme();
  }

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      this.isAuthenticated = !!user;
    });
  }

  logout() {
    this.authService.logout();
  }

  hasRole(role: string): boolean {
    return this.authService.hasRole(role);
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
    this.applyTheme();

    // Animation du bouton
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
      themeIcon.classList.add('changing');
      setTimeout(() => {
        themeIcon.classList.remove('changing');
      }, 600);
    }
  }

  private applyTheme(): void {
    const body = document.body;
    const theme = this.isDarkMode ? 'dark' : 'light';

    // Ajouter la classe de transition
    body.classList.add('theme-transitioning');

    // Appliquer le thème
    if (this.isDarkMode) {
      body.classList.remove('light-mode');
    } else {
      body.classList.add('light-mode');
    }

    // Sauvegarder la préférence
    localStorage.setItem('theme', theme);

    // Retirer la classe de transition après l'animation
    setTimeout(() => {
      body.classList.remove('theme-transitioning');
    }, 500);
  }
}
