import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { churchInfo } from './church-info';

@Component({
  selector: 'emi-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly church = churchInfo;
  protected readonly menuOpen = signal(false);

  protected readonly links = [
    { label: '關於 EMI', path: '/about' },
    { label: '各地教會', path: '/locations' },
    { label: '活動資訊', path: '/events' },
  ];

  protected readonly socialLinks = [
    { label: '官方 LINE', href: churchInfo.line },
    { label: 'Facebook', href: churchInfo.facebook },
    { label: 'Instagram', href: churchInfo.instagram },
    { label: 'YouTube', href: churchInfo.youtube },
  ];

  protected closeMenuFromKeyboard(button: HTMLButtonElement): void {
    if (this.menuOpen()) {
      this.menuOpen.set(false);
      button.focus();
    }
  }
}
