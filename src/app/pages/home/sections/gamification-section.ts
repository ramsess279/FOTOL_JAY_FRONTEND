import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gamification-section',
  imports: [CommonModule],
  template: `
    <div id="gamification" class="section-padding">
      <div class="container-glass">
        <div class="glass-section max-w-2xl mx-auto">
          <h3 class="text-xl font-display text-gradient mb-6 text-center">
            Votre Parcours Premium
          </h3>

          <div class="level-progress mb-6">
            <div class="level-info">
              <span class="level-label">Niveau actuel</span>
              <span class="level-current">Bronze → Argent</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill" style="width: 65%"></div>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="text-center">
              <div class="achievement-badge mb-2">
                📦 5 Ventes
              </div>
              <p class="text-text-muted text-sm">Vendeur confirmé</p>
            </div>
            <div class="text-center">
              <div class="achievement-badge mb-2">
                ⭐ 50 Avis positifs
              </div>
              <p class="text-text-muted text-sm">Fiabilité prouvée</p>
            </div>
            <div class="text-center">
              <div class="achievement-badge mb-2">
                👑 Vendeur Platinum
              </div>
              <p class="text-text-muted text-sm">Accès prioritaire</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .glass-section {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(10px);
      border-radius: 24px;
      border: 1px solid rgba(255, 215, 0, 0.1);
      padding: 40px;
      margin: 20px 0;
    }

    .level-progress {
      background: rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      padding: 0.75rem;
      margin: 1rem 0;
    }

    .level-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.5rem;
    }

    .level-label {
      color: #ffd700;
      font-size: 0.875rem;
      font-weight: 600;
    }

    .level-current {
      color: #ffffff;
      font-size: 0.875rem;
    }

    .progress-bar {
      width: 100%;
      height: 6px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 3px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #ffd700 0%, #ffed4e 100%);
      border-radius: 3px;
      transition: width 0.3s ease;
      position: relative;
    }

    .achievement-badge {
      background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
      color: #0a0a0a;
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      animation: bounceIn 0.6s ease-out;
    }

    @keyframes bounceIn {
      0% {
        opacity: 0;
        transform: scale(0.3);
      }
      50% {
        opacity: 1;
        transform: scale(1.05);
      }
      70% {
        transform: scale(0.9);
      }
      100% {
        opacity: 1;
        transform: scale(1);
      }
    }
  `]
})
export class GamificationSection {
}