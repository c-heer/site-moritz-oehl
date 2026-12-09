import { Component } from '@angular/core';
import { Icon } from '../../icon';
import * as icons from '../../icons';

// The career as on Moritz Oehl's XING profile, newest first
const career = [
  { years: 'seit 2026', role: 'Pressesprecher', employer: 'Netze BW GmbH' },
  { years: '2026', role: 'Unternehmenssprecher', employer: 'Stuttgart Netze GmbH' },
  { years: '2022 – 2025', role: 'Teamleiter Geschäftsunterstützung & Pressesprecher', employer: 'Stuttgart Netze GmbH' },
  { years: '2016 – 2022', role: 'Manager Unternehmenskommunikation', employer: 'Stuttgart Netze GmbH' },
  { years: '2013 – 2016', role: 'Manager Corporate News', employer: 'Celesio AG' },
  { years: '2011 – 2012', role: 'Redakteur Öffentlichkeitsarbeit', employer: 'EnBW Regional AG' },
  { years: '2006 – 2011', role: 'Volontär und Redakteur', employer: 'SÜDKURIER Medienhaus' },
  { years: '2008', role: 'Redaktion M€X (Wirtschaft)', employer: 'Hessischer Rundfunk' },
  { years: '2003 – 2006', role: 'Praktika in Redaktion und Presse', employer: 'DaimlerChrysler, MOT, Fränkischer Tag, Böblinger Bote' },
  { years: '2001 – 2002', role: 'Freier Mitarbeiter, Presse- und Öffentlichkeitsarbeit', employer: 'Universität Bamberg' },
  { years: '1997 – 2000', role: 'Freier Mitarbeiter', employer: 'Kreiszeitung Böblinger Bote' },
];

const languages = [
  { name: 'Deutsch', level: 'Muttersprache' },
  { name: 'Englisch', level: 'Fließend' },
  { name: 'Spanisch', level: 'Gute Kenntnisse' },
  { name: 'Französisch', level: 'Grundkenntnisse' },
];

// Articles from his years as a journalist and in corporate news; their PDFs are no longer online.
// Article headlines are quoted: the page sets their quotation marks in red
const articles = [
  { year: 2013, title: 'ONE Celesio', quoted: false, text: 'Feature über zwei Mitarbeiter in einem internationalen Apotheken-Projekt (Stuttgart).', kind: 'Feature' },
  { year: 2012, title: 'Die wundersamen Wege des Wassers', quoted: true, text: 'Reportage über Wasserrohrbauarbeiten am Stuttgarter Neckarufer.', kind: 'Reportage' },
  { year: 2011, title: 'Das Misstrauen sitzt so tief wie ein Schuss ins Schwarze', quoted: true, text: 'Themenseite zu den Problemen von Schützenvereinen nach dem Amoklauf von Winnenden.', kind: 'Themenseite' },
  { year: 2011, title: 'Die zwei Gesichter Mexikos', quoted: true, text: 'Reisereportage über das vom Drogenkrieg gebeutelte Mexiko.', kind: 'Reportage' },
  { year: 2010, title: 'Das schiefe Gerätehaus von Dürrheim', quoted: true, text: 'Investigativer Artikel zum Thema Baupfusch.', kind: 'Recherche' },
  { year: 2010, title: 'Altes Eisen ist für sie ein Fremdwort', quoted: true, text: 'Portrait einer Rentner-Sportgruppe auf dem Land.', kind: 'Porträt' },
  { year: 2010, title: 'Die guten Hirten vom Lindenhof', quoted: true, text: 'Portrait einer Schäferei-Familie.', kind: 'Porträt' },
  { year: 2008, title: 'Abschied mit Wehmut', quoted: true, text: 'Portrait einer 87-jährigen Kioskbesitzerin an ihrem letzten Arbeitstag.', kind: 'Porträt' },
  { year: 2007, title: 'Es fehlt nicht nur Personal', quoted: true, text: 'Artikel im Wirtschaftsressort zum Fachkräftemangel im Bodenseeraum.', kind: 'Wirtschaft' },
  { year: 2004, title: 'Nützliches Gefährt', quoted: true, text: 'Testbericht des Hyundai Tucson für die Autozeitschrift „MOT“.', kind: 'Test' },
  { year: 2001, title: 'Wie ein Buch entsteht', quoted: true, text: 'Artikel über eine Lesung an der Universität Bamberg.', kind: 'Kultur' },
  { year: 2000, title: 'Keine Angst vor neuen, starken Gegnern', quoted: true, text: 'Saisonausblick einer gerade aufgestiegenen Fußballmannschaft.', kind: 'Sport' },
];

// The whole site is one page, a business card: who he is, his career, his texts, how to reach him.
// He offers no services, so nothing here may read like an offer
@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  imports: [Icon],
})
export class Home {
  protected readonly icons = icons;
  protected readonly career = career;
  protected readonly languages = languages;
  protected readonly articles = articles;
}
