import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Imprint } from './pages/imprint/imprint';
import { NotFound } from './pages/not-found/not-found';

// What the page frame needs to know about a page
export interface Page {
  description: string;
  index?: boolean; // shown in search results
  canonical?: string;
}

const notFound = {
  component: NotFound,
  title: 'Seite nicht gefunden · Moritz Oehl',
  data: { description: 'Diese Seite gibt es nicht.' } satisfies Page,
};

// Links between pages are plain hrefs: every page loads as its own prerendered HTML
export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Moritz Oehl · Pressesprecher und Journalist',
    data: {
      description: 'Moritz Oehl aus Herrenberg, Pressesprecher und Journalist: Werdegang vom SÜDKURIER bis in die Unternehmenskommunikation, Reportagen und Porträts.',
      index: true,
      canonical: 'https://moritzoehl.de/',
    } satisfies Page,
  },
  {
    path: 'impressum',
    component: Imprint,
    title: 'Impressum & Datenschutz · Moritz Oehl',
    data: { description: 'Impressum und Datenschutzerklärung von moritzoehl.de.' } satisfies Page,
  },
  { path: '404', ...notFound },
  { path: '**', ...notFound },
];
