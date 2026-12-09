import { Component } from '@angular/core';

@Component({
  selector: 'footer[siteFooter]',
  template: `
    <p class="sign-off">Moritz Oehl · Lahnstraße 7 · 71083 Herrenberg</p>
    <nav aria-label="Rechtliches">
      <a href="mailto:mail@moritzoehl.de">mail&#64;moritzoehl.de</a>
      <a href="/impressum/">Impressum</a>
      <a href="/impressum/#datenschutz">Datenschutz</a>
    </nav>
  `,
})
export class Footer {}
