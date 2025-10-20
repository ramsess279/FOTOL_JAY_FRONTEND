import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  autoClose?: boolean;
  duration?: number;
  exiting?: boolean;
}

@Component({
  selector: 'app-notification',
  imports: [CommonModule],
  templateUrl: './notification.html',
  styleUrl: './notification.css'
})
export class Notification {
  @Input() notifications: NotificationItem[] = [];
  @Input() toasts: NotificationItem[] = [];
  @Input() showFeedback: boolean = false;

  trackByNotificationId(index: number, item: NotificationItem): string {
    return item.id;
  }

  trackByToastId(index: number, item: NotificationItem): string {
    return item.id;
  }

  closeNotification(notification: NotificationItem): void {
    notification.exiting = true;
    setTimeout(() => {
      this.notifications = this.notifications.filter(n => n.id !== notification.id);
    }, 300);
  }

  openFeedbackModal(): void {
    this.showFeedback = true;
    // Logique pour ouvrir le modal de feedback
  }
}
