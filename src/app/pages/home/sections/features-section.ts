import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-features-section',
  imports: [CommonModule],
  template: `
    <div id="features" class="section-padding">
      <div class="container-glass">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-display text-gradient mb-4">
            Fonctionnalités Uniques
          </h2>
          <p class="text-text-secondary text-lg max-w-2xl mx-auto">
            Sécurité, authenticité et simplicité pour votre vente d'occasion
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <div class="feature-card text-center group">
            <div class="feature-icon mb-6"></div>
            <h3 class="text-xl font-display text-text-primary mb-4 group-hover:text-gold transition-colors">
              📸 Photo Obligatoire
            </h3>
            <p class="text-text-secondary leading-relaxed">
              Prise de photo directement via l'appareil photo de votre téléphone. Authentification garantie et suppression automatique après 7 jours
            </p>
          </div>

          <div class="feature-card text-center group">
            <div class="feature-icon mb-6"></div>
            <h3 class="text-xl font-display text-text-primary mb-4 group-hover:text-gold transition-colors">
              ⭐ Système VIP Premium
            </h3>
            <p class="text-text-secondary leading-relaxed">
              Bénéficiez d'une visibilité prioritaire pour vos annonces importantes. Classement premium et mise en avant automatique
            </p>
          </div>

          <div class="feature-card text-center group">
            <div class="feature-icon mb-6"></div>
            <h3 class="text-xl font-display text-text-primary mb-4 group-hover:text-gold transition-colors">
              ⚖️ Modération & Validation
            </h3>
            <p class="text-text-secondary leading-relaxed">
              Équipe de modération dédiée pour valider chaque annonce. Processus de validation rapide et notifications automatiques
            </p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .feature-card {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 215, 0, 0.2);
      border-radius: 16px;
      padding: 2rem;
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }

    .feature-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, rgba(255, 215, 0, 0.05) 0%, transparent 100%);
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .feature-card:hover::before {
      opacity: 1;
    }

    .feature-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 40px rgba(255, 215, 0, 0.15);
      border-color: rgba(255, 215, 0, 0.4);
    }

    .feature-icon {
      width: 80px;
      height: 80px;
      background: linear-gradient(135deg, #ffd700 0%, #d4af37 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1.5rem;
      position: relative;
      box-shadow: 0 8px 32px rgba(255, 215, 0, 0.3);
    }

    .feature-icon::before {
      content: '';
      width: 40px;
      height: 40px;
      background: #0a0a0a;
      border-radius: 50%;
    }
  `]
})
export class FeaturesSection {
}