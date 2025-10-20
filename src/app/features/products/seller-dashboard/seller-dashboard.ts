import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService, User } from '../../../core/auth';
import { ApiService } from '../../../core/api.service';
import { Product } from '../../../core/product';

interface ProductStats {
  totalProducts: number;
  activeProducts: number;
  soldProducts: number;
  deletedProducts: number;
  totalRevenue: number;
  totalViews: number;
}

@Component({
  selector: 'app-seller-dashboard',
  imports: [CommonModule, RouterModule, CurrencyPipe],
  templateUrl: './seller-dashboard.html',
  styleUrl: './seller-dashboard.css'
})
export class SellerDashboard implements OnInit {
  currentUser: User | null = null;
  stats: ProductStats = {
    totalProducts: 0,
    activeProducts: 0,
    soldProducts: 0,
    deletedProducts: 0,
    totalRevenue: 0,
    totalViews: 0
  };
  isLoading = true;

  constructor(
    private authService: AuthService,
    private apiService: ApiService,
    private router: Router
  ) {}

  async ngOnInit() {
    this.currentUser = this.authService.currentUser;

    if (this.currentUser) {
      await this.loadDashboardData();
    }
  }

  private async loadDashboardData() {
    try {
      this.isLoading = true;

      // Récupérer les statistiques du vendeur
      const statsResponse = await this.apiService.get(`/products/seller/${this.currentUser?.id}/stats`) as ProductStats;
      this.stats = statsResponse;


    } catch (error) {
      console.error('Erreur lors du chargement du dashboard:', error);
    } finally {
      this.isLoading = false;
    }
  }

  async refreshData() {
    await this.loadDashboardData();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}