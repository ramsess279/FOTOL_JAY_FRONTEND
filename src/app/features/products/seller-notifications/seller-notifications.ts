import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService, User } from '../../../core/auth';

interface Notification {
  id: string;
  title: string;
  message: string;
  date: Date;
  isRead: boolean;
}

@Component({
  selector: 'app-seller-notifications',
  imports: [CommonModule, RouterModule, DatePipe],
  templateUrl: './seller-notifications.html',
  styleUrl: './seller-notifications.css'
})
export class SellerNotifications implements OnInit {
  currentUser: User | null = null;
  notifications: Notification[] = [];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.currentUser;
    this.loadNotifications();
  }

  private loadNotifications() {
    // Données de test pour les notifications
    this.notifications = [
      {
        id: '1',
        title: 'Produit approuvé',
        message: 'Votre produit "iPhone 15 Pro Max" a été approuvé et est maintenant visible.',
        date: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 heures ago
        isRead: false
      },
      {
        id: '2',
        title: 'Nouveau message',
        message: 'Vous avez reçu un message concernant votre produit.',
        date: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 heures ago
        isRead: true
      },
      {
        id: '3',
        title: 'Rappel de republication',
        message: 'Votre produit expire bientôt. Pensez à le republier.',
        date: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 jour ago
        isRead: false
      }
    ];
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}