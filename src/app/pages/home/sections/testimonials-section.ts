import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonials-section',
  imports: [CommonModule],
  template: `
    <div id="testimonials" class="section-padding">
      <div class="container-glass">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-display text-gradient mb-4">
            Ils nous font confiance
          </h2>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div class="testimonial-card">
            <div class="testimonial-text">
              "La prise de photo obligatoire rassure mes acheteurs. J'ai vendu 15 articles en 2 semaines grâce à FOTOL JAY !"
            </div>
            <div class="testimonial-author">Ahmed S., Vendeur Particulier</div>
          </div>

          <div class="testimonial-card">
            <div class="testimonial-text">
              "Enfin une plateforme sérieuse pour l'occasion. Les annonces sont vérifiées et les vendeurs fiables."
            </div>
            <div class="testimonial-author">Fatou D., Acheteuse Régulière</div>
          </div>

          <div class="testimonial-card">
            <div class="testimonial-text">
              "Le système VIP m'a permis de vendre rapidement. Modération rapide et notifications utiles pour mes renouvellements."
            </div>
            <div class="testimonial-author">Moussa K., Vendeur VIP</div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .testimonial-card {
      background: rgba(255, 255, 255, 0.08);
      backdrop-filter: blur(15px);
      border: 1px solid rgba(255, 215, 0, 0.15);
      border-radius: 20px;
      padding: 2rem;
      position: relative;
    }

    .testimonial-card::after {
      content: '❝';
      position: absolute;
      top: -10px;
      left: 20px;
      font-size: 4rem;
      color: #ffd700;
      opacity: 0.3;
      font-family: serif;
    }

    .testimonial-text {
      color: #f5f5f5;
      font-size: 1.1rem;
      line-height: 1.7;
      margin-bottom: 1.5rem;
      font-style: italic;
    }

    .testimonial-author {
      color: #ffd700;
      font-weight: 600;
      font-size: 1rem;
    }
  `]
})
export class TestimonialsSection {
}