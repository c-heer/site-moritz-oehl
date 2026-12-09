import { Component } from '@angular/core';

// The work samples of the old site; their PDFs are no longer online, so they are listed without links.
// Article headlines are quoted: the page sets their quotation marks in red
const samples = [
  { year: 2013, title: 'ONE Celesio', quoted: false, text: 'Feature über zwei Mitarbeiter in einem internationalen Apotheken-Projekt (Stuttgart).', kind: 'Feature' },
  { year: 2012, title: 'Visual4', quoted: false, text: 'Sprachliche Überarbeitung der Homepage der Full Service Online Agentur Visual4 (Stuttgart).', kind: 'Web' },
  { year: 2012, title: 'enformenergie', quoted: false, text: 'Homepage-Texte für das Beratungsunternehmen enformenergie (Stuttgart/Zürich).', kind: 'Web' },
  { year: 2012, title: 'ZDRAX', quoted: false, text: 'Übersetzung der englischen Homepage der Firma ZDRAX (Brasilien) ins Deutsche.', kind: 'Übersetzung' },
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

@Component({
  selector: 'app-samples',
  templateUrl: './samples.html',
})
export class Samples {
  protected readonly samples = samples;
}
