import { Component } from '@angular/core';

// Articles from his years as a journalist and in corporate news; their PDFs are no longer online.
const articles = [
  { year: 2013, title: 'ONE Celesio', text: 'Feature über zwei Mitarbeiter in einem internationalen Apotheken-Projekt (Stuttgart).', kind: 'Feature' },
  { year: 2012, title: 'Die wundersamen Wege des Wassers', text: 'Reportage über Wasserrohrbauarbeiten am Stuttgarter Neckarufer.', kind: 'Reportage' },
  { year: 2011, title: 'Das Misstrauen sitzt so tief wie ein Schuss ins Schwarze', text: 'Themenseite zu den Problemen von Schützenvereinen nach dem Amoklauf von Winnenden.', kind: 'Themenseite' },
  { year: 2011, title: 'Die zwei Gesichter Mexikos', text: 'Reisereportage über das vom Drogenkrieg gebeutelte Mexiko.', kind: 'Reportage' },
  { year: 2010, title: 'Das schiefe Gerätehaus von Dürrheim', text: 'Investigativer Artikel zum Thema Baupfusch.', kind: 'Recherche' },
  { year: 2010, title: 'Altes Eisen ist für sie ein Fremdwort', text: 'Portrait einer Rentner-Sportgruppe auf dem Land.', kind: 'Porträt' },
  { year: 2010, title: 'Die guten Hirten vom Lindenhof', text: 'Portrait einer Schäferei-Familie.', kind: 'Porträt' },
  { year: 2008, title: 'Abschied mit Wehmut', text: 'Portrait einer 87-jährigen Kioskbesitzerin an ihrem letzten Arbeitstag.', kind: 'Porträt' },
  { year: 2007, title: 'Es fehlt nicht nur Personal', text: 'Artikel im Wirtschaftsressort zum Fachkräftemangel im Bodenseeraum.', kind: 'Wirtschaft' },
  { year: 2004, title: 'Nützliches Gefährt', text: 'Testbericht des Hyundai Tucson für die Autozeitschrift „MOT“.', kind: 'Test' },
  { year: 2001, title: 'Wie ein Buch entsteht', text: 'Artikel über eine Lesung an der Universität Bamberg.', kind: 'Kultur' },
  { year: 2000, title: 'Keine Angst vor neuen, starken Gegnern', text: 'Saisonausblick einer gerade aufgestiegenen Fußballmannschaft.', kind: 'Sport' },
];

@Component({
  selector: 'app-texts',
  templateUrl: './texts.html',
})
export class Texts {
  protected readonly articles = articles;
}
