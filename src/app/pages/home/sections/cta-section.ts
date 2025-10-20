import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cta-section',
  imports: [CommonModule, RouterModule],
  template: `
    <div id="cta" class="section-padding">
      <div class="container-glass">
        <div class="cta-section">
          <h2 class="cta-title">
            Commencez à vendre dès aujourd'hui
          </h2>
          <p class="cta-text">
            Publiez vos produits d'occasion avec photo obligatoire et rejoignez notre communauté de vendeurs certifiés
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a routerLink="/products"
               class="glass-button text-lg px-8 py-4 font-semibold hover-lift">
              Découvrir les Produits
            </a>
            <a routerLink="/register"
               class="glass-button text-lg px-8 py-4 bg-gradient-to-r from-primary-gold to-tertiary-gold text-primary-black font-semibold hover-lift">
              Créer un Compte Premium
            </a>
          </div>

          <p class="text-text-muted mt-6">
            Déjà membre ? <a routerLink="/login" class="text-gold hover:text-secondary-gold transition-colors underline">Se connecter</a>
          </p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .cta-section {
      background: linear-gradient(135deg, rgba(255, 215, 0, 0.1) 0%, rgba(212, 175, 55, 0.05) 100%);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 215, 0, 0.3);
      border-radius: 24px;
      padding: 4rem 2rem;
      text-align: center;
    }

    .cta-title {
      background: linear-gradient(135deg, #ffd700 0%, #ffed4e 50%, #d4af37 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 1rem;
    }

    .cta-text {
      color: #e5e5e5;
      font-size: 1.1rem;
      margin-bottom: 2rem;
      max-width: 500px;
      margin-left: auto;
      margin-right: auto;
    }
  `]
})
export class CtaSection {
}