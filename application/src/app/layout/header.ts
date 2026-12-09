import { Component, input } from '@angular/core';

// Every link leads to a page of its own; the start page is the name
const pages = [
  { id: 'leistungen', name: 'Leistungen', href: '/leistungen/' },
  { id: 'erfahrung', name: 'Erfahrung', href: '/erfahrung/' },
  { id: 'arbeitsproben', name: 'Arbeitsproben', href: '/arbeitsproben/' },
  { id: 'kontakt', name: 'Kontakt', href: '/kontakt/' },
];

@Component({
  selector: 'header[siteHeader]',
  template: `
    <a class="name" href="/" aria-label="Moritz Oehl, zur Startseite">Moritz Oehl<span class="point">.</span></a>
    <nav aria-label="Seiten">
      @for (page of pages; track page.id) {
        <a [href]="page.href" [attr.aria-current]="section() === page.id ? 'page' : null">{{ page.name }}<span class="point">.</span></a>
      }
    </nav>
  `,
})
export class Header {
  readonly section = input<string>(); // the page's link, marked as current

  protected readonly pages = pages;
}
