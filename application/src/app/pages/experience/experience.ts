import { Component } from '@angular/core';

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

@Component({
  selector: 'app-experience',
  templateUrl: './experience.html',
})
export class Experience {
  protected readonly career = career;
  protected readonly languages = languages;
}
