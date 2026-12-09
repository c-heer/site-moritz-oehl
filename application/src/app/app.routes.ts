import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Career } from './pages/career/career';
import { Texts } from './pages/texts/texts';
import { Contact } from './pages/contact/contact';
import { Imprint } from './pages/imprint/imprint';
import { Privacy } from './pages/privacy/privacy';
import { NotFound } from './pages/not-found/not-found';

// What the page frame needs to know about a page
export interface Page {
  description: string;
  index?: boolean; // shown in search results
  canonical?: string;
  section?: string; // the navigation link marked as current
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
    path: 'werdegang',
    component: Career,
    title: 'Werdegang · Moritz Oehl',
    data: {
      description: 'Der Werdegang von Moritz Oehl: freier Mitarbeiter, Volontär und Redakteur beim SÜDKURIER, Unternehmenskommunikation, heute Pressesprecher.',
      index: true,
      canonical: 'https://moritzoehl.de/werdegang/',
      section: 'werdegang',
    } satisfies Page,
  },
  {
    path: 'texte',
    component: Texts,
    title: 'Texte · Moritz Oehl',
    data: {
      description: 'Reportagen, Porträts und Features von Moritz Oehl aus den Jahren 2000 bis 2013.',
      index: true,
      canonical: 'https://moritzoehl.de/texte/',
      section: 'texte',
    } satisfies Page,
  },
  {
    path: 'kontakt',
    component: Contact,
    title: 'Kontakt · Moritz Oehl',
    data: {
      description: 'Kontakt zu Moritz Oehl in Herrenberg: per E-Mail, Telefon oder XING.',
      index: true,
      canonical: 'https://moritzoehl.de/kontakt/',
      section: 'kontakt',
    } satisfies Page,
  },
  {
    path: 'impressum',
    component: Imprint,
    title: 'Impressum · Moritz Oehl',
    data: { description: 'Impressum von moritzoehl.de.' } satisfies Page,
  },
  {
    path: 'datenschutz',
    component: Privacy,
    title: 'Datenschutz · Moritz Oehl',
    data: { description: 'Datenschutzerklärung von moritzoehl.de.' } satisfies Page,
  },
  { path: '404', ...notFound },
  { path: '**', ...notFound },
];
