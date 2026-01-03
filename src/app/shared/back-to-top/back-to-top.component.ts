import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-back-to-top',
  templateUrl: './back-to-top.component.html',
  styleUrls: ['./back-to-top.component.scss']
})
export class BackToTopComponent {
  visible = false;
  private threshold = 300;

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.visible = (window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0) > this.threshold;
  }

  scrollToTop(): void {
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      window.scrollTo(0, 0);
    }
  }
}
