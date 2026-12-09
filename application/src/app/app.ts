import { Component, effect, inject, DOCUMENT } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Meta } from '@angular/platform-browser';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { Page } from './app.routes';
import { Header } from './layout/header';
import { Footer } from './layout/footer';

// Page frame shared by all pages: head tags, header, footer
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  host: { class: 'page' },
  template: `
    <header siteHeader [section]="page().section"></header>
    <router-outlet />
    <footer siteFooter></footer>
  `,
})
export class App {
  private readonly router = inject(Router);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  protected readonly page = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.currentPage()),
    ),
    { initialValue: this.currentPage() },
  );

  constructor() {
    effect(() => this.setHead(this.page()));
  }

  private currentPage(): Partial<Page> {
    let route = this.router.routerState.snapshot.root;
    while (route.firstChild) {
      route = route.firstChild;
    }
    return route.data;
  }

  private setHead(page: Partial<Page>) {
    if (!page.description) {
      return;
    }
    this.meta.updateTag({ name: 'description', content: page.description });
    this.meta.updateTag({ name: 'robots', content: page.index ? 'INDEX,FOLLOW' : 'NOINDEX,FOLLOW' });
    const existing = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (page.canonical) {
      const link = existing ?? this.document.head.appendChild(this.document.createElement('link'));
      link.rel = 'canonical';
      link.href = page.canonical;
    } else {
      existing?.remove();
    }
  }
}
