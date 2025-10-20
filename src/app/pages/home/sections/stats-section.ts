import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stats-section',
  imports: [CommonModule],
  template: `
    <div id="stats" class="section-padding">
      <div class="container-glass">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div class="stat-card text-center">
            <div class="stat-number">2.5K+</div>
            <div class="stat-label">Annonces Actives</div>
          </div>
          <div class="stat-card text-center">
            <div class="stat-number">1.2K+</div>
            <div class="stat-label">Vendeurs Certifiés</div>
          </div>
          <div class="stat-card text-center">
            <div class="stat-number">500+</div>
            <div class="stat-label">Annonces VIP</div>
          </div>
          <div class="stat-card text-center">
            <div class="stat-number">7j</div>
            <div class="stat-label">Renouvellement Auto</div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .stat-card {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 215, 0, 0.1);
      border-radius: 12px;
      padding: 1.5rem;
      text-align: center;
      transition: all 0.3s ease;
    }

    .stat-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 24px rgba(255, 215, 0, 0.1);
    }

    .stat-number {
      font-size: 2.5rem;
      font-weight: 800;
      background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      line-height: 1;
    }

    .stat-label {
      color: #cccccc;
      font-size: 0.875rem;
      font-weight: 500;
      margin-top: 0.5rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
  `]
})
export class StatsSection {
}