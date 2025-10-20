import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService, Product } from '../../../core/product';
import { AuthService } from '../../../core/auth';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  paginatedProducts: Product[] = [];
  isLoading = false;
  errorMessage = '';
  activeTab: 'pending' | 'all' = 'pending';

  // Pagination
  currentPage = 1;
  itemsPerPage = 6;
  totalPages = 0;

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
      this.applyFiltersAndPagination();
    } catch (error: any) {
      this.errorMessage = error.message || 'Erreur lors du chargement des produits.';
    } finally {
      this.isLoading = false;
    }
  }

  applyFiltersAndPagination() {
    // Forcer la mise à jour des données
    this.filteredProducts = this.getFilteredProducts();

    // Recalculer la pagination
    this.totalPages = Math.ceil(this.filteredProducts.length / this.itemsPerPage);

    // Ajuster la page actuelle si nécessaire
    if (this.currentPage > this.totalPages && this.totalPages > 0) {
      this.currentPage = this.totalPages;
    } else if (this.totalPages === 0) {
      this.currentPage = 0;
    } else if (this.filteredProducts.length > 0 && this.currentPage === 0) {
      this.currentPage = 1;
    }

    // Forcer la mise à jour de l'affichage
    this.updatePagination();
  }

  // Méthode pour forcer la synchronisation
  forceUpdate() {
    this.applyFiltersAndPagination();
  }

  getFilteredProducts(): Product[] {
    if (this.activeTab === 'pending') {
      return this.products.filter(p => p.status === 'EN_ATTENTE');
    }
    return this.products;
  }

  updatePagination() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedProducts = this.filteredProducts.slice(startIndex, endIndex);

    // Debug log pour vérifier la pagination
    console.log(`Pagination: Page ${this.currentPage}/${this.totalPages}, Produits filtrés: ${this.filteredProducts.length}, Affichés: ${this.paginatedProducts.length}, Items per page: ${this.itemsPerPage}`);

    // Forcer la détection de changement Angular
    this.filteredProducts = [...this.filteredProducts];
  }

  setActiveTab(tab: 'pending' | 'all') {
    this.activeTab = tab;
    this.currentPage = 1; // Reset à la première page lors du changement de filtre
    this.applyFiltersAndPagination();
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePagination();
    }
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePagination();
    }
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagination();
    }
  }

  get pendingCount(): number {
    return this.products.filter(p => p.status === 'EN_ATTENTE').length;
  }

  getPagesArray(): number[] {
    const pages: number[] = [];
    const maxVisiblePages = 5;

    if (this.totalPages <= maxVisiblePages) {
      for (let i = 1; i <= this.totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (this.currentPage <= 3) {
        pages.push(1, 2, 3, 4, 5);
      } else if (this.currentPage >= this.totalPages - 2) {
        pages.push(this.totalPages - 4, this.totalPages - 3, this.totalPages - 2, this.totalPages - 1, this.totalPages);
      } else {
        pages.push(this.currentPage - 2, this.currentPage - 1, this.currentPage, this.currentPage + 1, this.currentPage + 2);
      }
    }

    return pages;
  }

  async approveProduct(product: Product) {
    try {
      await this.productService.updateProductStatus(product.id, 'VALIDE');
      product.status = 'VALIDE';
      // Recharger les produits pour synchroniser l'état
      await this.loadProducts();
    } catch (error: any) {
      alert('Erreur lors de l\'approbation: ' + error.message);
    }
  }

  async rejectProduct(product: Product) {
    try {
      await this.productService.updateProductStatus(product.id, 'REJETE');
      product.status = 'REJETE';
      // Recharger les produits pour synchroniser l'état
      await this.loadProducts();
    } catch (error: any) {
      alert('Erreur lors du rejet: ' + error.message);
    }
  }

  async setVip(product: Product) {
    try {
      await this.productService.setVip(product.id, !product.isVip);
      product.isVip = !product.isVip;
      // Recharger les produits pour synchroniser l'état
      await this.loadProducts();
    } catch (error: any) {
      alert('Erreur lors de la modification VIP: ' + error.message);
    }
  }

  editProduct(product: Product) {
    // Rediriger vers la page d'édition du produit
    window.open(`/products/edit/${product.id}`, '_blank');
  }

  async deleteProduct(product: Product) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      return;
    }

    try {
      await this.productService.deleteProduct(product.id);
      this.products = this.products.filter(p => p.id !== product.id);
      // Recharger les produits pour synchroniser l'état
      await this.loadProducts();
    } catch (error: any) {
      alert('Erreur lors de la suppression: ' + error.message);
    }
  }
}
