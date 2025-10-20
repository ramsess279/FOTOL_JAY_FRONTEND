import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about-section',
  imports: [CommonModule],
  template: `
    <div id="about" class="section-padding">
      <div class="container-glass">
        <div class="glass-section">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-display text-gradient mb-4">
              À Propos de FOTOL JAY
            </h2>
            <p class="text-text-secondary text-lg max-w-2xl mx-auto">
              La plateforme de confiance pour l'achat et la vente de produits d'occasion authentiques
            </p>
          </div>

          <div class="grid md:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <h3 class="text-2xl font-display text-text-primary mb-6">
                Notre Mission
              </h3>
              <p class="text-text-secondary leading-relaxed mb-6">
                FOTOL JAY révolutionne le marché de l'occasion en garantissant l'authenticité de chaque produit grâce à notre système de prise de photo obligatoire.
                Fini les arnaques et les mauvaises surprises !
              </p>

              <div class="space-y-4">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 bg-gradient-to-br from-primary-gold to-tertiary-gold rounded-full flex items-center justify-center">
                    <span class="text-primary-black font-bold">✓</span>
                  </div>
                  <span class="text-text-secondary">Photos authentiques garanties</span>
                </div>

                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 bg-gradient-to-br from-primary-gold to-tertiary-gold rounded-full flex items-center justify-center">
                    <span class="text-primary-black font-bold">✓</span>
                  </div>
                  <span class="text-text-secondary">Modération professionnelle</span>
                </div>

                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 bg-gradient-to-br from-primary-gold to-tertiary-gold rounded-full flex items-center justify-center">
                    <span class="text-primary-black font-bold">✓</span>
                  </div>
                  <span class="text-text-secondary">Suppression automatique sécurisée</span>
                </div>
              </div>
            </div>

            <div class="relative">
              <div class="glass-card p-8 text-center">
                <div class="text-6xl mb-4">📱</div>
                <h4 class="text-xl font-display text-text-primary mb-2">
                  Prise de Photo Obligatoire
                </h4>
                <p class="text-text-secondary text-sm">
                  Chaque produit doit être photographié directement via l'application pour garantir son authenticité
                </p>
              </div>
            </div>
          </div>

          <div class="text-center">
            <h3 class="text-2xl font-display text-text-primary mb-6">
              Comment Ça Marche ?
            </h3>

            <div class="grid md:grid-cols-4 gap-6">
              <div class="text-center">
                <div class="step-number-large mb-4">1</div>
                <h5 class="text-lg font-display text-text-primary mb-2">Publication</h5>
                <p class="text-text-secondary text-sm">
                  Le vendeur publie son produit avec une photo prise en direct
                </p>
              </div>

              <div class="text-center">
                <div class="step-number-large mb-4">2</div>
                <h5 class="text-lg font-display text-text-primary mb-2">Vérification</h5>
                <p class="text-text-secondary text-sm">
                  Notre équipe modère et valide l'authenticité de l'annonce
                </p>
              </div>

              <div class="text-center">
                <div class="step-number-large mb-4">3</div>
                <h5 class="text-lg font-display text-text-primary mb-2">Mise en Ligne</h5>
                <p class="text-text-secondary text-sm">
                  L'annonce est publiée avec garantie d'authenticité
                </p>
              </div>

              <div class="text-center">
                <div class="step-number-large mb-4">4</div>
                <h5 class="text-lg font-display text-text-primary mb-2">Renouvellement</h5>
                <p class="text-text-secondary text-sm">
                  Notification automatique après 7 jours pour renouveler
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .step-number-large {
      width: 80px;
      height: 80px;
      background: linear-gradient(135deg, #ffd700 0%, #d4af37 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto;
      color: #0a0a0a;
      font-size: 2rem;
      font-weight: 800;
      box-shadow: 0 12px 30px rgba(255, 215, 0, 0.4);
    }

    .glass-section {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(10px);
      border-radius: 24px;
      border: 1px solid rgba(255, 215, 0, 0.1);
      padding: 40px;
      margin: 20px 0;
    }
  `]
})
export class AboutSection {
}