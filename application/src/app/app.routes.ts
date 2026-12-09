import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Services } from './pages/services/services';
import { Experience } from './pages/experience/experience';
import { Samples } from './pages/samples/samples';
import { Contact } from './pages/contact/contact';
import { Imprint } from './pages/imprint/imprint';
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
    title: 'Moritz Oehl · Texte und Übersetzungen aus Herrenberg',
    data: {
      description: 'Moritz Oehl, freier Texter und Übersetzer aus Herrenberg: Pressemitteilungen, journalistische Artikel, PR-Texte und Übersetzungen Deutsch–Englisch.',
      index: true,
      canonical: 'https://moritzoehl.de/',
    } satisfies Page,
  },
  {
    path: 'leistungen',
    component: Services,
    title: 'Leistungen · Moritz Oehl',
    data: {
      description: 'Öffentlichkeitsarbeit und Übersetzung: Pressemitteilungen, journalistische Artikel und PR-Texte für Print und Online, Übersetzungen Deutsch–Englisch.',
      index: true,
      canonical: 'https://moritzoehl.de/leistungen/',
      section: 'leistungen',
    } satisfies Page,
  },
  {
    path: 'erfahrung',
    component: Experience,
    title: 'Erfahrung · Moritz Oehl',
    data: {
      description: 'Studium in Bamberg und Sewanee, fünf Jahre Redakteur beim SÜDKURIER, Unternehmenskommunikation bei einem großstädtischen Stromnetzbetreiber.',
      index: true,
      canonical: 'https://moritzoehl.de/erfahrung/',
      section: 'erfahrung',
    } satisfies Page,
  },
  {
    path: 'arbeitsproben',
    component: Samples,
    title: 'Arbeitsproben · Moritz Oehl',
    data: {
      description: 'Reportagen, Porträts, Features und Website-Texte von Moritz Oehl aus den Jahren 2000 bis 2013.',
      index: true,
      canonical: 'https://moritzoehl.de/arbeitsproben/',
      section: 'arbeitsproben',
    } satisfies Page,
  },
  {
    path: 'kontakt',
    component: Contact,
    title: 'Kontakt · Moritz Oehl',
    data: {
      description: 'Kontakt zu Moritz Oehl, Texter und Übersetzer in Herrenberg: per E-Mail, Telefon oder XING.',
      index: true,
      canonical: 'https://moritzoehl.de/kontakt/',
      section: 'kontakt',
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
