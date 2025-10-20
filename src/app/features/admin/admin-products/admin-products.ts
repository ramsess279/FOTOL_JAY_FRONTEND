import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService, Product } from '../../../core/product';
import { AuthService } from '../../../core/auth';

@Component({
  selector: 'app-admin-products',
  imports: [CommonModule],
  template: `
    <div class="admin-products">
      <div class="products-header">
        <h1 class="products-title">
          📋 Gestion des Produits
        </h1>
        <p class="products-subtitle">Approuvez, rejetez et gérez tous les produits</p>
        <div class="header-decoration"></div>
      </div>

      <div *ngIf="errorMessage" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
        {{ errorMessage }}
      </div>

      <!-- Filtres -->
      <div class="filters-section">
        <div class="filter-tabs">
          <button
            (click)="setFilter('all')"
            [class.active]="currentFilter === 'all'"
            class="filter-btn">
            Tous ({{ totalProducts }})
          </button>
          <button
            (click)="setFilter('pending')"
            [class.active]="currentFilter === 'pending'"
            class="filter-btn pending">
            En Attente ({{ pendingProducts }})
          </button>
          <button
            (click)="setFilter('approved')"
            [class.active]="currentFilter === 'approved'"
            class="filter-btn approved">
            Approuvés ({{ approvedProducts }})
          </button>
          <button
            (click)="setFilter('rejected')"
            [class.active]="currentFilter === 'rejected'"
            class="filter-btn rejected">
            Rejetés ({{ rejectedProducts }})
          </button>
        </div>
      </div>

      <div *ngIf="isLoading" class="text-center py-8">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p class="mt-4 text-gray-600">Chargement des produits...</p>
      </div>

      <div *ngIf="!isLoading && filteredProducts.length === 0" class="text-center py-8">
        <p class="text-gray-600">
          {{ currentFilter === 'pending' ? 'Aucun produit en attente de modération.' :
             currentFilter === 'approved' ? 'Aucun produit approuvé.' :
             currentFilter === 'rejected' ? 'Aucun produit rejeté.' :
             'Aucun produit trouvé.' }}
        </p>
      </div>

      <div class="products-grid" *ngIf="!isLoading && filteredProducts.length > 0">
        <div *ngFor="let product of filteredProducts" class="product-card">
          <div class="product-image">
            <img
              *ngIf="product.photos && product.photos.length > 0"
              [src]="'http://localhost:3000' + product.photos[0].url"
              [alt]="product.title"
              class="product-img">
            <div *ngIf="!product.photos || product.photos.length === 0" class="no-image">
              <span class="no-image-text">Pas d'image</span>
            </div>
          </div>

          <div class="product-info">
            <div class="product-title">{{ product.title }}</div>
            <div class="product-description">{{ product.description }}</div>
            <div class="product-details">
              <span class="product-price" *ngIf="product.priceCfa">
                {{ product.priceCfa | number }} CFA
              </span>
              <span class="product-seller">
                Par {{ product.seller.displayName || product.seller.username || product.seller.email }}
              </span>
              <span class="product-views">{{ product.views }} vues</span>
            </div>

            <div class="product-status">
              <span
                class="status-badge"
                [class]="product.status === 'VALIDE' ? 'status-approved' :
                           product.status === 'REJETE' ? 'status-rejected' :
                           product.status === 'SUPPRIME' ? 'status-deleted' :
                           'status-pending'"
              >
                {{ product.status }}
              </span>
              <span *ngIf="product.isVip" class="vip-badge">VIP</span>
            </div>
          </div>

          <div class="product-actions">
            <button
              *ngIf="product.status === 'EN_ATTENTE'"
              (click)="approveProduct(product)"
              class="action-btn approve-btn"
              title="Approuver ce produit"
            >
              ✅ Approuver
            </button>

            <button
              *ngIf="product.status === 'EN_ATTENTE'"
              (click)="rejectProduct(product)"
              class="action-btn reject-btn"
              title="Rejeter ce produit"
            >
              ❌ Rejeter
            </button>

            <button
              (click)="setVip(product)"
              [class]="product.isVip ? 'action-btn vip-btn remove-vip' : 'action-btn vip-btn'"
              title="Marquer/Retirer le statut VIP"
            >
              {{ product.isVip ? '👑 Retirer VIP' : '⭐ Marquer VIP' }}
            </button>

            <button
              (click)="deleteProduct(product)"
              class="action-btn delete-btn"
              title="Supprimer définitivement"
            >
              🗑️ Supprimer
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-products {
      min-height: 100vh;
      background: linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 50%, #0f0f0f 100%);
      padding: 2rem;
    }

    .products-header {
      text-align: center;
      margin-bottom: 3rem;
    }

    .products-title {
      font-size: 2.5rem;
      font-weight: 800;
      color: #fff;
      margin-bottom: 1rem;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
    }

    .products-subtitle {
      font-size: 1.125rem;
      color: rgba(255, 255, 255, 0.7);
      margin-bottom: 1rem;
    }

    .header-decoration {
      width: 100px;
      height: 3px;
      background: linear-gradient(90deg, #d4af37, #ffd700, #d4af37);
      margin: 0 auto;
      border-radius: 2px;
    }

    .filters-section {
      margin-bottom: 2rem;
    }

    .filter-tabs {
      display: flex;
      justify-content: center;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .filter-btn {
      padding: 0.75rem 1.5rem;
      border-radius: 25px;
      border: 2px solid rgba(255, 255, 255, 0.2);
      background: rgba(255, 255, 255, 0.05);
      color: rgba(255, 255, 255, 0.8);
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
    }

    .filter-btn:hover {
      background: rgba(255, 255, 255, 0.1);
      border-color: rgba(255, 255, 255, 0.3);
      color: #fff;
    }

    .filter-btn.active {
      background: rgba(212, 175, 55, 0.2);
      border-color: #d4af37;
      color: #ffd700;
    }

    .filter-btn.pending {
      border-color: #f59e0b;
      background: rgba(245, 158, 11, 0.1);
      color: #fbbf24;
    }

    .filter-btn.approved {
      border-color: #10b981;
      background: rgba(16, 185, 129, 0.1);
      color: #059669;
    }

    .filter-btn.rejected {
      border-color: #ef4444;
      background: rgba(239, 68, 68, 0.1);
      color: #dc2626;
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
      gap: 2rem;
      max-width: 1400px;
      margin: 0 auto;
    }

    .product-card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 20px;
      overflow: hidden;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .product-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
    }

    .product-image {
      position: relative;
      height: 200px;
      overflow: hidden;
    }

    .product-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s;
    }

    .product-card:hover .product-img {
      transform: scale(1.05);
    }

    .no-image {
      width: 100%;
      height: 100%;
      background: rgba(255, 255, 255, 0.1);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .no-image-text {
      color: rgba(255, 255, 255, 0.5);
      font-size: 1.125rem;
    }

    .product-info {
      padding: 1.5rem;
    }

    .product-title {
      font-size: 1.25rem;
      font-weight: 700;
      color: #fff;
      margin-bottom: 0.75rem;
    }

    .product-description {
      color: rgba(255, 255, 255, 0.8);
      margin-bottom: 1rem;
      line-height: 1.5;
    }

    .product-details {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }

    .product-price {
      font-size: 1.125rem;
      font-weight: 700;
      color: #d4af37;
    }

    .product-seller {
      color: rgba(255, 255, 255, 0.7);
      font-size: 0.875rem;
    }

    .product-views {
      color: rgba(255, 255, 255, 0.6);
      font-size: 0.875rem;
    }

    .product-status {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1rem;
    }

    .status-badge {
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
    }

    .status-pending {
      background: rgba(245, 158, 11, 0.2);
      color: #fbbf24;
      border: 1px solid rgba(245, 158, 11, 0.3);
    }

    .status-approved {
      background: rgba(16, 185, 129, 0.2);
      color: #059669;
      border: 1px solid rgba(16, 185, 129, 0.3);
    }

    .status-rejected {
      background: rgba(239, 68, 68, 0.2);
      color: #dc2626;
      border: 1px solid rgba(239, 68, 68, 0.3);
    }

    .status-deleted {
      background: rgba(107, 114, 128, 0.2);
      color: #9ca3af;
      border: 1px solid rgba(107, 114, 128, 0.3);
    }

    .vip-badge {
      background: linear-gradient(135deg, #d4af37, #ffd700);
      color: #1a1a1a;
      padding: 0.25rem 0.5rem;
      border-radius: 8px;
      font-size: 0.75rem;
      font-weight: 700;
    }

    .product-actions {
      padding: 1.5rem;
      background: rgba(255, 255, 255, 0.02);
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .action-btn {
      padding: 0.5rem 1rem;
      border-radius: 8px;
      border: none;
      font-weight: 600;
      font-size: 0.875rem;
      cursor: pointer;
      transition: all 0.3s;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .approve-btn {
      background: rgba(16, 185, 129, 0.2);
      color: #10b981;
      border: 1px solid rgba(16, 185, 129, 0.3);
    }

    .approve-btn:hover {
      background: rgba(16, 185, 129, 0.3);
      transform: translateY(-2px);
    }

    .reject-btn {
      background: rgba(239, 68, 68, 0.2);
      color: #ef4444;
      border: 1px solid rgba(239, 68, 68, 0.3);
    }

    .reject-btn:hover {
      background: rgba(239, 68, 68, 0.3);
      transform: translateY(-2px);
    }

    .vip-btn {
      background: rgba(212, 175, 55, 0.2);
      color: #d4af37;
      border: 1px solid rgba(212, 175, 55, 0.3);
    }

    .vip-btn:hover {
      background: rgba(212, 175, 55, 0.3);
      transform: translateY(-2px);
    }

    .remove-vip {
      background: rgba(107, 114, 128, 0.2);
      color: #6b7280;
      border: 1px solid rgba(107, 114, 128, 0.3);
    }

    .delete-btn {
      background: rgba(153, 27, 27, 0.2);
      color: #991b1b;
      border: 1px solid rgba(153, 27, 27, 0.3);
    }

    .delete-btn:hover {
      background: rgba(153, 27, 27, 0.3);
      transform: translateY(-2px);
    }

    @media (max-width: 768px) {
      .admin-products {
        padding: 1rem;
      }

      .products-title {
        font-size: 2rem;
      }

      .filter-tabs {
        justify-content: flex-start;
      }

      .products-grid {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }

      .product-actions {
        flex-direction: column;
      }

      .action-btn {
        width: 100%;
        justify-content: center;
      }
    }
  `]
})
export class AdminProducts implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  isLoading = false;
  errorMessage = '';
  currentFilter: 'all' | 'pending' | 'approved' | 'rejected' = 'pending';

  // Statistiques pour les filtres
  totalProducts = 0;
  pendingProducts = 0;
  approvedProducts = 0;
  rejectedProducts = 0;

  constructor(
    private productService: ProductService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.loadProducts();
  }

  async loadProducts() {
    this.isLoading = true;
    this.errorMessage = '';

    try {
      this.products = await this.productService.getProducts({
        limit: 1000,
        offset: 0
      });

      this.calculateStats();
      this.applyFilter();
    } catch (error: any) {
      console.error('Erreur lors du chargement des produits:', error);
      this.errorMessage = error.message || 'Erreur lors du chargement des produits.';
    } finally {
      this.isLoading = false;
    }
  }

  private calculateStats() {
    this.totalProducts = this.products.length;
    this.pendingProducts = this.products.filter(p => p.status === 'EN_ATTENTE').length;
    this.approvedProducts = this.products.filter(p => p.status === 'VALIDE').length;
    this.rejectedProducts = this.products.filter(p => p.status === 'REJETE').length;
  }

  setFilter(filter: 'all' | 'pending' | 'approved' | 'rejected') {
    this.currentFilter = filter;
    this.applyFilter();
  }

  private applyFilter() {
    switch (this.currentFilter) {
      case 'pending':
        this.filteredProducts = this.products.filter(p => p.status === 'EN_ATTENTE');
        break;
      case 'approved':
        this.filteredProducts = this.products.filter(p => p.status === 'VALIDE');
        break;
      case 'rejected':
        this.filteredProducts = this.products.filter(p => p.status === 'REJETE');
        break;
      default:
        this.filteredProducts = this.products;
    }
  }

  async approveProduct(product: Product) {
    try {
      await this.productService.updateProductStatus(product.id, 'VALIDE');
      product.status = 'VALIDE';
      this.calculateStats();
      this.applyFilter();
    } catch (error: any) {
      alert('Erreur lors de l\'approbation: ' + error.message);
    }
  }

  async rejectProduct(product: Product) {
    try {
      await this.productService.updateProductStatus(product.id, 'REJETE');
      product.status = 'REJETE';
      this.calculateStats();
      this.applyFilter();
    } catch (error: any) {
      alert('Erreur lors du rejet: ' + error.message);
    }
  }

  async setVip(product: Product) {
    try {
      await this.productService.setVip(product.id, !product.isVip);
      product.isVip = !product.isVip;
    } catch (error: any) {
      alert('Erreur lors de la modification VIP: ' + error.message);
    }
  }

  async deleteProduct(product: Product) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      return;
    }

    try {
      await this.productService.deleteProduct(product.id);
      this.products = this.products.filter(p => p.id !== product.id);
      this.calculateStats();
      this.applyFilter();
    } catch (error: any) {
      alert('Erreur lors de la suppression: ' + error.message);
    }
  }
}