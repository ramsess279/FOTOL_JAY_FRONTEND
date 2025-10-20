import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService, Product } from '../../../core/product';
import { AuthService } from '../../../core/auth';
import { ProductCard } from '../../shared/product-card/product-card';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, FormsModule, ProductCard],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {
   products: Product[] = [];
   filteredProducts: Product[] = [];
   isLoading = false;
   errorMessage = '';
   selectedCategory: string = 'all';
   activeFilter: string = 'recent';
   searchQuery: string = '';

  // Données fictives pour les catégories (sera remplacé par l'API)
  categoryCounts = {
    all: 245,
    electronics: 67,
    fashion: 89,
    home: 45,
    vehicles: 23,
    books: 21
  };

  constructor(
    private productService: ProductService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadProducts();
  }

  async loadProducts() {
    this.isLoading = true;
    this.errorMessage = '';

    try {
      this.products = await this.productService.getProducts();
      this.applyFilters();
    } catch (error: any) {
      this.errorMessage = error.message || 'Erreur lors du chargement des produits.';
    } finally {
      this.isLoading = false;
    }
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.applyFilters();

    // Animation pour le changement de catégorie
    const buttons = document.querySelectorAll('.category-button');
    buttons.forEach(button => button.classList.remove('category-changing'));
    setTimeout(() => {
      const activeButton = document.querySelector('.category-button.active');
      if (activeButton) {
        activeButton.classList.add('category-changing');
      }
    }, 10);
  }

  setFilter(filter: string): void {
    this.activeFilter = filter;
    this.applyFilters();
  }

  onSearchChange(event: any): void {
    this.searchQuery = event.target.value;
    this.applyFilters();
  }

  private applyFilters(): void {
    let filtered = [...this.products];

    // Filtrer par recherche textuelle
    if (this.searchQuery && this.searchQuery.trim() !== '') {
      const query = this.searchQuery.toLowerCase().trim();
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        (product.seller?.displayName || '').toLowerCase().includes(query) ||
        (product.seller?.username || '').toLowerCase().includes(query)
      );
    }

    // Filtrer par catégorie (logique temporaire - à adapter selon le modèle de données)
    if (this.selectedCategory !== 'all') {
      // Pour l'instant, on simule le filtrage par catégorie
      // Dans un vrai projet, cela utiliserait product.category
      filtered = filtered.slice(0, Math.floor(filtered.length * 0.6));
    }

    // Appliquer les filtres
    switch (this.activeFilter) {
      case 'recent':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'popular':
        filtered.sort((a, b) => (b.views || 0) - (a.views || 0));
        break;
      case 'vip':
        filtered = filtered.filter(product => product.isVip);
        break;
      case 'price-low':
        filtered.sort((a, b) => (a.priceCfa || 0) - (b.priceCfa || 0));
        break;
      case 'price-high':
        filtered.sort((a, b) => (b.priceCfa || 0) - (a.priceCfa || 0));
        break;
    }

    this.filteredProducts = filtered;
  }

  getProductCount(category: string): number {
    return this.categoryCounts[category as keyof typeof this.categoryCounts] || 0;
  }

  getCategoryName(category: string): string {
    const names = {
      all: 'Tous les produits',
      electronics: 'Électronique',
      fashion: 'Mode & Habillement',
      home: 'Maison & Jardin',
      vehicles: 'Véhicules',
      books: 'Livres & Médias'
    };
    return names[category as keyof typeof names] || category;
  }

  viewProduct(product: Product) {
    this.router.navigate(['/products', product.id]);
  }

  canEdit(product: Product): boolean {
    const currentUser = this.authService.currentUser;
    return currentUser?.id === product.sellerId || this.authService.hasRole('ADMIN');
  }

  canDelete(product: Product): boolean {
    const currentUser = this.authService.currentUser;
    return currentUser?.id === product.sellerId || this.authService.hasRole('ADMIN');
  }

  async deleteProduct(product: Product) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      return;
    }

    try {
      await this.productService.deleteProduct(product.id);
      this.products = this.products.filter(p => p.id !== product.id);
    } catch (error: any) {
      alert('Erreur lors de la suppression: ' + error.message);
    }
  }

  editProduct(product: Product) {
    // TODO: Navigate to edit page or open modal
    alert('Fonctionnalité d\'édition à implémenter');
  }

  get isAuthenticated(): boolean {
    return this.authService.isAuthenticated;
  }

  createProduct() {
    this.router.navigate(['/products/new']);
  }

  trackByProductId(index: number, product: Product): string {
    return product.id;
  }
}
