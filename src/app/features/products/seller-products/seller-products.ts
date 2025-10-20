import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService, User } from '../../../core/auth';
import { ApiService } from '../../../core/api.service';
import { Product } from '../../../core/product';

@Component({
  selector: 'app-seller-products',
  imports: [CommonModule, RouterModule, CurrencyPipe, DatePipe],
  templateUrl: './seller-products.html',
  styleUrl: './seller-products.css'
})
export class SellerProducts implements OnInit {
  currentUser: User | null = null;
  products: Product[] = [];
  isLoading = true;

  constructor(
    private authService: AuthService,
    private apiService: ApiService,
    private router: Router
  ) {}

  async ngOnInit() {
    this.currentUser = this.authService.currentUser;

    if (this.currentUser) {
      await this.loadProducts();
    }
  }

  private async loadProducts() {
    try {
      this.isLoading = true;

      // Récupérer les produits du vendeur
      const response = await this.apiService.get(`/products/seller/${this.currentUser?.id}`) as { products: Product[] };
      this.products = response.products || [];

    } catch (error) {
      console.error('Erreur lors du chargement des produits:', error);
    } finally {
      this.isLoading = false;
    }
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}