import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-modal',
  imports: [CommonModule],
  templateUrl: './modal.html',
  styleUrl: './modal.css'
})
export class Modal {
  @Input() isVisible: boolean = false;
  @Input() title?: string;
  @Input() isClosing: boolean = false;

  close(): void {
    this.isVisible = false;
  }

  confirm(): void {
    // Logique de confirmation à implémenter
    this.close();
  }

  onBackdropClick(event: Event): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }
}
