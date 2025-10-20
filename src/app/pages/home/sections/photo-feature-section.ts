import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-photo-feature-section',
  imports: [CommonModule],
  template: `
    <div id="photo-feature" class="section-padding">
      <div class="container-glass">
        <div class="glass-card p-8 md:p-12 text-center max-w-4xl mx-auto">
          <div class="mb-8">
            <div class="feature-icon-large mb-6">
              📸
            </div>
            <h2 class="text-3xl md:text-4xl font-display text-gradient mb-4">
              Prise de Photo Obligatoire
            </h2>
            <p class="text-text-secondary text-lg leading-relaxed mb-8">
              Pour garantir l'authenticité de chaque produit, FOTOL JAY exige une photo prise directement via l'appareil photo de votre téléphone.
              <strong class="text-gold">Aucune importation depuis la galerie n'est autorisée.</strong>
            </p>
          </div>

          <div class="grid md:grid-cols-3 gap-8 mb-8">
            <div class="text-center">
              <div class="step-number mb-4">1</div>
              <h4 class="text-xl font-display text-text-primary mb-2">Prendre la Photo</h4>
              <p class="text-text-secondary">Utilisez l'appareil photo intégré pour photographier votre produit</p>
            </div>

            <div class="text-center">
              <div class="step-number mb-4">2</div>
              <h4 class="text-xl font-display text-text-primary mb-2">Validation Automatique</h4>
              <p class="text-text-secondary">Notre système vérifie l'authenticité de la photo prise</p>
            </div>

            <div class="text-center">
              <div class="step-number mb-4">3</div>
              <h4 class="text-xl font-display text-text-primary mb-2">Publication Sécurisée</h4>
              <p class="text-text-secondary">Votre annonce est publiée avec garantie d'authenticité</p>
            </div>
          </div>

          <div class="bg-gradient-to-r from-primary-gold/10 to-tertiary-gold/10 rounded-xl p-6 border border-primary-gold/20">
            <p class="text-text-primary font-semibold mb-2">
              🔒 Sécurité Maximale
            </p>
            <p class="text-text-secondary">
              Suppression automatique après 7 jours • Notifications de republication • Modération professionnelle
            </p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .feature-icon-large {
      width: 120px;
      height: 120px;
      background: linear-gradient(135deg, #ffd700 0%, #d4af37 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 2rem;
      font-size: 3rem;
      box-shadow: 0 12px 40px rgba(255, 215, 0, 0.4);
      animation: pulse 3s ease-in-out infinite;
    }

    .step-number {
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, #ffd700 0%, #d4af37 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto;
      color: #0a0a0a;
      font-size: 1.5rem;
      font-weight: 800;
      box-shadow: 0 8px 25px rgba(255, 215, 0, 0.3);
    }

    @keyframes pulse {
      0%, 100% {
        transform: scale(1);
        box-shadow: 0 12px 40px rgba(255, 215, 0, 0.4);
      }
      50% {
        transform: scale(1.05);
        box-shadow: 0 16px 50px rgba(255, 215, 0, 0.6);
      }
    }
  `]
})
export class PhotoFeatureSection {
}