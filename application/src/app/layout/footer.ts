import { Component } from '@angular/core';

@Component({
  selector: 'footer[siteFooter]',
  template: `
    <p class="meta">Moritz Oehl · Herrenberg</p>
    <nav class="meta" aria-label="Rechtliches">
      <a href="mailto:mail@moritzoehl.de">mail&#64;moritzoehl.de</a>
      <a href="/impressum/">Impressum</a>
      <a href="/impressum/#datenschutz">Datenschutz</a>
    </nav>
  `,
})
export class Footer {}
