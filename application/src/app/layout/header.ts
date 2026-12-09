import { Component } from '@angular/core';

// The site is one page: the links lead to its sections
const sections = [
  { id: 'werdegang', name: 'Werdegang' },
  { id: 'texte', name: 'Texte' },
  { id: 'kontakt', name: 'Kontakt' },
];

@Component({
  selector: 'header[siteHeader]',
  template: `
    <a class="name" href="/" aria-label="Moritz Oehl, zur Startseite">Moritz Oehl<span class="point">.</span></a>
    <nav aria-label="Seiten">
      @for (section of sections; track section.id) {
        <a [href]="'/#' + section.id">{{ section.name }}<span class="point">.</span></a>
      }
    </nav>
  `,
})
export class Header {
  protected readonly sections = sections;
}
