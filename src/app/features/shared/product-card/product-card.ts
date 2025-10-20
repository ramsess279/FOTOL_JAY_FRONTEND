import { Component, Input, OnInit, OnDestroy, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-product-card',
  imports: [CommonModule, RouterModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard implements OnInit, OnDestroy {
   @Input() product: any;
   @Output() edit = new EventEmitter<any>();
   @Output() approve = new EventEmitter<any>();
   @Output() reject = new EventEmitter<any>();
   @Output() toggleVip = new EventEmitter<any>();
   @Output() delete = new EventEmitter<any>();
   private destroy$ = new Subject<void>();
   private favorites: Set<string> = new Set();

   ngOnInit() {
     this.loadFavorites();
     this.listenForFavoritesChanges();
   }

   ngOnDestroy() {
     this.destroy$.next();
     this.destroy$.complete();
     window.removeEventListener('favoritesChanged', () => this.loadFavorites());
   }

   private loadFavorites() {
     const stored = localStorage.getItem('productFavorites');
     if (stored) {
       this.favorites = new Set(JSON.parse(stored));
     }
   }

   private saveFavorites() {
     localStorage.setItem('productFavorites', JSON.stringify([...this.favorites]));
   }

   isFavorite(productId: string): boolean {
     return this.favorites.has(productId);
   }

   toggleFavorite(event: Event) {
     event.preventDefault();
     event.stopPropagation();

     if (!this.product?.id) return;

     const productId = this.product.id;

     if (this.favorites.has(productId)) {
       this.favorites.delete(productId);
     } else {
       this.favorites.add(productId);
     }

     this.saveFavorites();
     this.notifyFavoritesChange();
   }

   private listenForFavoritesChanges() {
     // Écouter les changements de favoris depuis d'autres composants
     window.addEventListener('favoritesChanged', () => {
       this.loadFavorites();
     });
   }

   private notifyFavoritesChange() {
     // Émettre un événement pour notifier les autres composants
     window.dispatchEvent(new CustomEvent('favoritesChanged'));

     // Forcer la détection de changement Angular
     this.favorites = new Set(this.favorites);
   }

   // Méthodes pour la compatibilité avec l'admin dashboard
   editProduct(product: any) {
     this.edit.emit(product);
   }

   approveProduct(product: any) {
     this.approve.emit(product);
   }

   rejectProduct(product: any) {
     this.reject.emit(product);
   }

   setVip(product: any) {
     this.toggleVip.emit(product);
   }

   deleteProduct(product: any) {
     this.delete.emit(product);
   }
}
